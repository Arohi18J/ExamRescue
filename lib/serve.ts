import { hasModel, serviceProblem } from "./model";
import type { AgentEvent, AgentResult, ChumResult, CoachResult, MarkResult, TeachResult } from "./types";

// Light protection for a public demo. Per server instance, so set a spend cap on the key too.
const WINDOW = 10 * 60_000;
const LIMIT = 60;
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

export const fail = (status: number, message: string) => Response.json({ message }, { status });

/** The reasons to turn a request away before reading it. */
export function refuse(request: Request) {
  if (!hasModel()) return fail(503, "The AI isn't connected on this site yet.");
  if (limited(request.headers.get("x-forwarded-for")?.split(",")[0] ?? "local"))
    return fail(429, "That's a lot of requests. Wait a few minutes and try again.");
  return null;
}

/** Sends the agent's steps as they happen, then its result. One JSON object per line. */
export function streamAgent(limit: number, run: (emit: (e: AgentEvent) => void, signal: AbortSignal) => Promise<AgentResult | TeachResult | MarkResult | CoachResult | ChumResult>) {
  const encoder = new TextEncoder();
  const abort = new AbortController();
  const stream = new ReadableStream({
    async start(controller) {
      const emit = (e: AgentEvent) => {
        if (!abort.signal.aborted) controller.enqueue(encoder.encode(JSON.stringify(e) + "\n"));
      };
      try {
        const result = await run(emit, AbortSignal.any([abort.signal, AbortSignal.timeout(limit)]));
        emit({ type: "result", result });
      } catch (err) {
        console.error("agent failed:", err instanceof Error ? err.message : err);
        emit({ type: "error", message: serviceProblem(err) ?? "The AI couldn't finish that. Try again in a moment." });
      }
      if (!abort.signal.aborted) controller.close();
    },
    cancel() {
      abort.abort();
    },
  });
  return new Response(stream, {
    headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store" },
  });
}
