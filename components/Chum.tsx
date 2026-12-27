"use client";
import { useEffect, useRef, useState } from "react";
import { callChum } from "@/lib/client";
import { basic, type Basic } from "@/lib/course/basics";
import { MAX_EXPLAINS, type ChumResult } from "@/lib/types";
import { useSay } from "@/lib/useSay";
import { LANGS, type Lang } from "@/lib/voice";
import { Icon } from "./art";
import Listen from "./Listen";
import { M } from "./MathText";
import Steps from "./Steps";

/** The confused classmate. */
export function Chintu({ happy = false, size = 64 }: { happy?: boolean; size?: number }) {
  return (
    <svg className="chintu" width={size} height={size} viewBox="0 0 120 120" role="img" aria-label={happy ? "Chintu, happy" : "Chintu, confused"} style={{ flex: "none" }}>
      <circle cx="60" cy="60" r="60" fill="#fff" />
      <clipPath id="chintu"><circle cx="60" cy="60" r="60" /></clipPath>
      <g clipPath="url(#chintu)">
        <path d="M16 124c0-24 18-30 44-30s44 6 44 30z" fill="#ff5a36" /><path d="M48 90h24v8c-4 7-20 7-24 0z" fill="#b9754f" /><path d="M46 95l14 10 14-10 5 4-19 15-19-15z" fill="#fff" />
        <circle cx="33" cy="64" r="6" fill="#c98259" /><circle cx="87" cy="64" r="6" fill="#c98259" />
        <ellipse cx="60" cy="61" rx="27" ry="29" fill="#d9976d" />
        <path d="M32 58c-3-22 10-34 28-34 6-6 10-4 9 1 14 3 21 15 19 33-4-8-8-13-13-16-10 4-25 4-34 0-4 4-7 9-9 16z" fill="#1f1a33" />
        <g fill="#1f1a33"><circle cx="49" cy="63" r="3.600" /><circle cx="71" cy="63" r="3.600" /></g>
        <path d={happy ? "M43 54q6-5 11-1M66 53q6-4 11 1" : "M43 52q6-4 11 1M66 49q6-5 11-3"} fill="none" stroke="#1f1a33" strokeWidth="2.800" strokeLinecap="round" />
        {happy ? <path d="M48 74q12 13 24 0z" fill="#7d2f22" /> : <path d="M53 79q5-5 9-1t7-2" fill="none" stroke="#7d2f22" strokeWidth="3" strokeLinecap="round" />}
      </g>
      {!happy && <text x="95" y="36" fontSize="34" fontWeight="800" fill="#2447f9" aria-hidden="true">?</text>}
    </svg>
  );
}

type Heard = { results: ArrayLike<ArrayLike<{ transcript: string }>> };
type Ear = { lang: string; interimResults: boolean; continuous: boolean; onresult: (e: Heard) => void; onend: () => void; onerror: (e: { error: string }) => void; start: () => void; stop: () => void; abort: () => void };
const earOf = () => { const w = window as unknown as Record<string, (new () => Ear) | undefined>; return w.SpeechRecognition ?? w.webkitSpeechRecognition; };

type Turn = { chintu: string; student: string };
type End = Exclude<ChumResult, { kind: "ask" }>;

/** The student explains an idea to a classmate who has it wrong. He asks back until the reason is clear, or both go to a lesson. */
export default function Chum({ subject, chapter, lang, ideas, missed, onLesson, onTeach, onClear, onBack }: {
  subject: string;
  chapter: string;
  lang: Lang;
  /** The key lines of the chapter. */
  ideas: string[];
  missed: string[];
  onLesson: (b: Basic) => void;
  /** Has the live teacher explain an idea that has no ready lesson. */
  onTeach: (name: string, about: string) => void;
  onClear: () => void;
  onBack: () => void;
}) {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [idea, setIdea] = useState<{ belief: string; truth: string } | null>(null);
  const [end, setEnd] = useState<End | null>(null);
  const [text, setText] = useState("");
  const [log, setLog] = useState<string[]>([]);
  const [thinking, setThinking] = useState(true);
  const [error, setError] = useState("");
  const [canHear, setCanHear] = useState(false);
  const [hearing, setHearing] = useState(false);
  const [deaf, setDeaf] = useState("");
  const [tongue, setTongue] = useState<Lang>(lang);
  const old = useRef<string[]>([]);
  const abort = useRef<AbortController | null>(null);
  const ear = useRef<Ear | null>(null);
  const foot = useRef<HTMLDivElement>(null);
  const { now, say, stop } = useSay();
  const said = turns.filter((t) => t.student);
  const open = turns.at(-1);

  const think = async (all: Turn[], about: typeof idea) => {
    abort.current?.abort();
    const c = (abort.current = new AbortController());
    setThinking(true); setError(""); setLog([]);
    try {
      const r = await callChum({ subject, chapter, lang, key: ideas.slice(0, 10).map((k) => k.slice(0, 500)), missed: missed.slice(0, 8).map((m) => m.slice(0, 800)), avoid: old.current.slice(-8), idea: about, talk: all.map((t) => ({ chintu: t.chintu, student: t.student })) },
        (s) => { if (!c.signal.aborted) setLog((l) => [...l, s]); }, c.signal);
      if (c.signal.aborted) return;
      if (r.kind === "ask") { setIdea(r.idea); setTurns([...all, { chintu: r.say, student: "" }]); }
      else { setEnd(r); if (r.kind === "clear") onClear(); }
      setThinking(false);
      requestAnimationFrame(() => foot.current?.scrollIntoView({ block: "nearest" }));
    } catch (e) {
      if (!c.signal.aborted) { setError((e as Error).message); setThinking(false); }
    }
  };
  useEffect(() => {
    setCanHear(!!earOf());
    think([], null);
    return () => { abort.current?.abort(); ear.current?.abort(); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const send = (words: string) => {
    if (!words.trim() || !open) return;
    stop(); ear.current?.abort(); setHearing(false);
    const all = [...turns.slice(0, -1), { ...open, student: words.trim().slice(0, 600) }];
    setTurns(all); setText("");
    think(all, idea);
  };
  const again = () => {
    if (idea) old.current.push(idea.belief);
    setTurns([]); setIdea(null); setEnd(null); setText("");
    think([], null);
  };
  const listen = () => {
    if (hearing) return ear.current?.stop();
    const Make = earOf();
    if (!Make) return;
    stop(); setDeaf("");
    const e = (ear.current = new Make());
    const before = text ? `${text.trim()} ` : "";
    e.lang = LANGS[tongue].code; e.interimResults = true; e.continuous = true;
    e.onresult = (r) => setText((before + Array.from(r.results, (x) => x[0].transcript).join(" ")).slice(0, 600));
    e.onend = () => setHearing(false);
    e.onerror = (x) => { setHearing(false); if (x.error !== "aborted") setDeaf(x.error === "not-allowed" ? "The microphone is blocked. Allow it in your browser, or type instead." : "I couldn’t hear that. Try again, or type instead."); };
    try { e.start(); setHearing(true); } catch { setDeaf("The microphone didn’t start. Type instead."); }
  };
  const lesson = end?.kind === "lesson" ? basic(end.basic) : null;
  const bubble = (id: string, words: string, happy: boolean) => (
    <li key={id}><Chintu happy={happy} /><div><span className="sr">Chintu says: </span><M>{words}</M></div></li>
  );

  return (
    <section className="chum">
      <div className="chum-top">
        <h2>Explain it to Chintu</h2>
        <p>He has mixed something up. Tell him what is right, and most of all <b>why</b>. No marks, no hurry.</p>
      </div>
      <ol className="talk" aria-live="polite">
        {turns.flatMap((t, i) => [bubble(`c${i}`, t.chintu, false), ...(t.student ? [<li key={`m${i}`} className="me"><div><span className="sr">You said: </span>{t.student}</div></li>] : [])])}
        {end && bubble("end", end.say, end.kind === "clear")}
      </ol>
      {thinking && <Steps steps={log} live />}
      {error && <div className="note warn"><p role="alert">{error}</p><button className="btn plain" onClick={() => think(said, idea)}>Try again</button></div>}

      {!thinking && !error && !end && open && (
        <form className="reply" onSubmit={(e) => { e.preventDefault(); send(text); }}>
          <label htmlFor="explain">Your explanation</label>
          <textarea id="explain" className={hearing ? "hearing" : undefined} rows={3} maxLength={600} value={text} onChange={(e) => setText(e.target.value)} placeholder="It’s wrong because…" />
          {canHear && <fieldset className="chips langs"><legend>I’ll speak in</legend>
            {(Object.keys(LANGS) as Lang[]).map((l) => <label key={l} lang={l}><input type="radio" name="tongue" checked={tongue === l} disabled={hearing} onChange={() => setTongue(l)} />{LANGS[l].name}</label>)}
          </fieldset>}
          <div className="row">
            <button className="btn primary" disabled={!text.trim()}>Tell Chintu</button>
            {canHear && <button type="button" className="btn plain" aria-pressed={hearing} onClick={listen}><Icon name={hearing ? "pause" : "mic"} /> {hearing ? "Stop speaking" : "Speak"}</button>}
            <Listen on={!!now} label="Hear Chintu" onStart={() => say("chintu", [open.chintu], null, 0, lang)} onStop={stop} />
            <button type="button" className="btn text" onClick={() => send("I don’t know. Help me.")}>I’m stuck too</button>
          </div>
          {deaf && <p className="err" role="alert">{deaf}</p>}
          <p className="small">Explanation {said.length + 1} of {MAX_EXPLAINS} at most. The AI judges your reason, so it can be wrong.</p>
        </form>
      )}

      {end?.kind === "clear" && (
        <div className="learned">
          <h3>You explained it!</h3>
          <p><M>{end.learned}</M></p>
          <button className="btn primary" onClick={again}>Help him with another doubt <Icon name="arrow" /></button>
        </div>
      )}
      {end?.kind === "lesson" && (
        <div className="learned">
          <h3>{lesson ? lesson.name : end.name}</h3>
          <p>Watch this short lesson together. Then try explaining again.</p>
          <div className="row">
            <button className="btn primary" onClick={() => (lesson ? onLesson(lesson) : onTeach(end.name, end.teach))}>Teach us both <Icon name="arrow" /></button>
            <button className="btn plain" onClick={() => { setTurns([]); setIdea(null); setEnd(null); think([], null); }}>Try explaining again</button>
          </div>
        </div>
      )}
      <div ref={foot} />
      <button className="btn text" onClick={onBack}>Back to the lesson</button>
    </section>
  );
}
