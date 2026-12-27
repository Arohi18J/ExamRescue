import { chapter, course, courseTopics } from "./index";
import { AR_OPTIONS, chapterAnswers, type Answer, type Kind } from "./answers";
import { paceOf } from "./guide";

/**
 * Full practice papers, put together from our own questions in the shape of the board's paper.
 * The shapes come from the 2026-27 CBSE sample papers and recent Maharashtra papers.
 * Those of the three languages come from online descriptions of recent papers.
 */
export type Choice = { type: "choice"; id: string; chapter: string; marks: 1; prompt: string; reason?: string; options: string[]; answer: number; why: string };
export type Written = { type: "written"; id: string; chapter: string; marks: number; a: Answer };
export type Item = Choice | Written;
/** One question number. Two items mean the student may choose. */
export type Slot = { no: string; items: Item[] };
export type Section = { title: string; how: string; marks: number; /** How many of the slots count. */ count: number; slots: Slot[] };
export type Paper = { course: string; number: number; minutes: number; total: number; sections: Section[] };

type Want = {
  title: string;
  how: string;
  kinds: (Kind | "mcq")[];
  marks: number;
  /** Questions printed. */
  give: number;
  /** Questions that count, if fewer. */
  count?: number;
  /** How many of them come with a second question to choose from. */
  or?: number;
  chapters?: string[];
};

const BIO = ["life-processes", "control", "reproduction", "heredity", "environment"];
const CHEM = ["reactions", "acids", "metals", "carbon"];
const PHYSICS = ["mirrors", "refraction", "lenses", "human-eye", "electricity", "magnetic"];
const pick = "Choose the right answer.";
const ar = "Assertion and reason. Choose the right statement.";
const words: Kind[] = ["short", "differ", "draw"];

const cbseScience = (part: string, chapters: string[], n: { mcq: number; ar: number; two: number; three: number }): Want[] => [
  { title: part, how: pick, kinds: ["mcq"], marks: 1, give: n.mcq, chapters },
  { title: part, how: ar, kinds: ["ar"], marks: 1, give: n.ar, chapters },
  { title: part, how: "Short answers.", kinds: words, marks: 2, give: n.two, chapters },
  { title: part, how: "Short answers.", kinds: words, marks: 3, give: n.three, or: 1, chapters },
  { title: part, how: "Case study.", kinds: ["case"], marks: 4, give: 1, chapters },
  { title: part, how: "Long answer.", kinds: ["long"], marks: 5, give: 1, or: 1, chapters },
];
const sscMaths: Want[] = [
  { title: "Q. 1 (A)", how: pick, kinds: ["mcq"], marks: 1, give: 4 },
  { title: "Q. 1 (B)", how: "Solve all.", kinds: ["short"], marks: 1, give: 4 },
  { title: "Q. 2 (A)", how: "Complete any two activities.", kinds: ["activity"], marks: 2, give: 3, count: 2 },
  { title: "Q. 2 (B)", how: "Solve any four.", kinds: ["short"], marks: 2, give: 5, count: 4 },
  { title: "Q. 3 (A)", how: "Complete any one activity.", kinds: ["activity"], marks: 3, give: 2, count: 1 },
  { title: "Q. 3 (B)", how: "Solve any two.", kinds: ["short"], marks: 3, give: 4, count: 2 },
  { title: "Q. 4", how: "Solve any two.", kinds: ["long"], marks: 4, give: 3, count: 2 },
  { title: "Q. 5", how: "Solve any one.", kinds: ["short"], marks: 3, give: 2, count: 1 },
];
const sscScience: Want[] = [
  { title: "Q. 1 (A)", how: pick, kinds: ["mcq"], marks: 1, give: 5 },
  { title: "Q. 1 (B)", how: "Answer all.", kinds: ["short"], marks: 1, give: 5 },
  { title: "Q. 2 (A)", how: "Give scientific reasons. Any two.", kinds: ["reason"], marks: 2, give: 3, count: 2 },
  { title: "Q. 2 (B)", how: "Answer any three.", kinds: ["short", "differ"], marks: 2, give: 5, count: 3 },
  { title: "Q. 3", how: "Answer any five.", kinds: words, marks: 3, give: 8, count: 5 },
  { title: "Q. 4", how: "Answer any one.", kinds: ["long"], marks: 5, give: 2, count: 1 },
];
/** Rows for a language paper. Each part of the paper has its own chapter, so nothing is left to chance. */
const part = (chapter: string, title: string, how: string, kind: Kind, marks: number, give = 1, count = give): Want =>
  ({ title, how, kinds: [kind], marks, give, count, chapters: [chapter] });
const english: Want[] = [
  part("en-words", "Q. 1", "Do as directed. Any five.", "grammar", 2, 8, 5),
  part("en-reading", "Q. 2", "Read the passages and do the activities.", "read", 10, 2),
  part("en-poem", "Q. 3 (A)", "Read the poem and do the activities.", "read", 5),
  part("en-poem", "Q. 3 (B)", "Appreciation of a poem.", "write", 5),
  part("en-unseen", "Q. 4 (A)", "Read the unseen passage and do the activities.", "read", 10),
  part("en-unseen", "Q. 4 (B)", "Summary writing.", "write", 5),
  part("en-letter", "Q. 5 (A)", "Letter writing. Any one.", "write", 5, 2, 1),
  part("en-speech", "Q. 5 (B)", "Dialogue or speech. Any one.", "write", 5, 2, 1),
  part("en-info", "Q. 6 (A)", "Information transfer. Any one.", "write", 5, 2, 1),
  part("en-news", "Q. 6 (B)", "News report or expansion of an idea. Any one.", "write", 5, 2, 1),
  part("en-story", "Q. 7", "Story or experience. Any one.", "write", 5, 2, 1),
];
const hindi: Want[] = [
  part("hi-gadya", "विभाग 1: गद्य", "पठित परिच्छेद। दोनों हल कीजिए।", "read", 8, 2),
  part("hi-gadya", "विभाग 1: गद्य", "अपठित परिच्छेद।", "read", 4),
  part("hi-padya", "विभाग 2: पद्य", "दोनों पद्यांश हल कीजिए।", "read", 6, 2),
  part("hi-purak", "विभाग 3: पूरक पठन", "एक गद्य और एक पद्य। दोनों हल कीजिए।", "read", 4, 2),
  part("hi-shabd", "विभाग 4: भाषा अध्ययन", "सूचना के अनुसार कृतियाँ कीजिए।", "grammar", 1, 8),
  part("hi-vakya", "विभाग 4: भाषा अध्ययन", "सूचना के अनुसार कृतियाँ कीजिए।", "grammar", 2, 3),
  part("hi-patra", "विभाग 5: रचना", "पत्र लेखन। कोई एक।", "write", 5, 2, 1),
  part("hi-prashna", "विभाग 5: रचना", "प्रश्न निर्मिति।", "read", 4),
  part("hi-kahani", "विभाग 5: रचना", "कहानी या वृत्तांत। कोई एक।", "write", 5, 2, 1),
  part("hi-vigyapan", "विभाग 5: रचना", "विज्ञापन लेखन।", "write", 5),
  part("hi-nibandh", "विभाग 5: रचना", "निबंध लेखन। कोई एक।", "write", 7, 2, 1),
];
const marathi: Want[] = [
  part("mr-gadya", "विभाग 1: गद्य", "पठित उतारे. दोन्ही सोडवा.", "read", 7, 2),
  part("mr-gadya", "विभाग 1: गद्य", "अपठित उतारा.", "read", 4),
  part("mr-padya", "विभाग 2: पद्य", "कविता वाचून कृती करा.", "read", 8),
  part("mr-padya", "विभाग 2: पद्य", "कवितेची माहिती आणि रसग्रहण. दोन्ही लिहा.", "write", 4, 2),
  part("mr-sthul", "विभाग 3: स्थूलवाचन", "कोणतेही दोन.", "write", 3, 3, 2),
  part("mr-vyakaran", "विभाग 4: भाषाभ्यास", "व्याकरण घटक.", "grammar", 2, 4),
  part("mr-bhasha", "विभाग 4: भाषाभ्यास", "शब्दसंपत्ती.", "grammar", 1, 4),
  part("mr-bhasha", "विभाग 4: भाषाभ्यास", "लेखननियम आणि विरामचिन्हे.", "grammar", 2, 2),
  part("mr-patra", "विभाग 5: उपयोजित लेखन", "पत्रलेखन. कोणतेही एक.", "write", 6, 2, 1),
  { title: "विभाग 5: उपयोजित लेखन", how: "जाहिरात, बातमी, कथा. कोणतेही दोन.", kinds: ["write"], marks: 5, give: 3, count: 2, chapters: ["mr-jahirat", "mr-batmi"] },
  part("mr-nibandh", "विभाग 5: उपयोजित लेखन", "निबंधलेखन. कोणतेही एक.", "write", 8, 2, 1),
];
/** papers is 1 where we have written enough questions for one paper only. */
const SHAPES: Record<string, { minutes: number; wants: Want[]; papers?: number }> = {
  "cbse-maths": { minutes: 180, wants: [
    { title: "Section A", how: pick, kinds: ["mcq"], marks: 1, give: 18 },
    { title: "Section A", how: ar, kinds: ["ar"], marks: 1, give: 2 },
    { title: "Section B", how: "Very short answers.", kinds: ["short"], marks: 2, give: 5, or: 2 },
    { title: "Section C", how: "Short answers.", kinds: ["short"], marks: 3, give: 6, or: 2 },
    { title: "Section D", how: "Long answers.", kinds: ["long"], marks: 5, give: 4, or: 2 },
    { title: "Section E", how: "Case studies.", kinds: ["case"], marks: 4, give: 3 },
  ] },
  "cbse-science": { minutes: 180, wants: [
    ...cbseScience("Section A, Biology", BIO, { mcq: 7, ar: 2, two: 3, three: 2 }),
    ...cbseScience("Section B, Chemistry", CHEM, { mcq: 7, ar: 1, two: 1, three: 2 }),
    ...cbseScience("Section C, Physics", PHYSICS, { mcq: 2, ar: 1, two: 2, three: 3 }),
  ] },
  "ssc-algebra": { minutes: 120, wants: sscMaths },
  "ssc-geometry": { minutes: 120, wants: sscMaths },
  "ssc-science1": { minutes: 120, wants: sscScience },
  "ssc-science2": { minutes: 120, wants: sscScience },
  "ssc-english": { minutes: 180, wants: english, papers: 1 },
  "ssc-hindi": { minutes: 180, wants: hindi, papers: 1 },
  "ssc-marathi": { minutes: 180, wants: marathi, papers: 1 },
};

/** The exam question solved at the end of a chapter's lesson, in the same form as the others. */
export const lessonAnswer = (id: string): Answer => {
  const { marks, question, lines } = chapter(id)!.answer;
  return { id: `${id}-0`, chapter: id, kind: "short", marks, board: null, question, parts: [{ marks, question: "", lines }], easy: "" };
};
/** Everything a student can practise writing in a chapter, from the fewest marks to the most. */
export const toWrite = (id: string, courseId: string) =>
  [lessonAnswer(id), ...chapterAnswers(id, course(courseId)!.board)].sort((a, b) => a.marks - b.marks);

const asItem = (a: Answer): Item =>
  a.kind === "ar"
    ? { type: "choice", id: a.id, chapter: a.chapter, marks: 1, prompt: a.question, reason: a.reason, options: AR_OPTIONS, answer: AR_OPTIONS.indexOf(a.parts[0].lines[0].text), why: a.easy.replace(/[{}]/g, "") }
    : { type: "written", id: a.id, chapter: a.chapter, marks: a.marks, a };

const PAPERS = 2;
const made = new Map<string, Paper[]>();
/** The papers of a course, usually two. No question comes twice, and each chapter gets about its usual share of marks. */
export function papers(courseId: string): Paper[] {
  const ready = made.get(courseId);
  if (ready) return ready;
  const shape = SHAPES[courseId];
  const topics = courseTopics(courseId);
  const order = topics.map((t) => t.id);
  const used = new Set<string>();
  const pool = (w: Want): Item[] =>
    (w.chapters ?? order).flatMap((id): Item[] =>
      w.kinds.includes("mcq")
        ? chapter(id)!.quiz.map((q, i) => ({ type: "choice", id: `${id}-q${i}`, chapter: id, marks: 1, prompt: q.prompt, options: q.options, answer: q.answer, why: q.why }))
        : toWrite(id, courseId).filter((a) => a.marks === w.marks && w.kinds.includes(a.kind)).map(asItem));
  const out = Array.from({ length: shape.papers ?? PAPERS }, (_, n): Paper => {
    const total = shape.wants.reduce((s, w) => s + w.marks * (w.count ?? w.give), 0);
    const printed = shape.wants.reduce((s, w) => s + w.marks * w.give, 0);
    const share = topics.reduce((s, t) => s + t.marks, 0);
    /** Marks each chapter should still get in this paper. */
    const due = new Map(topics.map((t) => [t.id, (t.marks / share) * printed]));
    const take = (from: Item[], here: string[], same?: string): Item => {
      const free = from.filter((x) => !used.has(x.id));
      const times = (id: string) => here.filter((c) => c === id).length;
      const best = free.sort((a, b) =>
        Number(b.chapter === same) - Number(a.chapter === same) || times(a.chapter) - times(b.chapter) || due.get(b.chapter)! - due.get(a.chapter)! || order.indexOf(a.chapter) - order.indexOf(b.chapter))[0];
      if (!best) throw new Error(`Not enough questions for paper ${n + 1} of ${courseId}`);
      used.add(best.id);
      return best;
    };
    // The questions with the most marks are the fewest, so they choose their chapters first.
    const filled = new Map<Want, Item[][]>();
    for (const w of [...shape.wants].sort((a, b) => b.marks - a.marks)) {
      const from = pool(w);
      const here: string[] = [];
      const slots = Array.from({ length: w.give }, () => {
        const item = take(from, here);
        here.push(item.chapter);
        due.set(item.chapter, due.get(item.chapter)! - w.marks);
        return [item];
      });
      for (let i = 0; i < (w.or ?? 0); i++) {
        const slot = slots[slots.length - 1 - i];
        slot.push(take(from, [], slot[0].chapter));
      }
      filled.set(w, slots.sort((a, b) => order.indexOf(a[0].chapter) - order.indexOf(b[0].chapter)));
    }
    let no = 0;
    const cbse = course(courseId)!.board === "cbse";
    return {
      course: courseId, number: n + 1, minutes: shape.minutes, total,
      sections: shape.wants.map((w) => ({
        title: w.title, how: w.how, marks: w.marks, count: w.count ?? w.give,
        slots: filled.get(w)!.map((items, i) => ({ no: cbse ? String(++no) : String(i + 1), items })),
      })),
    };
  });
  made.set(courseId, out);
  return out;
}

/** The rows of the "know your paper" table. */
export const shapeOf = (courseId: string) => {
  const pace = paceOf(course(courseId)!);
  return {
    minutes: SHAPES[courseId].minutes,
    rows: SHAPES[courseId].wants.map((w) => {
      const marks = w.marks * (w.count ?? w.give);
      return { title: w.title, how: w.how, give: w.give, count: w.count ?? w.give, each: w.marks, marks, minutes: Math.max(1, Math.round(marks * pace)) };
    }),
  };
};

/** What the student did: options picked, and lines of written answers ticked, by question. */
export type Sheet = { picks: Record<string, number>; ticks: Record<string, number[]> };
export const allLines = (a: Answer) => a.parts.flatMap((p) => p.lines);
/** What the AI marker needs to know about a question. A language task also says what earns each mark, because the student's words will differ. */
export const toMark = (a: Answer) => ({
  question: [a.passage, a.question, a.reason, ...a.parts.map((p) => p.question)].filter(Boolean).join("\n"),
  ...(["read", "write", "grammar"].includes(a.kind) && { language: true }),
  lines: allLines(a).map((l) => ({
    text: l.need ? `${l.need}. For example: ${l.text}` : l.right ? `${a.heads![0]}: ${l.text} / ${a.heads![1]}: ${l.right}` : l.text,
    marks: l.marks,
  })),
});
const round = (n: number) => Math.round(n * 100) / 100;
export const linesScore = (a: Answer, ticks: number[] = []) => round(allLines(a).reduce((s, l, i) => s + (ticks.includes(i) ? l.marks : 0), 0));
export const itemScore = (x: Item, s: Sheet) => (x.type === "choice" ? Number(s.picks[x.id] === x.answer) : linesScore(x.a, s.ticks[x.id]));

export type Score = { got: number; total: number; sections: { title: string; got: number; of: number }[]; chapters: { id: string; got: number; of: number }[] };
/** Adds up a paper the way the board does: where any two of three are asked, the best two count. */
export function scorePaper(p: Paper, s: Sheet): Score {
  const chapters = new Map<string, { id: string; got: number; of: number }>();
  const sections: Score["sections"] = [];
  for (const x of p.sections) {
    const counted = x.slots
      .map((slot) => slot.items.map((item) => ({ item, got: itemScore(item, s) })).reduce((a, b) => (b.got > a.got ? b : a)))
      .sort((a, b) => b.got - a.got)
      .slice(0, x.count);
    const last = sections.at(-1);
    const row = last?.title === x.title ? last : { title: x.title, got: 0, of: 0 };
    if (row !== last) sections.push(row);
    for (const { item, got } of counted) {
      const c = chapters.get(item.chapter) ?? { id: item.chapter, got: 0, of: 0 };
      chapters.set(item.chapter, { ...c, got: round(c.got + got), of: c.of + x.marks });
      row.got = round(row.got + got);
      row.of += x.marks;
    }
  }
  return {
    got: round(sections.reduce((n, x) => n + x.got, 0)), total: p.total, sections,
    chapters: [...chapters.values()].sort((a, b) => a.got / a.of - b.got / b.of || b.of - a.of),
  };
}
