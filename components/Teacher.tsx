/** The AI teacher. Her mouth moves while the voice is playing. */
export default function Teacher({ talking, size = 96 }: { talking: boolean; size?: number }) {
  return (
    <svg className={`teacher ${talking ? "talking" : ""}`} width={size} height={size} viewBox="0 0 120 120" role="img" aria-label="Your AI teacher">
      <circle cx="60" cy="60" r="60" fill="#fff" />
      <clipPath id="teacher"><circle cx="60" cy="60" r="60" /></clipPath>
      <g clipPath="url(#teacher)">
        <circle cx="60" cy="16" r="13" fill="#2a1a2e" />
        <path d="M27 60C24 28 42 16 60 16s36 12 33 44c0 12-4 20-6 24H33c-2-4-6-12-6-24z" fill="#2a1a2e" />
        <path d="M14 122c0-24 18-32 46-32s46 8 46 32z" fill="#2447f9" />
        <path d="M46 88h28v8c-4 8-24 8-28 0z" fill="#b9754f" />
        <path d="M40 92c6 14 34 14 40 0l7 3c-8 24-46 24-54 0z" fill="#ffd02e" />
        <path d="M84 94c10 6 14 16 14 28H86c0-10-2-18-8-24z" fill="#ff5a36" />
        <ellipse cx="60" cy="60" rx="25" ry="29" fill="#d18d64" />
        <path d="M34 54c2-20 14-26 26-26s24 6 26 26c-6-10-14-15-26-19-10 4-20 9-26 19z" fill="#2a1a2e" />
        <circle cx="34" cy="70" r="3" fill="#ffd02e" /><circle cx="86" cy="70" r="3" fill="#ffd02e" />
        <g className="eyes" fill="#2a1a2e"><circle cx="49" cy="59" r="3.4" /><circle cx="71" cy="59" r="3.4" /></g>
        <g fill="none" stroke="#141b4d" strokeWidth="2.4"><circle cx="49" cy="59" r="9" /><circle cx="71" cy="59" r="9" /><path d="M58 58q2-2 4 0" /></g>
        <path d="M43 46q6-4 11-1M66 45q6-3 11 1" fill="none" stroke="#2a1a2e" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M60 63q-3 6 1 7" fill="none" stroke="#a9653f" strokeWidth="2" strokeLinecap="round" />
        <path className="smile" d="M51 76q9 8 18 0" fill="none" stroke="#7d2f22" strokeWidth="3" strokeLinecap="round" />
        <g className="mouth"><ellipse cx="60" cy="78" rx="7.5" ry="5" fill="#7d2f22" /><path d="M54 76h12" stroke="#fff" strokeWidth="2.4" /></g>
      </g>
    </svg>
  );
}
