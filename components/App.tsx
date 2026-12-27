"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { addDays, applyMock, applyScore, buildPlan, daysBetween, diffPlans, PASS, ruleReplan, secondRound } from "@/lib/planner";
import { chapter, chapterQuiz, course, COURSES, courseCheck, courseTopics, extraTopics, forBoard, type Course } from "@/lib/course";
import { chapterBasics } from "@/lib/course/basics";
import { mostAsked, yearsAsked } from "@/lib/course/answers";
import { chapterParts } from "@/lib/course/parts";
import { chapterDiagrams } from "@/lib/course/diagrams";
import { toWrite, type Score } from "@/lib/course/mock";
import { chapterVoice } from "@/lib/voice";
import { callAgent, localToday } from "@/lib/client";
import { sampleCheck, sampleDocs, sampleLesson, sampleQuiz, sampleSettings, sampleTopics } from "@/lib/sample";
import type { AgentRequest, Doc, Lesson, Miss, Question, Settings, Topic, Trigger } from "@/lib/types";
import { Icon, Mark } from "./art";
import Answers from "./Answers";
import Chapter, { type Material } from "./Chapter";
import Guide from "./Guide";
import Home from "./Home";
import Mock, { type MockResult, type Run } from "./Mock";
import Plan, { type Busy, type Update } from "./Plan";
import Quiz from "./Quiz";
import Setup from "./Setup";
import Sheet from "./Sheet";
import Start from "./Start";
import Steps from "./Steps";

type Screen = "home" | "start" | "setup" | "working" | "check" | "plan" | "study" | "sheet" | "guide" | "mock" | "answers";
type Saved = {
  /** Set for the built-in Class 10 courses. Their lessons work without AI. */
  courseId?: string;
  /** Where the content comes from. "stored" means the ready-made sample, with no AI involved. */
  source: "own" | "sample" | "stored" | "course";
  settings: Settings;
  docs: Doc[];
  topics: Topic[];
  used: Record<string, number>;
  check: Question[];
  checked: boolean;
  update: Update | null;
  /** Questions answered wrong in the last practice, by topic. */
  missed?: Record<string, (Miss | string)[]>;
  /** Marks for written answers, by question. */
  written?: Record<string, number>;
  /** Lessons that were watched to the end. */
  seen?: string[];
  /** A practice paper that was started, and the last result of each paper. */
  run?: Run | null;
  mocks?: Record<number, MockResult>;
};
/** Every subject a student is preparing, side by side. */
type Store = { v: 2; exams: Record<string, Saved>; current: string | null };
type Study = { topicId: string; /** Set when the student comes back from the writing guide. */ back?: boolean; /** Opens with the talk that finds out why the student is stuck. */ fix?: boolean; minutes: number; material: Material | null; steps: string[]; error: string };

const KEY = "examrescue:v2";
const OLD_KEY = "examrescue:v1";
const OWN = "own";
const keyOf = (e: Saved) => e.courseId ?? OWN;

function load(): Store | null {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as Store | null;
    if (saved?.v === 2) return saved;
    const old = JSON.parse(localStorage.getItem(OLD_KEY) ?? "null");
    if (old?.v === 1) return { v: 2, exams: { [OWN]: old }, current: OWN };
  } catch { /* A damaged save just means starting fresh. */ }
  return null;
}

/** A lesson from the student's own papers, turned into board work. */
const boardFrom = (name: string, l: Lesson) => [
  { kind: "title" as const, write: name, say: l.idea },
  ...[...l.points, ...l.example.split("\n")].map(forBoard).filter(Boolean).map((x) => ({ kind: "write" as const, write: x, say: x })),
  ...(l.trap ? [{ kind: "box" as const, write: forBoard(l.trap), say: `Be careful here. ${forBoard(l.trap)}` }] : []),
];

export default function App({ ai }: { ai: boolean }) {
  const [screen, setScreen] = useState<Screen>("home");
  const [store, setStore] = useState<Store>({ v: 2, exams: {}, current: null });
  const [picked, setPicked] = useState<Course | null>(null);
  const exam = store.current ? (store.exams[store.current] ?? null) : null;
  const setExam = (e: Saved) => setStore((s) => ({ ...s, exams: { ...s.exams, [keyOf(e)]: e }, current: keyOf(e) }));
  const [draft, setDraft] = useState<Doc[]>([]);
  const [steps, setSteps] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState<Busy | null>(null);
  /** The questions and answers page. It works for any subject, with or without a plan. */
  const [solved, setSolved] = useState<{ course: Course; chapter: string }>({ course: COURSES[0], chapter: "" });
  const [loose, setLoose] = useState<Record<string, number>>({});
  const [guideFrom, setGuideFrom] = useState<"answers" | null>(null);
  const [study, setStudy] = useState<Study | null>(null);
  const [previous, setPrevious] = useState<Saved | null>(null);
  const [party, setParty] = useState(false);
  const [today, setToday] = useState("");
  const abort = useRef<AbortController | null>(null);
  const confirm = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    setToday(localToday());
    const saved = load();
    const last = saved?.current && saved.exams[saved.current];
    if (saved) setStore(saved);
    if (last) setScreen(last.checked ? "plan" : "check");
    const tick = () => setToday(localToday());
    addEventListener("focus", tick);
    return () => removeEventListener("focus", tick);
  }, []);
  useEffect(() => {
    try {
      if (today) localStorage.setItem(KEY, JSON.stringify(store));
    } catch { /* Storage full or blocked: the app still works for this visit. */ }
  }, [store, today]);

  const show = (s: Screen) => {
    if (s !== "guide") setGuideFrom(null);
    setScreen(s);
    requestAnimationFrame(() => {
      scrollTo(0, 0);
      document.querySelector<HTMLElement>("main h1")?.focus({ preventScroll: true });
    });
  };
  const plan = useMemo(
    () => (exam && today ? buildPlan(exam.topics, exam.settings, exam.used, today) : null),
    [exam, today],
  );
  const start = () => {
    abort.current?.abort();
    return (abort.current = new AbortController());
  };
  const base = (e: Saved): Omit<AgentRequest, "task"> => ({ today: localToday(), settings: e.settings, docs: e.docs, topics: e.topics, used: e.used });

  const storedSample = () => {
    abort.current?.abort();
    setExam({ source: "stored", settings: sampleSettings(localToday()), docs: sampleDocs, topics: sampleTopics, used: {}, check: sampleCheck, checked: false, update: null });
    show("check");
  };
  const analyze = async (settings: Settings, docs: Doc[], source: Saved["source"]) => {
    const c = start();
    setSteps([]);
    setError("");
    setRetry({ settings, docs, source });
    show("working");
    try {
      const r = await callAgent(
        { task: "analyze", today: localToday(), settings, docs, topics: [], used: {} },
        (s) => { if (!c.signal.aborted) setSteps((l) => [...l, s]); }, c.signal,
      );
      setExam({ source, settings, docs, topics: r.topics, used: {}, check: r.questions, checked: false, update: null });
      show("check");
    } catch (e) {
      if (!c.signal.aborted) setError((e as Error).message);
    }
  };
  const startCourse = (c: Course, settings: Settings, zero: boolean) => {
    abort.current?.abort();
    const topics = courseTopics(c.id);
    const fresh: Saved = { courseId: c.id, source: "course", settings, docs: [], topics, used: {}, check: courseCheck(c.id), checked: false, update: null };
    if (!zero) { setExam(fresh); return show("check"); }
    const known = topics.map((t) => ({ ...t, mastery: 0.1 }));
    const p = buildPlan(known, settings, {}, localToday());
    setExam({ ...fresh, topics: known, checked: true, update: { message: "Everyone starts somewhere. Chapters that pay the most marks for your time come first.", first: true, changes: [], from: p.reach, to: p.reach, by: "rules", steps: [] } });
    show("plan");
  };
  const open = (key: string) => {
    abort.current?.abort();
    setBusy(null); setPrevious(null); setParty(false);
    setStore((s) => ({ ...s, current: key }));
    show(store.exams[key].checked ? "plan" : "check");
  };
  const home = () => {
    abort.current?.abort();
    setStudy(null); setPrevious(null); setBusy(null); setParty(false);
    setStore((s) => ({ ...s, current: null }));
    show("home");
  };
  const answers = (chapter = "") => {
    const c = course(exam?.courseId) ?? solved.course;
    setSolved({ course: c, chapter });
    show("answers");
  };
  const wrote = (id: string, m: number) => {
    const e = store.exams[solved.course.id];
    if (e) setStore((s) => ({ ...s, exams: { ...s.exams, [solved.course.id]: { ...e, written: { ...e.written, [id]: m } } } }));
    else setLoose((l) => ({ ...l, [id]: m }));
  };
  const leaveAnswers = () => {
    if (!exam) return home();
    if (study) setStudy({ ...study, back: true, fix: false });
    show(study ? "study" : "plan");
  };
  const [retry, setRetry] = useState<{ settings: Settings; docs: Doc[]; source: Saved["source"] } | null>(null);
  const sample = () => (ai ? analyze(sampleSettings(localToday()), sampleDocs, "sample") : storedSample());

  /** Apply a change, let the agent rethink the plan, and fall back to rules if it can't. */
  const replan = async (before: Saved, after: Saved, trigger: Trigger, fallback: string, fix?: string) => {
    const now = localToday();
    const old = buildPlan(before.topics, before.settings, before.used, now);
    const c = start();
    setParty(false);
    setPrevious(before);
    setExam({ ...after, update: null });
    show("plan");
    const first = trigger.kind === "check";
    setBusy({ first, text: first ? "Deciding where your hours should go" : "Checking what this does to your marks" });
    const log: string[] = [];
    let topics = after.topics;
    let message = fallback;
    let by: Update["by"] = "rules";
    try {
      if (!ai || after.source === "stored") throw new Error("rules");
      const r = await callAgent(
        { ...base(after), docs: [], task: "replan", trigger,
          before: first ? undefined : { reach: old.reach, topics: old.topics.map(({ id, tier, minutes }) => ({ id, tier, minutes })) } },
        (s) => { if (!c.signal.aborted) { log.push(s); setBusy({ first, text: s }); } }, c.signal,
      );
      topics = r.topics;
      message = r.message;
      by = "ai";
    } catch {
      topics = ruleReplan(after.topics, trigger);
    }
    if (c.signal.aborted) return;
    const fresh = buildPlan(topics, after.settings, after.used, now);
    setParty(trigger.kind === "quiz" && trigger.score / trigger.total >= PASS);
    setExam({ ...after, topics, update: { message, first, changes: first ? [] : diffPlans(old, fresh), from: old.reach, to: fresh.reach, by, steps: log, fix } });
    setBusy(null);
  };

  const finishCheck = (answers: number[]) => {
    if (!exam) return;
    const topics = exam.topics.map((t) => {
      const mine = exam.check.map((q, i) => ({ q, a: answers[i] })).filter((x) => x.q.topicId === t.id);
      return mine.length ? applyScore(t, mine.filter((x) => x.a === x.q.answer).length, mine.length) : t;
    });
    const right = exam.check.filter((q, i) => q.answer === answers[i]).length;
    const next = { ...exam, topics, checked: true };
    if (exam.source === "stored" || !ai) {
      setExam(next);
      show("plan");
    } else replan(exam, next, { kind: "check" }, `You got ${right} of ${exam.check.length}. The plan now uses your answers.`);
  };

  const openStudy = async (topicId: string, fix = false) => {
    if (!exam || !plan) return;
    const minutes = plan.sessions.find((s) => s.topicId === topicId)?.minutes ?? 15;
    const name = topicName(topicId);
    const blank: Study = { topicId, fix, minutes, material: null, steps: [], error: "" };
    show("study");
    const own = (lesson: Lesson, questions: Question[], checked: boolean): Material => ({
      id: topicId, name, steps: boardFrom(name, lesson), voice: null, lang: "en", key: [...lesson.points, ...(lesson.trap ? [lesson.trap] : [])], write: [], board: null, parts: [], diagrams: [], questions, extra: [],
      note: <>
        {lesson.source
          ? <>From {exam.docs.find((d) => d.id === lesson.source!.docId)?.name}: <q>{lesson.source.quote}</q></>
          : "Your files don’t cover this topic, so this comes from the AI’s general knowledge. Check it against your textbook."}
        {!checked && " We couldn’t double-check the practice answers, so watch for mistakes."}
      </>,
    });
    const c10 = exam.courseId ? chapter(topicId) : null;
    if (c10) {
      const { board } = course(exam.courseId)!;
      const all = toWrite(topicId, exam.courseId!);
      const asked = mostAsked(all, board);
      return setStudy({ ...blank, material: {
        id: topicId, name, steps: c10.steps, voice: chapterVoice(topicId), lang: c10.lang, key: c10.key, board, parts: chapterParts(topicId, board),
        write: asked.length ? [
          { title: "Asked by the board", note: "Questions from the most years come first. The years show papers that had this question or one very like it, often with other numbers or words.", list: asked },
          { title: "More practice in the board’s style", list: all.filter((a) => !yearsAsked(a, board).length) },
        ] : [{ list: all }], diagrams: chapterDiagrams(topicId), questions: chapterQuiz(topicId), extra: extraTopics(topicId, board),
        note: course(exam.courseId)!.language
          ? "This teaches the skill behind this part of the paper. The lessons and poems of your textbook aren’t in this app, so read those from your book."
          : "Written for ExamRescue from the Class 10 syllabus. Use it with your textbook, not in place of it.",
      } });
    }
    if (exam.source === "stored") return setStudy({ ...blank, material: own(sampleLesson(topicId), sampleQuiz(topicId), true) });
    setStudy(blank);
    const c = start();
    try {
      const r = await callAgent({ ...base(exam), task: "lesson", topicId },
        (s) => { if (!c.signal.aborted) setStudy((x) => x && { ...x, steps: [...x.steps, s] }); }, c.signal);
      setStudy((x) => x && { ...x, material: own(r.lesson!, r.questions, r.checked) });
    } catch (e) {
      if (!c.signal.aborted) setStudy((x) => x && { ...x, error: (e as Error).message });
    }
  };
  const freshQuestions = async (topicId: string) =>
    (await callAgent({ ...base(exam!), docs: [], task: "lesson", topicId }, () => {}, start().signal)).questions;
  const spend = (e: Saved, minutes: number) => {
    const d = localToday();
    return { ...e.used, [d]: (e.used[d] ?? 0) + minutes };
  };
  const finishQuiz = (questions: Question[], answers: number[]) => {
    if (!exam || !study) return;
    const { topicId, minutes } = study;
    const wrong = questions.filter((q, i) => q.answer !== answers[i]);
    const score = questions.length - wrong.length;
    const name = topicName(topicId);
    const topics = exam.topics.map((t) => (t.id === topicId ? applyScore(t, score, questions.length) : t));
    const scored = `You scored ${score} of ${questions.length} on ${name}`;
    const ratio = score / questions.length;
    const missed = wrong.map((q) => q.prompt);
    const misses: Miss[] = wrong.map((q) => ({ question: q.prompt, picked: q.options[answers[questions.indexOf(q)]] ?? "", right: q.options[q.answer] }));
    setStudy(null);
    replan(exam, { ...exam, topics, used: spend(exam, minutes), missed: { ...exam.missed, [topicId]: misses } },
      { kind: "quiz", topicId, score, total: questions.length, missed },
      ratio >= PASS ? `${scored}. That one is done.`
        : ratio >= 0.5 ? `${scored}. A little more work and you have it.`
        : `${scored}. That’s okay. It gets extra time in your plan, and your teacher can explain it again.`,
      ratio < PASS && exam.courseId && (ai || chapterBasics(topicId).length) ? topicId : undefined);
  };
  const finishMock = (paper: number, score: Score, minutes: number) => {
    if (!exam) return;
    const topics = exam.topics.map((t) => { const c = score.chapters.find((x) => x.id === t.id); return c ? applyMock(t, c.got, c.of) : t; });
    const weak = score.chapters.filter((c) => c.got / c.of < 0.5 && topics.some((t) => t.id === c.id)).map((c) => c.id);
    replan(exam, { ...exam, topics, used: spend(exam, minutes), run: null, mocks: { ...exam.mocks, [paper]: { got: score.got, total: score.total, date: localToday() } } },
      { kind: "mock", score: score.got, total: score.total, weak },
      `You scored ${score.got} of ${score.total} in practice paper ${paper}. ${weak.length ? `${weak.slice(0, 3).map(topicName).join(", ")} ${weak.length === 1 ? "gets" : "get"} more time now.` : "No chapter was below half."}`);
  };
  const missed = (topicId: string, minutes: number) => {
    if (!exam) return;
    replan(exam, { ...exam, used: spend(exam, minutes) }, { kind: "missed", topicId, minutes },
      `You lost ${minutes} minutes. The time left is now spread over the topics that pay most.`);
  };
  const hours = (hoursPerDay: number) => {
    if (!exam) return;
    replan(exam, { ...exam, settings: { ...exam.settings, hoursPerDay } }, { kind: "time" },
      `Your plan now uses ${hoursPerDay} ${hoursPerDay === 1 ? "hour" : "hours"} a day.`);
  };
  const edit = (topics: Topic[], message: string) => {
    if (!exam || !plan) return;
    const fresh = buildPlan(topics, exam.settings, exam.used, today);
    setPrevious(exam);
    setParty(false);
    setExam({ ...exam, topics, update: { message, first: false, changes: diffPlans(plan, fresh), from: plan.reach, to: fresh.reach, by: "rules", steps: [] } });
  };
  /** A fresh week before the exam: more days for the same chapters, or a second round of all of them. */
  const week = (topics: Topic[], message: string) => {
    if (!exam) return;
    const last = course(exam.courseId)!.examDate;
    const next = addDays(localToday(), 7);
    const settings = { ...exam.settings, examDate: next < last ? next : last };
    const p = buildPlan(topics, settings, exam.used, today);
    setPrevious(exam);
    setParty(false);
    setExam({ ...exam, topics, settings, update: { message, first: false, changes: [], from: p.now, to: p.reach, by: "rules", steps: [] } });
    scrollTo(0, 0);
  };
  const reset = () => {
    abort.current?.abort();
    setStore(({ exams: { [store.current ?? ""]: _, ...exams } }) => ({ v: 2, exams, current: null }));
    try { localStorage.removeItem(OLD_KEY); } catch { /* Nothing to clear. */ }
    setStudy(null); setPrevious(null); setDraft([]); setBusy(null);
    show("home");
  };
  const topicName = (id: string) => exam?.topics.find((t) => t.id === id)?.name ?? "";
  const sampleExam = exam && (exam.source === "sample" || exam.source === "stored");
  const mine = course(exam?.courseId);
  const going = !today ? [] : Object.entries(store.exams).filter(([, e]) => e.checked).map(([key, e]) => {
    const p = buildPlan(e.topics, e.settings, e.used, today);
    return { key, name: e.settings.subject, now: p.now, reach: p.reach, total: e.settings.totalMarks, left: daysBetween(today, course(e.courseId)?.examDate ?? e.settings.examDate) };
  });

  return (
    <>
      <header className={`top ${screen === "home" ? "on-hero" : ""}`}>
        <div className="wrap">
          <span className="brand"><Mark /> ExamRescue</span>
          {screen === "home" && <nav aria-label="Main"><button className="btn text" onClick={() => answers()}>Answers</button></nav>}
          {screen !== "home" && (
            <nav aria-label="Main">
              {["plan", "study", "sheet", "guide", "answers"].includes(screen) && (!exam || mine) && <button className="btn text" aria-current={screen === "answers" ? "page" : undefined} onClick={() => answers(screen === "study" ? study?.topicId : "")}>Answers</button>}
              <button className="btn text" onClick={home}>All subjects</button>
            </nav>
          )}
        </div>
      </header>
      {sampleExam && (
        <aside className="sample" aria-label="About this exam">{exam.source === "stored" ? "Sample exam with ready-made content. No AI is running." : "Sample exam. The papers are made up, and the AI agent is live."}</aside>
      )}

      {screen === "home" && <Home going={going} onOpen={open} onOwn={() => show("setup")} onAnswers={() => answers()}
        onPick={(c) => { if (store.exams[c.id]) return open(c.id); setPicked(c); show("start"); }} />}
      {screen === "start" && picked && <Start course={picked} onDone={(s, zero) => startCourse(picked, s, zero)} />}
      {screen === "sheet" && mine && exam && <Sheet course={mine} topics={exam.topics} onBack={() => show("plan")} />}
      {screen === "answers" && <Answers course={solved.course} chapter={solved.chapter} ai={ai} scores={store.exams[solved.course.id]?.written ?? loose}
        back={!exam ? "Home" : study ? "Back to the chapter" : "My plan"} onBack={leaveAnswers} onGuide={() => { setGuideFrom("answers"); show("guide"); }} onWrote={wrote}
        onCourse={(id) => setSolved({ course: course(id)!, chapter: "" })} onChapter={(chapter) => setSolved({ ...solved, chapter })} />}
      {screen === "guide" && guideFrom && <Guide course={solved.course} back="Back to the answers" onBack={() => { setGuideFrom(null); show("answers"); }} onMock={null} />}
      {screen === "guide" && !guideFrom && mine && <Guide course={mine} back={study ? "Back to the question" : "My plan"} onBack={() => (study ? show("study") : show("plan"))} onMock={() => { setStudy(null); show("mock"); }} />}
      {screen === "mock" && mine && exam && <Mock course={mine} ai={ai} run={exam.run ?? null} results={exam.mocks ?? {}} onRun={(run) => setExam({ ...exam, run })}
        onBack={() => show("plan")} onGuide={() => show("guide")} onResult={finishMock} />}
      {screen === "setup" && <Setup ai={ai} docs={draft} setDocs={setDraft} onSample={sample} onDone={(s) => analyze(s, draft, "own")} />}

      {screen === "working" && (
        <main className="wrap narrow">
          <h1 tabIndex={-1}>{error ? "That didn’t work" : "Finding your marks"}</h1>
          <p className="lead">{error || "The agent is reading your papers. This usually takes less than a minute."}</p>
          <Steps steps={steps} live={!error} />
          <div className="actions">
            {error && retry && <button className="btn primary big" onClick={() => analyze(retry.settings, retry.docs, retry.source)}>Try again</button>}
            {retry?.source === "sample"
              ? <button className="btn plain" onClick={storedSample}>Use the ready-made sample</button>
              : <button className="btn plain" onClick={() => { abort.current?.abort(); show("setup"); }}>Back to files</button>}
          </div>
        </main>
      )}

      {screen === "check" && exam && (
        <main className="wrap narrow">
          <h1 tabIndex={-1}>Quick check</h1>
          <p className="lead">Guessing is fine. This only decides where your time goes.</p>
          <Quiz title={exam.settings.subject} questions={exam.check} label={(q) => topicName(q.topicId)} doneLabel="See my plan" onDone={finishCheck} />
        </main>
      )}

      {screen === "plan" && exam && plan && (
        <Plan key={keyOf(exam) + exam.settings.hoursPerDay} course={mine} onSheet={() => show("sheet")} onAnswers={answers} onGuide={() => show("guide")} onMock={() => show("mock")} running={!!exam.run}
          onExtend={() => week(exam.topics, "You have a fresh week. Chapters that pay the most marks come first again.")}
          onRound={() => week(secondRound(exam.topics), "Second round. Go fast: watch, recall, practise. Chapters you found hard come first.")}
          onReset={() => confirm.current?.showModal()} plan={plan} topics={exam.topics} settings={exam.settings} docs={exam.docs} today={today}
          update={exam.update} party={party} busy={busy}
          onDismiss={() => { setExam({ ...exam, update: null }); setParty(false); document.querySelector<HTMLElement>("main h1")?.focus({ preventScroll: true }); }}
          undo={previous?.checked ? () => { setExam(previous); setPrevious(null); } : null}
          onStudy={openStudy} onFix={(id) => openStudy(id, true)} onMissed={missed} onHours={hours}
          onEdit={(id, marks) => edit(exam.topics.map((t) => (t.id === id ? { ...t, marks } : t)), `${topicName(id)} is now set to ${marks} ${marks === 1 ? "mark" : "marks"} per paper.`)}
          onRemove={(id) => edit(exam.topics.filter((t) => t.id !== id), `Removed ${topicName(id)} from your exam.`)} />
      )}

      {screen === "study" && exam && study && (study.material ? (
        <Chapter key={study.topicId} data={study.material} subject={exam.settings.subject} minutes={study.minutes}
          ai={ai && exam.source !== "stored"} missed={(exam.missed?.[study.topicId] ?? []).map((m) => (typeof m === "string" ? { question: m, picked: "", right: "" } : m))} scores={exam.written ?? {}}
          seen={exam.seen ?? []} onSeen={(id) => setExam({ ...exam, seen: [...new Set([...(exam.seen ?? []), id])] })}
          onWrote={(id, m) => setExam({ ...exam, written: { ...exam.written, [id]: m } })} onGuide={() => { setStudy({ ...study, back: true, fix: false }); show("guide"); }} startAt={study.back ? "write" : study.fix ? "fix" : "learn"}
          onBack={() => { abort.current?.abort(); setStudy(null); show("plan"); }}
          onDone={finishQuiz} onFresh={ai && exam.courseId ? () => freshQuestions(study.topicId) : null} />
      ) : (
        <main className="wrap narrow">
          <button className="btn text" onClick={() => { abort.current?.abort(); setStudy(null); show("plan"); }}><Icon name="back" /> My plan</button>
          <h1 tabIndex={-1}>{topicName(study.topicId)}</h1>
          <p className="lead">{study.error || "Writing a short lesson from your files."}</p>
          <Steps steps={study.steps} live={!study.error} />
          {study.error && <button className="btn primary" onClick={() => openStudy(study.topicId)}>Try again</button>}
        </main>
      ))}

      <dialog ref={confirm} aria-labelledby="dlg">
        <h2 id="dlg">Start this subject over?</h2>
        <p>This deletes your plan and progress for {exam?.settings.subject ?? "this subject"} from this device. Other subjects stay.</p>
        <div className="row">
          <button className="btn primary" onClick={() => { confirm.current?.close(); reset(); }}>Delete and start over</button>
          <button className="btn plain" onClick={() => confirm.current?.close()}>Keep my plan</button>
        </div>
      </dialog>
    </>
  );
}
