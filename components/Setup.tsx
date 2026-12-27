"use client";
import { useRef, useState } from "react";
import { addDays, daysBetween } from "@/lib/planner";
import { localToday, readFile } from "@/lib/client";
import { MAX_DOCS, MAX_DOC_CHARS, MAX_TOTAL_CHARS, type Doc, type Settings } from "@/lib/types";
import { Icon } from "./art";

const kinds = { paper: "Past paper", syllabus: "Syllabus", notes: "Notes" };

export default function Setup({ ai, docs, setDocs, onDone, onSample }: {
  ai: boolean;
  docs: Doc[];
  setDocs: (f: (d: Doc[]) => Doc[]) => void;
  onDone: (s: Settings) => void;
  onSample: () => void;
}) {
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);
  const [paste, setPaste] = useState("");
  const [pasteKind, setPasteKind] = useState<Doc["kind"]>("paper");
  const [form, setForm] = useState({ subject: "", examDate: addDays(localToday(), 3), hours: "3", total: "100", target: "60" });
  const [tried, setTried] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const head = useRef<HTMLHeadingElement>(null);

  const add = (next: Doc[]) => {
    const problems: string[] = [];
    let list = [...docs];
    for (const d of next) {
      if (list.length >= MAX_DOCS) problems.push(`You can add up to ${MAX_DOCS} files.`);
      else if (list.reduce((s, x) => s + x.text.length, 0) + d.text.length > MAX_TOTAL_CHARS)
        problems.push(`${d.name} doesn't fit. Remove a file to make room.`);
      else list = [...list, d];
    }
    setDocs(() => list);
    return problems;
  };
  const take = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true);
    const done = await Promise.allSettled([...files].map(readFile));
    const problems = add(done.flatMap((r) => (r.status === "fulfilled" ? [r.value] : [])));
    setErrors([...done.flatMap((r) => (r.status === "rejected" ? [(r.reason as Error).message] : [])), ...new Set(problems)]);
    setBusy(false);
    if (input.current) input.current.value = "";
  };
  const go = (n: number) => {
    setStep(n);
    requestAnimationFrame(() => { head.current?.focus(); scrollTo(0, 0); });
  };

  const num = (s: string) => (s.trim() === "" ? NaN : Number(s));
  const gap = form.examDate ? daysBetween(localToday(), form.examDate) : NaN;
  const bad = {
    subject: form.subject.trim() ? "" : "Add your subject.",
    examDate: gap >= 0 && gap <= 60 ? "" : "Pick a date from today to 60 days ahead.",
    hours: num(form.hours) >= 0.5 && num(form.hours) <= 16 ? "" : "Enter between 0.5 and 16 hours.",
    total: num(form.total) >= 10 && num(form.total) <= 500 ? "" : "Enter between 10 and 500 marks.",
    target: num(form.target) >= 1 && num(form.target) <= num(form.total) ? "" : "Enter a target up to the total marks.",
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    const first = Object.entries(bad).find(([, v]) => v);
    if (first) return document.getElementById(first[0])?.focus();
    onDone({ subject: form.subject.trim(), examDate: form.examDate, hoursPerDay: num(form.hours), totalMarks: num(form.total), target: num(form.target) });
  };
  const field = (id: keyof typeof form, label: string, props: React.InputHTMLAttributes<HTMLInputElement>, hint?: string) => (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} value={form[id]} onChange={(e) => setForm({ ...form, [id]: e.target.value })}
        aria-invalid={tried && !!bad[id]} aria-describedby={`${id}-d`} {...props} />
      <p id={`${id}-d`} className={tried && bad[id] ? "err" : "small"}>{(tried && bad[id]) || hint}</p>
    </div>
  );

  return (
    <main className="wrap narrow">
      <p className="stepper">Step {step} of 2</p>
      {step === 1 ? (
        <>
          <h1 ref={head} tabIndex={-1}>Drop in what you’ve got</h1>
          <p className="lead">Two or three past papers and a syllabus are plenty.</p>
          {!ai && (
            <div className="note warn">
              <p><strong>The AI isn’t connected on this site yet,</strong> so it can’t read your own files. The sample exam still works.</p>
              <button className="btn plain" onClick={onSample}>Try the sample exam</button>
            </div>
          )}
          <div className={`drop ${over ? "over" : ""}`}
            onDragOver={(e) => { e.preventDefault(); setOver(true); }}
            onDragLeave={() => setOver(false)}
            onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files); }}>
            <Icon name="upload" size={44} />
            <button className="btn primary" disabled={busy} onClick={() => input.current?.click()}>{busy ? "Reading files…" : "Choose files"}</button>
            <p>or drop them here. PDF, TXT or MD.</p>
            <p className="small">Their text is sent to an AI service, so leave out anything private.</p>
            <input ref={input} type="file" multiple hidden accept=".pdf,.txt,.md" onChange={(e) => take(e.target.files)} />
          </div>
          <div role="alert">{errors.map((e) => <p key={e} className="err">{e}</p>)}</div>
          {docs.length > 0 && (
            <ul className="files">
              {docs.map((d) => (
                <li key={d.id}>
                  <Icon name="file" />
                  <span className="fname">{d.name}</span>
                  <select aria-label={`Type of ${d.name}`} value={d.kind}
                    onChange={(e) => setDocs((l) => l.map((x) => (x.id === d.id ? { ...x, kind: e.target.value as Doc["kind"] } : x)))}>
                    {Object.entries(kinds).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                  <button className="iconbtn" aria-label={`Remove ${d.name}`} onClick={() => setDocs((l) => l.filter((x) => x.id !== d.id))}><Icon name="cross" /></button>
                </li>
              ))}
            </ul>
          )}
          <details className="paste">
            <summary>Paste text instead <Icon name="down" /></summary>
            <label htmlFor="paste">Questions, syllabus or notes</label>
            <textarea id="paste" rows={6} maxLength={MAX_DOC_CHARS} value={paste} onChange={(e) => setPaste(e.target.value)} />
            <div className="row">
              <select aria-label="Type of pasted text" value={pasteKind} onChange={(e) => setPasteKind(e.target.value as Doc["kind"])}>
                {Object.entries(kinds).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
              <button className="btn plain" disabled={paste.trim().length < 40} onClick={() => {
                setErrors(add([{ id: crypto.randomUUID(), name: `Pasted ${kinds[pasteKind].toLowerCase()} ${docs.length + 1}`, kind: pasteKind, text: paste.trim() }]));
                setPaste("");
              }}>Add text</button>
            </div>
          </details>
          <div className="actions">
            <button className="btn primary big" disabled={!docs.length || !ai || busy} onClick={() => go(2)}>Next: your time <Icon name="arrow" /></button>
            {ai && !docs.length && <p className="small">Add at least one file to continue.</p>}
            {docs.length > 0 && !docs.some((d) => d.kind === "paper") && <p className="small">No past papers yet. Without them, every topic counts equally.</p>}
          </div>
        </>
      ) : (
        <form onSubmit={submit} noValidate>
          <h1 ref={head} tabIndex={-1}>How much time is left?</h1>
          <p className="lead">Be honest about your hours. A plan you can keep works better.</p>
          {field("subject", "Subject", { type: "text", maxLength: 120, autoComplete: "off", placeholder: "e.g. Database Systems" })}
          <div className="pair">
            {field("examDate", "Exam date", { type: "date", min: localToday(), max: addDays(localToday(), 60) })}
            {field("hours", "Study hours per day", { type: "number", min: 0.5, max: 16, step: 0.5, inputMode: "decimal" })}
            {field("total", "Total marks", { type: "number", min: 10, max: 500, inputMode: "numeric" })}
            {field("target", "Marks you’re aiming for", { type: "number", min: 1, inputMode: "numeric" })}
          </div>
          <div className="actions">
            <button className="btn primary big">Find my marks <Icon name="arrow" /></button>
            <button type="button" className="btn text" onClick={() => go(1)}><Icon name="back" /> Back to files</button>
          </div>
        </form>
      )}
    </main>
  );
}
