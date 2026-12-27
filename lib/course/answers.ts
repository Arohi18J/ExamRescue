import type { Board } from "./parse";
import maths from "./answersMaths";
import physChem from "./answersPhysChem";
import bio from "./answersBio";
import boardMaths from "./board/maths";
import boardPhysChem from "./board/physchem";
import boardBio from "./board/bio";
import { answers as english } from "./english";
import { answers as hindi } from "./hindi";
import { answers as marathi } from "./marathi";

/**
 * Exam questions with full answers. Plain text, so a teacher can edit them without touching code.
 *
 *   == chapter id
 *   -- marks kind board | question | extra     board is optional: cbse or ssc. extra is @drawing, or the two headings of a table: A > B
 *   ^ ssc 2019, 2020; cbse 2024               years in which the board asked this, or a question very like it
 *   marks | line of the answer                 in a table: left > right. In an activity <x> is a box to fill in.
 *   > passage                                  the story of a case study, or a passage or poem to read. Each line is a new paragraph.
 *   & marks | question                         one part of a case study
 *   marks | what gives the mark > example      in a piece of writing. // starts a new line in the example.
 *   ~ what the teacher says to explain it             in easy words. {a} is the letter.
 *   ! where marks are lost
 *
 * An assertion and reason question has the two sentences as "assertion > reason", and one line with the letter of the answer.
 */
export type Kind = "short" | "long" | "reason" | "differ" | "draw" | "activity" | "ar" | "case" | "read" | "write" | "grammar";
/** In a piece of writing, text is only an example, and need says what gives the mark. */
export type Line = { marks: number; text: string; right?: string; need?: string };
export type Part = { marks: number; question: string; lines: Line[] };
export type Answer = {
  id: string;
  chapter: string;
  kind: Kind;
  marks: number;
  board: Board | null;
  question: string;
  /** Assertion and reason only. */
  reason?: string;
  art?: string;
  heads?: [string, string];
  passage?: string;
  /** One part for a normal question, several for a case study or a passage. */
  parts: Part[];
  easy: string;
  trap?: string;
  /** The years in which each board asked this, or a question very like it. */
  asked?: Partial<Record<Board, number[]>>;
};

export const AR_OPTIONS = [
  "Both are true, and the reason explains the assertion.",
  "Both are true, but the reason does not explain the assertion.",
  "The assertion is true, but the reason is false.",
  "The assertion is false, but the reason is true.",
];

const split = (line: string) => line.split(" | ").map((s) => s.trim());

/** mark goes between the chapter and the number in every id, so two files can hold questions of one chapter. */
export function parseAnswers(source: string, mark = ""): Answer[] {
  const out: Answer[] = [];
  let chapter = "";
  let n = 0;
  for (const line of source.split("\n").map((l) => l.trim()).filter(Boolean)) {
    const head = line.match(/^-- ([\d.]+) (\w+)(?: (cbse|ssc))? \| (.+)$/);
    const now = out.at(-1)!;
    if (line.startsWith("== ")) { chapter = line.slice(3); n = 0; }
    else if (head) {
      const [question, extra] = split(head[4]);
      const kind = head[2] as Kind;
      const [first, reason] = kind === "ar" ? question.split(" > ") : [question];
      out.push({
        id: `${chapter}-${mark}${++n}`, chapter, kind, marks: Number(head[1]), board: (head[3] as Board) ?? null, question: first, reason,
        ...(extra?.startsWith("@") ? { art: extra.slice(1) } : extra ? { heads: extra.split(" > ") as [string, string] } : {}),
        parts: kind === "case" || kind === "read" ? [] : [{ marks: Number(head[1]), question: "", lines: [] }], easy: "",
      });
    } else if (now.kind === "ar" && /^[A-D]$/.test(line)) now.parts[0].lines.push({ marks: 1, text: AR_OPTIONS["ABCD".indexOf(line)] });
    else if (line.startsWith("^ ")) now.asked = Object.fromEntries(line.slice(2).split("; ").map((x) => [x.slice(0, x.indexOf(" ")), x.slice(x.indexOf(" ") + 1).split(", ").map(Number)]));
    else if (line.startsWith("> ")) now.passage = now.passage ? `${now.passage}\n${line.slice(2)}` : line.slice(2);
    else if (line.startsWith("& ")) { const [marks, question] = split(line.slice(2)); now.parts.push({ marks: Number(marks), question, lines: [] }); }
    else if (line.startsWith("~ ")) now.easy = line.slice(2);
    else if (line.startsWith("! ")) now.trap = line.slice(2);
    else {
      const m = line.match(/^([\d.]+) \| (.+)$/);
      if (!m) throw new Error(`Can't read this line in ${chapter}: ${line}`);
      const cut = m[2].indexOf(" > ");
      if (now.kind === "write") {
        if (cut < 0) throw new Error(`No example in ${chapter}: ${line}`);
        now.parts.at(-1)!.lines.push({ marks: Number(m[1]), need: m[2].slice(0, cut), text: m[2].slice(cut + 3).replaceAll(" // ", "\n") });
        continue;
      }
      const [text, right] = now.heads ? m[2].split(" > ") : [m[2]];
      now.parts.at(-1)!.lines.push({ marks: Number(m[1]), text, ...(right ? { right } : {}) });
    }
  }
  return out;
}

/** Questions written for this app, and after them the ones written from past papers, whose ids have a b. */
export const ANSWERS: Answer[] = [
  ...[maths, physChem, bio, english, hindi, marathi].flatMap((s) => parseAnswers(s)),
  ...[boardMaths, boardPhysChem, boardBio].flatMap((s) => parseAnswers(s, "b")),
];
/** Where the easy explanation of a question is recorded: the file, and which line of it. */
export const easyVoice = (a: Pick<Answer, "id" | "chapter">) => {
  const [, b, n] = a.id.match(/-(b?)(\d+)$/)!;
  return { file: `${b ? "board" : "exam"}-${a.chapter}`, line: Number(n) - 1 };
};
/** The years this board asked it, the newest last. */
export const yearsAsked = (a: Answer, board: Board) => a.asked?.[board] ?? [];
/** The questions this board has asked, those of the most years first. */
export const mostAsked = (list: Answer[], board: Board) =>
  list.filter((a) => yearsAsked(a, board).length).sort((a, b) => yearsAsked(b, board).length - yearsAsked(a, board).length || yearsAsked(b, board).at(-1)! - yearsAsked(a, board).at(-1)! || a.marks - b.marks);
/** The questions of a chapter that can come in this board's paper, from the fewest marks to the most. */
export const chapterAnswers = (id: string, board: Board) =>
  ANSWERS.filter((a) => a.chapter === id && (!a.board || a.board === board)).sort((a, b) => a.marks - b.marks);

const box = /<([^<>]+)>/g;
/** An activity with its boxes empty, and with them filled in red. */
export const blank = (s: string) => s.replace(box, "▢");
export const filled = (s: string) => s.replace(box, "*$1*");
