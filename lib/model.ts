import { setTimeout as sleep } from "node:timers/promises";
import { APICallError, wrapLanguageModel, type LanguageModel } from "ai";
import { createAnthropic } from "@ai-sdk/anthropic";
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

/**
 * Tried in order. Small models answer in seconds and are rarely overloaded, and each of these has its own
 * limit on a free key (for the first one, 15 requests a minute when this was written).
 */
const GEMINI = ["gemini-flash-lite-latest", "gemini-3.1-flash-lite"];
const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/openai";

export function hasModel() {
  return Boolean(process.env.GEMINI_API_KEY || process.env.ANTHROPIC_API_KEY);
}

export type ModelSetup = { model: LanguageModel; providerOptions?: Record<string, Record<string, string>> };
type Wrappable =
  | ReturnType<ReturnType<typeof createAnthropic>>
  | ReturnType<ReturnType<typeof createOpenAICompatible>>;

const overDailyLimit = (e: unknown) => APICallError.isInstance(e) && /per ?day/i.test(e.responseBody ?? "");
function isBusy(e: unknown) {
  if (e instanceof Error && e.name === "TimeoutError") return true;
  // 404 covers a model that has been retired.
  return APICallError.isInstance(e) && [404, 408, 429, 500, 502, 503, 504, 529].includes(e.statusCode ?? 503);
}
/** What to tell the student when the AI service is the problem. Null when it isn't. */
export function serviceProblem(e: unknown) {
  if (!isBusy(e)) return null;
  return overDailyLimit(e)
    ? "The AI has reached its limit for today. Try again tomorrow."
    : "The AI service is overloaded right now. Wait a minute, then try again.";
}

/** Milliseconds to leave a model alone after an error. */
function restTime(e: unknown) {
  if (!APICallError.isInstance(e)) return 60_000; // It was too slow.
  if (e.statusCode === 404 || overDailyLimit(e)) return 3_600_000;
  const told = Number(e.responseHeaders?.["retry-after"]) || Number(e.responseBody?.match(/retry in ([\d.]+)s/)?.[1]);
  return told ? told * 1000 + 300 : e.statusCode === 429 ? 20_000 : 8_000;
}
const resting = new Map<string, { until: number; error: unknown }>();

/**
 * Uses the first model that is free. When none is, waits for the one that comes back soonest.
 * Requests sometimes hang, so after slowAfter ms it asks a second model too and takes the first answer.
 */
function firstFree(models: Wrappable[], onWait: (ms: number) => void, slowAfter: number): LanguageModel {
  const wait = (m: Wrappable) => Math.max(0, (resting.get(m.modelId)?.until ?? 0) - Date.now());
  const rest = (m: Wrappable, error: unknown) => resting.set(m.modelId, { until: Date.now() + restTime(error), error });
  return wrapLanguageModel({
    model: models[0],
    middleware: {
      specificationVersion: "v4",
      wrapGenerate: async ({ params }) => {
        for (let tries = 1; ; tries++) {
          const [main, backup] = [...models].sort((a, b) => wait(a) - wait(b));
          const ms = wait(main);
          if (ms > 65_000) throw resting.get(main.modelId)!.error;
          if (ms) {
            onWait(ms);
            await sleep(ms, undefined, { signal: params.abortSignal });
          }
          const answered = new AbortController();
          const signals = [answered.signal, params.abortSignal, backup && AbortSignal.timeout(60_000)];
          const abortSignal = AbortSignal.any(signals.filter((x) => !!x));
          const ask = async (m: Wrappable) => {
            try {
              return await m.doGenerate({ ...params, abortSignal });
            } catch (error) {
              if (!abortSignal.aborted && isBusy(error)) rest(m, error);
              throw error;
            }
          };
          try {
            const answer = ask(main);
            const quick = await Promise.race([answer, sleep(slowAfter, null, { ref: false })]);
            if (quick) return quick;
            if (!backup || wait(backup)) return await answer;
            const second = ask(backup).then((r) => {
              rest(main, new Error("Too slow"));
              return r;
            });
            return await Promise.any([answer, second]);
          } catch (e) {
            const error = e instanceof AggregateError ? e.errors[0] : e;
            if (params.abortSignal?.aborted || !isBusy(error) || tries === 6) throw error;
          } finally {
            answered.abort();
          }
        }
      },
    },
  });
}

/** A model picked by hand may be a big, slow one, so it gets longer before a small one is asked too. */
export function getModel(onWait: (ms: number) => void, slowAfter = process.env.AI_MODEL ? 40_000 : 10_000): ModelSetup {
  const name = process.env.AI_MODEL;
  if (process.env.GEMINI_API_KEY) {
    const gemini = createOpenAICompatible({ name: "google", baseURL: GEMINI_URL, apiKey: process.env.GEMINI_API_KEY });
    const names = [...new Set([...(name ? [name] : []), ...GEMINI])];
    return {
      model: firstFree(names.map((n) => gemini(n)), onWait, slowAfter),
      // Without this the small model explains plan changes that didn't happen.
      providerOptions: name ? undefined : { google: { reasoningEffort: "medium" } },
    };
  }
  return {
    model: firstFree([createAnthropic()(name || "claude-opus-5-6")], onWait, slowAfter),
    // Not every model accepts these, so they only go with the default one.
    providerOptions: name ? undefined : { anthropic: { effort: "medium", fallbacks: "default" } },
  };
}
