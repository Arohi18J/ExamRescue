/**
 * Turns the ruler-straight lines of a figure into lines a hand would draw: each one bows a little.
 * Returns one path per pen stroke, because the pen lifts at every "M".
 */
export function sketch(d: string): string[] {
  const out: string[] = [];
  let path = "";
  let [x, y, sx, sy] = [0, 0, 0, 0];
  let n = d.length;
  const bow = () => { n = (n * 9301 + 49297) % 233280; return n / 233280 - 0.5; };
  const r = (v: number) => Math.round(v * 10) / 10;
  const line = (tx: number, ty: number) => {
    const [dx, dy] = [tx - x, ty - y];
    const len = Math.hypot(dx, dy);
    if (len < 16) path += `L${r(tx)} ${r(ty)}`;
    else {
      // Two gentle pulls to the side, never more than about 2 units on a 320 wide page.
      const side = (k: number, by: number) => `${r(x + dx * k - (dy / len) * by)} ${r(y + dy * k + (dx / len) * by)}`;
      const by = Math.min(4, len * 0.03);
      path += `C${side(0.3, bow() * by)} ${side(0.7, bow() * by)} ${r(tx)} ${r(ty)}`;
    }
    [x, y] = [tx, ty];
  };
  for (const [, c, rest] of d.matchAll(/([A-Za-z])([^A-Za-z]*)/g)) {
    const v = (rest.match(/-?\d*\.?\d+/g) ?? []).map(Number);
    const rel = c === c.toLowerCase();
    const at = (px: number, py: number) => (rel ? [x + px, y + py] : [px, py]) as [number, number];
    switch (c.toUpperCase()) {
      case "M":
        if (path) out.push(path);
        [x, y] = at(v[0], v[1]);
        [sx, sy] = [x, y];
        path = `M${x} ${y}`;
        for (let i = 2; i < v.length; i += 2) line(...at(v[i], v[i + 1]));
        break;
      case "L": for (let i = 0; i < v.length; i += 2) line(...at(v[i], v[i + 1])); break;
      case "H": for (const h of v) line(rel ? x + h : h, y); break;
      case "V": for (const h of v) line(x, rel ? y + h : h); break;
      case "Z": line(sx, sy); path += "Z"; break;
      default: {
        // Curves are already curved. Only keep track of where the pen is.
        path += c + rest.trim();
        [x, y] = at(v[v.length - 2], v[v.length - 1]);
        // A relative curve with several parts moves on from each of them.
        const size = { C: 6, S: 4, Q: 4, T: 2, A: 7 }[c.toUpperCase()] ?? v.length;
        if (rel && v.length > size) throw new Error(`Split this curve into single ones: ${c}${rest}`);
      }
    }
  }
  if (path) out.push(path);
  return out;
}
