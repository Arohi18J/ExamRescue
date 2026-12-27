import { Fragment } from "react";
import { parseMath, plain, type Node } from "@/lib/course/notation";

/** Steady small wobble, so the same letter never looks printed twice. */
const wobble = (seed: number) => {
  const r = (k: number) => ((Math.sin(seed * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1 - 0.5;
  return { transform: `rotate(${(r(1) * 5).toFixed(1)}deg) translateY(${(r(2) * 0.07).toFixed(3)}em)` };
};
/** Letters of scripts like Devanagari join up, so those are written word by word. */
const joined = /[\u0900-\u0dff]/;

/** Each piece the pen writes is a .u element. data-w is how long it takes compared with one letter. */
function Hand({ nodes, seed }: { nodes: Node[]; seed: number }) {
  return nodes.map((n, i) => {
    const s = seed * 31 + i * 7;
    if (n.t === "text")
      return n.v.split(/(\s+)/).map((word, w) =>
        !word ? null : /^\s/.test(word) ? <Fragment key={`${i}-${w}`}>{word.length > 1 ? "\u2003" : " "}</Fragment> : (
          <span className="w" key={`${i}-${w}`}>
            {(joined.test(word) ? [word] : [...word]).map((ch, k) => (
              <span key={k} className="u" data-w={joined.test(word) ? Math.max(1, word.length * 0.8) : /[.,:'’]/.test(ch) ? 0.4 : 1} style={wobble(s + w * 13 + k)}>{ch}</span>
            ))}
          </span>
        ));
    if (n.t === "frac")
      return <span className="frac" key={i}><span><Hand nodes={n.a} seed={s + 1} /></span><i className="u line" data-w="1.5" /><span><Hand nodes={n.b} seed={s + 2} /></span></span>;
    if (n.t === "root")
      return <span className="root" key={i}><span className="u" data-w="1">√</span><span className="over"><i className="u line" data-w="1" /><Hand nodes={n.c} seed={s + 1} /></span></span>;
    if (n.t === "det")
      return (
        <span className="det" key={i}>
          <i className="u side" data-w="1" />
          <span>{n.rows.map((row, r) => <span key={r}>{row.map((x, k) => <span key={k}><Hand nodes={x} seed={s + r * 3 + k} /></span>)}</span>)}</span>
          <i className="u side" data-w="1" />
        </span>
      );
    const c = <Hand nodes={n.c} seed={s + 1} />;
    return n.t === "sup" ? <sup key={i}>{c}</sup> : n.t === "sub" ? <sub key={i}>{c}</sub> : <em key={i}>{c}</em>;
  });
}
function Print({ nodes }: { nodes: Node[] }) {
  return nodes.map((n, i) => {
    if (n.t === "text") return <Fragment key={i}>{n.v}</Fragment>;
    if (n.t === "frac") return <span className="frac" key={i}><span><Print nodes={n.a} /></span><i className="line" /><span><Print nodes={n.b} /></span></span>;
    if (n.t === "root") return <span className="root" key={i}><span>√</span><span className="over"><i className="line" /><Print nodes={n.c} /></span></span>;
    if (n.t === "det") return <Fragment key={i}>|{n.rows.map((r, k) => <Fragment key={k}>{k > 0 && "; "}{r.map((x, j) => <Fragment key={j}>{j > 0 && " "}<Print nodes={x} /></Fragment>)}</Fragment>)}|</Fragment>;
    const c = <Print nodes={n.c} />;
    return n.t === "sup" ? <sup key={i}>{c}</sup> : n.t === "sub" ? <sub key={i}>{c}</sub> : <strong key={i}>{c}</strong>;
  });
}

const simple = /^[^\^_\[√*]*$/;
/** Maths in the normal font. Screen readers get one plain line. */
export function M({ children }: { children: string }) {
  if (simple.test(children) && !children.includes("det{")) return children;
  return <><span className="sr">{plain(children)}</span><span className="math" aria-hidden="true"><Print nodes={parseMath(children)} /></span></>;
}
type Part = { nodes: Node[]; wide: boolean };
/** Cuts a line where a teacher would start a new one: at a gap, after a comma or a sentence, before an arrow, or before a second equals sign. */
function parts(line: Node[]): Part[] {
  const out: Part[] = [{ nodes: [], wide: false }];
  let equals = 0;
  const add = (v: string) => { if (v) out.at(-1)!.nodes.push({ t: "text", v }); };
  const cut = (wide: boolean) => { if (out.at(-1)!.nodes.length) { out.at(-1)!.wide = wide; out.push({ nodes: [], wide: false }); } };
  for (const n of line) {
    if (n.t !== "text") { out.at(-1)!.nodes.push(n); continue; }
    for (const bit of n.v.split(/( {2,}| , |(?: |^)→ |(?: |^)= |\. (?=[A-Z0-9])|\. $)/)) {
      if (/^ {2,}$/.test(bit)) { cut(true); equals = 0; }
      else if (bit === ". ") {
        const last = out.at(-1)!.nodes.at(-1);
        add(". ");
        if (!(last?.t === "text" && /e\.g$/.test(last.v))) { cut(false); equals = 0; }
      }
      else if (bit === " , ") { add(","); cut(false); equals = 0; }
      else if (bit.trim() === "→") { cut(false); add("→ "); equals = 0; }
      else if (bit.trim() === "=") { if (equals++) cut(false); add(out.at(-1)!.nodes.length ? " = " : "= "); }
      else add(bit);
    }
  }
  return out.filter((p) => p.nodes.length);
}
/** The same maths in the teacher's handwriting. */
export function HandText({ children, seed = 1 }: { children: string; seed?: number }) {
  const all = parts(parseMath(children));
  return (
    <>
      <span className="sr">{plain(children)}</span>
      <span className="hand" aria-hidden="true">
        {all.length < 2 ? <Hand nodes={all[0]?.nodes ?? []} seed={seed} /> : all.map((p, i) => <span key={i} className={p.wide ? "part wide" : "part"}><Hand nodes={p.nodes} seed={seed + i * 11} /></span>)}
      </span>
    </>
  );
}
