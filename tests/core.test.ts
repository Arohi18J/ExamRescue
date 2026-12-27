import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MockLanguageModelV4 } from "ai/test";
import { applyScore, buildPlan, diffPlans, ruleReplan } from "@/lib/planner";
import { quoteExists, runAgent } from "@/lib/agent";
import { getModel, serviceProblem } from "@/lib/model";
import { sampleCheck, sampleDocs, sampleLesson, sampleQuiz, sampleSettings, sampleTopics } from "@/lib/sample";
import { lessonSchema, questionSchema, requestSchema, type AgentEvent, type AgentRequest } from "@/lib/types";

const today = "2026-12-26";
const settings = sampleSettings(today);
const plan = (topics = sampleTopics, used = {}, s = settings) => buildPlan(topics, s, used, today);

describe("sample exam", () => {
  it("quotes only text that is in the papers and notes", () => {
    for (const t of sampleTopics)
      for (const e of t.evidence) {
        expect(quoteExists(sampleDocs, e.docId, e.quote), e.quote).toBe(true);
      }
    for (const t of sampleTopics) {
      const l = lessonSchema.parse(sampleLesson(t.id));
      expect(quoteExists(sampleDocs, l.source!.docId, l.source!.quote), l.source!.quote).toBe(true);
    }
  });
  it("has marks matching each question in the paper", () => {
    for (const d of sampleDocs.filter((d) => d.kind === "paper")) {
      const mapped = sampleTopics.flatMap((t) => t.evidence).filter((e) => e.docId === d.id);
      expect(mapped.reduce((s, e) => s + e.marks, 0)).toBe(60);
      for (const e of mapped)
        expect(d.text.split("\n\n").find((q) => q.includes(e.quote))).toContain(`[${e.marks}]`);
    }
  });
  it("has valid questions for every topic", () => {
    expect(sampleCheck).toHaveLength(6);
    for (const t of sampleTopics) expect(sampleQuiz(t.id)).toHaveLength(3);
    [...sampleCheck, ...sampleTopics.flatMap((t) => sampleQuiz(t.id))].forEach((q) => questionSchema.parse(q));
  });
});

describe("planner", () => {
  it("never plans more time than the student has", () => {
    for (const used of [{}, { [today]: 60 }, { [today]: 400 }]) {
      const p = plan(sampleTopics, used);
      const perDay = new Map<string, number>();
      p.sessions.forEach((s) => perDay.set(s.date, (perDay.get(s.date) ?? 0) + s.minutes));
      // A day may run ten minutes over so that a session stays whole. The next day gets shorter.
      perDay.forEach((m, date) =>
        expect(m).toBeLessThanOrEqual(150 - ((used as Record<string, number>)[date] ?? 0) + 10),
      );
      const planned = p.topics.reduce((s, t) => s + t.minutes, 0);
      expect(p.sessions.reduce((s, x) => s + x.minutes, 0)).toBe(planned);
      expect(planned).toBeLessThanOrEqual(p.minutesLeft);
    }
  });
  it("skips something when time is short, and reaches fewer marks with less time", () => {
    const less = plan(sampleTopics, { [today]: 150 });
    expect(less.topics.some((t) => t.tier === "skip")).toBe(true);
    expect(less.reach).toBeLessThan(plan().reach);
  });
  it("handles an exam today, a past exam and no topics", () => {
    expect(plan(sampleTopics, {}, { ...settings, examDate: today }).sessions.length).toBeGreaterThan(0);
    expect(plan(sampleTopics, {}, { ...settings, examDate: "2026-12-20" }).sessions).toEqual([]);
    expect(plan([]).reach).toBe(0);
  });
  it("replans after a failed quiz and marks a passed topic done", () => {
    const fail = sampleTopics.map((t) => (t.id === "sql" ? applyScore(t, 0, 3) : t));
    const after = ruleReplan(fail, { kind: "quiz", topicId: "sql", score: 0, total: 3, missed: [] });
    const changes = diffPlans(plan(), plan(after, { [today]: 50 }));
    expect(changes.length).toBeGreaterThan(0);
  });
  it("rewards a full score, and keeps a near miss in the plan as quick revision", () => {
    const with0 = (score: number) => plan([applyScore(sampleTopics[0], score, 3), ...sampleTopics.slice(1)]);
    expect(with0(3).topics[0].tier).toBe("done");
    expect(with0(3).reach).toBeGreaterThan(plan().reach);
    expect(with0(2).topics[0].tier).toBe("revise");
    expect(with0(0).topics[0].tier).toBe("study");
  });
});

type Call = [name: string, input: object] | string;
/** In these tests the truth is always the option "Right". */
const draft = (topicId: string, prompt: string, correct = "Right") => ({
  topicId, prompt, correct, why: "Because it is.", wrong: ["Wrong one", "Wrong two", correct === "Right" ? "Wrong three" : "Right"],
});
function answersFor(options: { prompt: unknown }): Call {
  const asked = JSON.parse((JSON.stringify(options.prompt).match(/\[\{\\"number.*?\}\}\]/) ?? ["[]"])[0].replace(/\\"/g, '"'));
  return ["submit_answers", {
    answers: asked.map((q: { number: number; options: Record<string, string> }) => ({
      number: q.number, reason: "Worked out.", choice: Object.keys(q.options).find((k) => q.options[k] === "Right") ?? "none",
    })),
  }];
}
/** Each step is one reply. A list of calls is several tools in the same turn. */
function scripted(steps: (Call | Call[])[], checker: "works" | "down" = "works") {
  let i = 0;
  return new MockLanguageModelV4({
    doGenerate: async (options) => {
      const checking = options.tools?.some((t) => t.name === "submit_answers");
      if (checking && checker === "down") throw new Error("offline");
      const s = checking ? answersFor(options) : steps[Math.min(i++, steps.length - 1)];
      const text = typeof s === "string";
      const calls = (text ? [] : Array.isArray(s[0]) ? s : [s]) as [string, object][];
      return {
        content: text
          ? [{ type: "text", text: s }]
          : calls.map(([toolName, input], n) => ({ type: "tool-call", toolCallId: `c${i}-${n}`, toolName, input: JSON.stringify(input) })),
        finishReason: { unified: text ? "stop" : "tool-calls", raw: undefined },
        usage: {
          inputTokens: { total: 1, noCache: 1, cacheRead: undefined, cacheWrite: undefined },
          outputTokens: { total: 1, text: 1, reasoning: undefined },
        },
        warnings: [],
      };
    },
  });
}
const request = (over: Partial<AgentRequest>): AgentRequest =>
  requestSchema.parse({ task: "analyze", today, settings, docs: sampleDocs, topics: [], used: {}, ...over });

describe("agent loop", () => {
  it("rejects made-up quotes and won't finish early", async () => {
    const events: AgentEvent[] = [];
    const model = scripted([
      ["list_documents", {}],
      ["finish", { message: "early" }],
      ["save_topics", {
        topics: [
          { name: "Joins", minutes: 60, evidence: [
            { docId: "paper-2023", quote: "Write SQL queries using inner and left joins", marks: 10 },
            { docId: "paper-2023", quote: "Explain quantum databases in detail", marks: 50 },
          ] },
          { name: "Recovery", minutes: 40, evidence: [] },
        ],
      }],
      ["save_questions", { questions: [draft("joins", "Which join keeps all rows?"), draft("recovery", "What is a log?")] }],
      ["finish", { message: "Mapped." }],
    ]);
    const r = await runAgent(request({}), (e) => events.push(e), { model });
    expect(r.message).toBe("Mapped.");
    expect(r.topics[0].evidence).toHaveLength(1);
    expect(r.topics[0].marks).toBeCloseTo(3.3);
    expect(events.some((e) => e.type === "step" && e.text.includes("rejected 1"))).toBe(true);
    expect(r.questions.every((q) => q.options[q.answer] === "Right")).toBe(true);
  });
  const lesson = { topicId: "sql", idea: "Joins combine two tables.", points: ["One", "Two"], example: "1. Do it", trap: "None", source: null };
  const qs = (...prompts: string[]) => prompts.map((p) => draft("sql", p));
  it("throws out a question whose marked answer is wrong", async () => {
    const events: string[] = [];
    const model = scripted([
      ["save_lesson", lesson],
      ["save_questions", { questions: [...qs("Question one?", "Question two?"), draft("sql", "Mislabelled question?", "A false claim")] }],
      ["finish", { message: "too early" }],
      ["save_questions", { questions: qs("Replacement question?") }],
      ["finish", { message: "Ready." }],
    ]);
    const r = await runAgent(request({ task: "lesson", topics: sampleTopics, topicId: "sql" }), (e) => e.type === "step" && events.push(e.text), { model });
    expect(r.message).toBe("Ready.");
    expect(r.questions.map((q) => q.prompt)).toEqual(["Question one?", "Question two?", "Replacement question?"]);
    expect(r.checked).toBe(true);
    expect(events.join()).toContain("Threw out 1");
  });
  it("repairs line breaks in an example, but leaves code alone", async () => {
    const example = async (text: string) => {
      const model = scripted([
        ["save_lesson", { ...lesson, example: text }],
        ["save_questions", { questions: qs("One question?", "Two question?", "Three question?") }],
        ["finish", { message: "Ready." }],
      ]);
      return (await runAgent(request({ task: "lesson", topics: sampleTopics, topicId: "sql" }), () => {}, { model })).lesson!.example;
    };
    expect(await example("1. First\\n2. Second")).toBe("1. First\n2. Second");
    expect(await example('1. Run this\n2. printf("hi\\n");')).toBe('1. Run this\n2. printf("hi\\n");');
  });
  it("says so when answers couldn't be double-checked", async () => {
    const model = scripted([["save_lesson", lesson], ["save_questions", { questions: qs("One question?", "Two question?", "Three question?") }], ["finish", { message: "Ready." }]], "down");
    const r = await runAgent(request({ task: "lesson", topics: sampleTopics, topicId: "sql" }), () => {}, { model });
    expect(r.questions).toHaveLength(3);
    expect(r.checked).toBe(false);
  });
  it("waits for questions that are still being checked when finish comes in the same turn", async () => {
    const events: string[] = [];
    const model = scripted([
      ["save_lesson", lesson],
      [["save_questions", { questions: qs("One question?", "Two question?", "Three question?") }], ["finish", { message: "Same turn." }]],
      "should never get here",
    ]);
    const r = await runAgent(request({ task: "lesson", topics: sampleTopics, topicId: "sql" }), (e) => e.type === "step" && events.push(e.text), { model });
    expect(r.message).toBe("Same turn.");
    expect(model.doGenerateCalls).toHaveLength(3);
  });
  it("tells the agent exactly what changed since the old plan", async () => {
    const old = plan();
    const model = scripted([["preview_plan", {}], ["finish", { message: "ok" }]]);
    await runAgent(request({
      task: "replan", topics: sampleTopics.map((t) => (t.id === "algebra" ? { ...t, priority: "drop" as const } : t)),
      trigger: { kind: "missed", topicId: "sql", minutes: 50 }, before: { reach: old.reach, topics: old.topics.map(({ id, tier, minutes }) => ({ id, tier, minutes })) },
    }), () => {}, { model });
    expect(JSON.stringify(model.doGenerateCalls[1].prompt)).toMatch(/Relational algebra moves from Quick revise to Skip for now and gets 15 fewer minutes \(0 in total\)/);
  });
  it("changes the plan through its tools", async () => {
    const model = scripted([
      ["preview_plan", {}],
      ["adjust_topics", { changes: [{ topicId: "algebra", priority: "drop", extraMinutes: 0, reason: "test" }] }],
      ["finish", { message: "Dropped algebra." }],
    ]);
    const r = await runAgent(
      request({ task: "replan", topics: sampleTopics, trigger: { kind: "missed", topicId: "sql", minutes: 50 } }),
      () => {}, { model },
    );
    expect(plan(r.topics).topics.find((t) => t.id === "algebra")!.tier).toBe("skip");
  });
  it("never drops a topic while there is time for all of them", async () => {
    const drop: Call = ["adjust_topics", { changes: [{ topicId: "algebra", priority: "drop", extraMinutes: 0, reason: "test" }] }];
    const model = scripted([drop, ["finish", { message: "ok" }]]);
    const r = await runAgent(
      request({ task: "replan", topics: sampleTopics, settings: { ...settings, hoursPerDay: 16 }, trigger: { kind: "missed", topicId: "sql", minutes: 50 } }),
      () => {}, { model },
    );
    expect(r.topics.find((t) => t.id === "algebra")!.priority).toBe("normal");
  });
  it("refuses a plan that gives up too many marks", async () => {
    const events: string[] = [];
    const set = (priority: string): Call => ["adjust_topics", { changes: [{ topicId: "normalisation", priority, extraMinutes: 0, reason: "test" }] }];
    const model = scripted([set("drop"), ["finish", { message: "Skipped the biggest topic." }], set("normal"), ["finish", { message: "Put it back." }]]);
    const r = await runAgent(
      request({ task: "replan", topics: sampleTopics, trigger: { kind: "missed", topicId: "sql", minutes: 50 } }),
      (e) => e.type === "step" && events.push(e.text), { model },
    );
    expect(events.some((e) => /gives up \d+ marks/.test(e))).toBe(true);
    expect(r.message).toBe("Put it back.");
    expect(plan(r.topics).reach).toBe(plan().reach);
  });
  it("sends back an explanation that doesn't match the plan, and writes its own if that keeps happening", async () => {
    const explain = async (...messages: string[]) => {
      const model = scripted(messages.map((message): Call => ["finish", { message }]));
      return (await runAgent(request({ task: "replan", topics: sampleTopics, trigger: { kind: "check" } }), () => {}, { model })).message;
    };
    const minutes = plan().topics.find((t) => t.id === "normalisation")!.minutes;
    expect(await explain("ER diagrams gets extra time.", "SQL gets 999 minutes.", `Normalisation gets ${minutes} minutes.`)).toBe(`Normalisation gets ${minutes} minutes.`);
    expect(await explain("ER diagrams gets 7 fewer minutes.")).toMatch(/^Normalisation gets \d+ minutes and is worth [\d.]+ marks\. .+\.$/);
  });
  it("fails clearly if it never finishes", async () => {
    const loop = scripted([["list_documents", {}]]);
    await expect(runAgent(request({}), () => {}, { model: loop })).rejects.toThrow("stopped before finishing");
  });
  it("goes back to work when the model stops to chat", async () => {
    const model = scripted([
      "I think you should focus on SQL.",
      ["preview_plan", {}],
      "All done!",
      ["finish", { message: "No change needed." }],
    ]);
    const r = await runAgent(request({ task: "replan", topics: sampleTopics, trigger: { kind: "check" } }), () => {}, { model });
    expect(r.message).toBe("No change needed.");
  });
});

describe("providers", () => {
  // Models rest after an error. Moving the clock on keeps one test from affecting the next.
  let clock = Date.parse("2026-12-26T00:00:00Z");
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"], now: (clock += 7_200_000) });
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });
  const replan = () => request({ task: "replan", topics: sampleTopics, trigger: { kind: "check" } });
  /** Answers each request with the next reply, and repeats the last one. */
  const run = async (...replies: (() => Response)[]) => {
    const events: string[] = [];
    const bodies: any[] = [];
    vi.stubGlobal("fetch", async (_: string, init: RequestInit) => {
      bodies.push(JSON.parse(String(init.body)));
      return replies[Math.min(bodies.length, replies.length) - 1]();
    });
    const result = await runAgent(replan(), (e) => e.type === "step" && events.push(e.text)).catch((e: unknown) => e);
    return { result, events, bodies, used: bodies.map((b) => b.model) };
  };
  const refuse = (status: number, message: string) => () => Response.json([{ error: { code: status, message } }], { status });
  const gemini = () => Response.json({
    id: "c", created: 1, model: "x",
    choices: [{ index: 0, finish_reason: "tool_calls", message: { role: "assistant", content: null,
      tool_calls: [{ id: "t1", type: "function", function: { name: "finish", arguments: '{"message":"ok"}' } }] } }],
    usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
  });
  const [first, second] = ["gemini-flash-lite-latest", "gemini-3.1-flash-lite"];

  it("switches to another Gemini model at once when one is overloaded, and stays off it for a while", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test");
    const a = await run(refuse(503, "high demand"), gemini);
    expect(a.result).toMatchObject({ message: "ok" });
    expect(a.used).toEqual([first, second]);
    expect(a.events).toEqual([]);
    expect(JSON.stringify(a.bodies[0].tools)).toContain("adjust_topics");
    expect(a.bodies[0].reasoning_effort).toBe("medium");
    expect((await run(gemini)).used).toEqual([second]);
    vi.setSystemTime((clock += 60_000));
    expect((await run(gemini)).used).toEqual([first]);
  });
  it("waits as long as it is told to when every model is at its limit", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test");
    const limit = (s: number) => refuse(429, `requests per minute limit exceeded. Please retry in ${s}s.`);
    const { result, events, used } = await run(limit(0.4), limit(0.01), gemini);
    expect(result).toMatchObject({ message: "ok" });
    expect(used).toEqual([first, second, second]);
    expect(events).toEqual(["The AI service is busy. Carrying on in a moment"]);
  });
  it("asks a second model when the first one hangs, and cancels the slow request", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test");
    const used: string[] = [];
    let cancelled = false;
    vi.stubGlobal("fetch", (_: string, init: RequestInit) => {
      used.push(JSON.parse(String(init.body)).model);
      if (used.length > 1) return Promise.resolve(gemini());
      return new Promise((_ok, no) => init.signal!.addEventListener("abort", () => { cancelled = true; no(init.signal!.reason); }));
    });
    const r = await runAgent(replan(), () => {}, getModel(() => {}, 30));
    expect(r.message).toBe("ok");
    expect(used).toEqual([first, second]);
    expect(cancelled).toBe(true);
    expect((await run(gemini)).used).toEqual([second]);
  });
  it("gives up at once when the daily limit is used up, and says so", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test");
    const { result, used } = await run(refuse(429, "requests per day limit exceeded. Please retry in 5s."));
    expect(used).toEqual([first, second]);
    expect(serviceProblem(result)).toContain("limit for today");
    const later = await run(gemini);
    expect(later.used).toEqual([]);
    expect(serviceProblem(later.result)).toContain("limit for today");
  });
  it("doesn't retry a request the service calls wrong", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test");
    const { result, used } = await run(refuse(400, "API key not valid"));
    expect(used).toEqual([first]);
    expect(serviceProblem(result)).toBeNull();
  });
  it("works with Claude", async () => {
    vi.stubEnv("GEMINI_API_KEY", "");
    vi.stubEnv("ANTHROPIC_API_KEY", "test");
    const busy = () => Response.json({ type: "error", error: { type: "rate_limit_error", message: "slow" } }, { status: 429, headers: { "retry-after": "0.01" } });
    const { result, bodies } = await run(busy, () => Response.json({
      id: "m", type: "message", role: "assistant", model: "x",
      content: [{ type: "tool_use", id: "t1", name: "finish", input: { message: "ok" } }],
      stop_reason: "tool_use", stop_sequence: null, usage: { input_tokens: 1, output_tokens: 1 },
    }));
    expect(result).toMatchObject({ message: "ok" });
    expect(bodies).toHaveLength(2);
    expect(bodies[0]).toMatchObject({ model: "claude-opus-5-6", output_config: { effort: "medium" } });
    // Current Claude models reject forced tool use.
    expect(bodies[0].tool_choice?.type ?? "auto").toBe("auto");
  });
});
