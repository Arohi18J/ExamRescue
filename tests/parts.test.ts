import { describe, expect, it } from "vitest";
import { CHAPTERS } from "@/lib/course";
import { ART } from "@/lib/course/art";
import { chapterParts, PARTS } from "@/lib/course/parts";
import { falseSum } from "@/lib/course/sums";

describe("the rest of each chapter", () => {
  it("covers every Maths and Science chapter, for both boards", () => {
    for (const c of CHAPTERS.filter((c) => c.lang === "en" && !c.id.startsWith("en-")))
      for (const course of Object.keys(c.marks)) {
        const parts = chapterParts(c.id, course.startsWith("cbse") ? "cbse" : "ssc");
        expect(parts.length, `${c.id} ${course}`).toBeGreaterThanOrEqual(2);
      }
    expect(new Set(PARTS.map((p) => p.id)).size).toBe(PARTS.length);
  });
  it.each(PARTS.map((p) => [`${p.id}: ${p.name}`, p] as const))("%s", (_, p) => {
    expect(CHAPTERS.some((c) => c.id === p.chapter)).toBe(true);
    expect(p.steps.length).toBeGreaterThanOrEqual(7);
    const asks = p.steps.filter((s) => s.kind === "ask");
    expect(asks).toHaveLength(1);
    expect(asks[0].why).toBeTruthy();
    expect(new Set(asks[0].options).size).toBe(3);
    for (const s of p.steps) {
      expect(s.say, s.say).toMatch(/^[A-Za-z ,.?!'{}-]+$/);
      if (s.kind === "draw") expect(ART[s.art], s.art).toBeTruthy();
      const lines = "write" in s ? [s.write] : s.kind === "ask" ? [s.prompt, ...s.options, s.why!] : [];
      for (const l of lines) expect(falseSum(l), l).toBeNull();
    }
  });
});
