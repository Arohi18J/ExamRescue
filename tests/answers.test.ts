import { describe, expect, it } from "vitest";
import { CHAPTERS, COURSES, courseTopics, plain } from "@/lib/course";
import { ANSWERS, blank, chapterAnswers, filled } from "@/lib/course/answers";
import { ART } from "@/lib/course/art";
import { DIAGRAMS } from "@/lib/course/diagrams";
import { sketch } from "@/lib/course/sketch";
import { falseSum } from "@/lib/course/sums";

/** Chapters of the English, Hindi and Marathi papers. */
const LANGUAGE = new Set(COURSES.filter((c) => c.language).flatMap((c) => courseTopics(c.id).map((t) => t.id)));

/** A fraction has one line, so [N/2 - cf/f] would break at the wrong place. It must be [[N/2] - cf/f]. */
const twoLines = (s: string) => {
  const open: number[] = [];
  for (const c of s) {
    if ("[({".includes(c)) open.push(0);
    else if ("])}".includes(c)) { if (open.pop()! > 1) return true; }
    else if (c === "/" && open.length) open[open.length - 1]++;
  }
  return false;
};

/** {a} is only for the letter. At the start of a sentence the ordinary word is far more likely. */
const letterAsWord = (say: string) => /(?:^|[.!?] )\{a\} (?!matches)[a-z]/.test(say);

describe("exam answers", () => {
  it.each(ANSWERS.map((a) => [a.id, a] as const))("%s has marks that add up, true sums and an explanation", (_, a) => {
    expect(CHAPTERS.some((c) => c.id === a.chapter)).toBe(true);
    expect(a.parts.reduce((s, p) => s + p.marks, 0)).toBe(a.marks);
    for (const p of a.parts) {
      expect(p.lines.reduce((s, l) => s + l.marks, 0), p.question).toBe(p.marks);
      for (const l of p.lines) {
        expect(Boolean(l.right), l.text).toBe(Boolean(a.heads));
        for (const t of [l.text, l.right ?? ""]) {
          expect(falseSum(filled(t)), t).toBeNull();
          expect(twoLines(t), t).toBe(false);
          expect(plain(filled(t)), t).not.toMatch(/[<*]|undefined/);
        }
      }
    }
    expect(a.easy.length).toBeGreaterThan(20);
    if (a.art) expect(ART[a.art], a.art).toBeTruthy();
    if (a.kind === "case" || a.kind === "read") expect(a.passage).toBeTruthy();
    // In a piece of writing, every mark says what it is for, and shows an example.
    for (const p of a.parts) for (const l of p.lines) expect(Boolean(l.need), l.text).toBe(a.kind === "write");
    if (a.kind === "ar") expect(a.reason).toBeTruthy();
    if (a.kind === "activity") expect(a.parts[0].lines.some((l) => blank(l.text).includes("▢"))).toBe(true);
    // What the teacher says is read aloud, so it has no signs in it.
    expect(letterAsWord(a.easy), a.easy).toBe(false);
    expect(a.easy.replace(/\{a\}/g, ""), a.easy).not.toMatch(/[=×÷√^_|<>[\]{}₹°]/);
  });
  it("covers every type of question in every chapter", () => {
    for (const c of CHAPTERS.filter((x) => !LANGUAGE.has(x.id)))
      for (const board of ["cbse", "ssc"] as const) {
        if (!Object.keys(c.marks).some((k) => k.startsWith(board))) continue;
        const marks = new Set(chapterAnswers(c.id, board).map((a) => a.marks));
        expect(marks.has(1) && marks.has(2) && marks.has(3), `${c.id} ${board}`).toBe(true);
        expect(marks.has(4) || marks.has(5) || board === "ssc", `${c.id} ${board} long answer`).toBe(true);
      }
  });
});

describe("language papers", () => {
  const all = ANSWERS.filter((a) => LANGUAGE.has(a.chapter));
  it("have something to write in every chapter, in kinds that fit a language", () => {
    for (const id of LANGUAGE) expect(all.some((a) => a.chapter === id), id).toBe(true);
    expect([...new Set(all.map((a) => a.kind))].sort()).toEqual(["grammar", "read", "write"]);
  });
  it("only ask about words that are in the passage", () => {
    // Each answer to "which word in the poem means this" has to be there.
    const poem = all.find((a) => a.chapter === "hi-padya" && a.passage!.includes("घन घमंड"))!;
    for (const w of ["नभ", "दामिनि", "जलद", "गिरि"]) expect(poem.passage).toContain(w);
  });
  it("use no real name or number in letters and advertisements", () => {
    for (const a of all) for (const n of JSON.stringify(a).match(/\d{5} \d{5}/g) ?? []) expect(n).toBe("00000 00000");
  });
});

describe("diagrams", () => {
  it.each(DIAGRAMS.map((d) => [d.id, d] as const))("%s is drawn and explained", (_, d) => {
    expect(ART[d.id]).toBeTruthy();
    const labels = ART[d.id].flatMap((m) => ("text" in m ? [m.text] : []));
    for (const p of d.parts) {
      expect(p.say).toBeTruthy();
      expect(letterAsWord(p.say), p.say).toBe(false);
      expect(labels, p.label).toContain(p.label);
    }
    for (const id of d.chapters) expect(CHAPTERS.some((c) => c.id === id), id).toBe(true);
    for (const m of ART[d.id]) if ("d" in m) expect(sketch(m.d).join("")).not.toContain("NaN");
  });
  it("explains every drawing", () => {
    expect(Object.keys(ART).filter((id) => !DIAGRAMS.some((d) => d.id === id))).toEqual([]);
  });
});

it("has no fraction with two lines in the lessons either", () => {
  for (const c of CHAPTERS)
    for (const t of [...c.key, ...c.steps.flatMap((s) => ("write" in s ? [s.write] : "options" in s ? [s.prompt, ...s.options, s.why ?? ""] : [])), ...c.quiz.flatMap((q) => [q.prompt, ...q.options, q.why])])
      expect(twoLines(t), t).toBe(false);
});
