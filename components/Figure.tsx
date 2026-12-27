import { ART, type Mark } from "@/lib/course/art";
import { parseMath, plain } from "@/lib/course/notation";
import { sketch } from "@/lib/course/sketch";

const inks = { blue: "var(--ink-blue)", red: "var(--ink-red)", green: "var(--ink-green)", grey: "var(--ink-grey)" };
const inkOf = (m: Mark) => inks[m.ink ?? "blue"];
/** What each drawing shows, for students who can't see it. */
const name = (id: string) => `Drawing: ${id.replace(/-/g, " ")}`;

/** A drawing the teacher makes, stroke by stroke. Each .u piece is drawn in turn by the board. One label can be lit up. */
export default function Figure({ id, lit }: { id: string; lit?: string }) {
  return (
    <svg className="figure" viewBox="0 0 320 200" role="img" aria-label={name(id)}>
      {ART[id]?.flatMap((m, i) => {
        if ("d" in m)
          return m.fill
            ? [<path key={i} className="u" data-w="1" d={m.d} fill={inkOf(m)} />]
            : sketch(m.d).map((d, k) => <path key={`${i}-${k}`} className="u" data-w="0" d={d} pathLength={1} fill="none" stroke={inkOf(m)} />);
        const size = m.size ?? 20;
        let level = 0;
        return [
          <text key={i} className={lit === m.text ? "u lit" : "u"} data-w={Math.max(1.5, plain(m.text).length)} x={m.x} y={m.y} fontSize={size} fill={inkOf(m)}>
            {parseMath(m.text).map((n, k) => {
              const next = n.t === "sub" ? 0.24 : n.t === "sup" ? -0.34 : 0;
              const dy = (next - level) * size;
              level = next;
              const text = n.t === "text" ? n.v : "c" in n ? n.c.map((x) => ("v" in x ? x.v : "")).join("") : "";
              return <tspan key={k} dy={dy} fontSize={next ? size * 0.68 : size}>{text}</tspan>;
            })}
          </text>,
        ];
      })}
    </svg>
  );
}
