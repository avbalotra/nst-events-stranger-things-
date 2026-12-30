"use client";

import { useEffect, useRef, type CSSProperties } from "react";

interface PineTreeSpec {
  x: number;
  baseY: number;
  height: number;
  width: number;
  swayDur: string;
  swayDelay: string;
  rimSide: "right" | "left";
  rimOpacity: number;
  fill: string;
}

const LEFT_PINES: PineTreeSpec[] = [
  { x: 24, baseY: 520, height: 358, width: 108, swayDur: "3.1s", swayDelay: "-0.6s", rimSide: "right", rimOpacity: 0.3, fill: "#09060A" },
  { x: 92, baseY: 520, height: 318, width: 96, swayDur: "2.5s", swayDelay: "-1.7s", rimSide: "right", rimOpacity: 0.4, fill: "#0B070C" },
  { x: 162, baseY: 520, height: 286, width: 88, swayDur: "3.3s", swayDelay: "-0.3s", rimSide: "right", rimOpacity: 0.5, fill: "#09060A" },
  { x: 226, baseY: 520, height: 246, width: 78, swayDur: "2.25s", swayDelay: "-1.2s", rimSide: "right", rimOpacity: 0.6, fill: "#0C070D" },
  { x: 288, baseY: 520, height: 204, width: 68, swayDur: "2.8s", swayDelay: "-2.1s", rimSide: "right", rimOpacity: 0.7, fill: "#0A070B" },
  { x: 344, baseY: 520, height: 158, width: 58, swayDur: "2.4s", swayDelay: "-0.9s", rimSide: "right", rimOpacity: 0.8, fill: "#0E080F" },
];

const RIGHT_PINES: PineTreeSpec[] = [
  { x: 1252, baseY: 520, height: 164, width: 60, swayDur: "2.35s", swayDelay: "-1.1s", rimSide: "left", rimOpacity: 0.8, fill: "#0E080F" },
  { x: 1308, baseY: 520, height: 212, width: 70, swayDur: "2.9s", swayDelay: "-0.2s", rimSide: "left", rimOpacity: 0.7, fill: "#0A070B" },
  { x: 1370, baseY: 520, height: 256, width: 82, swayDur: "2.2s", swayDelay: "-1.6s", rimSide: "left", rimOpacity: 0.58, fill: "#0C070D" },
  { x: 1436, baseY: 520, height: 294, width: 92, swayDur: "3.4s", swayDelay: "-0.8s", rimSide: "left", rimOpacity: 0.46, fill: "#09060A" },
  { x: 1506, baseY: 520, height: 328, width: 98, swayDur: "2.65s", swayDelay: "-2.0s", rimSide: "left", rimOpacity: 0.36, fill: "#0B070C" },
  { x: 1574, baseY: 520, height: 368, width: 112, swayDur: "3.2s", swayDelay: "-1.3s", rimSide: "left", rimOpacity: 0.28, fill: "#09060A" },
];

function buildPinePaths(spec: PineTreeSpec) {
  const { x, baseY, height, width } = spec;
  const topY = baseY - height;
  const hw = width * 0.5;
  const body = [
    `M ${x},${topY}`,
    `L ${x + hw * 0.42},${topY + height * 0.2}`,
    `L ${x + hw * 0.2},${topY + height * 0.2}`,
    `L ${x + hw * 0.64},${topY + height * 0.42}`,
    `L ${x + hw * 0.34},${topY + height * 0.42}`,
    `L ${x + hw * 0.84},${topY + height * 0.66}`,
    `L ${x + hw * 0.48},${topY + height * 0.66}`,
    `L ${x + hw},${topY + height * 0.92}`,
    `L ${x + hw * 0.36},${baseY}`,
    `L ${x - hw * 0.36},${baseY}`,
    `L ${x - hw},${topY + height * 0.92}`,
    `L ${x - hw * 0.48},${topY + height * 0.66}`,
    `L ${x - hw * 0.84},${topY + height * 0.66}`,
    `L ${x - hw * 0.34},${topY + height * 0.42}`,
    `L ${x - hw * 0.64},${topY + height * 0.42}`,
    `L ${x - hw * 0.2},${topY + height * 0.2}`,
    `L ${x - hw * 0.42},${topY + height * 0.2}`,
    "Z",
  ].join(" ");

  const rim =
    spec.rimSide === "right"
      ? [
          `M ${x},${topY}`,
          `L ${x + hw * 0.42},${topY + height * 0.2}`,
          `L ${x + hw * 0.2},${topY + height * 0.2}`,
          `L ${x + hw * 0.64},${topY + height * 0.42}`,
          `L ${x + hw * 0.34},${topY + height * 0.42}`,
          `L ${x + hw * 0.84},${topY + height * 0.66}`,
          `L ${x + hw * 0.48},${topY + height * 0.66}`,
          `L ${x + hw},${topY + height * 0.92}`,
        ].join(" ")
      : [
          `M ${x},${topY}`,
          `L ${x - hw * 0.42},${topY + height * 0.2}`,
          `L ${x - hw * 0.2},${topY + height * 0.2}`,
          `L ${x - hw * 0.64},${topY + height * 0.42}`,
          `L ${x - hw * 0.34},${topY + height * 0.42}`,
          `L ${x - hw * 0.84},${topY + height * 0.66}`,
          `L ${x - hw * 0.48},${topY + height * 0.66}`,
          `L ${x - hw},${topY + height * 0.92}`,
        ].join(" ");

  return { body, rim };
}

interface EmberSpec {
  left: string;
  bottom: string;
  size: number;
  blur: number;
  color: string;
  glow: string;
  dur: string;
  delay: string;
  rise: string;
  sway1: string;
  sway2: string;
  endX: string;
  op: number;
  desktopOnly?: boolean;
}

const FIRE_COLORS = [
  { color: "#FF4D2D", glow: "0 0 8px rgba(255, 77, 45, 0.85)" },
  { color: "#FF8A3D", glow: "0 0 9px rgba(255, 138, 61, 0.8)" },
  { color: "#E50914", glow: "0 0 10px rgba(229, 9, 20, 0.85)" },
  { color: "#FFD2A6", glow: "0 0 10px rgba(255, 210, 166, 0.9)" },
];

function buildFireEmbers(): EmberSpec[] {
  let seed = 1986;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const list: EmberSpec[] = [];
  for (let i = 0; i < 42; i++) {
    const nearCenter = i < 30;
    const leftPct = nearCenter ? 31 + rand() * 38 : 6 + rand() * 86;
    const bottomPct = 2 + rand() * 38;
    const isBokeh = rand() > 0.72;
    const size = isBokeh ? 2.6 + rand() * 1.1 : 1.5 + rand() * 1.1;
    const blur = isBokeh ? 0.9 : 0;
    const paletteRoll = rand();
    const palette =
      paletteRoll > 0.84
        ? FIRE_COLORS[3]
        : paletteRoll > 0.56
        ? FIRE_COLORS[1]
        : paletteRoll > 0.28
        ? FIRE_COLORS[0]
        : FIRE_COLORS[2];

    const risePx = 220 + rand() * 230;
    // Heavy storm wind whipping embers diagonally right at ~2x speed
    const windDrift = 148 + rand() * 140;
    const swaySign = rand() > 0.5 ? 1 : -1;

    list.push({
      left: `${leftPct.toFixed(1)}%`,
      bottom: `${bottomPct.toFixed(1)}%`,
      size: Number((size + 0.3).toFixed(2)),
      blur,
      color: palette.color,
      glow: palette.glow,
      dur: `${(2.8 + rand() * 2.8).toFixed(2)}s`,
      delay: `-${(rand() * 5.6).toFixed(2)}s`,
      rise: `-${Math.round(risePx)}px`,
      sway1: `${Math.round(windDrift * 0.32 + swaySign * (10 + rand() * 12))}px`,
      sway2: `${Math.round(windDrift * 0.72 - swaySign * (6 + rand() * 10))}px`,
      endX: `${Math.round(windDrift)}px`,
      op: Number((0.58 + rand() * 0.37).toFixed(2)),
      desktopOnly: i >= 18,
    });
  }
  return list;
}

const FIRE_EMBERS = buildFireEmbers();

const SKY_WIND_STREAKS = [
  { top: "14%", width: "26vw", dur: "1.9s", delay: "-0.3s", opacity: 0.24 },
  { top: "24%", width: "32vw", dur: "1.55s", delay: "-1.1s", opacity: 0.28 },
  { top: "34%", width: "24vw", dur: "2.25s", delay: "-0.7s", opacity: 0.18, desktopOnly: true },
  { top: "44%", width: "30vw", dur: "1.7s", delay: "-1.5s", opacity: 0.26 },
  { top: "54%", width: "28vw", dur: "2.45s", delay: "-0.2s", opacity: 0.2, desktopOnly: true },
  { top: "64%", width: "22vw", dur: "1.8s", delay: "-0.9s", opacity: 0.16, desktopOnly: true },
];

const LOWER_WIND_STREAKS = [
  { bottom: "12%", width: "30vw", dur: "1.45s", delay: "-0.4s", opacity: 0.3 },
  { bottom: "19%", width: "34vw", dur: "1.85s", delay: "-1.2s", opacity: 0.26 },
  { bottom: "26%", width: "28vw", dur: "1.6s", delay: "-0.8s", opacity: 0.24 },
  { bottom: "32%", width: "32vw", dur: "2.15s", delay: "-1.6s", opacity: 0.22 },
  { bottom: "38%", width: "24vw", dur: "1.75s", delay: "-0.3s", opacity: 0.2, desktopOnly: true },
  { bottom: "44%", width: "26vw", dur: "2.55s", delay: "-1.9s", opacity: 0.16, desktopOnly: true },
  { bottom: "23%", width: "22vw", dur: "1.5s", delay: "-0.6s", opacity: 0.28 },
  { bottom: "15%", width: "25vw", dur: "2.3s", delay: "-1.4s", opacity: 0.22 },
];

export function HeroRiftScene() {
  const skyLayerRef = useRef<HTMLDivElement>(null);
  const horizonLayerRef = useRef<HTMLDivElement>(null);
  const fogLayerRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let sx = window.innerWidth * 0.5;
    let sy = window.innerHeight * 0.46;
    let csx = sx;
    let csy = sy;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      tx = (e.clientX / w - 0.5) * 2;
      ty = (e.clientY / h - 0.5) * 2;
      sx = e.clientX;
      sy = e.clientY;
    };

    const onLeave = () => {
      tx = 0;
      ty = 0;
    };

    const tick = () => {
      cx += (tx - cx) * 0.055;
      cy += (ty - cy) * 0.055;
      csx += (sx - csx) * 0.065;
      csy += (sy - csy) * 0.065;

      if (skyLayerRef.current) {
        skyLayerRef.current.style.transform = `translate3d(${(cx * -8).toFixed(2)}px, ${(cy * -4).toFixed(2)}px, 0)`;
      }
      if (horizonLayerRef.current) {
        horizonLayerRef.current.style.transform = `translate3d(${(cx * -14).toFixed(2)}px, ${(cy * -5).toFixed(2)}px, 0)`;
      }
      if (fogLayerRef.current) {
        fogLayerRef.current.style.transform = `translate3d(${(cx * 16).toFixed(2)}px, ${(cy * 7).toFixed(2)}px, 0)`;
      }
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${(csx - 340).toFixed(1)}px, ${(csy - 340).toFixed(1)}px, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      style={{
        background:
          "radial-gradient(ellipse 84% 64% at 50% 62%, rgba(178, 7, 16, 0.34) 0%, rgba(33, 11, 19, 0.52) 44%, rgba(8, 8, 8, 0.98) 82%), linear-gradient(180deg, #080808 0%, #14090e 54%, #080808 100%)",
      }}
    >
      {/* LAYER 1: Storm Clouds, Sheet-Lightning Ambient Flash & Jagged Branching Bolts */}
      <div
        ref={skyLayerRef}
        className="absolute -inset-x-[6%] top-0 h-[76%] will-change-transform"
      >
        {/* Ambient red sky reaction synced to Bolt 1 (~8.4s) & Bolt 2 (~13.2s) */}
        <div
          className="animate-sky-flash-1 absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 60% at 24% 34%, rgba(229, 9, 20, 0.95) 0%, rgba(155, 18, 28, 0.45) 48%, transparent 78%)",
          }}
        />
        <div
          className="animate-sky-flash-2 absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 66% 62% at 78% 40%, rgba(229, 9, 20, 0.92) 0%, rgba(160, 18, 30, 0.42) 48%, transparent 78%)",
          }}
        />

        {/* Upper storm cloud banks */}
        <svg
          viewBox="0 0 1600 400"
          preserveAspectRatio="xMidYMid slice"
          className="animate-cloud-slow absolute inset-x-0 top-0 h-[66%] w-full opacity-82"
        >
          <defs>
            <linearGradient id="riftCloudA" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#08070F" stopOpacity="0.96" />
              <stop offset="60%" stopColor="#200a14" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#4c0d16" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <path
            d="M0,185 Q150,82 325,146 Q505,46 710,126 Q900,32 1100,118 Q1290,52 1455,134 Q1545,92 1600,148 L1600,400 L0,400 Z"
            fill="url(#riftCloudA)"
          />
        </svg>

        <svg
          viewBox="0 0 1600 360"
          preserveAspectRatio="xMidYMid slice"
          className="animate-cloud-alt absolute inset-x-0 top-[16%] h-[58%] w-full opacity-72"
        >
          <defs>
            <linearGradient id="riftCloudB" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#120812" stopOpacity="0.86" />
              <stop offset="66%" stopColor="#3b0c16" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#7a121b" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <path
            d="M0,210 Q190,104 390,174 Q600,90 820,162 Q1040,76 1255,164 Q1430,102 1600,188 L1600,360 L0,360 Z"
            fill="url(#riftCloudB)"
          />
        </svg>

        {/* Jagged Branching Stranger Things Red-White Lightning Bolts (behind trees/tower) */}
        <svg
          viewBox="0 0 1600 620"
          preserveAspectRatio="xMidYMin slice"
          className="absolute inset-0 h-full w-full overflow-visible"
        >
          <defs>
            <filter id="boltOuterGlow" x="-40%" y="-20%" width="180%" height="140%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
            <filter id="boltTightGlow" x="-25%" y="-15%" width="150%" height="130%">
              <feGaussianBlur stdDeviation="2.2" />
            </filter>
          </defs>

          {/* BOLT 1: Upper-left cloud-to-tree jagged fork (~8.4s irregular double-flash) */}
          <g className="animate-bolt-1">
            {/* Crimson outer glow */}
            <g fill="none" stroke="#E50914" strokeLinecap="round" strokeLinejoin="round" filter="url(#boltOuterGlow)">
              <path d="M 308,12 L 292,76 L 326,118 L 284,186 L 314,238 L 268,318 L 296,386 L 262,468" strokeWidth="9" />
              <path d="M 284,186 L 222,228 L 194,284" strokeWidth="5.5" />
              <path d="M 314,238 L 368,268 L 392,312" strokeWidth="5" />
              <path d="M 268,318 L 214,352" strokeWidth="4" />
            </g>
            {/* Tight crimson aura */}
            <g fill="none" stroke="#FF2E3A" strokeLinecap="round" strokeLinejoin="round" filter="url(#boltTightGlow)">
              <path d="M 308,12 L 292,76 L 326,118 L 284,186 L 314,238 L 268,318 L 296,386 L 262,468" strokeWidth="3.8" />
              <path d="M 284,186 L 222,228 L 194,284" strokeWidth="2.4" />
              <path d="M 314,238 L 368,268 L 392,312" strokeWidth="2.2" />
            </g>
            {/* Hot pale crimson-white core */}
            <g fill="none" stroke="#FFF0F2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 308,12 L 292,76 L 326,118 L 284,186 L 314,238 L 268,318 L 296,386 L 262,468" strokeWidth="1.9" />
              <path d="M 284,186 L 222,228 L 194,284" strokeWidth="1.25" />
              <path d="M 314,238 L 368,268 L 392,312" strokeWidth="1.1" />
            </g>
          </g>

          {/* BOLT 2: Right radio-tower & pine fork (~13.2s irregular double-flash) */}
          <g className="animate-bolt-2">
            <g fill="none" stroke="#E50914" strokeLinecap="round" strokeLinejoin="round" filter="url(#boltOuterGlow)">
              <path d="M 1246,18 L 1268,94 L 1228,144 L 1274,218 L 1236,286 L 1262,368 L 1222,456 L 1244,522" strokeWidth="9.5" />
              <path d="M 1274,218 L 1346,262 L 1388,320" strokeWidth="5.5" />
              <path d="M 1236,286 L 1168,324 L 1138,378" strokeWidth="5" />
              <path d="M 1262,368 L 1318,402" strokeWidth="4" />
            </g>
            <g fill="none" stroke="#FF2E3A" strokeLinecap="round" strokeLinejoin="round" filter="url(#boltTightGlow)">
              <path d="M 1246,18 L 1268,94 L 1228,144 L 1274,218 L 1236,286 L 1262,368 L 1222,456 L 1244,522" strokeWidth="4" />
              <path d="M 1274,218 L 1346,262 L 1388,320" strokeWidth="2.5" />
              <path d="M 1236,286 L 1168,324 L 1138,378" strokeWidth="2.2" />
            </g>
            <g fill="none" stroke="#FFF0F2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 1246,18 L 1268,94 L 1228,144 L 1274,218 L 1236,286 L 1262,368 L 1222,456 L 1244,522" strokeWidth="2" />
              <path d="M 1274,218 L 1346,262 L 1388,320" strokeWidth="1.3" />
              <path d="M 1236,286 L 1168,324 L 1138,378" strokeWidth="1.15" />
            </g>
          </g>

          {/* BOLT 3: Distant upper-sky cloud-to-cloud arc (~10.6s irregular flicker) */}
          <g className="animate-bolt-3">
            <g fill="none" stroke="#E50914" strokeLinecap="round" strokeLinejoin="round" filter="url(#boltOuterGlow)">
              <path d="M 526,92 L 606,122 L 664,88 L 748,136 L 828,108 L 912,146" strokeWidth="7" />
              <path d="M 748,136 L 784,196" strokeWidth="4.5" />
            </g>
            <g fill="none" stroke="#FFF0F2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 526,92 L 606,122 L 664,88 L 748,136 L 828,108 L 912,146" strokeWidth="1.65" />
              <path d="M 748,136 L 784,196" strokeWidth="1.15" />
            </g>
          </g>
        </svg>

        {/* Diagonal sky wind-gust streaks sweeping across the storm */}
        {SKY_WIND_STREAKS.map((st, idx) => (
          <div
            key={`skw-${idx}`}
            className={`animate-wind-streak absolute left-0 h-px rounded-full ${
              st.desktopOnly ? "hidden md:block" : "block"
            }`}
            style={
              {
                top: st.top,
                width: st.width,
                "--streak-dur": st.dur,
                "--streak-delay": st.delay,
                "--streak-op": `${st.opacity}`,
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255, 224, 218, 0.7) 50%, rgba(229, 9, 20, 0.38) 76%, transparent 100%)",
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Mouse-follow soft crimson atmospheric spotlight (desktop only) */}
      <div
        ref={spotlightRef}
        className="hidden md:block absolute top-0 left-0 h-[680px] w-[680px] rounded-full opacity-32 blur-[100px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(229, 9, 20, 0.36) 0%, rgba(168, 15, 24, 0.14) 46%, transparent 74%)",
        }}
      />

      {/* LAYER 2: THE UPSIDE DOWN RIFT */}
      <div className="pointer-events-none absolute inset-x-0 top-[4%] bottom-[8%] flex items-center justify-center">
        <div
          className="animate-rift-glow absolute h-[86%] w-[48vw] max-w-[540px] rounded-full blur-[90px]"
          style={{
            background:
              "radial-gradient(ellipse 52% 68% at 50% 56%, rgba(255, 42, 54, 0.46) 0%, rgba(168, 15, 24, 0.28) 44%, transparent 74%)",
          }}
        />

        <svg
          viewBox="0 0 360 720"
          preserveAspectRatio="xMidYMid meet"
          className="animate-rift-flicker relative h-full w-auto max-w-[92vw] overflow-visible"
        >
          <defs>
            <linearGradient id="riftCoreGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#A80F18" stopOpacity="0" />
              <stop offset="16%" stopColor="#E50914" stopOpacity="0.65" />
              <stop offset="46%" stopColor="#FF2A36" stopOpacity="0.95" />
              <stop offset="72%" stopColor="#FF5F56" stopOpacity="0.88" />
              <stop offset="92%" stopColor="#A80F18" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#A80F18" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="riftInnerHot" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FF2A36" stopOpacity="0" />
              <stop offset="22%" stopColor="#FF8E7A" stopOpacity="0.72" />
              <stop offset="52%" stopColor="#FFE1D6" stopOpacity="0.92" />
              <stop offset="82%" stopColor="#FF484E" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#A80F18" stopOpacity="0" />
            </linearGradient>
            <filter id="riftBlurSoft" x="-50%" y="-20%" width="200%" height="140%">
              <feGaussianBlur stdDeviation="11" />
            </filter>
            <filter id="riftBlurTight" x="-40%" y="-15%" width="180%" height="130%">
              <feGaussianBlur stdDeviation="3.5" />
            </filter>
          </defs>

          <path
            d="M178,18 L184,78 L168,128 L192,182 L171,246 L202,312 L162,382 L198,448 L169,518 L194,586 L176,650 L182,704 L172,704 L166,646 L154,582 L176,512 L144,444 L178,376 L142,308 L174,242 L152,180 L176,126 L166,76 L172,18 Z"
            fill="url(#riftCoreGrad)"
            filter="url(#riftBlurSoft)"
            opacity="0.92"
          />

          <g stroke="#E50914" strokeOpacity="0.58" fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#riftBlurTight)">
            <path d="M172,226 L128,194 L106,204" strokeWidth="2.4" />
            <path d="M196,294 L242,262 L272,272" strokeWidth="2.2" />
            <path d="M158,392 L108,378 L78,398" strokeWidth="2.6" />
            <path d="M192,462 L238,444 L268,468" strokeWidth="2.1" />
            <path d="M172,542 L134,562 L112,554" strokeWidth="1.9" />
            <path d="M188,162 L222,138" strokeWidth="1.6" />
          </g>

          <path
            d="M176,34 L181,92 L168,144 L191,196 L171,254 L201,318 L161,384 L196,450 L169,518 L190,582 L175,642 L179,690 L173,690 L168,638 L158,576 L177,510 L149,446 L180,378 L148,314 L176,248 L156,192 L177,140 L169,90 L174,34 Z"
            fill="url(#riftCoreGrad)"
            opacity="0.9"
          />

          <path
            d="M175,72 L176,128 L169,182 L182,238 L167,300 L185,368 L164,436 L184,506 L170,572 L178,636"
            fill="none"
            stroke="url(#riftInnerHot)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#riftBlurTight)"
          />
          <path
            d="M175,94 L176,134 L170,184 L181,240 L168,302 L183,368 L166,436 L182,504 L171,568 L177,620"
            fill="none"
            stroke="url(#riftInnerHot)"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Behind-treeline drifting horizontal fog wisps */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[10%] h-[34%] overflow-hidden">
        <div
          className="animate-wind-wisp absolute left-0 bottom-[22%] h-24 w-[46vw] max-w-[680px] rounded-full blur-[36px]"
          style={
            {
              "--wisp-dur": "7.8s",
              "--wisp-delay": "-2.4s",
              "--wisp-op": "0.22",
              background:
                "linear-gradient(90deg, transparent 0%, rgba(196, 86, 92, 0.9) 42%, rgba(164, 152, 160, 0.72) 68%, transparent 100%)",
            } as CSSProperties
          }
        />
        <div
          className="animate-wind-wisp absolute left-0 bottom-[46%] h-20 w-[38vw] max-w-[560px] rounded-full blur-[36px]"
          style={
            {
              "--wisp-dur": "9.6s",
              "--wisp-delay": "-5.2s",
              "--wisp-op": "0.18",
              background:
                "linear-gradient(90deg, transparent 0%, rgba(206, 128, 128, 0.8) 50%, transparent 100%)",
            } as CSSProperties
          }
        />
      </div>

      {/* LAYER 3: Individual Wind-Swaying Pine Trees + Radio Tower */}
      <div
        ref={horizonLayerRef}
        className="absolute -inset-x-[4%] bottom-0 h-[56%] will-change-transform"
      >
        <svg
          viewBox="0 0 1600 520"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full overflow-visible"
        >
          <path
            d="M0,520 L0,350 Q160,318 320,344 Q520,308 720,362 Q920,340 1120,322 Q1360,298 1600,336 L1600,520 Z"
            fill="#170912"
            opacity="0.72"
          />

          {/* Distant Hawkins-style Lattice Radio Tower */}
          <g transform="translate(1196, 134)">
            <path d="M24,240 L40,18 L56,240" fill="none" stroke="#08060a" strokeWidth="3.8" />
            <line x1="40" y1="0" x2="40" y2="24" stroke="#08060a" strokeWidth="2.8" />
            <g stroke="#08060a" strokeWidth="2">
              <line x1="35" y1="58" x2="45" y2="58" />
              <line x1="32" y1="96" x2="48" y2="96" />
              <line x1="29" y1="138" x2="51" y2="138" />
              <line x1="27" y1="180" x2="53" y2="180" />
              <line x1="35" y1="58" x2="48" y2="96" />
              <line x1="45" y1="58" x2="32" y2="96" />
              <line x1="32" y1="96" x2="51" y2="138" />
              <line x1="48" y1="96" x2="29" y2="138" />
              <line x1="29" y1="138" x2="53" y2="180" />
              <line x1="51" y1="138" x2="27" y2="180" />
            </g>
            <ellipse cx="28" cy="106" rx="8.5" ry="5" transform="rotate(-20 28 106)" fill="#08060a" />
            <circle
              cx="40"
              cy="4"
              r="18"
              fill="#FF2A36"
              className="animate-beacon-blink"
              style={{ filter: "blur(5px)" }}
            />
            <circle cx="40" cy="4" r="4" fill="#FF4A54" className="animate-beacon-blink" />
          </g>

          {LEFT_PINES.map((tree, idx) => {
            const { body, rim } = buildPinePaths(tree);
            return (
              <g
                key={`lp-${idx}`}
                className="animate-tree-sway"
                style={
                  {
                    "--sway-dur": tree.swayDur,
                    "--sway-delay": tree.swayDelay,
                  } as CSSProperties
                }
              >
                <path d={body} fill={tree.fill} />
                <path
                  d={rim}
                  fill="none"
                  stroke="#FF3B47"
                  strokeOpacity={tree.rimOpacity}
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </g>
            );
          })}

          {RIGHT_PINES.map((tree, idx) => {
            const { body, rim } = buildPinePaths(tree);
            return (
              <g
                key={`rp-${idx}`}
                className="animate-tree-sway"
                style={
                  {
                    "--sway-dur": tree.swayDur,
                    "--sway-delay": tree.swayDelay,
                  } as CSSProperties
                }
              >
                <path d={body} fill={tree.fill} />
                <path
                  d={rim}
                  fill="none"
                  stroke="#FF3B47"
                  strokeOpacity={tree.rimOpacity}
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </g>
            );
          })}

          <path
            d="M0,520 L0,432 Q190,418 390,456 Q590,486 800,488 Q1010,486 1210,454 Q1410,418 1600,434 L1600,520 Z"
            fill="#0A070B"
          />
        </svg>
      </div>

      {/* LAYER 4: Foreground Fog Wisps, Wind-Draft Streaks & 42 Curved Fire Embers */}
      <div
        ref={fogLayerRef}
        className="absolute -inset-x-[4%] inset-y-0 will-change-transform"
      >
        <div
          className="animate-fog-drift absolute inset-x-[-8%] bottom-0 h-[34%]"
          style={{
            background:
              "radial-gradient(ellipse 75% 78% at 50% 100%, rgba(180, 20, 30, 0.36) 0%, rgba(92, 14, 24, 0.24) 48%, transparent 80%)",
          }}
        />

        <div
          className="animate-wind-wisp absolute left-0 bottom-[8%] h-28 w-[52vw] max-w-[760px] rounded-full blur-[36px]"
          style={
            {
              "--wisp-dur": "6.4s",
              "--wisp-delay": "-3.1s",
              "--wisp-op": "0.24",
              background:
                "linear-gradient(90deg, transparent 0%, rgba(208, 92, 88, 0.9) 38%, rgba(182, 168, 172, 0.72) 66%, transparent 100%)",
            } as CSSProperties
          }
        />

        {LOWER_WIND_STREAKS.map((st, idx) => (
          <div
            key={`ws-${idx}`}
            className={`animate-wind-streak absolute left-0 h-px rounded-full ${
              st.desktopOnly ? "hidden md:block" : "block"
            }`}
            style={
              {
                bottom: st.bottom,
                width: st.width,
                "--streak-dur": st.dur,
                "--streak-delay": st.delay,
                "--streak-op": `${st.opacity}`,
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255, 208, 192, 0.75) 48%, rgba(255, 86, 78, 0.45) 72%, transparent 100%)",
              } as CSSProperties
            }
          />
        ))}

        <div
          className="absolute inset-x-0 bottom-0 h-[20%]"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(17, 16, 20, 0.72) 55%, #080808 100%)",
          }}
        />

        {FIRE_EMBERS.map((e, idx) => (
          <span
            key={idx}
            className={`animate-fire-ember absolute rounded-full ${
              e.desktopOnly ? "hidden md:block" : "block"
            }`}
            style={
              {
                left: e.left,
                bottom: e.bottom,
                width: `${e.size}px`,
                height: `${e.size}px`,
                backgroundColor: e.color,
                boxShadow: e.glow,
                filter: e.blur > 0 ? `blur(${e.blur}px)` : undefined,
                "--ember-dur": e.dur,
                "--ember-delay": e.delay,
                "--ember-rise": e.rise,
                "--ember-sway-1": e.sway1,
                "--ember-sway-2": e.sway2,
                "--ember-end-x": e.endX,
                "--ember-op": `${e.op}`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 84% 78% at 50% 48%, transparent 42%, rgba(8, 8, 8, 0.72) 100%)",
        }}
      />
    </div>
  );
}
