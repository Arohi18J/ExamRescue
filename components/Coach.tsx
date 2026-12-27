"use client";
import { useEffect, useRef, useState } from "react";
import { callCoach } from "@/lib/client";
import { basic, type Basic } from "@/lib/course/basics";
import { MAX_PROBES, type CoachResult, type Miss } from "@/lib/types";
import { Icon } from "./art";
import { M } from "./MathText";
import Steps from "./Steps";
import Teacher from "./Teacher";

type Turn = { idea: string; prompt: string; options: string[]; answer: number; why: string; pick: number | null };

/** Finds the smaller idea that blocks a student: the teacher asks up to three small questions, then names it and teaches it. */
export default function Coach({ subject, chapter, chapterId, missed, onLesson, onTeach, onSkip }: {
  subject: string;
  chapter: string;
  chapterId: string;
  missed: Miss[];
  /** Opens a ready lesson on a basic idea. */
  onLesson: (b: Basic) => void;
  /** Has the live teacher explain an idea that has no ready lesson. */
  onTeach: (name: string, about: string) => void;
  onSkip: () => void;
}) {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [gap, setGap] = useState<Extract<CoachResult, { kind: "gap" }> | null>(null);
  const [log, setLog] = useState<string[]>([]);
  const [thinking, setThinking] = useState(true);
  const [error, setError] = useState("");
  const abort = useRef<AbortController | null>(null);
  const head = useRef<HTMLHeadingElement>(null);
  const turn = turns.at(-1);

  const think = async (all: Turn[]) => {
    abort.current?.abort();
    const c = (abort.current = new AbortController());
    setThinking(true); setError(""); setLog([]);
    try {
      const r = await callCoach({ subject, chapter, chapterId, missed: missed.slice(0, 8), history: all.map((t) => ({ idea: t.idea, prompt: t.prompt, picked: t.options[t.pick!], right: t.options[t.answer] })) },
        (s) => { if (!c.signal.aborted) setLog((l) => [...l, s]); }, c.signal);
      if (c.signal.aborted) return;
      if (r.kind === "gap") setGap(r);
      else setTurns([...all, { ...r.question, pick: null }]);
      setThinking(false);
      requestAnimationFrame(() => head.current?.focus({ preventScroll: true }));
    } catch (e) {
      if (!c.signal.aborted) { setError((e as Error).message); setThinking(false); }
    }
  };
  useEffect(() => { think([]); return () => abort.current?.abort(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const lesson = gap && basic(gap.basic);
  const picked = turn?.pick ?? null;
  /** With no wrong answer to go on, the gap is only a guess, and the teacher says so. */
  const sure = turns.some((t) => t.pick !== null && t.pick !== t.answer);
  return (
    <section className="coach">
      <div className="coach-top">
        <Teacher talking={false} size={84} />
        <div>
          <h2 ref={head} tabIndex={-1}>{gap ? (sure ? "Found it!" : "You know the basics. Here’s my best guess") : "Let’s find what’s blocking you"}</h2>
          <p>{gap ? gap.message : `At most ${MAX_PROBES} tiny questions. No marks, no hurry.`}</p>
        </div>
      </div>

      {thinking && <Steps steps={log} live />}
      {error && <div className="note warn"><p role="alert">{error}</p><button className="btn plain" onClick={() => think(turns)}>Try again</button></div>}

      {!thinking && !gap && !error && turn && (
        <div className="probe">
          <p className="topic-tag">Small question {turns.length}</p>
          <h3 id="probe"><M>{turn.prompt}</M></h3>
          <div role="group" aria-labelledby="probe" className="options">
            {turn.options.map((o, n) => (
              <button key={n} className={`option ${picked === null ? "" : n === turn.answer ? "right" : n === picked ? "wrong" : "dim"}`} disabled={picked !== null}
                onClick={() => setTurns([...turns.slice(0, -1), { ...turn, pick: n }])}><span><M>{o}</M></span>{picked !== null && n === turn.answer && <Icon name="check" />}</button>
            ))}
          </div>
          <div aria-live="polite">{picked !== null && <div className={`note ${picked === turn.answer ? "good" : "warn"}`}><p><strong>{picked === turn.answer ? "Yes!" : "That’s useful to know."}</strong> <M>{turn.why}</M></p></div>}</div>
          {picked !== null && <button className="btn primary big" onClick={() => think(turns)}>Go on <Icon name="arrow" /></button>}
        </div>
      )}

      {gap && (
        <div className="gap">
          <p>{sure ? "Learn this first" : "This may help"}</p>
          <h3>{lesson ? lesson.name : gap.name}</h3>
          <button className="btn primary big" onClick={() => (lesson ? onLesson(lesson) : onTeach(gap.name, gap.teach))}>Teach me in 2 minutes <Icon name="arrow" /></button>
        </div>
      )}
      <button className="btn text" onClick={onSkip}>Skip this and see the lesson</button>
    </section>
  );
}
