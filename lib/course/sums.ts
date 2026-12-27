import { parseMath, type Node } from "./notation";

/** A small calculator. It checks sums before a teacher, human or AI, writes them on the board. */
export function calculate(input: string): number | null {
  const s = input.replace(/\s+/g, "").replace(/[×·]/g, "*").replace(/÷/g, "/").replace(/[−–]/g, "-").replace(/π/g, "(22/7)");
  let i = 0;
  const atom = (): number => {
    if (s[i] === "-") { i++; return -power(); }
    if (s[i] === "+") { i++; return power(); }
    if (s[i] === "√") { i++; return Math.sqrt(atom()); }
    if (s[i] === "(") {
      i++;
      const v = sum();
      if (s[i++] !== ")") throw new Error("bracket");
      return v;
    }
    const m = s.slice(i).match(/^\d+(\.\d+)?/);
    if (!m) throw new Error("number");
    i += m[0].length;
    return Number(m[0]);
  };
  const power = (): number => {
    const base = atom();
    if (s[i] !== "^") return base;
    i++;
    return base ** power();
  };
  const product = (): number => {
    let v = power();
    for (;;) {
      if (s[i] === "*") { i++; v *= power(); }
      else if (s[i] === "/") { i++; v /= power(); }
      else if (s[i] === "(" || s[i] === "√") v *= power();
      else return v;
    }
  };
  const sum = (): number => {
    let v = product();
    while (s[i] === "+" || s[i] === "-") v += s[i++] === "+" ? product() : -product();
    return v;
  };
  try {
    const v = sum();
    return i === s.length && Number.isFinite(v) ? v : null;
  } catch {
    return null;
  }
}

const flat = (nodes: Node[]): string =>
  nodes.map((n) =>
    n.t === "text" ? n.v
      : n.t === "frac" ? `((${flat(n.a)})/(${flat(n.b)}))`
      : n.t === "root" ? `√(${flat(n.c)})`
      : n.t === "sup" ? `^(${flat(n.c)})`
      : n.t === "mark" ? flat(n.c)
      : "?",
  ).join("");

/** Finds a sum on a board line that isn't true, such as 7 × 8 = 54. Lines with letters or units are left alone. */
export function falseSum(line: string): string | null {
  for (const part of flat(parseMath(line)).replace(/([\d.^()]+) : ([\d.^()]+)/g, "($1)/($2)").split(/→|;|,\s|,$| {2,}|:|\bso\b|\band\b|\bor\b|≠|≈/)) {
    const sides = part.split("=");
    for (let i = 1; i < sides.length; i++) {
      const [a, b] = [calculate(sides[i - 1].replace(/[₹]/g, "")), calculate(sides[i].replace(/[₹]/g, "").replace(/[.\s]+$/, ""))];
      if (a !== null && b !== null && Math.abs(a - b) > Math.max(0.006, Math.abs(b) * 0.006)) return `${sides[i - 1].trim()} = ${sides[i].trim()}`;
    }
  }
  return null;
}
