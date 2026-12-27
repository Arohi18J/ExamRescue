"use client";
import { useState } from "react";
import { addDays, daysBetween, passPath, TIER_NAMES, type Change, type Plan as PlanT, type Tier } from "@/lib/planner";
import { duration, niceDate } from "@/lib/client";
import { chapter, PASS_LINE, sheetName, type Course } from "@/lib/course";
import type { Doc, Settings, Topic } from "@/lib/types";
import { Icon, Meter } from "./art";

export type Busy = { first: boolean; text: string };
/** first marks the very first plan, which has no earlier one to compare with. */
export type Update = { message: string; first: boolean; changes: Change[]; from: number; to: number; by: "ai" | "rules"; steps: string[]; /** A chapter that went badly, where the teacher can look for the cause. */ fix?: string };

const marks = (n: number) => (n > 0 && n < 0.5 ? "Under 1 mark" : `${Math.round(n * 10) / 10} ${n === 1 ? "mark" : "marks"}`);
const tiers: { tier: Tier; hint: string }[] = [
  { tier: "study", hint: "Most marks for your time" },
  { tier: "revise", hint: "A short refresh is enough" },
  { tier: "skip", hint: "Other topics pay more for the time you have" },
  { tier: "done", hint: "You passed the quiz" },
];

export default function Plan({ course, running, onSheet, onAnswers, onGuide, onMock, onExtend, onRound, onReset, plan, topics, settings, docs, today, update, party, undo, busy, onDismiss, onStudy, onFix, onMissed, onHours, onEdit, onRemove }: {
  /** Set for the built-in Class 10 courses. */
  course: Course | undefined;
  /** True while a practice paper is started but not finished. */
  running: boolean;
  onSheet: () => void;
  /** Opens the answers of one chapter, or of all with "". */
  onAnswers: (chapter: string) => void;
  onGuide: () => void;
  onMock: () => void;
  onExtend: () => void;
  /** Starts every chapter again as quick revision. */
  onRound: () => void;
  onReset: () => void;
  plan: PlanT;
  topics: Topic[];
  settings: Settings;
  docs: Doc[];
  today: string;
  update: Update | null;
  /** True right after a topic is passed. */
  party: boolean;
  undo: (() => void) | null;
  busy: Busy | null;
  onDismiss: () => void;
  onStudy: (id: string) => void;
  /** Opens a chapter with the talk that finds out why it went badly. */
  onFix: (id: string) => void;
  onMissed: (id: string, minutes: number) => void;
  onHours: (h: number) => void;
  onEdit: (id: string, marks: number) => void;
  onRemove: (id: string) => void;
}) {
  const [hours, setHours] = useState(String(settings.hoursPerDay));
  const name = (id: string) => topics.find((t) => t.id === id)?.name ?? "Removed topic";
  const next = plan.sessions[0];
  const nextTopic = next && plan.topics.find((t) => t.id === next.topicId)!;
  /** Days until the real exam. A course can be planned to finish earlier. */
  const left = daysBetween(today, course?.examDate ?? settings.examDate);
  const early = course && settings.examDate < course.examDate;
  const over = daysBetween(today, settings.examDate) < 0 || (early && settings.examDate <= today);
  const finished = topics.filter((t) => t.done).length;
  const all = finished === topics.length;
  const day = (iso: string) =>
    iso === today ? "Today" : iso === addDays(today, 1) ? "Tomorrow"
      : new Date(`${iso}T12:00:00`).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short" });
  const dates = [...new Set(plan.sessions.map((s) => s.date))];
  const h = Number(hours);
  const papers = docs.filter((d) => d.kind === "paper").length;
  const need = course ? Math.ceil((course.total * PASS_LINE[course.board]) / 100) : 0;
  const path = course ? passPath(plan, need) : null;
  const short = settings.target - plan.reach;

  return (
    <main className="wrap plan" aria-busy={!!busy}>
      <header className="plan-head">
        <h1 tabIndex={-1}>{settings.subject}</h1>
        <p>{left < 0 ? "The exam date has passed" : left === 0 ? "Your exam is today" : `Exam in ${left} ${left === 1 ? "day" : "days"}`}{left >= 0 && (course ? `. ${finished} of ${topics.length} chapters done${early && !over && !all ? `, and the rest by ${niceDate(settings.examDate)}` : ""}` : `, ${duration(plan.minutesLeft)} of study time left`)}</p>
        {course && (
          <div className="tools">
            <button className="btn sunny" onClick={() => onAnswers("")}><Icon name="star" /> Questions and answers</button>
            <button className="btn plain" onClick={onSheet}><Icon name="file" /> {sheetName(course)}</button>
            <button className="btn plain" onClick={onGuide}><Icon name="pencil" /> How to write answers</button>
            <button className={running ? "btn sunny" : "btn plain"} onClick={onMock}><Icon name="clock" /> {running ? "Go on with your paper" : "Practice papers"}</button>
          </div>
        )}
      </header>

      <div className="changes" aria-live="polite">
        {busy && <section className="change"><h2>{busy.first ? "Building your plan…" : "Replanning…"}</h2><p>{busy.text}</p></section>}
        {!busy && update && (
          <section className="change">
            {party && <Confetti />}
            <div className="change-top">
              <div>
                <h2>{update.first ? "Your plan is ready" : party ? (course ? "Chapter done!" : "Topic done!") : "Plan updated"}</h2>
                <p>{update.message}</p>
              </div>
              <p className="delta">
                <span className="sr">Marks within reach: {update.first ? "" : `${update.from} before, `}{update.to} now.</span>
                <strong aria-hidden="true">{!update.first && update.from !== update.to && <>{update.from}<Icon name="arrow" size={26} /></>}{update.to}</strong>
                <span aria-hidden="true">marks within reach{!update.first && update.from === update.to && ", same as before"}</span>
              </p>
            </div>
            {update.changes.length > 0 && (
              <ul className="moves">
                {update.changes.map((c) => (
                  <li key={c.topicId}>
                    <strong>{name(c.topicId)}</strong>
                    <span>{c.from !== c.to ? `${TIER_NAMES[c.from]} to ${TIER_NAMES[c.to]}` : `${Math.abs(c.minutes)} min ${c.minutes > 0 ? "more" : "less"}`}</span>
                  </li>
                ))}
              </ul>
            )}
            {update.steps.length > 0 && (
              <details><summary>See the agent’s steps <Icon name="down" /></summary><ol className="steps">{update.steps.map((s, i) => <li key={i}>{s}</li>)}</ol></details>
            )}
            <div className="row">
              {update.fix && <button className="btn sunny" onClick={() => onFix(update.fix!)}>Find what’s blocking me <Icon name="arrow" /></button>}
              <button className={update.fix ? "btn pale" : "btn sunny"} onClick={onDismiss}>Got it</button>
              {undo && <button className="btn text" onClick={undo}>Undo</button>}
              <span className="small">{update.by === "ai" ? "Decided by the AI agent" : "Worked out by built-in rules, without AI"}</span>
            </div>
          </section>
        )}
      </div>

      <section className="next">
        {next ? (
          <>
            <p className="kicker">Up next{next.date !== today && `, ${day(next.date).toLowerCase()}`}</p>
            <h2 lang={chapter(next.topicId)?.lang}>{name(next.topicId)}</h2>
            <p>Worth about {marks(Math.max(0.5, Math.round(nextTopic.worth * 2) / 2))} of {settings.totalMarks}. Takes {duration(next.minutes)}.</p>
            <div className="row">
              <button className="btn primary big" disabled={!!busy} onClick={() => onStudy(next.topicId)}>{course ? "Start learning" : "Start session"} <Icon name="arrow" /></button>
              <button className="btn ghost" disabled={!!busy} onClick={() => onMissed(next.topicId, next.minutes)}>I missed this</button>
            </div>
          </>
        ) : (
          <>
            <h2>{left < 0 ? "This exam is over" : course && all ? "All chapters done!" : over && !all ? "Need a few more days?" : plan.minutesLeft < 5 ? "Your study time is used up" : "Nothing left to study"}</h2>
            <p>{left < 0 ? "Hope it went well. Start another subject whenever you’re ready."
              : course && all ? (left > 0 ? "A quick second round, 15 minutes a chapter, is what makes it stay in your head." : "You’ve done the work. Read the last-evening sheet once, and go.")
              : over && !all ? `You’ve finished ${finished} of ${topics.length} chapters, and there’s still time before the exam.`
              : plan.minutesLeft < 5 ? "Add more study hours per day if you can. Otherwise, rest well."
              : "Every topic is done or skipped. Get some sleep before the exam."}</p>
            {left > 0 && course && all && <div className="row"><button className="btn primary big" onClick={onMock}>Take a practice paper <Icon name="arrow" /></button><button className="btn ghost" onClick={onRound}>Start the second round</button></div>}
            {left > 0 && over && !all && <div className="row"><button className="btn primary big" onClick={onExtend}>Plan another week <Icon name="arrow" /></button></div>}
          </>
        )}
      </section>

      <aside className="reach">
        <h2>Marks within reach</h2>
        <Meter now={plan.now} reach={plan.reach} total={settings.totalMarks} target={settings.target} />
        <ul className="keys">
          <li><i style={{ background: "var(--ink)" }} />{plan.now} now</li>
          <li><i style={{ background: "var(--buoy)" }} />{plan.reach} if you follow the plan</li>
          <li><i className="tick" />{settings.target} target</li>
        </ul>
        <p className="small">{short > 0 ? `About ${short} short of your target. More hours would help most.` : "Your target is within reach."} This is an estimate from {course ? "usual chapter marks" : "past papers"} and your quiz answers.</p>
        {course && (
          <div className="pass">
            <h3>Pass line: {need} marks</h3>
            <p>{!path ? "This plan doesn’t reach it yet. Add a little more time each day."
              : !path.chapters.length ? "You’re probably past it already. Now collect more marks."
              : `Learn just the first ${path.chapters.length === 1 ? "chapter" : `${path.chapters.length} chapters`} of your plan well and you could be there. That’s about ${duration(path.minutes)} of study.`}</p>
            {path && path.chapters.length > 0 && <ol>{path.chapters.slice(0, 5).map((id) => <li key={id}>{name(id)}</li>)}{path.chapters.length > 5 && <li>and {path.chapters.length - 5} more</li>}</ol>}
            <p className="small">{PASS_LINE[course.board]}% of this paper. Ask your school for the full rules.</p>
          </div>
        )}
        <form className="hours" onSubmit={(e) => { e.preventDefault(); if (h >= 0.5 && h <= 16 && h !== settings.hoursPerDay) onHours(h); }}>
          <label htmlFor="h">Study hours per day</label>
          <div className="row">
            <input id="h" type="number" min={0.5} max={16} step={0.5} inputMode="decimal" value={hours} onChange={(e) => setHours(e.target.value)} />
            <button className="btn plain" disabled={!!busy || !(h >= 0.5 && h <= 16) || h === settings.hoursPerDay}>Update</button>
          </div>
        </form>
      </aside>

      <div className="plan-main">
        {tiers.map(({ tier, hint }) => {
          const rows = plan.topics.filter((t) => t.tier === tier).sort((a, b) => b.worth - a.worth);
          if (!rows.length) return null;
          return (
            <section key={tier} className={`tier ${tier}`}>
              <h2>{TIER_NAMES[tier]}</h2>
              <p>{hint}</p>
              <ul>
                {rows.map((p) => {
                  const t = topics.find((x) => x.id === p.id)!;
                  const cameUp = new Set(t.evidence.map((e) => e.docId)).size;
                  return (
                    <li key={p.id}>
                      <details>
                        <summary>
                          <span className="tname" lang={chapter(t.id)?.lang}>{t.name}</span>
                          <span className="tmeta">{marks(p.worth < 0.5 ? p.worth : Math.round(p.worth))}{p.minutes ? `, ${duration(p.minutes)}` : ""}</span>
                          <Icon name="down" />
                        </summary>
                        <div className="why">
                          <p>
                            {course ? "" : papers ? (cameUp ? `Came up in ${cameUp} of ${papers} papers.` : "In the syllabus, but not in these papers.") : "No past papers added, so all topics count equally."}{" "}
                            {t.mastery === null ? "Not tested yet." : `Your answers suggest you know about ${Math.round(t.mastery * 100)}% of it.`}
                          </p>
                          {t.evidence.length > 0 && (
                            <ul className="quotes">
                              {t.evidence.map((e, i) => (
                                <li key={i}><q>{e.quote}</q><span>{docs.find((d) => d.id === e.docId)?.name}, {marks(e.marks)}</span></li>
                              ))}
                            </ul>
                          )}
                          <div className="row edit">
                            <button className="btn plain" disabled={!!busy} onClick={() => onStudy(p.id)}>{tier === "done" ? "Study again" : "Study this"}</button>
                            {course && <button className="btn plain" onClick={() => onAnswers(p.id)}>See answers</button>}
                            {papers > 0 && (
                              <label>Marks per paper
                                <input type="number" min={0} max={200} step={0.5} defaultValue={t.marks} key={t.marks}
                                  onBlur={(e) => { const v = e.target.valueAsNumber; if (v >= 0 && v <= 200 && v !== t.marks) onEdit(t.id, v); }} />
                              </label>
                            )}
                            {topics.length > 1 && <button className="btn text" onClick={() => onRemove(p.id)}>Not in my exam</button>}
                          </div>
                        </div>
                      </details>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}

        {dates.length > 0 && (
          <section className="sched">
            <h2>Your schedule</h2>
            <div className="days">
              {dates.map((d) => (
                <div key={d}>
                  <h3>{day(d)}</h3>
                  <ul>{plan.sessions.filter((s) => s.date === d).map((s, i) => (
                    <li key={i} className={s.tier}><span>{name(s.topicId)}</span><span>{s.minutes} min</span></li>
                  ))}</ul>
                </div>
              ))}
            </div>
          </section>
        )}
        <button className="btn text over" onClick={onReset}>{course ? "Start this subject over" : "Delete this exam"}</button>
      </div>
    </main>
  );
}

const colours = ["var(--sun)", "var(--buoy)", "#fff", "#5f7bff", "#ff9cbb"];
function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 28 }, (_, i) => (
        <i key={i} style={{ left: `${(i * 37) % 100}%`, background: colours[i % 5], animationDelay: `${(i % 7) * 0.08}s`, animationDuration: `${1.5 + (i % 5) * 0.22}s` }} />
      ))}
    </div>
  );
}
