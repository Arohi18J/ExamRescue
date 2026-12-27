/** Figures the teacher draws, in drawing order. A stroke is a path. A label is [x, y, text]. The paper is 320 by 200. */
export type Ink = "blue" | "red" | "green" | "grey";
export type Mark = { d: string; ink?: Ink; fill?: boolean } | { x: number; y: number; text: string; ink?: Ink; size?: number };

const s = (d: string, ink?: Ink): Mark => ({ d, ink });
const l = (x: number, y: number, text: string, ink?: Ink, size?: number): Mark => ({ x, y, text, ink, size });
const n = (v: number) => Math.round(v * 10) / 10;
const circle = (x: number, y: number, r: number, ry = r) => `M${x + r} ${y}a${r} ${ry} 0 1 0 ${-2 * r} 0a${r} ${ry} 0 1 0 ${2 * r} 0`;
const dot = (x: number, y: number, ink: Ink = "red"): Mark => ({ d: circle(x, y, 3.2), ink, fill: true });
const arrow = (x1: number, y1: number, x2: number, y2: number, at = 1) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const [hx, hy] = [x1 + (x2 - x1) * at, y1 + (y2 - y1) * at];
  const wing = (t: number) => `${n(hx - 9 * Math.cos(a + t))} ${n(hy - 9 * Math.sin(a + t))}`;
  return `M${x1} ${y1}L${x2} ${y2}M${wing(0.5)}L${n(hx)} ${n(hy)}L${wing(-0.5)}`;
};
const square = (x: number, y: number, dx: number, dy: number) => `M${x + dx} ${y}v${dy}h${-dx}`;
/** A point on a circle, by angle in degrees, counted anticlockwise from the right. */
const on = (cx: number, cy: number, r: number, deg: number) => [n(cx + r * Math.cos((deg * Math.PI) / 180)), n(cy - r * Math.sin((deg * Math.PI) / 180))] as const;
const join = (...p: (readonly [number, number])[]) => `M${p.map(([x, y]) => `${x} ${y}`).join("L")}`;

/** An arrow head on a circle, pointing clockwise. */
const turn = (x: number, y: number, r: number, deg: number) => {
  const [px, py] = on(x, y, r, deg);
  const a = ((90 - deg) * Math.PI) / 180;
  const wing = (t: number) => `${n(px - 11 * Math.cos(a + t))} ${n(py - 11 * Math.sin(a + t))}`;
  return `M${wing(0.55)}L${px} ${py}L${wing(-0.55)}`;
};
/** An atom with its electrons as dots. The single outer electron of sodium is drawn in red by the figure itself. */
const shells = (x: number, electrons: number[]): Mark[] =>
  electrons.flatMap((e, i) => {
    const r = 18 + i * 16;
    return [s(circle(x, 72, r), "grey"), ...(e === 1 ? [] : Array.from({ length: e }, (_, k) => ({ d: circle(...on(x, 72, r, (360 / Math.max(e, i ? 8 : 2)) * k + (e === 7 ? 225 : 90)), 2.4), fill: true })))];
  });

const cy = { x: 160, y: 100, r: 78 };
const P = (deg: number) => on(cy.x, cy.y, cy.r, deg);
const ring = s(circle(cy.x, cy.y, cy.r));

export const ART: Record<string, Mark[]> = {
  parabola: [
    s(arrow(20, 140, 300, 140), "grey"), s(arrow(70, 190, 70, 12), "grey"),
    s("M108 24C132 200 208 200 232 24"), dot(127, 140), dot(213, 140),
    l(118, 166, "2", "red"), l(218, 166, "3", "red"), l(238, 40, "2 zeroes"), l(296, 160, "x", "grey"),
  ],
  lines: [
    s("M12 40L88 150"), s("M12 150L88 40", "red"), l(18, 184, "1 solution"),
    s("M122 130L184 40"), s("M146 150L208 60", "red"), l(126, 184, "0 solutions"),
    s("M236 150L306 40"), s("M238 152L308 42", "red"), l(238, 184, "infinite"),
  ],
  jumps: [
    s(arrow(16, 130, 306, 130), "grey"),
    s("M40 124v12M100 124v12M160 124v12M220 124v12M280 124v12", "grey"),
    l(35, 160, "2"), l(95, 160, "5"), l(155, 160, "8"), l(212, 160, "11"), l(272, 160, "14"),
    s("M40 118C55 70 85 70 98 114M90 106l9 9 5-11", "red"), l(56, 66, "+3", "red"),
    s("M100 118C115 70 145 70 158 114M150 106l9 9 5-11", "red"), l(116, 66, "+3", "red"),
    s("M160 118C175 70 205 70 218 114M210 106l9 9 5-11", "red"), l(176, 66, "+3", "red"),
  ],
  similar: [
    s("M24 160L66 86L112 160Z"), l(60, 78, "A"), l(10, 176, "B"), l(114, 176, "C"),
    s("M150 170L220 40L298 170Z", "red"), l(214, 32, "P", "red"), l(136, 186, "Q", "red"), l(300, 186, "R", "red"),
    l(30, 114, "3"), l(168, 100, "6", "red"), l(64, 180, "4"), l(216, 192, "x", "red"),
  ],
  bpt: [
    s("M60 176L150 20L262 176Z"), l(144, 14, "A"), l(44, 190, "B"), l(266, 190, "C"),
    s("M108 94L202 94", "red"), l(90, 94, "D", "red"), l(208, 94, "E", "red"),
    s("M150 90l8 4-8 4M156 172l8 4-8 4", "red"), l(218, 60, "DE ∥ BC", "red"),
  ],
  "common-height": [
    s("M40 160L96 30L290 160Z"), l(90, 24, "A"), l(24, 176, "B"), l(292, 176, "C"),
    s("M96 30L140 160", "red"), l(134, 180, "D", "red"),
    s("M96 30V160M96 148h12v12", "green"), l(78, 118, "h", "green"), l(82, 180, "4"), l(210, 180, "6"),
  ],
  "right-triangle": [
    s("M70 160L240 160L240 40Z"), s(square(240, 160, -14, -14)), s("M102 160A32 32 0 0 0 96 141.5", "red"), l(108, 152, "θ", "red"),
    l(248, 106, "opposite"), l(118, 184, "adjacent"), l(76, 86, "hypotenuse", "red"),
  ],
  altitude: [
    s("M40 160L290 160L130 40Z"), s("M130 40V160", "red"), s("M130 148h12v12", "red"),
    s("M121.5 51.5l9 9.5 10.5-11.5"), l(110, 112, "h", "red"), l(70, 182, "part 1", "green"), l(194, 182, "part 2", "green"),
  ],
  plane: [
    s(arrow(30, 170, 300, 170), "grey"), s(arrow(50, 192, 50, 12), "grey"), l(290, 192, "x", "grey"), l(30, 24, "y", "grey"),
    dot(90, 146), l(54, 132, "(1, 1)"), dot(210, 34), l(218, 30, "(4, 5)"),
    s("M90 146L210 34", "red"), s("M90 146H210V34", "green"), l(146, 164, "3", "green"), l(216, 96, "4", "green"), l(134, 82, "5", "red"),
  ],
  tower: [
    s("M20 170H300", "grey"), s("M236 170V34h24V170M232 34l16-18 16 18z"), l(268, 104, "h"),
    s("M54 170v-20M54 158l-9-7M54 158l9-7M54 150m-6-6a6 6 0 1 0 12 0a6 6 0 1 0-12 0"),
    s("M60 168L240 32", "red"), s("M100 168A40 40 0 0 0 92 144", "red"), l(108, 158, "60°", "red"), l(130, 192, "30 m"),
  ],
  tangent: [
    s(circle(110, 92, 62)), dot(110, 92, "blue"), l(94, 88, "O"),
    s("M30 154H300", "red"), dot(110, 154), l(104, 178, "P"), s("M110 92V154"), s("M110 142h12v12", "red"),
    s("M110 92L270 154", "green"), l(268, 178, "A"), l(90, 128, "5"), l(188, 114, "13", "green"), l(184, 176, "12", "red"),
  ],
  "two-tangents": [
    s(circle(106, 100, 56)), dot(106, 100, "blue"), l(88, 106, "O"),
    s("M290 100L122 46.4", "red"), s("M290 100L122 153.6", "red"), l(294, 106, "P"),
    dot(123, 46.7), dot(123, 153.3), l(120, 36, "A"), l(120, 178, "B"), s("M106 100L123 46.7M106 100L123 153.3"),
    s("M190 60l8 13M190 140l8-13", "green"), l(196, 44, "equal", "green"),
  ],
  inscribed: [
    ring, s(join(P(100), P(215))), s(join(P(100), P(325))), l(140, 18, "50°", "red"),
    s(`M${P(215).join(" ")}A${cy.r} ${cy.r} 0 0 0 ${P(325).join(" ")}`, "red"), l(134, 170, "arc 100°", "red"),
    dot(160, 100, "blue"), l(168, 104, "O"),
  ],
  cyclic: [
    ring, s(`${join(P(130), P(40), P(320), P(215))}Z`), l(92, 38, "A"), l(226, 48, "B"), l(224, 164, "C"), l(78, 158, "D"),
    l(118, 64, "110°", "red", 16), l(176, 144, "70°", "red", 16), l(248, 100, "110+70", "green", 17), l(252, 122, "= 180", "green", 17),
  ],
  "tangent-inside": [
    s(circle(110, 100, 60)), dot(110, 100, "blue"), l(94, 96, "O"), s(arrow(110, 100, 250, 100), "grey"), dot(170, 100), l(176, 144, "A"),
    s("M150 80A34 34 0 0 1 150 120M190 80A34 34 0 0 0 190 120", "grey"),
    s("M170 16V186", "red"), s("M170 88h12v12", "red"), l(180, 34, "tangent", "red"),
  ],
  "tangent-outside": [
    s(circle(88, 100, 44)), dot(88, 100, "blue"), l(72, 98, "O"), dot(248, 100), l(256, 106, "P"), s("M88 100H248", "grey"),
    s("M168 30V170", "grey"), dot(168, 100, "green"), l(146, 119, "M", "green"), s(circle(168, 100, 80), "green"),
    s("M248 100L100.1 57.7M248 100L100.1 142.3", "red"), l(98, 48, "A"), l(98, 166, "B"),
  ],
  sector: [
    s(circle(100, 100, 74)), s("M100 100L174 100M100 100L137 35.9", "red"), s("M174 100A74 74 0 0 0 137 35.9", "red"), l(112, 92, "θ", "red"),
    l(176, 58, "arc", "red"), l(196, 90, "sector = slice", "red", 18), s("M47.7 152.3L100 174", "green"), s(arrow(196, 168, 88, 172), "green"), l(200, 172, "segment", "green", 18),
  ],
  solids: [
    s(`${circle(54, 48, 32, 10)}M22 48V146M86 48V146M22 146a32 10 0 0 0 64 0`), l(18, 186, "cylinder", undefined, 17), l(92, 102, "h"), s("M54 48H86", "red"), l(62, 36, "r", "red"),
    s("M160 36L126 146M160 36L194 146M126 146a34 10 0 0 0 68 0"), s("M126 146a34 10 0 0 1 68 0", "grey"), l(140, 186, "cone", undefined, 17), l(184, 88, "l", "red"),
    s(circle(262, 100, 44)), s("M218 100a44 12 0 0 0 88 0", "grey"), s("M262 100H306", "red"), l(278, 92, "r", "red"), l(238, 186, "sphere", undefined, 17),
  ],
  joined: [
    s("M120 100L160 20L200 100"), s("M120 100a40 11 0 0 0 80 0M120 100a40 11 0 0 1 80 0", "red"), s("M120 100a40 42 0 0 0 80 0"),
    l(212, 66, "cone"), l(208, 136, "hemisphere"), s(arrow(66, 100, 114, 100), "red"), l(8, 94, "hidden", "red", 18), l(8, 116, "face", "red", 18),
  ],
  ph: [
    s("M20 90H300V120H20Z"), s("M160 90V120"), s("M60 90V120M100 90V120M220 90V120M260 90V120", "grey"),
    l(16, 144, "0"), l(154, 144, "7"), l(286, 144, "14"), l(44, 76, "acid", "red", 24), l(126, 76, "neutral", "green"), l(226, 76, "base", undefined, 24), l(24, 176, "lemon", "red", 17), l(136, 176, "water", "green", 17), l(238, 176, "soap", undefined, 17),
  ],
  methane: [
    l(150, 110, "C", "red", 32), l(151, 30, "H", undefined, 26), l(151, 190, "H", undefined, 26), l(56, 110, "H", undefined, 26), l(248, 110, "H", undefined, 26),
    s("M160 40V76M160 126V164M82 100H138M184 100H240"), l(208, 40, "4 single bonds", "green", 17),
  ],
  orbit: [
    s(circle(150, 104, 38)), l(128, 110, "Earth", undefined, 18), s(circle(150, 104, 86, 82), "grey"),
    { d: circle(236, 104, 8), ink: "red", fill: true }, s(arrow(236, 94, 236, 40), "green"), l(244, 50, "speed", "green", 18), s(arrow(226, 104, 194, 104), "red"), l(248, 122, "gravity", "red", 18),
  ],
  "wire-field": [
    s("M160 12V188"), s(arrow(160, 60, 160, 28)), l(170, 34, "current I"),
    s(circle(160, 112, 44, 14), "red"), s(circle(160, 112, 78, 26), "red"), s("M144 119l10 7-11 6M144 131l10 7-11 6", "red"), l(246, 116, "field B", "red"),
  ],
  "heating-curve": [
    s(arrow(40, 180, 306, 180), "grey"), s(arrow(40, 180, 40, 12), "grey"), l(8, 26, "°C", "grey"), l(262, 198, "heat", "grey", 16),
    s("M46 172L72 138"), s("M72 138H132", "red"), s("M132 138L192 62"), s("M192 62H284", "red"), l(14, 144, "0"), l(6, 68, "100"),
    l(76, 128, "melting", "red", 17), l(212, 52, "boiling", "red", 17),
  ],
  "concave-mirror": [
    s("M250 24C282 74 282 126 250 176"), s("M262 38l12-5M270 62l12-3M274 88h12M274 114l12 2M270 138l12 4M260 162l11 6", "grey"),
    s("M20 100H274", "grey"), dot(110, 100, "blue"), l(102, 126, "C"), dot(192, 100), l(186, 126, "F", "red"),
    s(arrow(30, 60, 267, 60, 0.5), "green"), s(arrow(267, 60, 150, 121, 0.4), "green"), s(arrow(30, 140, 267, 140, 0.5), "green"), s(arrow(267, 140, 150, 79, 0.4), "green"),
  ],
  refraction: [
    s("M20 100H300"), l(24, 88, "air"), l(24, 124, "glass"), s("M160 14V186", "grey"), l(166, 26, "normal", "grey", 16),
    s(arrow(64, 20, 160, 100, 0.6), "red"), s(arrow(160, 100, 204, 186, 0.6), "red"), s("M160 100L256 180", "grey"),
    l(134, 62, "i", "red"), l(166, 156, "r", "red"), l(222, 130, "bends in", "green", 17),
  ],
  "convex-lens": [
    s("M160 20C182 60 182 140 160 180C138 140 138 60 160 20Z"), s("M10 100H310", "grey"), dot(110, 100, "blue"), l(98, 122, "F", undefined, 18), dot(210, 100, "blue"), l(204, 122, "F", undefined, 18),
    s(arrow(60, 100, 60, 56), "green"), l(28, 48, "object", "green", 17),
    s("M60 56H160L260 144", "red"), s("M60 56L260 144", "red"), s(arrow(260, 100, 260, 144), "green"), l(238, 166, "image", "green", 17),
  ],
  eye: [
    s(circle(170, 100, 78, 72)), s("M100 68C76 84 76 116 100 132", "red"), l(26, 62, "cornea", "red", 17), s(circle(116, 100, 9, 26), "green"), l(130, 140, "lens", "green", 17),
    s("M224 50C250 80 250 120 224 150", "red"), l(252, 60, "retina", "red", 17), s("M246 110C270 112 284 122 300 136M244 122C264 126 276 134 290 148"), l(238, 176, "optic nerve", undefined, 16),
    s("M20 100H92", "grey"), s("M106 100L238 92", "grey"), l(14, 120, "light", "grey", 16),
  ],
  prism: [
    s("M150 26L84 160H216Z"), s(arrow(14, 124, 116, 96, 0.6), "grey"), l(8, 90, "white light", "grey", 16),
    s("M116 96L184 98"), s("M184 98L296 112", "red"), s("M185 101L292 138", "green"), s("M186 104L282 166"), l(232, 96, "red", "red"), l(214, 184, "violet"),
  ],
  series: [
    s("M40 60H90l6-10 10 20 10-20 10 20 10-20 6 10H180l6-10 10 20 10-20 10 20 10-20 6 10H280V160H176M144 160H40V60"), s("M144 144V176M176 150V170", "red"),
    l(106, 40, "R_1", "red"), l(196, 40, "R_2", "red"), l(134, 136, "battery", undefined, 17), l(94, 110, "one road only", "green"),
  ],
  parallel: [
    s("M100 60h20l6-10 10 20 10-20 10 20 10-20 6 10H220"), s("M100 60V116M220 60V116"), s("M100 116h20l6-10 10 20 10-20 10 20 10-20 6 10H220"),
    s("M100 88H50V172H144M176 172H270V88H220"), s("M144 158V186M176 163V181", "red"), l(146, 40, "R_1", "red"), l(146, 98, "R_2", "red"), l(232, 60, "two roads", "green", 18),
  ],
  "bar-magnet": [
    s("M100 82H220V118H100ZM160 82V118"), l(116, 108, "S", undefined, 24), l(184, 108, "N", "red", 24),
    s("M222 90C290 40 220 22 160 22C100 22 30 40 98 90", "green"), s("M168 16l-10 6 10 6", "green"), s("M222 84C250 58 200 46 160 46C120 46 70 58 98 84", "green"),
    s("M222 110C290 160 220 178 160 178C100 178 30 160 98 110", "green"), s("M168 172l-10 6 10 6", "green"), s("M222 116C250 142 200 154 160 154C120 154 70 142 98 116", "green"),
  ],
  heart: [
    s("M160 176C60 130 50 40 112 36C140 34 156 52 160 62C164 52 180 34 208 36C270 40 260 130 160 176Z"), s("M160 62V174", "red"), s("M78 98H244", "grey"),
    l(98, 64, "right", undefined, 18), l(174, 68, "left", "red", 18), s(arrow(110, 122, 36, 122)), l(4, 112, "to lungs", undefined, 16), s(arrow(210, 122, 286, 122), "red"), l(262, 112, "to body", "red", 16),
    l(94, 88, "less O_2", undefined, 16), l(174, 88, "more O_2", "red", 16),
  ],
  neuron: [
    s("M70 100m-24 0a24 22 0 1 0 48 0a24 22 0 1 0-48 0"), { d: circle(70, 100, 7), ink: "red", fill: true }, s("M52 84L30 58M36 65L20 66M62 78L58 48M59 56L46 40M50 112L22 130M34 122L30 146M46 98L14 98"),
    s("M94 100H250M250 100L276 74M250 100L284 100M250 100L276 126"), s("M112 92h26v16h-26zM148 92h26v16h-26zM184 92h26v16h-26z", "green"),
    l(18, 172, "dendrite", undefined, 17), l(140, 134, "axon", "green", 18), s(arrow(110, 70, 220, 70), "red"), l(130, 60, "message", "red", 17),
  ],
  flower: [
    s("M160 196V150"), s("M160 150C120 150 96 122 84 80C116 88 140 112 160 150C180 112 204 88 236 80C224 122 200 150 160 150Z"),
    s("M160 146C146 146 144 124 156 118V64M160 146C174 146 176 124 164 118V64", "red"), s("M150 62h20", "red"), l(174, 58, "stigma", "red", 17), l(196, 160, "ovary", "red", 17),
    s("M146 128C134 100 130 80 128 62", "green"), s(circle(128, 54, 6, 9), "green"), l(62, 50, "anther", "green", 17), l(16, 110, "stamen", "green", 17),
  ],
  punnett: [
    s("M100 50H260V180H100Z"), s("M180 50V180M100 115H260"), l(132, 40, "T", "green", 24), l(214, 40, "t", "green", 24), l(74, 92, "T", "green", 24), l(76, 156, "t", "green", 24),
    l(124, 92, "TT", undefined, 26), l(206, 92, "Tt", undefined, 26), l(126, 156, "Tt", undefined, 26), l(208, 156, "tt", "red", 26),
  ],
  "food-chain": [
    s("M20 124c4-30 2-40 0-52M30 124c0-30 4-44 10-54M40 124c2-20 8-34 18-42", "green"), l(10, 148, "grass", "green", 17), s(arrow(62, 104, 84, 104), "red"),
    s("M94 110c14-14 34-14 44-4c-10 8-30 10-44 4M108 112l-6 14M120 112l12-16 6 28M136 104l10-10"), l(82, 148, "grasshopper", undefined, 15), s(arrow(156, 104, 176, 104), "red"),
    s("M188 116c-4-22 10-32 24-30c16 2 22 16 18 30zM196 88c-4-10 8-12 10-2M214 86c2-10 14-8 10 2M190 116l-8 8h14M228 116l8 8h-14", "green"), l(190, 148, "frog", "green", 17), s(arrow(240, 104, 258, 104), "red"),
    s("M266 124c14 4 26-2 20-12s-16-8-14-18s16-12 26-8M298 86l8-2M300 82a1 1 0 1 0 .1 0"), l(264, 148, "snake", undefined, 17),
  ],
  mitosis: [
    s(circle(76, 96, 54)), s("M68 60l16 14M84 60l-16 14M68 88l16 14M84 88l-16 14M68 116l16 14M84 116l-16 14", "red"), s("M26 96L66 67M26 96L66 95M26 96L66 123M126 96L86 67M126 96L86 95M126 96L86 123", "grey"), l(36, 178, "metaphase"),
    s(circle(240, 96, 64, 52)), s("M214 58l-14 8 14 8M210 88l-14 8 14 8M214 116l-14 8 14 8M266 58l14 8-14 8M270 88l14 8-14 8M266 116l14 8-14 8", "red"), l(204, 178, "anaphase"),
  ],
  depression: [
    s("M30 176H300", "grey"), s("M90 176V122H118V176Z"), l(56, 156, "7 m"), s("M172 176V29H200V176Z"), l(208, 80, "tower"),
    s("M118 122H172", "grey"), s("M118 122L172 29", "red"), s("M118 122L172 176", "green"), s("M136 122A18 18 0 0 0 127 106", "red"), l(100, 96, "60°", "red", 17), s("M138 122A20 20 0 0 1 132 136", "green"), l(120, 171, "45°", "green", 15),
    l(98, 116, "A"), l(112, 196, "B"), l(166, 196, "C"), l(154, 24, "D"), l(180, 128, "E"),
  ],
  electrolysis: [
    s("M70 70V160H250V70"), s("M70 92H250", "grey"), l(80, 152, "water", "grey", 17), s("M112 120V34a10 10 0 0 1 20 0V120M188 120V34a10 10 0 0 1 20 0V120"),
    s("M112 74H132M188 50H208", "grey"), s("M122 160V104M198 160V104", "red"), s("M122 160V184H152M198 160V184H162M152 178v12M162 173v22", "red"),
    l(42, 40, "H_2", "green"), l(218, 40, "O_2", "green"), l(8, 60, "2 parts", "green", 17), l(246, 60, "1 part", "green", 17), l(100, 196, "−", "red"), l(210, 196, "+", "red"), l(4, 128, "cathode", "red", 16), l(256, 128, "anode", "red", 16),
  ],
  nacl: [
    ...shells(80, [2, 8, 1]), dot(130, 72), l(68, 78, "Na", undefined, 17), l(48, 148, "2, 8, 1"),
    ...shells(236, [2, 8, 7]), l(226, 78, "Cl", undefined, 17), l(204, 148, "2, 8, 7"),
    s("M134 64C146 46 164 44 182 58M171 56l12 3 0-12", "red"), l(148, 34, "e^-", "red"), l(62, 186, "Na^+", "red"), l(220, 186, "Cl^-", "green"),
  ],
  micelle: [
    s(circle(160, 100, 26), "grey"), l(144, 106, "oil", "grey", 18),
    ...[0, 45, 90, 135, 180, 225, 270, 315].flatMap((d) => [s(join(on(160, 100, 20, d), on(160, 100, 52, d)), "red"), { d: circle(...on(160, 100, 58, d), 6), fill: true } as Mark]),
    l(232, 74, "head"), l(226, 150, "tail", "red"), s(arrow(224, 144, 194, 108), "red"), l(16, 40, "water", "grey"),
  ],
  motor: [
    s("M14 70H62V136H14Z"), l(28, 112, "N", "red", 26), s("M258 70H306V136H258Z"), l(274, 112, "S", undefined, 26),
    s("M150 146H96L128 66H192L224 146H170", "green"), l(146, 60, "coil", "green", 18), s(arrow(121, 84, 101, 134, 0.7), "green"), s(arrow(219, 134, 199, 84, 0.7), "green"),
    s(arrow(108, 116, 108, 34), "red"), l(82, 30, "up", "red", 17), s(arrow(212, 98, 212, 176), "red"), l(218, 188, "down", "red", 17),
    s("M150 144A13 13 0 0 0 150 168M170 144A13 13 0 0 1 170 168", "red"), l(130, 134, "split ring", "red", 15), s("M130 150h8v12h-8zM182 150h8v12h-8z"), l(82, 164, "brush", undefined, 16),
    s("M134 162V186H154M186 162V186H164M154 180v12M164 175v22"),
  ],
  "mirror-image": [
    s("M264 24C290 74 290 126 264 176"), s("M276 40l12-5M282 66l12-3M285 94h12M284 122l12 3M278 150l11 6", "grey"), s("M10 100H284", "grey"),
    dot(124, 100, "blue"), l(104, 122, "C"), dot(204, 100), l(186, 92, "F", "red"), l(288, 114, "P", "grey", 17),
    s(arrow(56, 100, 56, 70), "green"), l(26, 58, "object", "green", 17), s(arrow(56, 70, 282, 70, 0.5), "red"), s(arrow(282, 70, 130, 127, 0.3), "red"),
    s(arrow(56, 70, 271, 165, 0.75), "red"), s(arrow(160, 100, 160, 117), "green"), l(136, 150, "image", "green", 17),
  ],
  slab: [
    s("M50 60H270V136H50Z"), l(60, 128, "glass", undefined, 17), l(60, 50, "air", undefined, 17), s(arrow(96, 10, 140, 60, 0.6), "red"), s(arrow(140, 60, 174, 136, 0.6), "red"), s(arrow(174, 136, 218, 186, 0.7), "red"),
    s("M140 20V122M174 100V188", "grey"), s("M140 60L251 186", "grey"), l(125, 28, "i", "red"), l(144, 118, "r", "red"), l(180, 176, "e", "red"), l(242, 164, "shift", "green", 17), s("M207 173L236 169", "green"),
  ],
  "concave-lens": [
    s("M140 24H180C166 70 166 130 180 176H140C154 130 154 70 140 24Z"), s("M10 100H310", "grey"), dot(80, 100, "blue"), l(72, 122, "F", undefined, 18), dot(240, 100, "blue"), l(234, 122, "F", undefined, 18),
    s(arrow(40, 100, 40, 50), "green"), l(14, 40, "object", "green", 17), s(arrow(40, 50, 160, 50, 0.5), "red"), s(arrow(160, 50, 236, 2, 0.6), "red"), s(arrow(40, 50, 280, 150, 0.8), "red"),
    s("M160 50L80 100", "grey"), s(arrow(112, 100, 112, 80), "green"), l(88, 144, "image", "green", 17), s("M112 126V106", "green"),
  ],
  myopia: [
    s(circle(110, 50, 44, 40)), s(circle(76, 50, 5, 18), "green"), s("M10 36H76L128 50M10 64H76L128 50M128 50L152 57M128 50L152 43", "red"), l(168, 34, "myopia: rays", undefined, 17), l(168, 56, "meet too early", "red", 17),
    s(circle(130, 150, 44, 40)), s(circle(96, 150, 5, 18), "green"), s("M44 126H62C56 142 56 158 62 174H44C50 158 50 142 44 126Z"), s("M6 142H54L96 137L174 150M6 158H54L96 163L174 150", "red"), l(188, 138, "concave lens:", undefined, 17), l(188, 160, "rays meet on", "red", 17), l(188, 182, "the retina", "red", 17),
  ],
  ohm: [
    s("M60 150V60H120M210 60H270V150H206M140 150H60"), s("M120 60l8-10 12 20 12-20 12 20 12-20 12 20 12-20 10 10", "red"), l(126, 88, "resistor", "red", 17),
    s("M206 134V166M194 142V158"), s("M194 150H168"), l(180, 186, "cell", undefined, 17), s(circle(154, 150, 14)), l(147, 157, "A", "red"), s("M60 104m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M100 150H140"), l(24, 110, "key", undefined, 17),
    s("M100 60V20H146M182 20H230V60"), s(circle(164, 20, 14), "green"), l(157, 27, "V", "green"),
  ],
  solenoid: [
    s("M90 70C100 60 108 130 98 134M114 70C124 60 132 130 122 134M138 70C148 60 156 130 146 134M162 70C172 60 180 130 170 134M186 70C196 60 204 130 194 134M210 70C220 60 228 130 218 134"), s("M98 134L114 70M122 134L138 70M146 134L162 70M170 134L186 70M194 134L210 70"),
    s("M70 90H246M70 110H246", "green"), s("M160 84l10 6-10 6M160 104l10 6-10 6", "green"), s("M246 90C300 40 230 20 160 20C90 20 20 40 70 90M168 14l-10 6 10 6", "green"), s("M246 110C300 160 230 180 160 180C90 180 20 160 70 110M168 174l-10 6 10 6", "green"),
    l(262, 106, "N", "red", 24), l(36, 106, "S", undefined, 24),
  ],
  nephron: [
    s("M96 58C70 62 60 38 74 22C94 6 122 18 116 44"), s("M78 34C86 22 104 26 100 36C96 46 80 40 84 48C88 56 104 50 106 42", "red"), l(4, 90, "Bowman’s", undefined, 16), l(4, 108, "capsule", undefined, 16), s("M46 78L70 54", "grey"),
    s(arrow(8, 14, 78, 32), "red"), l(4, 34, "blood", "red", 16), l(126, 18, "glomerulus", "red", 16), s("M124 20L104 32", "grey"),
    s("M116 44C130 30 146 34 142 50C138 66 160 66 158 50C156 40 172 38 172 54V150C172 176 196 176 196 150V70C196 50 216 50 214 66C212 80 232 82 232 62H256"), l(94, 134, "tubule", undefined, 17), s("M146 128H170", "grey"),
    s("M256 20V186M274 20V186", "green"), l(210, 16, "collecting duct", "green", 15), s(arrow(265, 120, 265, 180), "green"), l(214, 192, "urine", "green", 16),
  ],
  digestive: [
    s("M138 6C130 10 130 22 138 24H158C164 20 164 12 158 8", "red"), l(172, 20, "mouth", "red", 16), s("M146 24V66M154 24V62", "red"), l(172, 44, "food pipe", "red", 16),
    s("M154 62C194 54 204 86 186 98C172 107 158 104 150 98C156 88 146 78 146 66"), l(206, 80, "stomach", undefined, 16), s("M140 64C108 52 80 68 84 92C104 98 130 92 140 64Z", "green"), l(38, 72, "liver", "green", 16),
    s("M150 104C164 110 178 110 190 104C182 116 160 118 150 104Z", "red"), l(206, 110, "pancreas", "red", 16),
    s("M108 184V122H208V178H164V194M118 184V132H198V168H154V194"), s("M150 98C140 104 128 112 130 138H184C192 138 192 146 184 146H134C126 146 126 154 134 154H184C192 154 192 162 184 162H118", "green"), l(218, 146, "small", "green", 16), l(218, 162, "intestine", "green", 16), l(42, 140, "large", undefined, 16), l(42, 156, "intestine", undefined, 16),
  ],
  brain: [
    s("M70 104C40 84 60 30 120 24C190 12 240 40 238 84C238 104 224 112 206 110C180 112 160 108 140 112C116 116 90 118 70 104Z"), s("M92 50C104 62 118 50 128 62M150 36C156 52 172 46 178 60M196 48C200 62 214 60 218 74M88 82C104 78 112 90 126 84M150 82C166 76 176 90 192 84", "grey"), l(120, 16, "cerebrum", undefined, 17),
    s("M192 112C190 134 220 146 234 128C242 116 236 106 226 108M200 118C210 126 222 126 232 118", "green"), l(228, 158, "cerebellum", "green", 16),
    s("M150 112C152 132 160 144 168 152L180 146C176 134 176 122 178 112", "red"), l(72, 158, "medulla", "red", 17), s("M134 152L162 144", "grey"), s("M168 152V194M180 146V194"), l(188, 192, "spinal cord", undefined, 16),
    s(circle(132, 126, 6, 5), "red"), l(20, 134, "pituitary", "red", 16), s("M92 128H124", "grey"),
  ],
  reflex: [
    s("M196 60C240 34 302 60 296 102C290 144 214 146 200 110C192 92 192 76 196 60Z"), l(206, 34, "spinal cord", undefined, 17), s("M20 154C40 140 60 140 74 150M20 166C40 160 60 164 74 158"), l(16, 188, "hand on hot pan", undefined, 16), s("M10 152q6-10 0-18M22 146q6-10 0-18", "red"),
    s(arrow(76, 146, 204, 78, 0.55), "red"), s("M204 78H238", "red"), l(76, 84, "sensory", "red", 17), s("M238 78V106", "green"), l(246, 98, "relay", "green", 16), s(arrow(238, 106, 92, 166, 0.6)), l(156, 164, "motor (to muscle)", undefined, 16),
  ],
  budding: [
    s("M40 180V90C40 78 66 78 66 90V180M34 180H72"), s("M42 82L26 60M50 80L46 54M58 80L64 54M64 84L82 64"), l(80, 176, "hydra", undefined, 16),
    s("M130 180V90C130 78 156 78 156 90V120M156 140V180M124 180H162"), s("M132 82L116 60M140 80L136 54M148 80L154 54M154 84L172 64"), s("M156 120C170 110 180 110 184 118C184 130 170 136 156 140", "red"), l(182, 108, "bud", "red", 17),
    s("M240 180V90C240 78 266 78 266 90V180M234 180H272"), s("M242 82L226 60M250 80L246 54M258 80L264 54M264 84L282 64"), s("M288 180V146C288 138 302 138 302 146V180M290 140L282 128M300 140L308 128", "red"), l(286, 120, "new", "red", 16),
  ],
  "pollen-tube": [
    s("M150 50C140 40 180 40 170 50C166 80 170 90 172 110C204 120 208 176 160 184C112 176 116 120 148 110C150 90 154 80 150 50Z"), s(circle(160, 30, 9), "red"), l(176, 26, "pollen grain", "red", 16), l(76, 52, "stigma", undefined, 17), s("M126 48H146", "grey"),
    s("M160 39C162 70 156 90 160 112C164 124 158 130 160 136", "red"), l(182, 84, "pollen tube", "red", 16), s("M180 80H164", "grey"), s(circle(160, 152, 18, 16), "green"), dot(160, 146), l(208, 160, "ovule", "green", 17), s("M204 154H180", "grey"), l(62, 160, "ovary", undefined, 17), s("M108 154H124", "grey"),
  ],
  "female-system": [
    s("M130 60H190C196 84 184 104 174 116V138H146V116C136 104 124 84 130 60Z"), l(136, 88, "uterus", undefined, 16), s("M130 62C104 36 74 34 56 56M190 62C216 36 246 34 264 56", "red"), s("M56 56l-10 2M56 56l-6 10M264 56l10 2M264 56l6 10", "red"), l(118, 30, "oviduct", "red", 17), s("M116 32L98 44", "grey"),
    s(circle(66, 88, 17, 12), "green"), s(circle(254, 88, 17, 12), "green"), l(42, 122, "ovary", "green", 17), l(232, 122, "ovary", "green", 17), s("M146 138V184M174 138V184"), l(184, 140, "cervix", undefined, 16), l(184, 176, "vagina", undefined, 16),
  ],
  pyramid: [
    s("M130 14L10 180H250Z"), s("M99.6 56H160.4M69.3 98H190.7M39.6 139H220.4"), l(116, 50, "20 J", "red", 14), l(106, 84, "200 J", "red", 17), l(100, 126, "2000 J", "red", 17), l(94, 168, "20000 J", "red", 17),
    l(168, 46, "snake", undefined, 17), l(198, 86, "frog", undefined, 17), l(220, 126, "grasshopper", undefined, 16), l(256, 166, "grass", "green", 17),
  ],
  "power-plant": [
    s("M10 60H74V104H10Z"), l(24, 88, "fuel"), s(arrow(76, 82, 96, 82), "red"), s("M98 60H166V104H98Z"), l(110, 88, "boiler"), s(arrow(168, 82, 192, 82), "red"), l(160, 50, "steam", "red", 17), s("M194 60H272V104H194Z"), l(202, 88, "turbine"),
    s(arrow(232, 106, 232, 132), "red"), s("M180 134H284V174H180Z"), l(188, 160, "generator"), s(arrow(178, 154, 146, 154), "red"), l(40, 160, "electricity", "green"),
  ],
  "disaster-cycle": [
    s(circle(160, 100, 62), "grey"), ...[62, 340, 270, 200, 124].map((d) => s(turn(160, 100, 62, d), "red")),
    l(126, 26, "disaster", "red"), l(232, 74, "response", "red", 18), l(218, 158, "recovery", "green", 18), l(28, 164, "prevention", "green", 18), l(2, 74, "preparedness", undefined, 16),
  ],
  histogram: [
    s(arrow(40, 170, 306, 170), "grey"), s(arrow(40, 170, 40, 12), "grey"), s("M70 170V130H120V170"), s("M120 130V80H170V170"), s("M170 80V40H220V170", "red"), s("M220 60H270V170"),
    s("M170 40L220 60M170 80L220 40", "green"), s("M203 53V170", "green"), l(186, 190, "mode", "green", 17), l(272, 190, "marks", "grey", 16), l(46, 24, "students", "grey", 16), l(226, 36, "modal class", "red", 16),
  ],
};
