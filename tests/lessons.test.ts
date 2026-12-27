import { createHash } from "node:crypto";
import { existsSync, statSync } from "node:fs";
import { MockLanguageModelV4 } from "ai/test";
import { describe, expect, it } from "vitest";
import { CHAPTERS, chapterQuiz, COURSES, courseCheck, courseSettings, courseTopics, forBoard, parseMath, plain, type Step } from "@/lib/course";
import { ART } from "@/lib/course/art";
import { sketch } from "@/lib/course/sketch";
import { calculate, falseSum } from "@/lib/course/sums";
import { ANSWERS, easyVoice } from "@/lib/course/answers";
import { PARTS } from "@/lib/course/parts";
import { DIAGRAMS } from "@/lib/course/diagrams";
import { HOW } from "@/lib/course/guide";
import { BASICS } from "@/lib/course/basics";
import times from "@/lib/course/voice.json";
import { buildPlan, secondRound } from "@/lib/planner";
import { boardProblems, oneSign, runTeacher } from "@/lib/teach";
import { questionSchema, teachSchema, type AgentEvent, type TeachRequest } from "@/lib/types";

const today = "2026-12-26";
const written = (s: Step) => ("write" in s ? [s.write] : s.kind === "ask" ? [s.prompt, ...s.options, s.why!] : s.kind === "exam" ? [s.prompt] : []);

/** The voice reads words. Digits, symbols and letters of another script would come out wrong. */
const devanagari = /^[\u0900-\u0965\u0970-\u097f ,.?!-]+$/;
const SPOKEN = { en: /^[A-Za-z ,.?!'{}-]+$/, hi: devanagari, mr: devanagari };

describe("Class 10 lessons", () => {
  it("adds up to the marks of each paper", () => {
    for (const c of COURSES) {
      const topics = courseTopics(c.id);
      expect(topics.reduce((s, t) => s + t.marks, 0), c.id).toBe(c.total);
      expect(courseCheck(c.id)).toHaveLength(6);
      expect(new Set(courseCheck(c.id).map((q) => q.topicId)).size).toBe(6);
    }
  });
  it.each(CHAPTERS.map((c) => [c.id, c] as const))("%s is complete and correct", (_, c) => {
    expect(c.steps[0].kind).toBe("title");
    const asks = c.steps.filter((s) => s.kind === "ask");
    expect(asks.length).toBeGreaterThan(0);
    for (const s of asks) {
      expect(s.why, s.prompt).toBeTruthy();
      expect(new Set(s.options).size).toBe(3);
    }
    // The lesson ends with one exam question, solved in full.
    const exam = c.steps.findIndex((s) => s.kind === "exam");
    expect(c.steps.length - exam - 1).toBe(c.answer.lines.length);
    expect(c.answer.lines.reduce((s, l) => s + l.marks, 0)).toBe(c.answer.marks);
    expect(c.key.length).toBeGreaterThanOrEqual(4);
    expect(c.quiz).toHaveLength(5);
    expect(chapterQuiz(c.id)).toHaveLength(4);
    c.quiz.forEach((q) => questionSchema.parse(q));
    for (const q of c.quiz) expect(new Set(q.options).size, q.prompt).toBe(4);
    for (const s of c.steps) {
      expect(s.say, s.say).toMatch(SPOKEN[c.lang]);
      if (s.kind === "draw") expect(ART[s.art], s.art).toBeTruthy();
    }
    const lines = [...c.steps.flatMap(written), ...c.key, ...c.answer.lines.map((l) => l.text), ...c.quiz.map((q) => q.why)];
    for (const l of lines) expect(falseSum(l), l).toBeNull();
  });
  it("has short lessons on the basics, with true sums and real chapters", () => {
    for (const b of BASICS) {
      for (const id of b.chapters) expect(CHAPTERS.some((c) => c.id === id), `${b.id}: ${id}`).toBeTruthy();
      expect(b.steps[0].kind).toBe("title");
      const last = b.steps.at(-1)!;
      expect(last.kind === "ask" && last.why && new Set(last.options).size, b.id).toBe(3);
      for (const s of b.steps) {
        expect(s.say, s.say).toMatch(SPOKEN[b.lang]);
        if (s.kind === "draw") expect(ART[s.art], s.art).toBeTruthy();
        for (const l of written(s)) expect(falseSum(l), l).toBeNull();
      }
    }
  });
  it("draws every figure inside the page, in pen strokes", () => {
    for (const [id, marks] of Object.entries(ART))
      for (const m of marks) {
        if (!("d" in m)) { expect(m.x >= 0 && m.x < 320 && m.y > 8 && m.y <= 200, `${id}: ${m.text}`).toBe(true); continue; }
        const strokes = sketch(m.d);
        expect(strokes.length).toBe(m.d.split(/(?=[Mm])/).length);
        expect(strokes.join(""), id).not.toMatch(/NaN|undefined/);
      }
  });
  it("has a recording of exactly these words for every chapter", () => {
    const known = times as unknown as Record<string, { text: string; at: [number, number][] }>;
    for (const c of CHAPTERS) {
      const v = known[c.id];
      expect(v?.text, `${c.id} needs recording again`).toBe(createHash("sha1").update(c.steps.map((s) => s.say).join("\n")).digest("hex").slice(0, 10));
      expect(v.at).toHaveLength(c.steps.length);
      v.at.forEach(([from, long], i) => {
        expect(long).toBeGreaterThan(0.4);
        if (i) expect(from).toBeGreaterThan(v.at[i - 1][0] + v.at[i - 1][1]);
      });
      const file = `public/voice/${c.id}.mp3`;
      expect(existsSync(file)).toBe(true);
      const [from, long] = v.at.at(-1)!;
      // 32 kbit per second.
      expect(statSync(file).size / 4000).toBeGreaterThan(from + long);
    }
    for (const id of ["replies", "replies-hi", "replies-mr"]) expect(known[id].at, id).toHaveLength(6);
  });
  it("has a recording of exactly these words for every answer, drawing and writing tip", () => {
    const known = times as unknown as Record<string, { text: string; at: [number, number][] }>;
    const said: [string, string[]][] = [
      ...CHAPTERS.map((c): [string, string[]] => [`exam-${c.id}`, ANSWERS.filter((a) => easyVoice(a).file === `exam-${c.id}`).map((a) => a.easy)]),
      ...[...new Set(ANSWERS.map((a) => easyVoice(a).file).filter((f) => f.startsWith("board-")))].map((f): [string, string[]] => [f, ANSWERS.filter((a) => easyVoice(a).file === f).map((a) => a.easy)]),
      ...[...new Set(PARTS.map((p) => p.chapter))].map((c): [string, string[]] => [`more-${c}`, PARTS.filter((p) => p.chapter === c).flatMap((p) => p.steps.map((s) => s.say))]),
      ...DIAGRAMS.map((d): [string, string[]] => [`pic-${d.id}`, [...d.parts.map((p) => p.say), d.draw]]),
      ["guide", HOW.map((h) => h.say)],
      ...BASICS.map((b): [string, string[]] => [`basic-${b.id}`, b.steps.map((s) => s.say)]),
    ];
    for (const [id, lines] of said) {
      expect(known[id]?.text, `${id} needs recording again`).toBe(createHash("sha1").update(lines.join("\n")).digest("hex").slice(0, 10));
      expect(known[id].at).toHaveLength(lines.length);
      const [from, long] = known[id].at.at(-1)!;
      // 32 kbit per second, and 24 for the newer ones, so that all of them together stay small.
      expect(statSync(`public/voice/${id}.mp3`).size / (/^(more|board)-/.test(id) ? 3000 : 4000)).toBeGreaterThan(from + long);
    }
  });
  it("plans whole sessions, never crumbs, and all of a course by the date asked for", () => {
    for (const c of COURSES)
      for (const [days, hours] of [["2027-01-02", 2], ["2027-01-09", 0.5], ["2026-12-29", 1], ["2026-12-29", 3]] as const) {
        const topics = courseTopics(c.id).map((t) => ({ ...t, mastery: 0.1 }));
        const p = buildPlan(topics, courseSettings(c, days, hours, 60), {}, today);
        expect(Math.min(...p.sessions.map((s) => s.minutes)), c.id).toBeGreaterThanOrEqual(15);
        expect(p.sessions.reduce((s, x) => s + x.minutes, 0)).toBe(p.topics.reduce((s, t) => s + t.minutes, 0));
        expect(p.sessions.reduce((s, x) => s + x.minutes, 0)).toBeLessThanOrEqual(p.minutesLeft);
      }
  });
  it("brings every chapter back as quick revision in a second round", () => {
    const done = courseTopics("ssc-algebra").map((t) => ({ ...t, done: true, mastery: 0.95 }));
    const p = buildPlan(secondRound(done), courseSettings(COURSES[2], "2027-01-02", 2, 60), {}, today);
    expect(p.topics.every((t) => t.tier === "revise")).toBe(true);
  });
});

describe("board maths", () => {
  it("reads fractions, roots, powers and brackets inside brackets", () => {
    expect(plain("x = [-b ± √{b^2 - 4ac}/2a]")).toBe("x = (-b ± √(b² - 4ac))/2a");
    expect(plain("det{3,2;1,4} = 10")).toBe("|3 2; 1 4| = 10");
    expect(plain("C_nH_{2n+2}")).toBe("C_nH_(2n+2)");
    expect(plain("1[1/2]H_2O")).toBe("1 1/2H₂O");
    expect(parseMath("(1, 2) and [closed]").every((n) => n.t === "text")).toBe(true);
  });
  it("turns ordinary AI text into board text", () => {
    expect(forBoard("- **Force** = m*a, so 2 * 3 = 6 is *correct*")).toBe("Force = m × a, so 2 × 3 = 6 is correct");
    expect(forBoard("T_half = 5")).toBe("T_{half} = 5");
  });
  it("works out sums and spots false ones", () => {
    expect(calculate("2 × (3 + 4)^2 ÷ 7")).toBe(14);
    expect(calculate("√(49) + -2")).toBe(5);
    expect(calculate("two + 2")).toBeNull();
    expect(falseSum("7 × 8 = 54")).toBe("7 × 8 = 54");
    expect(falseSum("[1/6] + [1/3] = [1/2]")).toBeNull();
    expect(falseSum("x = 3 , y = 4")).toBeNull();
  });
});

type Draft = Parameters<typeof boardProblems>[0];
const lesson = (over: Partial<Draft> = {}): Draft => ({
  title: "Sharing equally",
  steps: ["12 sweets, 4 friends", "12 ÷ 4 = 3"].map((write, i) => ({ write, say: "Think of twelve sweets.", important: i === 1 })),
  check: { prompt: "15 ÷ 5 = ?", right: "3", wrong: ["5", "10"], say: "Your turn." },
  ...over,
});
const ask = (over: Partial<TeachRequest> = {}) =>
  teachSchema.parse({ kind: "ask", subject: "CBSE Maths", chapter: "Real numbers", about: "What is division?", key: [], missed: [], lang: "en", ...over });
/** Plays the teacher's calls in order. The second check answers with whatever verdicts are given, then agrees. */
function teacher(calls: [string, object][], verdicts: (object | "down")[] = []) {
  let i = 0;
  let v = 0;
  const model = new MockLanguageModelV4({
    doGenerate: async (o) => {
      const checking = o.tools?.some((t) => t.name === "submit_review");
      const verdict = checking ? (verdicts[v++] ?? { mistakes: [], reason: "Fine.", answer: "B" }) : null;
      if (verdict === "down") throw new Error("offline");
      const [toolName, input] = verdict ? ["submit_review", verdict] : calls[Math.min(i++, calls.length - 1)];
      return {
        content: [{ type: "tool-call", toolCallId: `c${i}-${v}`, toolName, input: JSON.stringify(input) }],
        finishReason: { unified: "tool-calls", raw: undefined },
        usage: { inputTokens: { total: 1, noCache: 1, cacheRead: undefined, cacheWrite: undefined }, outputTokens: { total: 1, text: 1, reasoning: undefined } },
        warnings: [],
      };
    },
  });
  const events: AgentEvent[] = [];
  return { events, run: (req = ask()) => runTeacher(req, (e) => events.push(e), { model }), drafts: () => i };
}

describe("live teacher", () => {
  it("writes a lesson with a question at the end", async () => {
    const t = teacher([["calculate", { sums: ["12 ÷ 4"] }], ["write_board", lesson()]]);
    const r = await t.run();
    expect(r.steps.map((s) => s.kind)).toEqual(["title", "write", "box", "ask"]);
    expect(r.steps[0].say).toBe("");
    expect(r.checked).toBe(true);
  });
  it("never shows a wrong sum, a very long line or LaTeX", async () => {
    const step = (write: string) => ({ write, say: "Look.", important: false });
    const bad = lesson({ steps: [step("12 ÷ 4 = 4"), step("\\frac{1}{2}"), step("This line is far too long for anybody to write on one line of a small notebook page")] });
    expect(boardProblems(bad, "ask")).toHaveLength(3);
    const t = teacher([["write_board", bad], ["write_board", lesson()]]);
    const r = await t.run();
    expect(t.drafts()).toBe(2);
    expect(r.steps[2]).toMatchObject({ write: "12 ÷ 4 = 3" });
  });
  it("rewrites when a second check disagrees, and says so if the doubt stays", async () => {
    const no = { mistakes: ["Twelve is wrong."], reason: "", answer: "A" };
    const fixed = teacher([["write_board", lesson()]], [no]);
    expect((await fixed.run()).checked).toBe(true);
    expect(fixed.drafts()).toBe(2);
    const doubt = teacher([["write_board", lesson()]], [no, no, no]);
    expect((await doubt.run()).checked).toBe(false);
  });
  it("still teaches, but owns up, when the second check can't run", async () => {
    const t = teacher([["write_board", lesson()]], ["down"]);
    expect((await t.run()).checked).toBe(false);
  });
  it("removes a vowel sign typed twice", () => {
    expect(oneSign("रेटि\u093fनावर, लेन्स")).toBe("रेटिनावर, लेन्स");
  });
  it("gives up clearly if it never writes anything", async () => {
    await expect(teacher([["calculate", { sums: ["1 + 1"] }]]).run()).rejects.toThrow(/before writing/);
  });
});
