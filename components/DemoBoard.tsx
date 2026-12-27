"use client";
import { useEffect, useRef, useState } from "react";
import type { Step } from "@/lib/course";
import { HandText } from "./MathText";
import Teacher from "./Teacher";

/** A small page that writes itself, in silence, when it scrolls into view. */
export default function DemoBoard({ steps }: { steps: Step[] }) {
  const box = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const see = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); see.disconnect(); } }, { threshold: 0.35 });
    if (box.current) see.observe(box.current);
    return () => see.disconnect();
  }, []);
  useEffect(() => {
    if (!on || !box.current) return;
    box.current.querySelectorAll<HTMLElement>(".u").forEach((el, i) => { el.style.animationDelay = `${i * 0.07}s`; });
    box.current.classList.add("go");
  }, [on]);
  return (
    <div className="demo" ref={box}>
      <div className="paper"><div className="ink">{steps.map((s, i) => "write" in s && <div key={i} className={`ln ${s.kind}`}><p><HandText seed={i + 5}>{s.write}</HandText>{s.kind === "box" && <i className="u ring" />}</p></div>)}</div></div>
      <Teacher talking={false} size={132} />
    </div>
  );
}
