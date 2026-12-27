"use client";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { caption, place, plain, type Step } from "@/lib/course";
import { deviceVoice, ENDING, LANGS, reaction, type Clip, type Lang, type Voice } from "@/lib/voice";
import { Icon } from "./art";
import Figure from "./Figure";
import { HandText, M } from "./MathText";
import Teacher from "./Teacher";

const SPEEDS = [["Slow", 0.8], ["Normal", 1], ["Fast", 1.25]] as const;
/** Seconds the pen needs for one letter. */
const LETTER = 0.075;
/** How long the page leaves a student alone after they scroll it themselves. */
const HANDS_OFF = 4000;

type Unit = { el: HTMLElement | SVGElement; path: SVGPathElement | null; from: number; w: number; shown: number };

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const hush = () => window.speechSynthesis?.cancel();
const sentences = (say: string) => caption(say).replace(/([.!?।])\s+/g, "$1\n").split("\n").filter(Boolean);

export default function Board({ steps, voice, lang = "en", hello = "Hi, I’m your AI teacher. I’ll write and explain. Press start when you’re ready.", hidden, doneLabel, ending = true, onDone, onHelp }: {
  steps: Step[];
  voice: Voice | null;
  lang?: Lang;
  /** What the bubble says before the lesson starts. */
  hello?: string;
  /** Keeps its place, silently, while another board is open on top. */
  hidden?: boolean;
  doneLabel: string;
  /** The teacher says what comes next when a chapter lesson is over. Shorter lessons just stop. */
  ending?: boolean;
  onDone: () => void;
  /** Called with the current step when the student asks for help. Left out when there is no AI. */
  onHelp?: (kind: "step" | "ask", step: Step) => void;
}) {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [finished, setFinished] = useState(false);
  const [rate, setRate] = useState(1);
  const [sound, setSound] = useState(true);
  const [recorded, setRecorded] = useState(!!voice);
  /** Which sentence of the caption is being said. */
  const [said, setSaid] = useState(0);
  const audio = useRef<HTMLAudioElement | null>(null);
  const clip = useRef<HTMLAudioElement | null>(null);
  const page = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const reason = useRef<HTMLDivElement>(null);
  const pen = useRef<HTMLDivElement>(null);
  const units = useRef<Unit[]>([]);
  const total = useRef(0);
  /** Time into this step, for steps without a recording. */
  const clock = useRef({ base: 0, from: 0 });
  /** Counts what the device voice was asked to say, so a cancelled line can't end a newer one. */
  const spoken = useRef({ turn: 0, done: false });
  const scrolled = useRef({ user: 0, own: 0 });

  const step = steps[at];
  const waiting = step.kind === "ask" && picked[at] === undefined;
  const length = recorded && voice ? voice.at[at][1] : step.say ? 0.9 + step.say.split(/\s+/).length * 0.42 : 1.2;
  const lines = useMemo(() => sentences(step.say), [step]);

  const elapsed = useCallback(() => {
    if (recorded && voice && audio.current) return audio.current.currentTime - voice.at[at][0];
    return clock.current.base + (clock.current.from ? ((performance.now() - clock.current.from) / 1000) * rate : 0);
  }, [at, rate, recorded, voice]);

  /** Shows the writing as it stands after this many letters' worth of time, and moves the pen there. */
  const draw = useCallback((w: number) => {
    let tip: Unit | null = null;
    for (const u of units.current) {
      const f = Math.min(1, Math.max(0, (w - u.from) / u.w));
      if (f > 0) tip = u;
      if (f === u.shown) continue;
      u.shown = f;
      u.el.style.opacity = f > 0 ? "1" : "0";
      if (u.path?.hasAttribute("pathLength")) u.path.style.strokeDashoffset = String(1 - f);
      else if (!u.path) u.el.style.clipPath = f < 1 ? `inset(-30% ${100 - f * 100}% -30% -12%)` : "none";
    }
    if (!pen.current || !inner.current || !page.current) return;
    if (!tip || w >= total.current + 6) { pen.current.style.opacity = "0"; return; }
    let x: number, y: number;
    if (tip.path) {
      const p = tip.path.getPointAtLength(tip.path.getTotalLength() * tip.shown).matrixTransform(tip.path.getScreenCTM()!);
      [x, y] = [p.x, p.y];
    } else {
      const r = tip.el.getBoundingClientRect();
      [x, y] = [r.left + r.width * tip.shown, r.top + r.height * (tip.shown < 1 ? 0.56 + 0.16 * Math.sin(w * 7) : 0.7)];
    }
    const box = inner.current.getBoundingClientRect();
    pen.current.style.opacity = "1";
    pen.current.style.transform = `translate(${x - box.left}px, ${y - box.top}px)`;
    // Long answers run past the bottom of the page, so the page follows the pen.
    const view = page.current.getBoundingClientRect();
    const now = performance.now();
    if (y > view.bottom - 64 && now - scrolled.current.user > HANDS_OFF && now - scrolled.current.own > 600) {
      scrolled.current.own = now;
      page.current.scrollBy({ top: y - view.top - view.height * 0.5, behavior: "smooth" });
    }
  }, []);

  // Collect what has to be written in this step.
  useLayoutEffect(() => {
    const line = inner.current?.querySelector<HTMLElement>(`[data-line="${at}"]`);
    let from = 0;
    units.current = [...(line?.querySelectorAll<HTMLElement | SVGElement>(".u") ?? [])].map((el) => {
      const path = el instanceof SVGPathElement ? el : null;
      const w = Number(el.dataset.w) || Math.max(1, (path?.getTotalLength() ?? 0) / 26);
      const u = { el, path, from, w, shown: -1 };
      from += w;
      return u;
    });
    total.current = from;
    setSaid(0);
    draw(started && !calm() ? 0 : from + 6);
    const p = page.current;
    if (!line || !p || !started) return;
    // Keep some earlier work in view, but show all of this step if it fits.
    const top = Math.min(line.offsetTop - 12, Math.max(line.offsetTop - p.clientHeight * 0.42, line.offsetTop + line.offsetHeight + 24 - p.clientHeight));
    p.scrollTo({ top: Math.max(0, top), behavior: calm() ? "auto" : "smooth" });
  }, [at, draw, started, steps]);

  const play = useCallback((c: Clip | null) => {
    if (!c) return;
    const a = (clip.current ??= new Audio());
    a.src = c.src;
    a.muted = !sound;
    a.onloadedmetadata = () => { a.currentTime = c.at[0]; };
    a.ontimeupdate = () => { if (a.currentTime > c.at[0] + c.at[1]) a.pause(); };
    a.play().catch(() => { /* A missing cheer is no reason to stop the lesson. */ });
  }, [sound]);

  const go = useCallback((n: number) => {
    const i = Math.min(steps.length - 1, Math.max(0, n));
    hush();
    clip.current?.pause();
    spoken.current = { turn: spoken.current.turn + 1, done: false };
    clock.current = { base: 0, from: 0 };
    if (recorded && voice && audio.current) audio.current.currentTime = voice.at[i][0];
    setFinished(false);
    setStarted(true);
    if (i === at) { draw(0); setSaid(0); }
    setAt(i);
    setPlaying(true);
  }, [at, draw, recorded, steps.length, voice]);
  const finish = useCallback(() => {
    setPlaying(false);
    setFinished(true);
    if (ending && recorded) play(ENDING.clip(lang));
  }, [ending, lang, play, recorded]);

  // The recording.
  useEffect(() => {
    if (!voice) { window.speechSynthesis?.getVoices(); return; }
    const a = new Audio(voice.src);
    a.preload = "auto";
    a.onerror = () => setRecorded(false);
    audio.current = a;
    return () => { a.pause(); a.onerror = null; a.removeAttribute("src"); audio.current = null; };
  }, [voice]);
  useEffect(() => {
    if (audio.current) { audio.current.playbackRate = rate; audio.current.muted = !sound; }
    if (clip.current) clip.current.muted = !sound;
  }, [rate, sound]);
  useEffect(() => () => { clip.current?.pause(); hush(); }, []);
  useEffect(() => { if (hidden) { setPlaying(false); clip.current?.pause(); } }, [hidden]);
  useEffect(() => {
    const p = page.current;
    if (!p) return;
    const mine = () => { scrolled.current.user = performance.now(); };
    p.addEventListener("wheel", mine, { passive: true });
    p.addEventListener("touchmove", mine, { passive: true });
    return () => { p.removeEventListener("wheel", mine); p.removeEventListener("touchmove", mine); };
  }, []);

  // One loop runs the pen, the voice and the move to the next step.
  useEffect(() => {
    if (!playing) return;
    const still = calm();
    const a = audio.current;
    const usesFile = !!(recorded && voice && a);
    let frame = 0;
    let speaking = false;
    if (usesFile) {
      const [from, long] = voice!.at[at];
      const sync = () => { if (a!.currentTime < from - 0.3 || a!.currentTime > from + long + 0.4) a!.currentTime = from; };
      if (a!.readyState > 0) sync();
      else a!.addEventListener("loadedmetadata", sync, { once: true });
      a!.playbackRate = rate;
      a!.play().catch((e: Error) => (e.name === "NotAllowedError" ? setPlaying(false) : e.name !== "AbortError" && setRecorded(false)));
    } else {
      clock.current.from = performance.now();
      const v = sound ? deviceVoice(lang) : null;
      if (v && step.say && !spoken.current.done) {
        const u = new SpeechSynthesisUtterance(caption(plain(step.say)));
        const turn = ++spoken.current.turn;
        u.voice = v;
        u.lang = v.lang;
        u.rate = rate * 0.92;
        u.onend = u.onerror = () => { if (spoken.current.turn === turn) { speaking = false; spoken.current.done = true; } };
        speaking = true;
        window.speechSynthesis.speak(u);
      }
    }
    // The pen never lags behind the voice, and never races ahead of what a hand could do.
    const pace = Math.min(LETTER, (length * 0.88) / Math.max(1, total.current));
    const letters = lines.reduce((s, l) => s + l.length, 0) || 1;
    const tick = () => {
      const t = elapsed();
      draw(still ? total.current + 6 : Math.max(0, t - 0.15) / pace);
      let i = 0;
      for (let sum = lines[0]?.length ?? 0; i < lines.length - 1 && (t / length) * letters > sum; ) sum += lines[++i].length;
      setSaid(i);
      const written = still || (t - 0.15) / pace >= total.current;
      if (t >= length + 0.35 && written && (!speaking || t > length * 2 + 4)) {
        if (waiting) return setPlaying(false);
        if (at === steps.length - 1) return finish();
        spoken.current = { turn: spoken.current.turn + 1, done: false };
        clock.current = { base: 0, from: 0 };
        return setAt(at + 1);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      if (usesFile) return;
      if (speaking) {
        // Device voices can't stop halfway and go on, so this line starts again.
        hush();
        spoken.current = { turn: spoken.current.turn + 1, done: false };
        clock.current = { base: 0, from: 0 };
      } else if (clock.current.from) clock.current = { base: elapsed(), from: 0 };
    };
  }, [playing, at, rate, recorded, voice, lang, sound, waiting, length, steps.length, draw, elapsed, step.say, lines, finish]);
  useEffect(() => { if (!playing) audio.current?.pause(); }, [playing]);
  // The reason for an answer appears under it, so make sure it can be seen.
  useEffect(() => {
    const [p, r] = [page.current, reason.current];
    if (!p || !r || !Object.keys(picked).length) return;
    const over = r.getBoundingClientRect().bottom + 24 - p.getBoundingClientRect().bottom;
    if (over > 0) p.scrollBy({ top: over, behavior: calm() ? "auto" : "smooth" });
  }, [picked]);

  const answered = step.kind === "ask" && !waiting;
  /** The question has been read out, so the lesson waits for the student. */
  const yours = waiting && started && !playing;
  const toggle = () => {
    clip.current?.pause();
    if (!playing && answered) return at === steps.length - 1 ? finish() : go(at + 1);
    setStarted(true);
    setPlaying((p) => !p);
  };
  const answer = (n: number) => {
    if (step.kind !== "ask" || !waiting) return;
    setPicked({ ...picked, [at]: n });
    setPlaying(false);
    draw(total.current + 6);
    play(reaction(place(step.options[0], step.options.slice(1), step.prompt).answer === n, lang));
  };
  const next = () => (at === steps.length - 1 ? (draw(total.current + 6), finish()) : go(at + 1));

  return (
    <section className="lesson" hidden={hidden} aria-label="Lesson">
      <div className="paper" ref={page} tabIndex={0} role="region" aria-label="Notebook page">
        <div className="ink" ref={inner} lang={LANGS[lang].code}>
          {steps.slice(0, at + 1).map((s, i) => {
            const old = i < at ? "old" : "";
            if (s.kind === "draw") return <div key={i} data-line={i} className={`ln ${old}`}><Figure id={s.art} /></div>;
            if (s.kind === "exam")
              return (
                <div key={i} data-line={i} className={`ln exam ${old}`}>
                  <p className="kick">Exam question <b>{s.marks} marks</b></p>
                  <p><M>{s.prompt}</M></p>
                </div>
              );
            if (s.kind === "ask") {
              const { options, answer: right } = place(s.options[0], s.options.slice(1), s.prompt);
              const mine = picked[i];
              return (
                <div key={i} data-line={i} className={`ln try ${old}`}>
                  <p className="kick">Your turn</p>
                  <p><HandText seed={i + 3}>{s.prompt}</HandText></p>
                  <div className="tries">
                    {options.map((o, n) => (
                      <button key={o} className={mine === undefined ? "" : n === right ? "right" : n === mine ? "wrong" : "dim"} disabled={mine !== undefined} onClick={() => answer(n)}>
                        <M>{o}</M>{mine !== undefined && n === right && <Icon name="check" />}{mine === n && n !== right && <Icon name="cross" />}
                      </button>
                    ))}
                  </div>
                  <div className="told" aria-live="polite" ref={i === at ? reason : undefined}>
                    {mine !== undefined && <p>{mine === right ? "Correct! Well done." : "Not quite. The green one is right."}</p>}
                    {mine !== undefined && s.why && <p className="because"><HandText seed={i + 8}>{s.why}</HandText></p>}
                  </div>
                </div>
              );
            }
            const Tag = s.kind === "title" ? "h2" : "p";
            return (
              <div key={i} data-line={i} className={`ln ${s.kind} ${s.marks ? "scored" : ""} ${old}`}>
                <Tag><HandText seed={i + 3}>{s.write}</HandText>{s.kind === "box" && <i className="u ring" data-w="7" aria-hidden="true" />}</Tag>
                {s.marks && <b className="u" data-w="3" aria-label={`${s.marks} mark`}>+{s.marks}</b>}
              </div>
            );
          })}
          <div className="pen" ref={pen} aria-hidden="true">
            <svg width="54" height="54" viewBox="0 0 54 54"><path d="M2 2l5 13 8-8z" fill="#141b4d" /><path d="M7 15l25 25 8-8L15 7z" fill="#2447f9" /><path d="M11.5 11.5L36 36" stroke="#8fa3ff" strokeWidth="2.5" /><path d="M32 40l8 8a5.7 5.7 0 0 0 8-8l-8-8z" fill="#ff5a36" /></svg>
          </div>
        </div>
        {!started && (
          <button className="begin" onClick={toggle}><span><Icon name="play" size={40} /></span>Start the lesson</button>
        )}
      </div>

      <div className="desk">
        <div className="say">
          <Teacher talking={playing && !hidden} />
          <p tabIndex={0} lang={started ? LANGS[lang].code : undefined}>
            <span className="sr" lang="en">Your teacher says: </span>
            {!started ? hello
              : finished && recorded ? (ending ? ENDING.text : ENDING.short)[lang]
              : lines.length ? lines.map((l, i) => <span key={i} className={playing && lines.length > 1 ? (i === said ? "now" : i < said ? "then gone" : "then") : ""}>{l} </span>)
              : "Let me write this down."}
          </p>
        </div>
        <div className="track" role="progressbar" aria-label="Lesson progress" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={finished ? steps.length : at}><i style={{ width: `${((finished ? steps.length : at) / steps.length) * 100}%` }} /></div>
        <div className="play">
          <button className="side" onClick={() => go(finished ? 0 : elapsed() < 1.2 ? at - 1 : at)}><Icon name="again" /><span>{finished ? "Start over" : "Say again"}</span></button>
          {finished
            ? <button className="btn primary big" onClick={onDone}>{doneLabel} <Icon name="arrow" /></button>
            : <button className="btn primary big" onClick={toggle} disabled={yours && elapsed() >= length}>
                {playing ? <><Icon name="pause" /> Pause</> : yours && elapsed() >= length ? "Pick an answer" : <><Icon name="play" /> {!started ? "Start" : answered ? "Continue" : "Play"}</>}
              </button>}
          {!finished && <button className="side" onClick={next}><Icon name="skip" /><span>Next</span></button>}
        </div>
        <div className="help">
          {onHelp ? (
            <>
              <button className="btn plain" onClick={() => onHelp("step", step)}>I don’t get this</button>
              <button className="btn plain" onClick={() => onHelp("ask", step)}>Ask a question</button>
            </>
          ) : <button className="btn plain" onClick={() => { setRate(0.8); go(at); }}>Too fast? Say it slowly</button>}
        </div>
        <div className="tune">
          <fieldset><legend className="sr">Speed</legend>
            {SPEEDS.map(([name, r]) => <label key={name}><input type="radio" name={`speed-${voice?.src ?? "ai"}`} checked={rate === r} onChange={() => setRate(r)} />{name}</label>)}
          </fieldset>
          <button className="mute" aria-pressed={!sound} onClick={() => setSound(!sound)}><Icon name={sound ? "sound" : "mute"} />{sound ? "Sound on" : "Sound off"}</button>
        </div>
      </div>
    </section>
  );
}
