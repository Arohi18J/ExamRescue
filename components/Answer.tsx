import { chapter } from "@/lib/course";
import { AR_OPTIONS, blank, filled, type Answer } from "@/lib/course/answers";
import { allLines, linesScore } from "@/lib/course/mock";
import Figure from "./Figure";
import { HandText, M } from "./MathText";

export const KINDS: Record<Answer["kind"], string> = {
  short: "Short answer", long: "Long answer", reason: "Give reasons", differ: "Differences", draw: "Draw and label", activity: "Activity", ar: "Assertion and reason", case: "Case study", read: "Read and answer", write: "Writing", grammar: "Grammar",
};
/** The language a question is written in, for screen readers and for the voice. */
export const langOf = (a: Answer) => chapter(a.chapter)?.lang ?? "en";
const parts = (a: Answer) => a.kind === "case" || a.kind === "read";
export const markName = (n: number) => `${n} ${n === 1 ? "mark" : "marks"}`;

/** Everything the paper prints for a question, below its first line. */
export function Printed({ a }: { a: Answer }) {
  return (
    <div className="printed" lang={langOf(a)}>
      {a.passage && <div className={a.passage.split("\n").every((l) => l.length < 90) && a.passage.includes("\n") ? "passage poem" : "passage"}>{a.passage.split("\n").map((l) => <p key={l}><M>{l}</M></p>)}</div>}
      {parts(a) && <ol className={a.kind === "read" ? "asked own" : "asked"}>{a.parts.map((p, i) => <li key={i}><span><M>{p.question}</M></span><b>{markName(p.marks)}</b></li>)}</ol>}
      {a.kind === "activity" && <div className="boxes">{a.parts[0].lines.map((l, i) => <p key={i}><M>{blank(l.text)}</M></p>)}</div>}
      {a.reason && <><p className="ar"><b>Assertion:</b> <M>{a.question}</M></p><p className="ar"><b>Reason:</b> <M>{a.reason}</M></p></>}
    </div>
  );
}

/** The model answer in handwriting. With onTick, the student ticks the lines they wrote themselves. */
export function Lines({ a, ticks, notes, onTick }: { a: Answer; ticks: number[]; /** What the AI said about each line. */ notes?: string[]; onTick?: (ticks: number[]) => void }) {
  let n = -1;
  const total = allLines(a).length;
  const flip = (i: number) => onTick?.(ticks.includes(i) ? ticks.filter((x) => x !== i) : [...ticks, i]);
  return (
    <div className="lines" lang={langOf(a)}>
      {a.art && <Figure id={a.art} />}
      {a.heads && <p className="heads"><b>{a.heads[0]}</b><b>{a.heads[1]}</b></p>}
      {a.parts.map((p, k) => (
        <div key={k}>
          {p.question && <p className="asked-again"><M>{p.question}</M></p>}
          <ul>
            {p.lines.map((l) => {
              const i = ++n;
              const text = (
                <span className={l.right ? "two" : l.need ? "example" : undefined}>
                  {l.need && <strong className="need">{l.need}</strong>}
                  {l.text.split("\n").map((t, r) => <HandText key={r} seed={i * 9 + 4 + r}>{filled(t)}</HandText>)}
                  {l.right && <HandText seed={i * 9 + 5}>{l.right}</HandText>}
                  {notes?.[i] && <small>{notes[i]}</small>}
                </span>
              );
              return (
                <li key={i} className={ticks.includes(i) ? "on" : undefined}>
                  {onTick && l.marks > 0
                    ? <label><input type="checkbox" checked={ticks.includes(i)} onChange={() => flip(i)} />{text}<b aria-label={markName(l.marks)}>+{l.marks}</b></label>
                    : <div>{text}{l.marks > 0 && <b aria-label={markName(l.marks)}>+{l.marks}</b>}</div>}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      {onTick && (
        <p className="tally" aria-live="polite">
          <strong>{linesScore(a, ticks)} of {a.marks}</strong>
          {ticks.length < total ? (a.kind === "write" ? "The handwriting is only one example. Tick each point that your own writing has." : "Tick every line that is in your answer too.") : "Full marks!"}
        </p>
      )}
    </div>
  );
}

/** Four statements to choose from. Shows what was right once one is picked. */
export function Pick({ name, options, answer, pick, shown, onPick }: { name: string; options: string[]; answer: number; pick: number | undefined; shown: boolean; onPick: (n: number) => void }) {
  return (
    <div className="options small-options" role="radiogroup" aria-label={name}>
      {options.map((o, n) => {
        const state = !shown ? "" : n === answer ? "right" : n === pick ? "wrong" : "dim";
        return (
          <label key={n} className={`option ${state}`}>
            <input type="radio" name={name} checked={pick === n} disabled={shown} onChange={() => onPick(n)} />
            <span><M>{o}</M></span>
            {state === "right" && <span className="sr">Correct answer</span>}{state === "wrong" && <span className="sr">Your answer, incorrect</span>}
          </label>
        );
      })}
    </div>
  );
}
export const arAnswer = (a: Answer) => AR_OPTIONS.indexOf(a.parts[0].lines[0].text);
