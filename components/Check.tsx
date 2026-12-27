"use client";
import { useEffect, useRef, useState } from "react";
import { callMarker, readPhoto } from "@/lib/client";
import type { Answer } from "@/lib/course/answers";
import { toMark } from "@/lib/course/mock";
import type { MarkResult } from "@/lib/types";
import { Icon } from "./art";
import Steps from "./Steps";

/** The student's own answer, marked line by line by the AI. */
export default function Check({ a, subject, onMarked }: { a: Answer; subject: string; onMarked: (r: MarkResult) => void }) {
  const [text, setText] = useState("");
  const [photo, setPhoto] = useState("");
  const [log, setLog] = useState<string[] | null>(null);
  const [error, setError] = useState("");
  const abort = useRef<AbortController | null>(null);
  const file = useRef<HTMLInputElement>(null);
  useEffect(() => () => abort.current?.abort(), []);
  const send = async () => {
    const c = (abort.current = new AbortController());
    setLog([]); setError("");
    try {
      const r = await callMarker({ subject, ...toMark(a), answer: text, ...(photo && { photo }) }, (t) => { if (!c.signal.aborted) setLog((l) => [...(l ?? []), t]); }, c.signal);
      if (!c.signal.aborted) onMarked(r);
    } catch (e) {
      if (!c.signal.aborted) { setError((e as Error).message); setLog(null); }
    }
  };
  if (log) return <Steps steps={log} live />;
  return (
    <form className="mine" onSubmit={(e) => { e.preventDefault(); send(); }}>
      <label htmlFor={`mine-${a.id}`}>Your answer</label>
      <textarea id={`mine-${a.id}`} rows={4} maxLength={4000} value={text} onChange={(e) => setText(e.target.value)} placeholder="Type it here, or add a photo of your notebook" />
      <input ref={file} type="file" accept="image/*" hidden aria-label="Photo of your answer" onChange={async (e) => {
        const f = e.target.files?.[0];
        e.target.value = "";
        if (!f) return;
        setError("");
        try { setPhoto(await readPhoto(f)); } catch (x) { setError((x as Error).message); }
      }} />
      {photo && <p className="shot"><img src={photo} alt="Your notebook page" /><button type="button" className="btn text" onClick={() => setPhoto("")}>Remove photo</button></p>}
      {error && <p className="err" role="alert">{error}</p>}
      <div className="row">
        <button type="button" className="btn plain" onClick={() => file.current?.click()}><Icon name="camera" /> {photo ? "Another photo" : "Add a photo"}</button>
        <button className="btn primary" disabled={!text.trim() && !photo}>Check my answer</button>
      </div>
      <p className="small">Your answer goes to an AI service to be read, so keep your name out of the photo.</p>
    </form>
  );
}
