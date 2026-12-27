"use client";
import { useState } from "react";
import type { Diagram } from "@/lib/course/diagrams";
import { caption } from "@/lib/course";
import { chapterVoice } from "@/lib/voice";
import { useSay } from "@/lib/useSay";
import { Icon } from "./art";
import Figure from "./Figure";
import Listen from "./Listen";
import { HandText } from "./MathText";

/** A drawing whose parts light up while the teacher explains them. */
function One({ d }: { d: Diagram }) {
  const { now, say, stop } = useSay();
  const [touched, setTouched] = useState<number | null>(null);
  const voice = chapterVoice(`pic-${d.id}`);
  const at = now?.id === "all" ? now.line : now ? Number(now.id) : touched;
  return (
    <section className="diagram">
      <div className="pic"><h3>{d.title}</h3><Figure id={d.id} lit={at === null ? undefined : d.parts[at]?.label} /></div>
      <div>
        <ul>
          {d.parts.map((p, i) => (
            <li key={i}>
              <button aria-pressed={at === i} onClick={() => { setTouched(i); say(String(i), [p.say], voice, i); }}>
                <b><HandText seed={i * 3 + 2}>{p.label}</HandText></b><span>{caption(p.say)}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className={`draw-it ${at === d.parts.length ? "now" : ""}`}><Icon name="pencil" /><span><b>How to draw it.</b> {caption(d.draw)}</span></p>
        <Listen on={!!now} label="Explain this drawing" onStart={() => { setTouched(null); say("all", [...d.parts.map((p) => p.say), d.draw], voice); }} onStop={stop} />
      </div>
    </section>
  );
}

export default function Diagrams({ list }: { list: Diagram[] }) {
  return (
    <section className="diagrams">
      <h2>{list.length > 1 ? "The drawings, part by part" : "The drawing, part by part"}</h2>
      <p className="small">Tap a name to hear what it is.</p>
      {list.map((d) => <One key={d.id} d={d} />)}
    </section>
  );
}
