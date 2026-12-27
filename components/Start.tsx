"use client";
import { useState } from "react";
import { addDays, daysBetween } from "@/lib/planner";
import { localToday, niceDate } from "@/lib/client";
import { courseSettings, courseTitle, courseTopics, type Course } from "@/lib/course";
import type { Settings } from "@/lib/types";
import { Icon } from "./art";

const HOURS = [[0.5, "30 min"], [1, "1 hour"], [2, "2 hours"], [3, "3 hours"]] as const;
const GOALS = [[45, "Pass safely"], [60, "60%"], [80, "80% or more"]] as const;

function Choice<T extends number>({ name, legend, options, value, onChange }: { name: string; legend: string; options: readonly (readonly [T, string])[]; value: T; onChange: (v: T) => void }) {
  return (
    <fieldset className="choice">
      <legend>{legend}</legend>
      <div>{options.map(([v, label]) => <label key={v}><input type="radio" name={name} checked={value === v} onChange={() => onChange(v)} /><span>{label}</span></label>)}</div>
    </fieldset>
  );
}

/** Three taps, then the student is in. */
export default function Start({ course, onDone }: { course: Course; onDone: (s: Settings, zero: boolean) => void }) {
  const today = localToday();
  const gap = daysBetween(today, course.examDate);
  const spans = ([[3, "3 days"], [7, "1 week"], [14, "2 weeks"]] as [number, string][]).filter(([d]) => d < gap);
  const all: [number, string][] = [...spans, [Math.max(gap, 1), "Till the exam"]];
  const [days, setDays] = useState(all.find(([d]) => d === 7)?.[0] ?? all[all.length - 1][0]);
  const [hours, setHours] = useState<number>(2);
  const [goal, setGoal] = useState<number>(60);
  const settings = () => courseSettings(course, addDays(today, days), hours, goal);

  return (
    <main className="wrap narrow begin-course">
      <h1 tabIndex={-1}>{courseTitle(course)}</h1>
      <p className="lead">{courseTopics(course.id).length} chapters, {course.total} marks.{gap >= 0 && ` Your paper is on ${niceDate(course.examDate)}.`}</p>
      {course.language && <div className="which"><p>{course.language}</p><p>You learn how to do each part: reading, grammar and writing. The lessons and poems of your textbook aren’t in this app, so read those from your book too.</p></div>}
      <Choice name="days" legend="Finish the chapters in" options={all} value={days} onChange={setDays} />
      <Choice name="hours" legend="Time you can study each day" options={HOURS} value={hours} onChange={setHours} />
      <Choice name="goal" legend="Your goal" options={GOALS} value={goal} onChange={setGoal} />
      <div className="ways">
        <button className="btn primary big" onClick={() => onDone(settings(), false)}>Take a 6-question check <Icon name="arrow" /></button>
        <button className="btn plain big" onClick={() => onDone(settings(), true)}>I’m starting from zero</button>
      </div>
      <p className="small">The check saves you time by skipping what you already know. The exam date comes from published timetables, so match it with your hall ticket.</p>
    </main>
  );
}
