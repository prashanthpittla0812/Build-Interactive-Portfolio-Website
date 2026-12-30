import type { Project } from "../content";

/** Diagrams for projects that have no public screenshot. They show the idea, not a real screen. */
export function ProjectArt({ kind }: { kind: NonNullable<Project["art"]> }) {
  return (
    <svg className="project-art" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden>
      {kind === "speech" && <Speech />}
      {kind === "face" && <Face />}
      {kind === "forgery" && <Forgery />}
      {kind === "hospital" && <Hospital />}
    </svg>
  );
}

function Speech() {
  const bars = Array.from({ length: 27 }, (_, i) => 26 + 120 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21)));
  return (
    <>
      <g className="art-wave" stroke="var(--emerald)" strokeWidth="8" strokeLinecap="round">
        {bars.map((h, i) => <line key={i} x1={86 + i * 18} x2={86 + i * 18} y1={150 - h / 2} y2={150 + h / 2} style={{ animationDelay: `${i * -0.13}s` }} />)}
      </g>
      <path d="M320 238v34m-9-10 9 10 9-10" fill="none" stroke="var(--gold)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="320" y="336" textAnchor="middle" fill="var(--text)" fontSize="42" fontWeight="600" fontFamily="'Nirmala UI','Noto Sans Telugu',sans-serif" lang="te">నమస్కారం</text>
    </>
  );
}

function Face() {
  const pts = [[320, 92], [252, 122], [388, 122], [232, 190], [408, 190], [282, 178], [358, 178], [320, 222], [286, 262], [354, 262], [256, 270], [384, 270], [320, 318]];
  const links = [[0, 1], [0, 2], [1, 3], [2, 4], [1, 5], [2, 6], [5, 6], [5, 7], [6, 7], [3, 5], [4, 6], [7, 8], [7, 9], [8, 9], [3, 10], [4, 11], [10, 8], [11, 9], [10, 12], [11, 12], [8, 12], [9, 12], [0, 5], [0, 6]];
  return (
    <>
      <g stroke="var(--emerald)" strokeOpacity="0.55" strokeWidth="1.5">
        {links.map(([a, b]) => <line key={`${a}-${b}`} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} />)}
      </g>
      {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill={i % 4 ? "var(--emerald)" : "var(--gold)"} />)}
      <path d="M180 104V62h42M418 62h42v42M460 306v42h-42M222 348h-42v-42" fill="none" stroke="var(--gold)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <line className="art-scan" x1="188" x2="452" y1="72" y2="72" stroke="var(--gold)" strokeWidth="2" />
    </>
  );
}

function Forgery() {
  const cells = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 13; c++) {
    const source = c >= 2 && c <= 4 && r >= 4 && r <= 6;
    const copy = c >= 8 && c <= 10 && r >= 1 && r <= 3;
    const tone = ((source ? (c - 2) * 5 + (r - 4) * 3 : copy ? (c - 8) * 5 + (r - 1) * 3 : c * 7 + r * 11 + c * r) % 6) / 6;
    cells.push(<rect key={`${r}-${c}`} x={64 + c * 40} y={42 + r * 40} width="36" height="36" rx="5" fill={source || copy ? "var(--gold)" : "var(--emerald)"} opacity={source || copy ? 0.55 + tone * 0.45 : 0.08 + tone * 0.22} />);
  }
  return (
    <>
      {cells}
      <path className="art-dash" d="M202 258 442 138" stroke="var(--text)" strokeWidth="3" strokeDasharray="8 8" />
      <circle cx="202" cy="258" r="7" fill="var(--text)" /><circle cx="442" cy="138" r="7" fill="var(--text)" />
    </>
  );
}

function Hospital() {
  const tables: [number, number, string][] = [[70, 58, "patients"], [410, 58, "doctors"], [70, 246, "billing"], [410, 246, "appointments"]];
  return (
    <>
      <path className="art-dash" d="M230 106h180M150 154v92M490 154v92M230 294h180" stroke="var(--gold)" strokeWidth="3" strokeDasharray="8 8" fill="none" />
      {tables.map(([x, y, name]) => (
        <g key={name}>
          <rect x={x} y={y} width="160" height="96" rx="10" fill="#0b2b20" stroke="var(--emerald)" strokeOpacity="0.6" />
          <text x={x + 16} y={y + 30} fill="var(--text)" fontSize="18" fontWeight="600">{name}</text>
          <path d={`M${x + 16} ${y + 50}h110M${x + 16} ${y + 68}h78`} stroke="var(--emerald)" strokeOpacity="0.55" strokeWidth="6" strokeLinecap="round" />
        </g>
      ))}
    </>
  );
}
