"use client";
import { useMemo, useState } from "react";
import { BOARDS, courseTitle, courseTopics, COURSES, plain, type Course } from "@/lib/course";
import { chapterAnswers, mostAsked, yearsAsked } from "@/lib/course/answers";
import { Icon } from "./art";
import Write from "./Write";

/** What our set of past papers holds, in plain words, so nobody takes it for more than it is. */
const PAPERS = {
  ssc: "From the Maharashtra board papers of 2019 to 2026. There was no written exam in the spring of 2021, so that year means the September paper.",
  cbse: "From CBSE papers up to 2026. There was no exam in 2021, and the 2022 paper covered only half of the syllabus.",
};
const STEP = 20;

/** Every solved question of a subject on one page. It needs no plan, and a tap on a question shows its answer. */
export default function Answers({ course, chapter, ai, scores, back, onBack, onCourse, onChapter, onGuide, onWrote }: {
  course: Course;
  /** Only this chapter, or "" for all of them. */
  chapter: string;
  ai: boolean;
  scores: Record<string, number>;
  back: string;
  onBack: () => void;
  onCourse: (id: string) => void;
  onChapter: (id: string) => void;
  onGuide: () => void;
  onWrote: (id: string, marks: number) => void;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const [find, setFind] = useState("");
  const [shown, setShown] = useState(STEP);
  const { topics, all } = useMemo(() => {
    const topics = courseTopics(course.id);
    const every = topics.flatMap((t) => chapterAnswers(t.id, course.board));
    const top = mostAsked(every, course.board);
    return { topics, all: [...top, ...every.filter((a) => !top.includes(a))] };
  }, [course]);
  const words = find.toLowerCase().split(/\s+/).filter(Boolean);
  const list = all.filter((a) => {
    if (chapter && a.chapter !== chapter) return false;
    if (!words.length) return true;
    const text = plain([a.question, a.passage, a.reason, ...a.parts.map((p) => p.question)].filter(Boolean).join(" ")).toLowerCase();
    return words.every((w) => text.includes(w));
  });
  const name = (id: string) => topics.find((t) => t.id === id)?.name ?? "";
  const fresh = () => { setShown(STEP); setOpen(null); };
  return (
    <main className="wrap write asked-page">
      <button className="btn text" onClick={onBack}><Icon name="back" /> {back}</button>
      <h1 tabIndex={-1}>Questions and answers</h1>
      <p className="lead">Tap a question to see its answer.{course.language ? "" : " The ones the board asked in the most years come first."}</p>
      <div className="filters">
        <label>Subject
          <select value={course.id} onChange={(e) => { fresh(); setFind(""); onCourse(e.target.value); }}>
            {(["cbse", "ssc"] as const).map((b) => <optgroup key={b} label={BOARDS[b].name}>{COURSES.filter((c) => c.board === b).map((c) => <option key={c.id} value={c.id}>{courseTitle(c)}</option>)}</optgroup>)}
          </select>
        </label>
        <label>Chapter
          <select value={chapter} onChange={(e) => { fresh(); onChapter(e.target.value); }}>
            <option value="">All chapters</option>
            {topics.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </label>
        <label>Find a question
          <input type="search" value={find} placeholder="Type a word" onChange={(e) => { fresh(); setFind(e.target.value); }} />
        </label>
      </div>
      <p className="sr" aria-live="polite">{list.length} {list.length === 1 ? "question" : "questions"}</p>
      {list.length ? (
        <Write key={course.id} direct title={chapter ? name(chapter) : courseTitle(course)} groups={[{ list: list.slice(0, shown) }]} whole={list} years={(a) => yearsAsked(a, course.board)} place={chapter ? undefined : (a) => name(a.chapter)}
          subject={course.name} ai={ai} scores={scores} open={open} onOpen={setOpen} onDone={onWrote} onGuide={onGuide} />
      ) : (
        <div className="note"><p>No question here has those words. Try one shorter word{chapter ? ", or look in all chapters" : ""}.</p>
          <button className="btn plain" onClick={() => { fresh(); setFind(""); onChapter(""); }}>Show all questions</button></div>
      )}
      {shown < list.length && <div className="actions"><button className="btn plain" onClick={() => setShown(shown + STEP)}>Show {Math.min(STEP, list.length - shown)} more</button></div>}
      {!course.language && <p className="small">{PAPERS[course.board]} The years show papers that had this question or one very like it, often with other numbers or words.</p>}
    </main>
  );
}
