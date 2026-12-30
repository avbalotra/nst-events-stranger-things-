// Subtle organic Upside Down tendril / vine SVG accent for corners of selected sections
interface TendrilAccentProps {
  position?: "bottom-left" | "bottom-right" | "top-left" | "top-right";
  className?: string;
}

export function TendrilAccent({
  position = "bottom-right",
  className = "",
}: TendrilAccentProps) {
  const posClass =
    position === "bottom-left"
      ? "bottom-0 left-0 -scale-x-100"
      : position === "top-left"
      ? "top-0 left-0 -scale-x-100 -scale-y-100"
      : position === "top-right"
      ? "top-0 right-0 -scale-y-100"
      : "bottom-0 right-0";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 160"
      fill="none"
      className={`pointer-events-none select-none absolute z-0 w-44 sm:w-56 opacity-[0.22] ${posClass} ${className}`}
    >
      <path
        d="M240,158 C206,132 184,116 146,120 C112,124 88,144 48,136 C28,132 14,118 2,102"
        stroke="#40141B"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M238,144 C202,110 176,82 140,78 C108,74 88,92 64,74 C48,62 42,44 26,32"
        stroke="#6B1420"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M198,128 C178,108 176,84 192,62 C202,48 214,42 222,22"
        stroke="#40141B"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M142,120 C124,98 112,88 94,68"
        stroke="#E50914"
        strokeOpacity="0.32"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M240,98 C218,92 204,76 196,56"
        stroke="#40141B"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M116,128 C96,142 74,152 50,156"
        stroke="#40141B"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}
