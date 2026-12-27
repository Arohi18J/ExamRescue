"use client";
import { useRef, useState } from "react";
import { caption, plain } from "@/lib/course";
import { AR_OPTIONS, easyVoice, type Answer } from "@/lib/course/answers";
import { HOW, howTo } from "@/lib/course/guide";
import { allLines, linesScore } from "@/lib/course/mock";
import type { MarkResult } from "@/lib/types";
import { chapterVoice } from "@/lib/voice";
import { useSay } from "@/lib/useSay";
import { arAnswer, KINDS, langOf, Lines, Pick, Printed } from "./Answer";
import { Icon } from "./art";
import Check from "./Check";
import Listen from "./Listen";
import { M } from "./MathText";
import Teacher from "./Teacher";

function One({ a, direct, subject, ai, onDone, onHelp, onNext }: { a: Answer; direct: boolean; subject: string; ai: boolean; onDone: (marks: number) => void; onHelp: (() => void) | null; onNext: (() => void) | null }) {
  const [shown, setShown] = useState(direct);
  const [checking, setChecking] = useState(false);
  const [ticks, setTicks] = useState<number[]>([]);
  const [marked, setMarked] = useState<MarkResult | null>(null);
  const [pick, setPick] = useState<number>();
  const { now, say, stop } = useSay();
  const answer = useRef<HTMLDivElement>(null);
  const how = howTo(a);
  const voice = easyVoice(a);
  const ar = a.kind === "ar";
  const tick = (t: number[]) => { setTicks(t); onDone(linesScore(a, t)); };
  const tips = (
    <div className="howto">
      <h3>How to write it</h3>
      <ol>{how.steps.map((s) => <li key={s}>{s}</li>)}</ol>
      <Listen on={now?.id === "how"} label="Tell me more" onStart={() => say("how", [how.say], chapterVoice("guide"), HOW.indexOf(how))} onStop={stop} />
    </div>
  );
  const open = () => { stop(); setChecking(false); setShown(true); requestAnimationFrame(() => answer.current?.focus({ preventScroll: true })); };
  return (
    <div className="open">
      <Printed a={a} />
      {!shown && tips}
      {ar && <Pick name={a.id} options={AR_OPTIONS} answer={arAnswer(a)} pick={pick} shown={shown} onPick={setPick} />}
      {checking && !shown && <Check a={a} subject={subject} onMarked={(r) => { setMarked(r); tick(r.lines.flatMap((l, i) => (l.got ? [i] : []))); open(); }} />}
      {!shown && (
        <div className="row">
          {ar
            ? <button className="btn primary" disabled={pick === undefined} onClick={() => { onDone(Number(pick === arAnswer(a))); open(); }}>Check answer</button>
            : <button className={checking ? "btn plain" : "btn primary"} onClick={open}>Show the answer</button>}
          {ai && !ar && !checking && <button className="btn plain" onClick={() => setChecking(true)}><Icon name="camera" /> Check mine first</button>}
        </div>
      )}
      {shown && (
        <div ref={answer} tabIndex={-1} className="shown">
          {marked && <div className={`note ${linesScore(a, ticks) ? "good" : "warn"}`}><p><strong>{linesScore(a, ticks)} of {a.marks}.</strong> {marked.good} {marked.fix}</p>
            {marked.slip && <p className="slip">Check your language: <span lang={langOf(a)}><del>{marked.slip.wrong}</del> <Icon name="arrow" /> <ins>{marked.slip.right}</ins></span></p>}
          </div>}
          {!ar && <Lines a={a} ticks={ticks} notes={marked?.lines.map((l) => l.note)} onTick={tick} />}
          {marked && <p className="small">Marked by AI, so it can be wrong. Change the ticks if you disagree.</p>}
          {a.easy && (
            <div className="easy">
              <Teacher talking={now?.id === "easy"} size={64} />
              <div>
                <h3>In easy words</h3>
                <p lang={langOf(a)}>{caption(a.easy)}</p>
                <div className="row">
                  <Listen on={now?.id === "easy"} label="Listen" onStart={() => say("easy", [a.easy], chapterVoice(voice.file), voice.line, langOf(a))} onStop={stop} />
                  {ai && onHelp && <button className="btn text" onClick={() => { stop(); onHelp(); }}>I still don’t get it</button>}
                </div>
              </div>
            </div>
          )}
          {a.trap && <p className="trap"><b>Marks are lost here.</b> <span lang={langOf(a)}><M>{a.trap}</M></span></p>}
          {direct && tips}
          {onNext && <button className="btn primary" onClick={() => { stop(); onNext(); }}>Next question <Icon name="arrow" /></button>}
        </div>
      )}
    </div>
  );
}

/** Questions that belong together, with the years or the chapter to show on each. */
export type Group = { title?: string; note?: string; list: Answer[] };

/** Exam questions, one at a time: how to write it, the answer in steps, and why. */
export default function Write({ title = "Write it for full marks", direct = false, groups, whole, years, place, subject, ai, scores, open, onOpen, onDone, onHelp, onGuide }: {
  title?: string;
  /** Opens a question with its answer, instead of asking the student to try first. */
  direct?: boolean;
  groups: Group[];
  /** Everything that counts as done or not, if more than what is listed now. */
  whole?: Answer[];
  years?: (a: Answer) => number[];
  /** The chapter of a question, where several are mixed. */
  place?: (a: Answer) => string;
  subject: string;
  ai: boolean;
  /** Marks the student gave themselves, by question. */
  scores: Record<string, number>;
  open: string | null;
  onOpen: (id: string | null) => void;
  onDone: (id: string, marks: number) => void;
  onHelp?: (about: string) => void;
  onGuide: () => void;
}) {
  const at = useRef<HTMLDivElement>(null);
  const to = (id: string | null) => {
    onOpen(id);
    if (id) requestAnimationFrame(() => at.current?.querySelector<HTMLElement>(`[data-q="${id}"]`)?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
  };
  const list = groups.flatMap((g) => g.list);
  const all = whole ?? list;
  const done = all.filter((a) => a.id in scores).length;
  return (
    <>
      <div className="write-top">
        <div><h2>{title}</h2><p>{direct ? "Cover the answer and write it once yourself. Then tick what you had." : "Do each one in your notebook first. Then open the answer and tick what you had."}</p></div>
        <p className="count"><strong>{done}</strong> of {all.length} done</p>
      </div>
      <div ref={at}>
        {groups.filter((g) => g.list.length).map((g) => (
          <section key={g.title ?? "all"} className="qgroup">
            {g.title && <h3>{g.title}</h3>}
            {g.note && <p className="small">{g.note}</p>}
            <ol className="qs">
              {g.list.map((a) => {
                const on = open === a.id;
                const after = list[list.indexOf(a) + 1];
                const asked = years?.(a) ?? [];
                return (
                  <li key={a.id} data-q={a.id} className={on ? "is-open" : undefined}>
                    <button className="qhead" aria-expanded={on} onClick={() => to(on ? null : a.id)}>
                      <b>{a.marks}<small>{a.marks === 1 ? "mark" : "marks"}</small></b>
                      <span>
                        <small>{place ? `${place(a)}. ` : ""}{KINDS[a.kind]}</small>
                        <span lang={langOf(a)}><M>{a.question}</M></span>
                        {asked.length > 0 && <small className="years">Asked in {asked.join(", ")}</small>}
                      </span>
                      {a.id in scores && <em className={scores[a.id] ? undefined : "zero"}>{scores[a.id]} of {a.marks}</em>}
                      <Icon name="down" />
                    </button>
                    {on && <One a={a} direct={direct} subject={subject} ai={ai} onDone={(m) => onDone(a.id, m)}
                      onHelp={onHelp ? () => onHelp(`${[a.passage, a.question, a.reason].filter(Boolean).map((x) => plain(x!)).join(" ")} The answer is: ${allLines(a).map((l) => plain(l.text)).join(" ")}`.slice(0, 780)) : null}
                      onNext={after ? () => to(after.id) : null} />}
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
      <p className="small">We wrote every question and answer in our own words. They are not copies of the papers. <button className="inline" onClick={onGuide}>How to write every type of answer</button></p>
    </>
  );
}
