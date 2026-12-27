"use client";
import { useRef, useState } from "react";
import type { Question } from "@/lib/types";
import { Icon } from "./art";
import { chapter } from "@/lib/course";
import { M } from "./MathText";

export default function Quiz({ title, questions, label, doneLabel, second, onDone }: {
  title: string;
  questions: Question[];
  label?: (q: Question) => string;
  doneLabel: string;
  /** A wrong answer gets one more try, with one wrong option taken away. Only the first try counts. */
  second?: boolean;
  onDone: (answers: number[]) => void;
}) {
  const [answers, setAnswers] = useState<number[]>([]);
  const [pick, setPick] = useState<number | null>(null);
  const [shown, setShown] = useState(false);
  /** The first pick, when it was wrong and the student is trying again. */
  const [first, setFirst] = useState<number | null>(null);
  const head = useRef<HTMLHeadingElement>(null);
  const i = answers.length;
  const q = questions[i];
  const lang = chapter(q.topicId)?.lang;
  const right = pick === q.answer;
  /** Taken away for the second try: the wrong pick, and the next wrong option after it. */
  const gone = (n: number) => first !== null && !shown && (n === first || n === [1, 2, 3].map((d) => (first + d) % q.options.length).find((x) => x !== q.answer));
  const check = () => {
    if (second && !right && first === null) { setFirst(pick); setPick(null); }
    else setShown(true);
  };

  const next = () => {
    const all = [...answers, first ?? pick!];
    if (all.length === questions.length) return onDone(all);
    setAnswers(all);
    setPick(null);
    setFirst(null);
    setShown(false);
    requestAnimationFrame(() => head.current?.focus());
  };
  return (
    <form className="quiz" onSubmit={(e) => { e.preventDefault(); if (pick === null) return; if (shown) next(); else check(); }}>
      <div className="quiz-top">
        <span>{title}</span>
        <span>Question {i + 1} of {questions.length}</span>
      </div>
      <div className="bar" aria-hidden="true"><i style={{ width: `${((i + (shown ? 1 : 0)) / questions.length) * 100}%` }} /></div>
      {label && <p className="topic-tag">{label(q)}</p>}
      <h2 ref={head} tabIndex={-1} id="q" lang={lang}><M>{q.prompt}</M></h2>
      <div role="radiogroup" aria-labelledby="q" className="options">
        {q.options.map((o, n) => {
          const state = !shown ? (gone(n) ? "gone" : "") : n === q.answer ? "right" : n === pick || n === first ? "wrong" : "dim";
          return (
            <label key={`${i}-${n}`} className={`option ${state}`}>
              <input type="radio" name="answer" checked={pick === n} disabled={shown || gone(n)} onChange={() => setPick(n)} />
              <span lang={lang}><M>{o}</M></span>
              {state === "right" && <><Icon name="check" /><span className="sr">Correct answer</span></>}
              {state === "wrong" && <><Icon name="cross" /><span className="sr">Your answer, incorrect</span></>}
            </label>
          );
        })}
      </div>
      <div aria-live="polite">
        {first !== null && !shown && <div className="note hint"><p><strong>Not that one. Try once more.</strong> Two options are left. Read the question once more, slowly, before you choose.</p></div>}
        {shown && <div className={`note ${right ? "good" : "warn"}`}><p><strong>{right ? (first === null ? "Correct!" : "Yes! You found it.") : "Not quite."}</strong> <span lang={lang}><M>{q.why}</M></span></p></div>}
      </div>
      <button className="btn primary big" disabled={pick === null}>
        {!shown ? (first === null ? "Check answer" : "Check again") : i + 1 === questions.length ? doneLabel : "Next question"}
      </button>
    </form>
  );
}
