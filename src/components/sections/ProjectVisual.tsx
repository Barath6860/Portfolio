import { useId } from "react";
import type { ProjectVisualKind as Kind } from "@/data/projects";

/*
 * Original illustrations used when a project has no screenshot.
 * They depict each project's idea — they are not product screenshots and
 * deliberately contain no figures or metrics.
 */

const W = 400;
const H = 175;

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" className="absolute inset-0 size-full" role="img" aria-label={label}>
      <defs>
        <radialGradient id={`glow${uid}`} gradientUnits="userSpaceOnUse" cx={W * 0.3} cy={H * 0.1} r={W * 0.9}>
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.16" />
          <stop offset="55%" stopColor="var(--accent-2)" stopOpacity="0.07" />
          <stop offset="100%" stopColor="var(--bg)" stopOpacity="0" />
        </radialGradient>
        <pattern id={`grid${uid}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="var(--line)" strokeWidth="1" />
        </pattern>
      </defs>
      {/* Backdrop extends past the viewBox so letterboxed areas stay filled at any aspect ratio. */}
      <rect x={-W} y={-H} width={W * 3} height={H * 3} fill="var(--surface-2)" />
      <rect x={-W} y={-H} width={W * 3} height={H * 3} fill={`url(#grid${uid})`} />
      <rect x={-W} y={-H} width={W * 3} height={H * 3} fill={`url(#glow${uid})`} />
      {children}
    </svg>
  );
}

const mono = { fontFamily: "var(--font-mono)", fontSize: 8, letterSpacing: 1 } as const;

function Assessment() {
  const levels = ["Easy", "Medium", "Hard"];

  return (
    <Frame label="Illustration: an assessment that adapts question difficulty based on student responses">
      <rect x="34" y="24" width="332" height="127" rx="12" fill="var(--surface)" stroke="var(--line-strong)" />
      <text x="51" y="48" fill="var(--accent)" style={mono}>ADAPTIVE ASSESSMENT</text>
      <path d="M51 57H349" stroke="var(--line)" />
      <rect x="51" y="69" width="147" height="7" rx="3.5" fill="var(--muted)" fillOpacity=".36" />
      {[91, 110, 129].map((y, index) => (
        <g key={y}>
          <circle cx="57" cy={y} r="4.5" fill={index === 1 ? "var(--accent)" : "none"} stroke={index === 1 ? "var(--accent)" : "var(--line-strong)"} />
          <path d={`M71 ${y}h${[90, 112, 76][index]}`} stroke={index === 1 ? "var(--accent)" : "var(--muted)"} strokeOpacity={index === 1 ? ".75" : ".37"} strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      <path d="M213 68V136" stroke="var(--line)" />
      <text x="231" y="77" fill="var(--muted)" style={mono}>DIFFICULTY</text>
      <path d="M239 107L282 106 330 95" fill="none" stroke="var(--accent-2)" strokeWidth="1.6" strokeDasharray="3 3" />
      {levels.map((level, index) => {
        const x = [239, 282, 330][index];
        const y = [107, 106, 95][index];
        return (
          <g key={level}>
            <circle cx={x} cy={y} r={index === 1 ? "5" : "3"} fill={index === 1 ? "var(--accent)" : "var(--surface)"} stroke="var(--accent)" />
            <text x={x} y="129" textAnchor="middle" fill={index === 1 ? "var(--accent)" : "var(--muted)"} style={{ ...mono, letterSpacing: 0 }}>{level}</text>
          </g>
        );
      })}
    </Frame>
  );
}

function Forecast() {
  const history = [96, 88, 100, 78, 84, 70, 90, 82, 94, 74, 80, 66, 84, 76];
  const step = 16;
  const x0 = 40;
  const pts = history.map((y, i) => `${x0 + i * step},${y + 20}`).join(" ");
  const lastX = x0 + (history.length - 1) * step;
  const fc = [70, 82, 64, 78, 60, 74, 58, 72];
  const fpts = [`${lastX},${history[history.length - 1] + 20}`, ...fc.map((y, i) => `${lastX + (i + 1) * step},${y + 20}`)].join(" ");
  const upper = fc.map((y, i) => `${lastX + (i + 1) * step},${y + 20 - 6 - i * 2}`);
  const lower = fc.map((y, i) => `${lastX + (i + 1) * step},${y + 20 + 6 + i * 2}`).reverse();
  return (
    <Frame label="Illustration: historical demand line continuing into a dashed seasonal forecast with an uncertainty band">
      <path d={`M${x0} 150H372M${x0} 30V150`} stroke="var(--line-strong)" />
      <polygon points={[`${lastX},${history[history.length - 1] + 20}`, ...upper, ...lower].join(" ")} fill="var(--accent-2)" fillOpacity="0.15" />
      <polyline points={pts} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round" />
      <polyline points={fpts} fill="none" stroke="var(--accent-2)" strokeWidth="2" strokeDasharray="5 4" strokeLinejoin="round" />
      <path d={`M${lastX} 30V150`} stroke="var(--subtle)" strokeDasharray="2 3" />
      <text x={x0 + 4} y="26" fill="var(--subtle)" style={mono}>DEMAND</text>
      <text x={lastX - 6} y="162" textAnchor="end" fill="var(--accent)" style={mono}>HISTORY</text>
      <text x={lastX + 6} y="162" fill="var(--accent-2)" style={mono}>FORECAST · SARIMA</text>
    </Frame>
  );
}

const visuals: Record<Kind, () => React.ReactElement> = {
  assessment: Assessment,
  forecast: Forecast,
};

export function ProjectVisual({ kind }: { kind: Kind }) {
  const Visual = visuals[kind];
  return <Visual />;
}
