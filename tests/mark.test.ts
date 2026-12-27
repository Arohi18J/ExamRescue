import { describe, expect, it } from "vitest";
import { applyMock, ruleReplan } from "@/lib/planner";
import { courseTopics } from "@/lib/course";
import { ANSWERS } from "@/lib/course/answers";
import { toMark } from "@/lib/course/mock";
import { realSlip } from "@/lib/mark";
import { markSchema } from "@/lib/types";

const topic = { ...courseTopics("cbse-maths")[0], mastery: 0.5 };

describe("a practice paper changes the plan", () => {
  it("moves the estimate towards the score, more so with more marks", () => {
    expect(applyMock(topic, 0, 5).mastery!).toBeLessThan(applyMock(topic, 0, 1).mastery!);
    expect(applyMock(topic, 5, 5).mastery!).toBeGreaterThan(0.7);
    expect(applyMock(topic, 0, 0)).toBe(topic);
  });
  it("opens a finished chapter again after a bad result", () => {
    expect(applyMock({ ...topic, done: true }, 1, 5).done).toBe(false);
    expect(applyMock({ ...topic, done: true }, 0, 1).done).toBe(true);
    expect(applyMock(topic, 4, 5).done).toBe(true);
  });
  it("gives the three weakest chapters extra time", () => {
    const all = courseTopics("cbse-maths");
    const weak = all.slice(0, 5).map((t) => t.id);
    const out = ruleReplan(all, { kind: "mock", score: 20, total: 80, weak });
    expect(out.filter((t) => t.priority === "boost").map((t) => t.id)).toEqual(weak.slice(0, 3));
  });
});

it("refuses an empty answer and files that aren't photos", () => {
  const ok = { subject: "Maths", question: "2 + 2?", lines: [{ text: "4", marks: 1 }], answer: "4" };
  expect(markSchema.safeParse(ok).success).toBe(true);
  expect(markSchema.safeParse({ ...ok, answer: " " }).success).toBe(false);
  expect(markSchema.safeParse({ ...ok, photo: "data:text/html;base64,AAAA" }).success).toBe(false);
  expect(markSchema.safeParse({ ...ok, answer: "", photo: "data:image/jpeg;base64,AAAA" }).success).toBe(true);
});

it("can send every written answer to the marker", () => {
  for (const a of ANSWERS) {
    const r = markSchema.safeParse({ subject: "Practice", answer: "My answer", ...toMark(a) });
    expect(r.success, `${a.id}: ${r.error?.message}`).toBe(true);
    expect(r.data!.lines.reduce((s, l) => s + l.marks, 0), a.id).toBe(a.marks);
  }
});

it("tells the marker when many answers can be right, and what earns each mark", () => {
  const letter = toMark(ANSWERS.find((a) => a.chapter === "en-letter")!);
  expect(letter.language).toBe(true);
  expect(letter.lines[0].text).toMatch(/^Address, date.*For example: /);
  expect(toMark(ANSWERS.find((a) => a.chapter === "electricity")!).language).toBeUndefined();
});

it("shows a language mistake only when the student really wrote it", () => {
  const letter = "महोदय, हमारे नगर में पानी बहुत कम आती है।";
  expect(realSlip("पानी बहुत कम आती है", "पानी बहुत कम आता है", letter)).toEqual({ wrong: "पानी बहुत कम आती है", right: "पानी बहुत कम आता है" });
  expect(realSlip("दही खट्टी है", "दही खट्टा है", letter)).toBeUndefined();
  expect(realSlip("पानी बहुत कम", "पानी बहुत कम", letter)).toBeUndefined();
  expect(realSlip("", "", letter)).toBeUndefined();
  expect(realSlip("how are you.", "How are you?", "Hi Ravi, how are you. I am fine")).toEqual({ wrong: "how are you.", right: "How are you?" });
});
