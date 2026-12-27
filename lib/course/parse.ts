import type { Question } from "../types";

/**
 * Lessons are written as plain text so that a teacher can edit them without touching code.
 *
 *   == id | Name | minutes to learn it from zero | hi or mr, if it is taught in Hindi or Marathi
 *   cbse-maths 6; ssc-algebra 8          marks in each course
 *   more: Topic; Topic                   extra topics the AI teacher can cover ("more ssc:" for one board)
 *   what is written | what is said       one step on the board
 *   # heading   ! boxed   @drawing   ? question > right > wrong > wrong
 *   = why the answer is right            goes under a question, with nothing to say
 *   -- key                               lines to learn by heart
 *   -- answer 3 | question | what is said         an exam question, solved at the end of the lesson
 *   1 | line of the answer | what is said         one line of it, with its marks
 *   -- quiz
 *
 * In what is said, {a} is the letter, so the voice doesn't read it as the word "a".
 *
 * Maths on the board: x^2  a_1  x^{n-1}  [top/bottom]  √{…}  det{a,b;c,d}  *important*
 */
/** What the student reads as a caption. */
export const caption = (say: string) => say.replace(/[{}]/g, "");

export type Board = "cbse" | "ssc";
/** The languages the teacher can speak and write. */
export type Lang = "en" | "hi" | "mr";
export type Step =
  | { kind: "write" | "title" | "box"; write: string; say: string; marks?: number }
  | { kind: "draw"; art: string; say: string }
  | { kind: "ask"; prompt: string; options: string[]; why?: string; say: string }
  | { kind: "exam"; prompt: string; marks: number; say: string };
export type Chapter = {
  id: string;
  name: string;
  minutes: number;
  lang: Lang;
  marks: Record<string, number>;
  more: { text: string; board: Board | null }[];
  steps: Step[];
  key: string[];
  answer: { marks: number; question: string; lines: { marks: number; text: string }[] };
  /** The first question goes in the quick check. The rest are practice. */
  quiz: Question[];
};

/** Moves the right answer to a steady but varied place. */
export function place(right: string, wrong: string[], seed: string) {
  const at = [...seed].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % (wrong.length + 1);
  return { options: [...wrong.slice(0, at), right, ...wrong.slice(at)], answer: at };
}

export function parseStep(line: string): Step {
  const cut = line.lastIndexOf(" | ");
  const write = line.slice(0, cut).trim();
  const say = line.slice(cut + 3).trim();
  if (cut < 0 || !say) throw new Error(`Nothing to say in: ${line}`);
  if (write.startsWith("@")) return { kind: "draw", art: write.slice(1), say };
  if (write.startsWith("?")) {
    const [prompt, ...options] = write.slice(1).split(" > ").map((s) => s.trim());
    return { kind: "ask", prompt, options, say };
  }
  if (write.startsWith("# ")) return { kind: "title", write: write.slice(2), say };
  if (write.startsWith("! ")) return { kind: "box", write: write.slice(2), say };
  return { kind: "write", write, say };
}

export function parseChapters(source: string): Chapter[] {
  return source
    .split(/^== /m)
    .slice(1)
    .map((block) => {
      const [head, marksLine, ...rest] = block.split("\n").map((l) => l.trim()).filter(Boolean);
      const [id, name, minutes, lang] = head.split(" | ");
      const chapter: Chapter = {
        id, name, minutes: Number(minutes), lang: (lang as Lang) ?? "en",
        marks: Object.fromEntries(marksLine.split("; ").map((m) => { const [k, v] = m.split(" "); return [k, Number(v)]; })),
        more: [], steps: [], key: [], answer: { marks: 0, question: "", lines: [] }, quiz: [],
      };
      let part: "steps" | "key" | "answer" | "quiz" = "steps";
      let q: { prompt: string; right: string; wrong: string[] } | null = null;
      for (const line of rest) {
        const more = line.match(/^more(?: (cbse|ssc))?: (.+)$/);
        const answer = line.match(/^-- answer (\d+) \| (.+) \| (.+)$/);
        if (more) chapter.more.push(...more[2].split("; ").map((text) => ({ text, board: (more[1] as Board) ?? null })));
        else if (line === "-- key") part = "key";
        else if (line === "-- quiz") part = "quiz";
        else if (answer) {
          part = "answer";
          chapter.answer = { marks: Number(answer[1]), question: answer[2], lines: [] };
          chapter.steps.push({ kind: "exam", prompt: answer[2], marks: Number(answer[1]), say: answer[3] });
        } else if (part === "steps") {
          const last = chapter.steps.at(-1);
          if (last?.kind === "ask" && line.startsWith("= ") && !line.includes(" | ")) last.why = line.slice(2);
          else chapter.steps.push(parseStep(line));
        }
        else if (part === "key") chapter.key.push(line);
        else if (part === "answer") {
          const [marks, text, say] = line.split(" | ");
          if (!say) throw new Error(`Nothing to say in: ${line}`);
          chapter.answer.lines.push({ marks: Number(marks), text });
          chapter.steps.push({ kind: "write", write: text, say, marks: Number(marks) });
        } else if (line.startsWith("Q: ")) q = { prompt: line.slice(3), right: "", wrong: [] };
        else if (line.startsWith("+ ")) q!.right = line.slice(2);
        else if (line.startsWith("- ")) q!.wrong.push(line.slice(2));
        else if (line.startsWith("= ")) chapter.quiz.push({ topicId: id, prompt: q!.prompt, ...place(q!.right, q!.wrong, q!.prompt), why: line.slice(2) });
        else throw new Error(`Can't read this line in ${id}: ${line}`);
      }
      return chapter;
    });
}
