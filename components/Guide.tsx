"use client";
import { useState } from "react";
import { courseTitle, courseTopics, type Course } from "@/lib/course";
import { HABITS, HOW, howTo, LANGUAGE_HABITS, LANGUAGE_STUCK, paceOf, STUCK } from "@/lib/course/guide";
import { shapeOf, toWrite } from "@/lib/course/mock";
import { duration } from "@/lib/client";
import { chapterVoice } from "@/lib/voice";
import { useSay } from "@/lib/useSay";
import { Icon } from "./art";
import { markName } from "./Answer";
import Listen from "./Listen";
import Teacher from "./Teacher";

/** How to write every type of answer, and how the student's own paper is built. */
export default function Guide({ course, back, onBack, onMock }: { course: Course; back: string; onBack: () => void; /** Opens the practice papers, which need a plan. */ onMock: (() => void) | null }) {
  const cbse = course.board === "cbse";
  const used = new Set(courseTopics(course.id).flatMap((t) => toWrite(t.id, course.id).map((a) => howTo(a).id)));
  const list = HOW.filter((h) => (h.id === "mcq" && !course.language) || used.has(h.id));
  const [open, setOpen] = useState(list[0].id);
  const { now, say, stop } = useSay();
  const how = list.find((h) => h.id === open)!;
  const { minutes, rows } = shapeOf(course.id);
  const spare = minutes - rows.reduce((s, r) => s + r.minutes, 0);
  const parts = [...new Set(rows.map((r) => r.title))];
  return (
    <main className="wrap guide">
      <button className="btn text" onClick={onBack}><Icon name="back" /> {back}</button>
      <h1 tabIndex={-1}>How to write answers</h1>
      <p className="lead">You may know the chapter and still lose marks in the writing. Here is how to keep them.</p>

      <section>
        <h2>Pick a type of question</h2>
        <div className="types">
          <div className="chips" role="group" aria-label="Types of question">
            {list.map((h) => <button key={h.id} aria-pressed={h.id === open} onClick={() => { stop(); setOpen(h.id); }}>{h.name}</button>)}
          </div>
          <div className="type-card" aria-live="polite">
            <h3>{how.name}</h3>
            <ol>{how.steps.map((s) => <li key={s}>{s}</li>)}</ol>
            <div className="easy"><Teacher talking={!!now} size={72} /><div><p>{how.say}</p>
              <Listen on={!!now} label="Listen" onStart={() => say("how", [how.say], chapterVoice("guide"), HOW.indexOf(how))} onStop={stop} /></div></div>
          </div>
        </div>
      </section>

      <section>
        <h2>Know your paper</h2>
        <p>{courseTitle(course)}: {course.total} marks in {duration(minutes)}. Give each mark about {paceOf(course) === 2 ? "2 minutes" : "two and a half minutes"}, and keep the last {spare} minutes to check.</p>
        <div className="table">
          <table>
            <thead><tr><th scope="col">Part</th><th scope="col">What to do</th><th scope="col">Questions</th><th scope="col">Marks</th><th scope="col">Time</th></tr></thead>
            {parts.map((t) => (
              <tbody key={t}>
                {rows.filter((r) => r.title === t).map((r, i, all) => (
                  <tr key={i}>
                    {i === 0 && <th scope="rowgroup" rowSpan={all.length}>{t}</th>}
                    <td>{r.how}</td><td>{r.count < r.give ? `${r.count} of ${r.give}` : r.give}, {markName(r.each)}{r.give > 1 ? " each" : ""}</td><td>{r.marks}</td><td>{r.minutes} min</td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
        <p className="small">{cbse ? "From the 2026-27 sample papers. In CBSE papers some questions also let you choose one of two." : course.language ? "Put together from online descriptions of recent papers. In the real paper, most passages and poems come from your textbook." : "From recent board papers."} Boards do change this, so check it with your teacher. {onMock && <button className="inline" onClick={onMock}>Try a practice paper</button>}</p>
      </section>

      <section>
        <h2>Five habits that save marks</h2>
        <ol className="habits">{(course.language ? LANGUAGE_HABITS : HABITS).map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
      </section>

      <section className="stuck">
        <h2>When you’re stuck</h2>
        <ol>{(course.language ? LANGUAGE_STUCK : STUCK).map((s) => <li key={s}>{s}</li>)}</ol>
      </section>
    </main>
  );
}
