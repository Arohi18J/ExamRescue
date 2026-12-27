import { describe, expect, it } from "vitest";
import { COURSES, courseTopics } from "@/lib/course";
import { ANSWERS } from "@/lib/course/answers";
import { howTo } from "@/lib/course/guide";
import { allLines, itemScore, papers, scorePaper, shapeOf, type Sheet } from "@/lib/course/mock";

const full = (p: ReturnType<typeof papers>[number]): Sheet => {
  const s: Sheet = { picks: {}, ticks: {} };
  for (const x of p.sections) for (const slot of x.slots) for (const i of slot.items)
    if (i.type === "choice") s.picks[i.id] = i.answer;
    else s.ticks[i.id] = allLines(i.a).map((_, n) => n);
  return s;
};

describe.each(COURSES.map((c) => [c.id, c] as const))("practice papers for %s", (id, c) => {
  const both = papers(id);
  it("have the board's total and time", () => {
    for (const p of both) {
      expect(p.total).toBe(c.total);
      expect(p.minutes).toBe(c.total === 80 ? 180 : 120);
      expect(scorePaper(p, full(p)).got).toBe(c.total);
      expect(scorePaper(p, { picks: {}, ticks: {} }).got).toBe(0);
    }
    const spent = shapeOf(id).rows.reduce((s, r) => s + r.minutes, 0);
    expect(spent).toBeLessThanOrEqual(both[0].minutes);
    expect(spent).toBeGreaterThan(both[0].minutes * 0.8);
  });
  it("never repeat a question, and leave no chapter out", () => {
    const ids = both.flatMap((p) => p.sections.flatMap((x) => x.slots.flatMap((s) => s.items.map((i) => i.id))));
    expect(new Set(ids).size).toBe(ids.length);
    for (const p of both) {
      const seen = new Set(p.sections.flatMap((x) => x.slots.flatMap((s) => s.items.map((i) => i.chapter))));
      expect(courseTopics(id).filter((t) => !seen.has(t.id)).map((t) => t.id)).toEqual([]);
    }
  });
  it("have as many questions as the board's paper", () => {
    if (c.board === "cbse") expect(both[0].sections.reduce((s, x) => s + x.slots.length, 0)).toBe(id === "cbse-maths" ? 38 : 39);
  });
  it("only offer choices worth the same marks", () => {
    for (const p of both) for (const x of p.sections) for (const s of x.slots) for (const i of s.items) expect(i.marks).toBe(x.marks);
  });
});

it("counts the best answers when only some are asked", () => {
  const p = papers("ssc-algebra")[0];
  const x = p.sections.find((s) => s.how.startsWith("Solve any four"))!;
  const s: Sheet = { picks: {}, ticks: {} };
  x.slots.forEach((slot, n) => { const i = slot.items[0]; if (i.type === "written") s.ticks[i.id] = allLines(i.a).map((_, k) => k).slice(0, n === 0 ? 0 : undefined); });
  expect(x.slots.map((slot) => itemScore(slot.items[0], s))).toEqual([0, 2, 2, 2, 2]);
  expect(scorePaper(p, s).got).toBe(8);
});

it("has advice for every question", () => {
  for (const a of ANSWERS) expect(howTo(a), a.id).toBeTruthy();
  const by = (id: string) => howTo(ANSWERS.find((a) => a.id === id)!).id;
  expect(by("coordinate-3")).toBe("sum");
  expect(by("coordinate-6")).toBe("prove");
});
