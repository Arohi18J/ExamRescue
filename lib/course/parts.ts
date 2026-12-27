import algebra from "./parts/algebra";
import bio from "./parts/bio";
import geometry from "./parts/geometry";
import physchem from "./parts/physchem";
import { parseStep, type Board, type Step } from "./parse";

/**
 * The first lesson of a chapter teaches the main idea in under two minutes. These short lessons teach the rest of it, one topic at a time.
 *   == chapter id
 *   # Name of the part | what is said       starts a part ("#ssc" or "#cbse" if only that board needs it)
 * Every other line is a step on the board, in the format explained in parse.ts.
 */
export type Part = {
  id: string;
  chapter: string;
  name: string;
  board: Board | null;
  steps: Step[];
  /** Where its first line is in the recording of the chapter, which holds all the parts. */
  line: number;
};

export function parseParts(source: string): Part[] {
  return source.split(/^== /m).slice(1).flatMap((block) => {
    const [chapter, ...lines] = block.split("\n").map((l) => l.trim()).filter(Boolean);
    const parts: Part[] = [];
    let line = 0;
    for (const text of lines) {
      const head = text.match(/^#(ssc|cbse)? (.+)$/);
      const last = parts.at(-1)?.steps.at(-1);
      if (head) {
        const title = parseStep(`# ${head[2]}`);
        parts.push({ id: `${chapter}-p${parts.length + 1}`, chapter, name: "write" in title ? title.write : "", board: (head[1] as Board) ?? null, steps: [title], line });
      } else if (last?.kind === "ask" && !last.why && text.startsWith("= ") && !text.includes(" | ")) {
        last.why = text.slice(2);
        continue;
      } else parts.at(-1)!.steps.push(parseStep(text));
      line++;
    }
    return parts;
  });
}

export const PARTS = [algebra, geometry, physchem, bio].flatMap(parseParts);

/** The parts of a chapter that this board's paper needs, in the order to learn them. */
export const chapterParts = (chapter: string, board: Board) => PARTS.filter((p) => p.chapter === chapter && (!p.board || p.board === board));
