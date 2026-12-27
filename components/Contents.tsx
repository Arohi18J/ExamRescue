import type { CSSProperties } from "react";
import { plain } from "@/lib/course";
import type { Part } from "@/lib/course/parts";
import { chapterVoice, type Voice } from "@/lib/voice";
import { Icon } from "./art";
import type { Material } from "./Chapter";

const voices = new Map<string, Voice | null>();
/** The recording of one part: its own lines out of the recording of all the parts of the chapter. Always the same object, so the board doesn't load it twice. */
export function partVoice(p: Part): Voice | null {
  if (!voices.has(p.id)) {
    const all = chapterVoice(`more-${p.chapter}`);
    voices.set(p.id, all && { src: all.src, at: all.at.slice(p.line, p.line + p.steps.length) });
  }
  return voices.get(p.id)!;
}
const long = (v: Voice | null, steps: number) => Math.max(1, Math.round((v ? v.at.at(-1)![0] + v.at.at(-1)![1] - v.at[0][0] : steps * 6) / 60));
export const partMinutes = (p: Part) => long(partVoice(p), p.steps.length);

/** Everything the chapter teaches, in order, with what is already done. */
export default function Contents({ data, at, seen, onOpen }: { data: Material; at: number; seen: string[]; onOpen: (n: number) => void }) {
  const rows = [
    { id: data.id, name: "The main idea", min: long(data.voice, data.steps.length) },
    ...data.parts.map((p) => ({ id: p.id, name: plain(p.name), min: partMinutes(p) })),
  ];
  const done = rows.filter((r) => seen.includes(r.id)).length;
  return (
    <section className="wrap contents" aria-label="The full chapter">
      <div className="contents-top">
        <h2>The full chapter</h2>
        <p>{done ? `${done} of ${rows.length} lessons done` : `${rows.length} short lessons`}, about {rows.reduce((s, r) => s + r.min, 0)} minutes in all</p>
      </div>
      <i className="bar" aria-hidden="true" style={{ "--done": done / rows.length } as CSSProperties} />
      <ol>
        {rows.map((r, i) => (
          <li key={r.id}>
            <button aria-current={at === i ? "true" : undefined} className={seen.includes(r.id) ? "seen" : undefined} onClick={() => onOpen(i)}>
              <b>{seen.includes(r.id) ? <><Icon name="check" /><span className="sr">Done. </span></> : i + 1}</b>
              <span>{r.name}</span>
              <small>{at === i ? "On the board" : `${r.min} min`}</small>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
