export function Mark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="21" fill="none" stroke="#fff" strokeWidth="18" />
      <circle cx="32" cy="32" r="21" fill="none" stroke="var(--buoy)" strokeWidth="18" strokeDasharray="19 13.99" strokeDashoffset="-7" />
      <circle cx="32" cy="32" r="30" fill="none" stroke="var(--ink)" strokeWidth="3" />
      <circle cx="32" cy="32" r="12" fill="none" stroke="var(--ink)" strokeWidth="3" />
    </svg>
  );
}

const paths = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  back: "M19 12H5M11 6l-6 6 6 6",
  check: "M5 13l4.5 4.5L19 7",
  cross: "M6 6l12 12M18 6L6 18",
  plus: "M12 5v14M5 12h14",
  clock: "M12 7v5l3.5 2M12 21a9 9 0 100-18 9 9 0 000 18z",
  file: "M14 3H7a1 1 0 00-1 1v16a1 1 0 001 1h10a1 1 0 001-1V7zM14 3v4h4M9 12h6M9 16h6",
  upload: "M12 16V5M7 9.5L12 4.5l5 5M5 19.5h14",
  down: "M6 9l6 6 6-6",
  play: "M8 5.500l10.500 6.500L8 18.500z",
  pause: "M8.500 5.500v13M15.500 5.500v13",
  again: "M5 5v5h5M5.500 10a7.500 7.500 0 1 1-1 5",
  skip: "M6 6l8 6-8 6zM18 6v12",
  sound: "M4 10v4h3.500l4.500 4V6L7.500 10zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11",
  mute: "M4 10v4h3.500l4.500 4V6L7.500 10zM16 9.500l5 5M21 9.500l-5 5",
  pencil: "M5 19l1-4L16 5l3 3L9 18zM14 7l3 3",
  mic: "M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M8.500 21h7",
  camera: "M4 8h3.500l1.500-2.500h6L16.500 8H20a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zM12 16.500a3.200 3.200 0 1 0 0-6.400 3.200 3.200 0 0 0 0 6.400z",
  star: "M12 4l2.400 5 5.600.8-4 3.900 1 5.500-5-2.700-5 2.700 1-5.500-4-3.900 5.600-.8z",
};
export function Icon({ name, size = 22 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

/** The hero picture: an answer sheet kept afloat by a lifebuoy. The waves are separate so they can span the page. */
export function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 620 540" role="img" aria-label="An answer sheet graded A plus, kept afloat by a lifebuoy">
      <defs>
        <g id="band" transform="translate(310 372) scale(1 .56)" fill="none" strokeWidth="92">
          <circle r="196" stroke="#fff" />
          <circle r="196" stroke="#ff5a36" strokeDasharray="176 131.88" strokeDashoffset="88" />
          <circle r="224" stroke="#fff" strokeOpacity=".45" strokeWidth="11" strokeDasharray="118 1290" strokeDashoffset="-775" strokeLinecap="round" />
        </g>
        {/* The front of the ring, redrawn over the sheet so the sheet sits inside it. */}
        <clipPath id="near"><path d="M170 372h280v168H170z" /></clipPath>
        <clipPath id="sheet"><path d="M210 14h186l46 46v404H210z" transform="rotate(7 324 200)" /></clipPath>
      </defs>
      <circle cx="508" cy="96" r="60" fill="#fff3b8" />
      <g className="bob">
        <circle transform="translate(310 386.5) scale(1 .56)" r="196" fill="none" stroke="#c93414" strokeWidth="92" />
        <use href="#band" />
        <g transform="rotate(-21 175 260)">
          <path d="M158 62h36v380h-36z" fill="#2447f9" />
          <path d="M182 62h12v380h-12z" fill="#1833bd" />
          <path d="M158 40h36v26h-36z" fill="#ff9cbb" />
          <path d="M158 60h36v14h-36z" fill="#dfe5ff" />
        </g>
        <g transform="rotate(7 324 200)">
          <path d="M210 14h186l46 46v404H210z" fill="#fff" />
          <path d="M406 70h36v394h-36z" fill="#e9edff" />
          <path d="M396 14l46 46h-46z" fill="#c6d0ff" />
          <path d="M238 62h112M238 90h74" stroke="#141b4d" strokeWidth="11" strokeLinecap="round" />
          <path d="M238 142h148M238 172h120M238 202h92" stroke="#b9c3f5" strokeWidth="9" strokeLinecap="round" />
          <path d="M351 194c32-20 78-6 80 27s-38 46-72 38-46-44-8-65" fill="none" stroke="#ff5a36" strokeWidth="7" strokeLinecap="round" />
          <text x="382" y="240" textAnchor="middle" fontSize="42" fontWeight="800" fill="#ff5a36" fontFamily="'Baloo 2 Variable',sans-serif">A+</text>
        </g>
        <g clipPath="url(#sheet)">
          <ellipse cx="310" cy="352" rx="150" ry="84" fill="none" stroke="#b9c3f5" strokeWidth="40" clipPath="url(#near)" />
        </g>
        <use href="#band" clipPath="url(#near)" />
        <g fontFamily="'Baloo 2 Variable',sans-serif" fontWeight="800" fontSize="30" textAnchor="middle">
          <g transform="rotate(10 520 232)"><rect x="466" y="204" width="108" height="54" rx="27" fill="#141b4d" /><text x="520" y="242" fill="#fff">+12</text></g>
          <g transform="rotate(-9 74 286)"><rect x="20" y="258" width="108" height="54" rx="27" fill="#ff9cbb" /><text x="74" y="296" fill="#141b4d">+10</text></g>
        </g>
      </g>
    </svg>
  );
}

export function Wave({ front }: { front?: boolean }) {
  return (
    <svg className={front ? "wave front" : "wave"} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
      <path fill={front ? "var(--sea)" : "#5f7bff"} d={front
        ? "M0 70c120-44 240-44 360 0s240 44 360 0 240-44 360 0 240 44 360 0v50H0z"
        : "M0 40c100 34 200 34 300 0s200-34 300 0 200 34 300 0 200-34 300 0 160 34 240 10v70H0z"} />
    </svg>
  );
}

export function Meter({ now, reach, total, target }: { now: number; reach: number; total: number; target: number }) {
  const R = 84;
  const C = 2 * Math.PI * R;
  const arc = (v: number) => `${(Math.min(v, total) / total) * C} ${C}`;
  const a = (Math.min(target, total) / total) * 2 * Math.PI - Math.PI / 2;
  const at = (r: number) => `${120 + r * Math.cos(a)} ${120 + r * Math.sin(a)}`;
  return (
    <svg className="meter" viewBox="-3 -3 246 246" role="img" aria-label={`About ${reach} of ${total} marks within reach. About ${now} now. Your target is ${target}.`}>
      {/* The rope of the lifebuoy. */}
      {[0, 90, 180, 270].map((d) => (
        <g key={d} transform={`rotate(${d} 120 120)`} fill="none" stroke="var(--ink)" strokeLinecap="round">
          <path d="M46.5 46.5Q120-36 193.5 46.5" strokeWidth="5" strokeOpacity=".28" />
        </g>
      ))}
      <circle cx="120" cy="120" r={R} fill="none" stroke="#fff" strokeWidth="40" />
      <g transform="rotate(-90 120 120)" fill="none" strokeWidth="40">
        <circle className="arc" cx="120" cy="120" r={R} stroke="var(--buoy)" strokeDasharray={arc(reach)} />
        <circle className="arc" cx="120" cy="120" r={R} stroke="var(--ink)" strokeDasharray={arc(now)} />
      </g>
      {[0, 90, 180, 270].map((d) => (
        <circle key={d} cx="46.5" cy="46.5" r="7" fill="#fff" stroke="var(--ink)" strokeWidth="4" transform={`rotate(${d} 120 120)`} />
      ))}
      <path d={`M${at(60)}L${at(112)}`} stroke="#fff" strokeWidth="10" strokeLinecap="round" />
      <path d={`M${at(60)}L${at(112)}`} stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
      <text x="120" y="132" textAnchor="middle" className="meter-n">{reach}</text>
      <text x="120" y="152" textAnchor="middle" className="meter-l">of {total}</text>
    </svg>
  );
}
