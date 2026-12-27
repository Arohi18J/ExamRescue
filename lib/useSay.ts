"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { caption, plain } from "./course";
import { deviceVoice, type Lang, type Voice } from "./voice";

/** Whoever is speaking now. Only one voice at a time. */
let quiet: (() => void) | null = null;

/**
 * Reads short lines aloud, one after the other, and tells which one is being said.
 * It uses the recording, then the device's own voice, and if there is neither it only moves through the lines.
 */
export function useSay() {
  const [now, setNow] = useState<{ id: string; line: number } | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const turn = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const stop = useCallback(() => {
    turn.current++;
    clearTimeout(timer.current);
    audio.current?.pause();
    window.speechSynthesis?.cancel();
    if (quiet === stop) quiet = null;
    setNow(null);
  }, []);
  useEffect(() => stop, [stop]);

  /** from is where these lines start in the recording. */
  const say = useCallback((id: string, lines: string[], voice: Voice | null, from = 0, lang: Lang = "en") => {
    quiet?.();
    quiet = stop;
    const mine = ++turn.current;
    const current = () => turn.current === mine;
    setNow({ id, line: 0 });
    const aloud = (n: number) => {
      if (!current()) return;
      if (n === lines.length) return stop();
      setNow({ id, line: n });
      const v = deviceVoice(lang);
      const wait = lines[n].split(" ").length * 420 + 700;
      if (!v) { timer.current = setTimeout(() => aloud(n + 1), wait); return; }
      const u = new SpeechSynthesisUtterance(caption(plain(lines[n])));
      u.voice = v; u.lang = v.lang; u.rate = 0.92;
      let done = false;
      u.onend = u.onerror = () => { if (!done) { done = true; clearTimeout(timer.current); aloud(n + 1); } };
      window.speechSynthesis.speak(u);
      // Some browsers never say that they finished.
      timer.current = setTimeout(() => u.onend?.(new Event("end") as SpeechSynthesisEvent), wait * 2 + 4000);
    };
    if (!voice?.at[from + lines.length - 1]) return aloud(0);
    const a = (audio.current ??= new Audio());
    const spans = voice.at.slice(from, from + lines.length);
    const end = spans.at(-1)![0] + spans.at(-1)![1];
    a.ontimeupdate = () => {
      if (!current()) return;
      if (a.currentTime > end) return stop();
      const line = spans.findLastIndex(([t]) => a.currentTime >= t - 0.1);
      if (line >= 0) setNow((s) => (s?.line === line ? s : { id, line }));
    };
    a.onended = () => current() && stop();
    a.onerror = () => current() && aloud(0);
    const start = () => { a.currentTime = Math.max(0, spans[0][0] - 0.05); };
    if (a.src !== new URL(voice.src, location.href).href && a.src !== voice.src) a.src = voice.src;
    if (a.readyState > 0) start();
    else a.addEventListener("loadedmetadata", () => current() && start(), { once: true });
    a.play().catch((e: Error) => { if (current() && e.name !== "AbortError") aloud(0); });
  }, [stop]);

  return { now, say, stop };
}
