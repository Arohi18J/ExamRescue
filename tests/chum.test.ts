import { MockLanguageModelV4 } from "ai/test";
import { describe, expect, it } from "vitest";
import { gaveUp, runChum } from "@/lib/chum";
import { chumSchema, MAX_EXPLAINS } from "@/lib/types";

const start = { belief: "(-5) × (-5) = -25", truth: "(-5) × (-5) = 25, because minus times minus is plus.", say: "(-5) × (-5) is -25, right?" };
const idea = { belief: start.belief, truth: start.truth };
const base = { subject: "CBSE Maths", chapter: "Quadratic equations", lang: "en" as const, key: ["x^2 + 5x + 6 = 0"], missed: [], avoid: [] };
const req = (...student: string[]) => chumSchema.parse({ ...base, idea: student.length ? idea : null, talk: student.map((s, i) => ({ chintu: `${start.say} ${i}`, student: s })) });
const clear = { reason: "two minuses", say: "So (-3) × (-4) = 12!", learned: "Minus times minus is plus." };
const stuck = { lesson: "minus", name: "Minus signs", say: "Let us look at it together.", teach: "How signs multiply" };
const more = { missing: "the reason", say: "But why is it plus? Both are minus!" };

function chum(calls: [string, object][], checks: object[] = []) {
  let i = 0;
  const model = new MockLanguageModelV4({
    doGenerate: async (o) => {
      const [toolName, input] = o.tools?.some((t) => t.name === "submit_check") ? ["submit_check", { working: "", ...(checks.shift() ?? { first: "false", second: "true" }) }] : calls[Math.min(i++, calls.length - 1)];
      return {
        content: [{ type: "tool-call", toolCallId: `c${i}-${checks.length}`, toolName, input: JSON.stringify(input) }],
        finishReason: { unified: "tool-calls", raw: undefined },
        usage: { inputTokens: { total: 1, noCache: 1, cacheRead: undefined, cacheWrite: undefined }, outputTokens: { total: 1, text: 1, reasoning: undefined } },
        warnings: [],
      };
    },
  });
  return { run: (r = req()) => runChum(r, () => {}, { model }), calls: () => i };
}

describe("Chintu, the confused classmate", () => {
  it("starts with a mistake, and only one that a second check finds false", async () => {
    expect(await chum([["open_with_mistake", start]]).run()).toMatchObject({ kind: "ask", say: start.say, idea });
    const c = chum([["open_with_mistake", start]], [{ first: "true", second: "true" }]);
    expect((await c.run()).kind).toBe("ask");
    expect(c.calls()).toBe(2);
  });
  it("can't end the talk before the student has explained", async () => {
    const c = chum([["understood", clear], ["study_together", stuck], ["ask_back", more], ["open_with_mistake", start]]);
    expect((await c.run()).kind).toBe("ask");
    expect(c.calls()).toBe(4);
  });
  it("asks back, gets it, or opens a lesson", async () => {
    expect(await chum([["ask_back", more]]).run(req("It is 25"))).toMatchObject({ kind: "ask", say: more.say, idea });
    expect(await chum([["understood", clear]]).run(req("Two minuses make a plus"))).toMatchObject({ kind: "clear" });
    expect(await chum([["study_together", stuck]]).run(req("I don’t know"))).toMatchObject({ kind: "lesson", basic: "minus" });
  });
  it("never accepts giving up as an explanation, or a false sum from Chintu", async () => {
    expect((await chum([["understood", clear], ["study_together", stuck]]).run(req("I don’t know. Help me."))).kind).toBe("lesson");
    const c = chum([["understood", { ...clear, say: "So (-3) × (-4) = -12!" }], ["understood", clear]]);
    expect((await c.run(req("Two minuses make a plus")))).toMatchObject({ kind: "clear", say: clear.say });
    expect(c.calls()).toBe(2);
    for (const s of ["idk", "I dont know", "मुझे नहीं पता", "no idea yaar"]) expect(gaveUp(s), s).toBe(true);
    for (const s of ["I know: two minuses make a plus", "Because it is a square"]) expect(gaveUp(s), s).toBe(false);
  });
  it("ends after the last explanation", async () => {
    const all = Array.from({ length: MAX_EXPLAINS }, () => "It is 25");
    expect((await chum([["ask_back", more], ["study_together", stuck]]).run(req(...all))).kind).toBe("lesson");
    expect(chumSchema.safeParse({ ...req(...all), talk: [...all, "x"].map((s) => ({ chintu: "a", student: s })) }).success).toBe(false);
  });
});
