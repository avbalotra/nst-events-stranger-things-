import type { CSSProperties } from "react";

// Tasteful 1980s Hawkins Christmas-light string accent (muted, cinematic, atmospheric)
const BULBS = [
  { x: 60, y: 18, color: "#E50914", glow: "rgba(229, 9, 20, 0.85)", dur: "3.2s", delay: "-0.4s" },
  { x: 180, y: 24, color: "#F59E0B", glow: "rgba(245, 158, 11, 0.65)", dur: "4.1s", delay: "-1.7s" },
  { x: 300, y: 17, color: "#FF3030", glow: "rgba(255, 48, 48, 0.85)", dur: "3.5s", delay: "-2.3s" },
  { x: 420, y: 25, color: "#A31621", glow: "rgba(229, 9, 20, 0.75)", dur: "4.4s", delay: "-0.9s" },
  { x: 540, y: 19, color: "#FBBF24", glow: "rgba(251, 191, 36, 0.6)", dur: "3.8s", delay: "-2.9s" },
  { x: 660, y: 25, color: "#E50914", glow: "rgba(229, 9, 20, 0.85)", dur: "3.0s", delay: "-1.2s" },
  { x: 780, y: 17, color: "#D94650", glow: "rgba(229, 9, 20, 0.72)", dur: "4.2s", delay: "-0.6s" },
  { x: 900, y: 24, color: "#F59E0B", glow: "rgba(245, 158, 11, 0.65)", dur: "3.6s", delay: "-2.1s" },
  { x: 1020, y: 18, color: "#FF3030", glow: "rgba(255, 48, 48, 0.85)", dur: "3.3s", delay: "-1.5s" },
  { x: 1140, y: 23, color: "#B20710", glow: "rgba(178, 7, 16, 0.8)", dur: "4.5s", delay: "-3.1s" },
];

export function ChristmasLightsStrip({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none w-full overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1200 40"
        preserveAspectRatio="xMidYMid slice"
        className="h-9 w-full opacity-85"
      >
        {/* Delicate dark wire in gentle catenary sag */}
        <path
          d="M0,12 Q150,30 300,14 Q450,32 600,16 Q750,32 900,15 Q1050,30 1200,12"
          fill="none"
          stroke="#40141B"
          strokeWidth="1.2"
          opacity="0.78"
        />

        {BULBS.map((b, idx) => (
          <g
            key={idx}
            className="animate-bulb-pulse"
            style={
              {
                transformOrigin: `${b.x}px ${b.y}px`,
                "--bulb-dur": b.dur,
                "--bulb-delay": b.delay,
              } as CSSProperties
            }
          >
            {/* Socket cap */}
            <rect x={b.x - 2} y={b.y - 4} width="4" height="4" rx="1" fill="#1C1418" />
            {/* Ambient halo */}
            <circle cx={b.x} cy={b.y + 3} r="10" fill={b.glow} opacity="0.22" />
            {/* Bulb glass */}
            <ellipse cx={b.x} cy={b.y + 3} rx="2.6" ry="3.8" fill={b.color} />
            {/* Filament glint */}
            <circle cx={b.x - 0.6} cy={b.y + 1.8} r="0.8" fill="#FFF3E0" opacity="0.85" />
          </g>
        ))}
      </svg>
    </div>
  );
}
