import { describe, expect, it } from "vitest";
import { ANSWERS, chapterAnswers, easyVoice, mostAsked, yearsAsked } from "@/lib/course/answers";
import { CHAPTERS } from "@/lib/course";
import evidence from "./evidence.json";

/** For every CBSE year shown in the app: the names of up to three papers where the question was found. */
const found = evidence as Record<string, Record<string, string[]>>;

describe("past board questions", () => {
  it("shows no CBSE year without a paper that had the question", () => {
    for (const a of ANSWERS) expect(yearsAsked(a, "cbse").map(String), a.id).toEqual(Object.keys(found[a.id] ?? {}));
    for (const id of Object.keys(found)) expect(ANSWERS.some((a) => a.id === id), id).toBe(true);
  });
  it("shows only years in which the board held an exam, and only boards the question is for", () => {
    for (const a of ANSWERS) {
      const [ssc, cbse] = [yearsAsked(a, "ssc"), yearsAsked(a, "cbse")];
      for (const list of [ssc, cbse]) expect([...new Set(list)].sort(), a.id).toEqual(list);
      expect(ssc.every((y) => y >= 2019 && y <= 2026), a.id).toBe(true);
      expect(cbse.every((y) => y >= 2018 && y <= 2026 && y !== 2021), a.id).toBe(true);
      if (a.board === "ssc") expect(cbse, a.id).toEqual([]);
      if (a.board === "cbse") expect(ssc, a.id).toEqual([]);
    }
  });
  it("has every id once, and finds the right line in the recording", () => {
    expect(new Set(ANSWERS.map((a) => a.id)).size).toBe(ANSWERS.length);
    for (const a of ANSWERS) {
      const { file, line } = easyVoice(a);
      expect(ANSWERS.filter((x) => easyVoice(x).file === file)[line].id).toBe(a.id);
    }
  });
  it("puts the questions of the most years first, in every maths and science chapter", () => {
    for (const c of CHAPTERS.filter((x) => x.lang === "en" && !x.id.startsWith("en-")))
      for (const board of ["cbse", "ssc"] as const) {
        if (!Object.keys(c.marks).some((k) => k.startsWith(board))) continue;
        const n = mostAsked(chapterAnswers(c.id, board), board).map((a) => yearsAsked(a, board).length);
        expect(n.length, `${c.id} ${board}`).toBeGreaterThan(1);
        expect(n).toEqual([...n].sort((a, b) => b - a));
      }
  });
});
