"use client";
import { useState } from "react";
import { courseTitle, type Course } from "@/lib/course";
import { chapterAnswers, mostAsked, yearsAsked } from "@/lib/course/answers";
import type { Topic } from "@/lib/types";
import { Icon } from "./art";
import Write from "./Write";

/** What our set of past papers holds, in plain words, so nobody takes it for more than it is. */
const PAPERS = {
  ssc: "From the Maharashtra board papers of 2019 to 2026. There was no written exam in the spring of 2021, so that year means the September paper.",
  cbse: "From CBSE papers up to 2026. There was no exam in 2021, and the 2022 paper covered only half of the syllabus.",
};
const STEP = 20;

/** The questions a board repeats, from the whole subject, with those of the most years first. */
export default function Asked({ course, ai, topics, scores, onBack, onGuide, onWrote }: {
  course: Course;
  ai: boolean;
  topics: Topic[];
  scores: Record<string, number>;
  onBack: () => void;
  onGuide: () => void;
  onWrote: (id: string, marks: number) => void;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const [only, setOnly] = useState("");
  const [shown, setShown] = useState(STEP);
  const all = mostAsked(topics.flatMap((t) => chapterAnswers(t.id, course.board)), course.board);
  const list = only ? all.filter((a) => a.chapter === only) : all;
  const name = (id: string) => topics.find((t) => t.id === id)?.name ?? "";
  return (
    <main className="wrap write asked-page">
      <button className="btn text" onClick={onBack}><Icon name="back" /> My plan</button>
      <h1 tabIndex={-1}>Most asked questions</h1>
      <p className="lead">{courseTitle(course)}. These came in the most years, so start at the top. Nobody can promise what comes next, so finish your chapters too.</p>
      <label className="pick-chapter">Chapter
        <select value={only} onChange={(e) => { setOnly(e.target.value); setShown(STEP); setOpen(null); }}>
          <option value="">All chapters</option>
          {topics.filter((t) => all.some((a) => a.chapter === t.id)).map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
      </label>
      <Write title={only ? name(only) : "The whole subject"} groups={[{ list: list.slice(0, shown) }]} whole={list} years={(a) => yearsAsked(a, course.board)} place={only ? undefined : (a) => name(a.chapter)}
        subject={course.name} ai={ai} scores={scores} open={open} onOpen={setOpen} onDone={onWrote} onGuide={onGuide} />
      {shown < list.length && <div className="actions"><button className="btn plain" onClick={() => setShown(shown + STEP)}>Show {Math.min(STEP, list.length - shown)} more</button></div>}
      <p className="small">{PAPERS[course.board]} The years show papers that had this question or one very like it, often with other numbers or words.</p>
    </main>
  );
}
