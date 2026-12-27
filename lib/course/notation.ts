/** Reads the small maths notation used on the board. See parse.ts for the list. */
export type Node =
  | { t: "text"; v: string }
  | { t: "sup" | "sub" | "root" | "mark"; c: Node[] }
  | { t: "frac"; a: Node[]; b: Node[] }
  | { t: "det"; rows: Node[][][] };

/** Ordinary AI text uses stars for bold and for "times". The board uses them for a red word, so neither may stay. */
export const forBoard = (s: string) =>
  s.replace(/^\s*[-•*]\s+/, "").replaceAll("**", "").replace(/(?<=[\w)])(?:\s+\*\s+|\*)(?=[\w(])/g, " × ").replaceAll("*", "").replace(/_([A-Za-z]{2,})/g, "_{$1}").trim();

const OPEN: Record<string, string> = { "{": "}", "[": "]", "(": ")" };

/** The index of the bracket that closes the one at i, or -1. */
function close(s: string, i: number) {
  const want = OPEN[s[i]];
  let depth = 0;
  for (let j = i; j < s.length; j++) {
    if (s[j] === s[i]) depth++;
    else if (s[j] === want && --depth === 0) return j;
  }
  return -1;
}
function splitTop(s: string, by: string) {
  let depth = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] in OPEN) depth++;
    else if (s[i] === "}" || s[i] === "]" || s[i] === ")") depth--;
    else if (s[i] === by && depth === 0) return [s.slice(0, i), s.slice(i + 1)];
  }
  return null;
}

export function parseMath(s: string): Node[] {
  const out: Node[] = [];
  let text = "";
  const flush = () => { if (text) out.push({ t: "text", v: text }); text = ""; };
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if ((c === "^" || c === "_") && i + 1 < s.length) {
      const t = c === "^" ? "sup" : "sub";
      const end = s[i + 1] === "{" ? close(s, i + 1) : -1;
      const plain = s.slice(i + 1).match(c === "^" ? /^[+\-−]?\d+|^[+\-−]|^[A-Za-z]/ : /^\d+|^[A-Za-z]/);
      if (end > 0) { flush(); out.push({ t, c: parseMath(s.slice(i + 2, end)) }); i = end; continue; }
      if (plain) { flush(); out.push({ t, c: [{ t: "text", v: plain[0] }] }); i += plain[0].length; continue; }
    }
    if (c === "√" && s[i + 1] === "{") {
      const end = close(s, i + 1);
      if (end > 0) { flush(); out.push({ t: "root", c: parseMath(s.slice(i + 2, end)) }); i = end; continue; }
    }
    if (s.startsWith("det{", i)) {
      const end = close(s, i + 3);
      if (end > 0) {
        flush();
        out.push({ t: "det", rows: s.slice(i + 4, end).split(";").map((r) => r.split(",").map((x) => parseMath(x.trim()))) });
        i = end;
        continue;
      }
    }
    if (c === "[") {
      const end = close(s, i);
      const parts = end > 0 ? splitTop(s.slice(i + 1, end), "/") : null;
      if (parts) { flush(); out.push({ t: "frac", a: parseMath(parts[0].trim()), b: parseMath(parts[1].trim()) }); i = end; continue; }
    }
    if (c === "*") {
      const end = s.indexOf("*", i + 1);
      if (end > i + 1) { flush(); out.push({ t: "mark", c: parseMath(s.slice(i + 1, end)) }); i = end; continue; }
    }
    text += c;
  }
  flush();
  return out;
}

const SUP: Record<string, string> = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "+": "⁺", "-": "⁻", n: "ⁿ" };
const SUB: Record<string, string> = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };
const wrap = (s: string) => (/^[\p{L}\d.√]+$/u.test(s) ? s : `(${s})`);

/** The same maths in one line of plain text, for screen readers, prompts and tests. */
export function plain(s: string): string {
  const read = (nodes: Node[]): string =>
    nodes
      .map((n, i) => {
        if (n.t === "text") return n.v;
        if (n.t === "frac") {
          // One and a half is "1 1/2". Without the space it would read as eleven halves.
          const before = nodes[i - 1];
          return `${before?.t === "text" && /\d$/.test(before.v) ? " " : ""}${wrap(read(n.a))}/${wrap(read(n.b))}`;
        }
        if (n.t === "root") return `√${wrap(read(n.c))}`;
        if (n.t === "det") return `|${n.rows.map((r) => r.map(read).join(" ")).join("; ")}|`;
        const inner = read(n.c);
        if (n.t === "mark") return inner;
        const map = n.t === "sup" ? SUP : SUB;
        return [...inner].every((c) => map[c]) ? [...inner].map((c) => map[c]).join("") : `${n.t === "sup" ? "^" : "_"}${wrap(inner)}`;
      })
      .join("");
  return read(parseMath(s));
}
