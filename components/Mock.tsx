"use client";
import { useEffect, useRef, useState } from "react";
import { chapter, courseTitle, type Course } from "@/lib/course";
import { itemScore, papers, scorePaper, type Item, type Paper, type Score, type Sheet, type Slot } from "@/lib/course/mock";
import { duration, niceDate } from "@/lib/client";
import { Icon } from "./art";
import { langOf, Lines, markName, Pick, Printed } from "./Answer";
import Check from "./Check";
import { M } from "./MathText";

/** A paper that has been started. It is saved, so closing the page loses nothing. */
export type Run = Sheet & { paper: number; startedAt: number; spent: number; stage: "write" | "mark" | "done"; at: number };
export type MockResult = { got: number; total: number; date: string };

const written = (x: Item): x is Extract<Item, { type: "written" }> => x.type === "written";
const slotsOf = (p: Paper) => p.sections.flatMap((s) => s.slots.map((slot) => ({ section: s, slot })));
const label = (title: string, slot: Slot) => (/^(Q\.|विभाग)/.test(title) ? `${title} (${"i ii iii iv v vi vii viii".split(" ")[Number(slot.no) - 1]})` : `Question ${slot.no}`);

function Question({ x, run, onPick }: { x: Item; run: Sheet; onPick?: (n: number) => void }) {
  if (written(x)) return <>{!x.a.reason && <p className="asks" lang={langOf(x.a)}>{x.a.kind === "case" ? <b>{x.a.question}</b> : <M>{x.a.question}</M>}</p>}<Printed a={x.a} /></>;
  return (
    <>
      {x.reason ? <><p className="ar"><b>Assertion:</b> <M>{x.prompt}</M></p><p className="ar"><b>Reason:</b> <M>{x.reason}</M></p></> : <p className="asks"><M>{x.prompt}</M></p>}
      {onPick ? <Pick name={x.id} options={x.options} answer={x.answer} pick={run.picks[x.id]} shown={false} onPick={onPick} />
        : <ol className="abcd">{x.options.map((o) => <li key={o}><M>{o}</M></li>)}</ol>}
    </>
  );
}

function PaperView({ course, p, run, onPick }: { course: Course; p: Paper; run?: Run; onPick?: (id: string, n: number) => void }) {
  const titles = p.sections.map((s) => s.title);
  return (
    <div className="paper-view">
      <header><h2>{courseTitle(course)}, practice paper {p.number}</h2><p><span>Time: {duration(p.minutes)}</span><span>Marks: {p.total}</span></p></header>
      {p.sections.map((s, i) => (
        <section key={i}>
          <h3>{titles[i] !== titles[i - 1] && <strong>{s.title}</strong>}<span>{s.how}</span><b>{s.count} × {s.marks} = {s.count * s.marks}</b></h3>
          <ol>
            {s.slots.map((slot) => (
              <li key={slot.no}>
                <b className="no">{slot.no}</b>
                <div>{slot.items.map((x, k) => <div key={x.id}>{k > 0 && <p className="or">OR</p>}<Question x={x} run={run ?? { picks: {}, ticks: {} }} onPick={onPick && ((n) => onPick(x.id, n))} /></div>)}</div>
              </li>
            ))}
          </ol>
        </section>
      ))}
      <p className="small">Made by ExamRescue from its own questions, in the pattern of the board. It is not a board paper.{course.language && " In the real paper, most passages and poems come from your textbook."}</p>
    </div>
  );
}

function Clock({ from, minutes }: { from: number; minutes: number }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const left = Math.max(0, Math.round((from + minutes * 60_000 - now) / 1000));
  const two = (n: number) => String(n).padStart(2, "0");
  return left > 0
    ? <p className={`clock ${left < 1200 ? "soon" : ""}`} role="timer"><Icon name="clock" /><strong>{Math.floor(left / 3600)}:{two(Math.floor(left / 60) % 60)}:{two(left % 60)}</strong><span>left</span></p>
    : <p className="clock soon" role="timer"><Icon name="clock" /><strong>Time is up</strong></p>;
}

function Marking({ p, run, subject, ai, onRun, onDone }: { p: Paper; run: Run; subject: string; ai: boolean; onRun: (r: Run) => void; onDone: () => void }) {
  const list = slotsOf(p).filter(({ slot }) => written(slot.items[0]));
  const { section, slot } = list[run.at];
  const mine = slot.items.findIndex((x) => run.ticks[x.id]?.length);
  const [chosen, setChosen] = useState(Math.max(0, mine));
  const [checking, setChecking] = useState(false);
  const [notes, setNotes] = useState<string[]>();
  const head = useRef<HTMLHeadingElement>(null);
  const x = slot.items[chosen];
  if (!written(x)) return null;
  const tick = (ticks: number[]) => {
    const others = Object.fromEntries(Object.entries(run.ticks).filter(([id]) => !slot.items.some((i) => i.id === id)));
    onRun({ ...run, ticks: { ...others, [x.id]: ticks } });
  };
  const go = (at: number) => { onRun({ ...run, at }); scrollTo(0, 0); requestAnimationFrame(() => head.current?.focus({ preventScroll: true })); };
  const last = run.at === list.length - 1;
  return (
    <main className="wrap narrow marking">
      <div className="quiz-top"><span>Check your notebook</span><span>{run.at + 1} of {list.length}</span></div>
      <div className="bar" aria-hidden="true"><i style={{ width: `${((run.at + 1) / list.length) * 100}%` }} /></div>
      <h1 ref={head} tabIndex={-1}>{label(section.title, slot)}</h1>
      {slot.items.length > 1 && (
        <fieldset className="chips langs"><legend>Which one did you write?</legend>
          {slot.items.map((_, i) => <label key={i}><input type="radio" name="which" checked={chosen === i} onChange={() => { setChosen(i); setNotes(undefined); setChecking(false); }} />{["The first", "The one after OR"][i]}</label>)}
        </fieldset>
      )}
      <Question x={x} run={run} />
      <Lines a={x.a} ticks={run.ticks[x.id] ?? []} notes={notes} onTick={tick} />
      {checking && <Check key={x.id} a={x.a} subject={subject} onMarked={(r) => { setNotes(r.lines.map((l) => l.note)); tick(r.lines.flatMap((l, i) => (l.got ? [i] : []))); setChecking(false); }} />}
      {ai && !checking && <button className="btn plain" onClick={() => setChecking(true)}><Icon name="camera" /> Let the AI mark this one</button>}
      <div className="actions">
        <button className="btn primary big" onClick={() => (last ? onDone() : go(run.at + 1))}>{last ? "See my result" : run.ticks[x.id]?.length ? "Next" : "I didn’t write this. Next"} <Icon name="arrow" /></button>
        {run.at > 0 && <button className="btn text" onClick={() => go(run.at - 1)}>Back</button>}
      </div>
    </main>
  );
}

function Wrong({ p, run }: { p: Paper; run: Run }) {
  const list = slotsOf(p).flatMap(({ section, slot }) => slot.items.flatMap((x) => (x.type === "choice" && !itemScore(x, run) ? [{ x, name: label(section.title, slot) }] : [])));
  if (!list.length) return null;
  return (
    <details className="wrongs">
      <summary>{list.length} one-mark {list.length === 1 ? "question" : "questions"} to look at again <Icon name="down" /></summary>
      <ul>{list.map(({ x, name }) => x.type === "choice" && (
        <li key={x.id}><p><b>{name}.</b> <M>{x.reason ? `${x.prompt} (Reason: ${x.reason})` : x.prompt}</M></p><p className="right-one"><Icon name="check" /><span><M>{x.options[x.answer]}</M></span></p><p className="small"><M>{x.why}</M></p></li>
      ))}</ul>
    </details>
  );
}

/** Full practice papers in the pattern of the student's board, with a clock, marking and a result that changes the plan. */
export default function Mock({ course, ai, run, results, onRun, onBack, onResult, onGuide }: {
  course: Course;
  ai: boolean;
  run: Run | null;
  results: Record<number, MockResult>;
  onRun: (r: Run | null) => void;
  onBack: () => void;
  onResult: (paper: number, score: Score, minutes: number) => void;
  onGuide: () => void;
}) {
  const all = papers(course.id);
  const [printing, setPrinting] = useState<{ paper: number } | null>(null);
  const finish = useRef<HTMLDialogElement>(null);
  const p = run ? all[run.paper - 1] : null;
  useEffect(() => {
    if (printing === null) return;
    print();
  }, [printing]);
  const top = () => requestAnimationFrame(() => { scrollTo(0, 0); document.querySelector<HTMLElement>("main h1")?.focus({ preventScroll: true }); });

  if (run && p && run.stage === "mark")
    return <Marking key={run.at} p={p} run={run} subject={courseTitle(course)} ai={ai} onRun={onRun} onDone={() => { onRun({ ...run, stage: "done" }); top(); }} />;

  if (run && p && run.stage === "done") {
    const s = scorePaper(p, run);
    const part = s.got / s.total;
    return (
      <main className="wrap narrow result">
        <h1 tabIndex={-1}>{part >= 0.8 ? "Brilliant work!" : part >= 0.5 ? "Well done!" : part >= 0.35 ? "You passed this one" : "Now you know what to fix"}</h1>
        <p className="score"><strong>{s.got}</strong> of {s.total} marks</p>
        <ul className="parts">{s.sections.map((x) => <li key={x.title}><span>{x.title}</span><i aria-hidden="true"><i style={{ width: `${(x.got / x.of) * 100}%` }} /></i><b>{x.got} of {x.of}</b></li>)}</ul>
        <h2>Chapter by chapter, weakest first</h2>
        <ul className="parts">{s.chapters.map((c) => <li key={c.id} className={c.got / c.of < 0.5 ? "weak" : undefined}><span>{chapter(c.id)!.name}</span><i aria-hidden="true"><i style={{ width: `${(c.got / c.of) * 100}%` }} /></i><b>{c.got} of {c.of}</b></li>)}</ul>
        <Wrong p={p} run={run} />
        <div className="actions"><button className="btn primary big" onClick={() => onResult(p.number, s, run.spent)}>Update my plan with this <Icon name="arrow" /></button></div>
        <p className="small">You marked the written answers yourself, so be strict. The result gives weak chapters more time.</p>
      </main>
    );
  }

  if (run && p) {
    const choices = slotsOf(p).flatMap(({ slot }) => slot.items).filter((x) => x.type === "choice");
    const empty = choices.filter((x) => run.picks[x.id] === undefined).length;
    return (
      <main className="mock-run">
        <div className="mock-bar"><div className="wrap">
          <Clock from={run.startedAt} minutes={p.minutes} />
          <button className="btn sunny" onClick={() => finish.current?.showModal()}>I’ve finished</button>
        </div></div>
        <div className="wrap narrow">
          <h1 tabIndex={-1} className="sr">Practice paper {p.number}</h1>
          <p className="lead">{choices.length ? "Tap the answers of the one-mark choices here. Write everything else in your notebook, with its question number." : "Write everything in your notebook, with its question number."}</p>
          <PaperView course={course} p={p} run={run} onPick={(id, n) => onRun({ ...run, picks: { ...run.picks, [id]: n } })} />
          <div className="actions"><button className="btn primary big" onClick={() => finish.current?.showModal()}>I’ve finished <Icon name="arrow" /></button></div>
        </div>
        <dialog ref={finish} aria-labelledby="fin">
          <h2 id="fin">Finish the paper?</h2>
          <p>{empty ? `${empty} ${empty === 1 ? "choice has" : "choices have"} no answer yet. A guess costs nothing. ` : ""}Next, you compare your notebook with the model answers.</p>
          <div className="row">
            <button className="btn primary" onClick={() => { finish.current?.close(); onRun({ ...run, stage: "mark", at: 0, spent: Math.min(p.minutes, Math.max(1, Math.round((Date.now() - run.startedAt) / 60_000))) }); top(); }}>Check my answers</button>
            <button className="btn plain" onClick={() => finish.current?.close()}>Keep writing</button>
          </div>
          <button className="btn text" onClick={() => { finish.current?.close(); onRun(null); top(); }}>Stop and throw this attempt away</button>
        </dialog>
      </main>
    );
  }

  return (
    <main className="wrap mocks">
      <div className="no-print">
        <button className="btn text" onClick={onBack}><Icon name="back" /> My plan</button>
        <h1 tabIndex={-1}>{all.length > 1 ? "Practice papers" : "Practice paper"}</h1>
        <p className="lead">Same pattern, same marks and same time as your board paper. Sit in a quiet place, start the clock, and write in your notebook.</p>
        <ul className="papers">
          {all.map((x) => {
            const r = results[x.number];
            return (
              <li key={x.number}>
                <h2>Paper {x.number}</h2>
                <p>{markName(x.total)} in {duration(x.minutes)}</p>
                {r && <p className="last">Last time: <strong>{r.got} of {r.total}</strong>, {niceDate(r.date)}</p>}
                <div className="row">
                  <button className="btn primary" onClick={() => { onRun({ paper: x.number, startedAt: Date.now(), spent: 0, stage: "write", at: 0, picks: {}, ticks: {} }); top(); }}>{r ? "Take it again" : "Start the clock"} <Icon name="arrow" /></button>
                  <button className="btn plain print-it" onClick={() => setPrinting({ paper: x.number })}>Print it</button>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="small">Nobody can tell you what will come in your exam. These questions are ours, in the board’s pattern. <button className="inline" onClick={onGuide}>First, see how to write answers</button></p>
      </div>
      {printing !== null && <div className="print-only"><PaperView course={course} p={all[printing.paper - 1]} /></div>}
    </main>
  );
}
