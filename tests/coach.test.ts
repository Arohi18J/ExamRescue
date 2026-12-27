import { MockLanguageModelV4 } from "ai/test";
import { describe, expect, it } from "vitest";
import { gapProblem, probeProblems, runCoach } from "@/lib/coach";
import { COURSES, courseSettings, courseTopics } from "@/lib/course";
import { buildPlan, passPath } from "@/lib/planner";
import { coachSchema, type CoachRequest } from "@/lib/types";

const probe = (over = {}) => ({ guess: "signs", idea: "minus" as const, prompt: "(-3) × (-4) = ?", why: "(-3) × (-4) = 12", right: "12", wrong: ["-12", "-7"], ...over });
const gap = { lesson: "minus", name: "Plus and minus signs", message: "The minus signs trip you up.", teach: "How signs multiply" };
const seen = (prompt: string, idea = "minus", picked = "-12") => ({ idea, prompt, picked, right: "12" });
const req = (history: CoachRequest["history"] = []) => coachSchema.parse({
  subject: "CBSE Maths", chapter: "Quadratic equations", chapterId: "quadratic",
  missed: [{ question: "Roots of x^2 - 7x + 12 = 0", picked: "-3, -4", right: "3, 4" }], history,
});

/** Plays the coach's calls in order. The second check gives the listed answers, then agrees. */
function coach(calls: [string, object][], answers: string[] = []) {
  let i = 0;
  const model = new MockLanguageModelV4({
    doGenerate: async (o) => {
      const checking = o.tools?.some((t) => t.name === "submit_answer");
      const [toolName, input] = checking ? ["submit_answer", { working: "", answer: answers.shift() ?? "B" }] : calls[Math.min(i++, calls.length - 1)];
      return {
        content: [{ type: "tool-call", toolCallId: `c${i}-${answers.length}`, toolName, input: JSON.stringify(input) }],
        finishReason: { unified: "tool-calls", raw: undefined },
        usage: { inputTokens: { total: 1, noCache: 1, cacheRead: undefined, cacheWrite: undefined }, outputTokens: { total: 1, text: 1, reasoning: undefined } },
        warnings: [],
      };
    },
  });
  return { run: (r = req()) => runCoach(r, () => {}, { model }), calls: () => i };
}

describe("finding what blocks a student", () => {
  it("asks a small question, with the right answer kept in code", async () => {
    const r = await coach([["ask_student", probe()]]).run();
    expect(r.kind === "ask" && r.question.options[r.question.answer]).toBe("12");
  });
  it("tests its guess before it names a gap", async () => {
    const c = coach([["name_gap", gap], ["ask_student", probe()]]);
    expect((await c.run()).kind).toBe("ask");
    expect(c.calls()).toBe(2);
    expect(await coach([["name_gap", gap]]).run(req([seen("(-3) × (-4) = ?")]))).toMatchObject({ kind: "gap", basic: "minus" });
  });
  it("sends back wrong sums, repeats and questions a second check can't confirm", async () => {
    expect(probeProblems(probe({ why: "(-3) × (-4) = -12" }), req())).toHaveLength(1);
    expect(probeProblems(probe({ right: "-12", wrong: ["12", "-7"] }), req())).toHaveLength(1);
    expect(probeProblems(probe(), req([seen("(-3) × (-4) = ?", "other")]))).toHaveLength(1);
    expect(probeProblems(probe(), req())).toEqual([]);
    const c = coach([["ask_student", probe()]], ["A"]);
    expect((await c.run()).kind).toBe("ask");
    expect(c.calls()).toBe(2);
  });
  it("only names a gap that the student's own answers support", () => {
    const history = [seen("3x = 12, x = ?", "solve-x", "12"), seen("(-3) × (-4) = ?")];
    expect(gapProblem("minus", req(history))).toBeNull();
    expect(gapProblem("none", req(history))).toBeNull();
    expect(gapProblem("solve-x", req(history))).toMatch(/must be one of these/);
    expect(gapProblem("solve-x", req(history.slice(0, 1)))).toMatch(/isn't the gap/);
  });
  it("treats -12 and 12 as different answers", () => {
    expect(gapProblem("minus", req([seen("(-3) × (-4) = ?", "minus", "-12")]))).toBeNull();
    expect(gapProblem("minus", req([seen("(-3) × (-4) = ?", "minus", "−12")]))).toBeNull();
    expect(gapProblem("minus", req([seen("(-3) × (-4) = ?", "minus", "12")]))).toMatch(/correctly/);
  });
  it("asks no trick questions, and none about an idea already known to be missing", () => {
    expect(probeProblems(probe({ prompt: "What is the value of -3^2?" }), req())[0]).toMatch(/trick/);
    expect(probeProblems(probe({ wrong: ["-12", "I am not sure"] }), req())).toHaveLength(1);
    expect(probeProblems(probe({ prompt: "(-2) × (-6) = ?" }), req([seen("(-3) × (-4) = ?")]))[0]).toMatch(/already shown/);
  });
  it("stops asking after three questions", async () => {
    const c = coach([["ask_student", probe()], ["name_gap", { ...gap, lesson: "none" }]]);
    expect(await c.run(req(["1 + 1", "2 + 2", "3 + 3"].map((q) => seen(q))))).toMatchObject({ kind: "gap", basic: null });
    expect(coachSchema.safeParse({ ...req(), history: ["a", "b", "c", "d"].map((q) => seen(q)) }).success).toBe(false);
  });
});

it("shows the shortest start of the plan that reaches the pass line", () => {
  for (const c of COURSES) {
    const topics = courseTopics(c.id).map((t) => ({ ...t, mastery: 0.1 }));
    const plan = buildPlan(topics, courseSettings(c, "2027-01-09", 2, 45), {}, "2026-12-26");
    const path = passPath(plan, c.total * 0.33)!;
    const after = (ids: string[]) => plan.topics.reduce((s, t) => s + (ids.includes(t.id) ? t.reach : t.now), 0);
    expect(after(path.chapters), c.id).toBeGreaterThanOrEqual(c.total * 0.33);
    expect(after(path.chapters.slice(0, -1))).toBeLessThan(c.total * 0.33);
    expect(passPath(plan, c.total)).toBeNull();
    expect(passPath(plan, 1)).toEqual({ chapters: [], minutes: 0 });
  }
});
