"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { TendrilAccent } from "./TendrilAccent";

const MANIFESTO_TEXT =
  "We host hackathons, cultural nights, sports, and campus stories all year long. Built by students, designed to be remembered.";

const MANIFESTO_WORDS = MANIFESTO_TEXT.split(" ");

const MARQUEE_ITEMS = [
  "NST-SDC",
  "TEKRON",
  "QUICKSNATCH",
  "ROBOTICS",
  "AI CLUB",
  "OPEN SOURCE",
  "MUSIC CLUB",
  "DANCE CLUB",
  "SPORTS CLUB",
  "ESPORTS",
  "DESIGN CLUB",
  "LITERARY CLUB",
];

interface ManifestoStat {
  value: number;
  suffix: string;
  label: string;
}

const MANIFESTO_STATS: ManifestoStat[] = [
  { value: 365, suffix: "", label: "Days of campus energy" },
  { value: 17, suffix: "+", label: "Flagship & club events" },
  { value: 10, suffix: "+", label: "Active student clubs" },
  { value: 500, suffix: "+", label: "Builders, artists & athletes" },
];

// Clearly visible rising ash & pulsing crimson spores (24 desktop, 10 mobile)
const MANIFESTO_SPORES = [
  { left: "6%", bottom: "12%", size: 3.5, dur: "11s", delay: "-1.5s", rise: "-240px", x: "34px", op: 0.7, ash: false },
  { left: "15%", bottom: "24%", size: 2.5, dur: "14s", delay: "-6s", rise: "-210px", x: "26px", op: 0.56, ash: true },
  { left: "26%", bottom: "8%", size: 4, dur: "12s", delay: "-3.2s", rise: "-260px", x: "38px", op: 0.74, ash: false },
  { left: "38%", bottom: "20%", size: 2.8, dur: "13.5s", delay: "-8.5s", rise: "-220px", x: "28px", op: 0.52, ash: true },
  { left: "50%", bottom: "10%", size: 3.8, dur: "11.5s", delay: "-4.4s", rise: "-255px", x: "36px", op: 0.72, ash: false },
  { left: "62%", bottom: "26%", size: 2.6, dur: "15s", delay: "-10s", rise: "-205px", x: "24px", op: 0.55, ash: true },
  { left: "74%", bottom: "14%", size: 3.6, dur: "12.5s", delay: "-2.1s", rise: "-245px", x: "30px", op: 0.75, ash: false },
  { left: "84%", bottom: "22%", size: 2.4, dur: "13s", delay: "-7.2s", rise: "-225px", x: "26px", op: 0.5, ash: true },
  { left: "92%", bottom: "10%", size: 3.2, dur: "12.8s", delay: "-9.1s", rise: "-235px", x: "22px", op: 0.65, ash: false },
  { left: "44%", bottom: "32%", size: 2.2, dur: "14.5s", delay: "-5.3s", rise: "-200px", x: "24px", op: 0.48, ash: true },
  // Desktop-only extra layer
  { left: "10%", bottom: "40%", size: 2.6, dur: "15s", delay: "-4s", rise: "-210px", x: "26px", op: 0.44, ash: true, desktopOnly: true },
  { left: "19%", bottom: "48%", size: 3.2, dur: "13s", delay: "-1s", rise: "-225px", x: "30px", op: 0.56, ash: false, desktopOnly: true },
  { left: "31%", bottom: "36%", size: 2.4, dur: "14.5s", delay: "-9s", rise: "-200px", x: "24px", op: 0.42, ash: true, desktopOnly: true },
  { left: "42%", bottom: "46%", size: 3.4, dur: "12.2s", delay: "-3.8s", rise: "-230px", x: "32px", op: 0.58, ash: false, desktopOnly: true },
  { left: "55%", bottom: "34%", size: 2.5, dur: "15.5s", delay: "-11s", rise: "-205px", x: "22px", op: 0.45, ash: true, desktopOnly: true },
  { left: "66%", bottom: "44%", size: 3.6, dur: "11.8s", delay: "-6.5s", rise: "-240px", x: "28px", op: 0.64, ash: false, desktopOnly: true },
  { left: "77%", bottom: "38%", size: 2.2, dur: "16s", delay: "-2.4s", rise: "-195px", x: "20px", op: 0.4, ash: true, desktopOnly: true },
  { left: "86%", bottom: "46%", size: 3, dur: "13.2s", delay: "-8.2s", rise: "-220px", x: "26px", op: 0.54, ash: false, desktopOnly: true },
  { left: "96%", bottom: "32%", size: 2.5, dur: "14.8s", delay: "-4.9s", rise: "-210px", x: "20px", op: 0.46, ash: true, desktopOnly: true },
  { left: "3%", bottom: "26%", size: 3.4, dur: "13.6s", delay: "-10.5s", rise: "-235px", x: "30px", op: 0.58, ash: false, desktopOnly: true },
  { left: "22%", bottom: "16%", size: 2.2, dur: "14s", delay: "-5.7s", rise: "-215px", x: "24px", op: 0.38, ash: true, desktopOnly: true },
  { left: "58%", bottom: "18%", size: 3.2, dur: "12.6s", delay: "-7.8s", rise: "-240px", x: "30px", op: 0.6, ash: false, desktopOnly: true },
  { left: "70%", bottom: "8%", size: 4, dur: "11.2s", delay: "-3.4s", rise: "-265px", x: "34px", op: 0.68, ash: false, desktopOnly: true },
  { left: "81%", bottom: "30%", size: 2.6, dur: "14.2s", delay: "-11.8s", rise: "-205px", x: "22px", op: 0.42, ash: true, desktopOnly: true },
];

function CountUpStat({ stat, active }: { stat: ManifestoStat; active: boolean }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDisplay(stat.value);
      return;
    }

    const duration = 1100;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(stat.value * eased));
      if (p < 1) rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, stat.value]);

  return (
    <span className="tabular-nums">
      {display}
      {stat.suffix}
    </span>
  );
}

export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [statsActive, setStatsActive] = useState(false);

  useEffect(() => {
    const statsEl = statsRef.current;
    if (!statsEl) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStatsActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(statsEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof window === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      wordRefs.current.forEach((el) => {
        if (el) el.style.opacity = "1";
      });
      if (underlineRef.current) {
        underlineRef.current.style.transform = "scaleX(1)";
        underlineRef.current.style.opacity = "1";
      }
      return;
    }

    let rafId = 0;

    const updateScrollEffects = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const start = vh * 0.86;
      const end = vh * 0.16;
      const raw = (start - rect.top) / (start - end);
      const progress = Math.max(0, Math.min(1, raw));
      const total = MANIFESTO_WORDS.length;

      for (let i = 0; i < total; i++) {
        const el = wordRefs.current[i];
        if (!el) continue;
        const wordStart = i / total;
        const wordEnd = (i + 2.2) / total;
        const local = Math.max(0, Math.min(1, (progress - wordStart) / (wordEnd - wordStart)));
        const opacity = 0.24 + local * 0.76;
        el.style.opacity = opacity.toFixed(3);
      }

      if (underlineRef.current) {
        const uProg = Math.max(0, Math.min(1, (progress - 0.68) / 0.32));
        const eased = 1 - Math.pow(1 - uProg, 3);
        underlineRef.current.style.transform = `scaleX(${eased.toFixed(3)})`;
        underlineRef.current.style.opacity = (0.28 + eased * 0.72).toFixed(3);
      }

      if (watermarkRef.current) {
        const driftY = (progress - 0.5) * -54;
        watermarkRef.current.style.transform = `translate3d(0, ${driftY.toFixed(1)}px, 0)`;
      }

      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScrollEffects);
    };

    updateScrollEffects();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Campus Manifesto"
      className="relative scroll-mt-24 overflow-x-clip border-t border-[#40141B] pt-28 pb-16 md:pt-32 sm:pb-24"
      style={{
        background:
          "linear-gradient(180deg, #080808 0%, #111014 48%, #210B13 100%)",
      }}
    >
      <TendrilAccent position="bottom-left" className="opacity-28" />
      <TendrilAccent position="top-right" className="opacity-20" />
      {/* Soft fading radial crimson mist glow directly behind right lightning strike */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[2%] top-0 z-0 h-[280px] w-[520px] rounded-full blur-[110px] opacity-38"
        style={{
          background:
            "radial-gradient(ellipse at top center, rgba(229, 9, 20, 0.42) 0%, rgba(168, 15, 24, 0.18) 52%, transparent 80%)",
        }}
      />

      {/* Subtle 35mm analog film grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='mg'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23mg)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Right-anchored ambient crimson-indigo glow */}
      <div
        aria-hidden="true"
        className="animate-orb-a pointer-events-none absolute -right-12 top-[12%] z-0 h-[500px] w-[620px] rounded-full blur-[130px] opacity-65"
        style={{
          background:
            "radial-gradient(circle, rgba(229, 9, 20, 0.24) 0%, rgba(120, 24, 52, 0.2) 44%, rgba(68, 56, 128, 0.16) 72%, transparent 86%)",
        }}
      />

      {/* Thunder Reaction Flashes Behind "26" Watermark & Stats */}
      <div
        aria-hidden="true"
        className="animate-manifesto-flash-a pointer-events-none absolute right-[-6%] top-[4%] z-0 h-[560px] w-[680px] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(229, 9, 20, 0.92) 0%, rgba(168, 15, 24, 0.45) 48%, transparent 78%)",
        }}
      />
      <div
        aria-hidden="true"
        className="animate-manifesto-flash-b pointer-events-none absolute right-[8%] top-[14%] z-0 h-[480px] w-[560px] rounded-full blur-[100px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 72, 82, 0.85) 0%, rgba(168, 15, 24, 0.4) 46%, transparent 78%)",
        }}
      />

      {/* Two Jagged Forked Red Lightning Bolts Behind "26" Watermark & Stats */}
      <svg
        aria-hidden="true"
        viewBox="0 0 700 620"
        preserveAspectRatio="xMaxYMid slice"
        className="pointer-events-none absolute right-0 top-0 z-0 h-[82%] w-full max-w-[780px] overflow-visible opacity-60 drop-shadow-[0_0_16px_rgba(229,9,20,0.4)]"
      >
        <defs>
          <filter id="mBoltGlow" x="-40%" y="-20%" width="180%" height="140%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <filter id="mBoltTight" x="-25%" y="-15%" width="150%" height="130%">
            <feGaussianBlur stdDeviation="2.4" />
          </filter>
        </defs>

        {/* Bolt A (~5.8s cycle) behind left half of "26" */}
        <g className="animate-manifesto-bolt-a">
          <g fill="none" stroke="#E50914" strokeLinecap="round" strokeLinejoin="round" filter="url(#mBoltGlow)">
            <path d="M 320,0 L 298,86 L 342,138 L 286,216 L 328,288 L 274,376 L 308,448 L 270,540" strokeWidth="10" />
            <path d="M 286,216 L 214,264 L 182,324" strokeWidth="5.5" />
            <path d="M 328,288 L 388,334 L 418,382" strokeWidth="5" />
          </g>
          <g fill="none" stroke="#FF2E3A" strokeLinecap="round" strokeLinejoin="round" filter="url(#mBoltTight)">
            <path d="M 320,0 L 298,86 L 342,138 L 286,216 L 328,288 L 274,376 L 308,448 L 270,540" strokeWidth="4" />
            <path d="M 286,216 L 214,264 L 182,324" strokeWidth="2.4" />
            <path d="M 328,288 L 388,334 L 418,382" strokeWidth="2.2" />
          </g>
          <g fill="none" stroke="#FFE4E6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 320,0 L 298,86 L 342,138 L 286,216 L 328,288 L 274,376 L 308,448 L 270,540" strokeWidth="1.8" />
            <path d="M 286,216 L 214,264 L 182,324" strokeWidth="1.1" />
            <path d="M 328,288 L 388,334 L 418,382" strokeWidth="1" />
          </g>
        </g>

        {/* Bolt B (~7.6s cycle, alternating) behind right half of "26" & stats */}
        <g className="animate-manifesto-bolt-b">
          <g fill="none" stroke="#E50914" strokeLinecap="round" strokeLinejoin="round" filter="url(#mBoltGlow)">
            <path d="M 526,14 L 552,104 L 508,162 L 564,242 L 518,322 L 554,412 L 504,504" strokeWidth="9.5" />
            <path d="M 564,242 L 628,286 L 664,344" strokeWidth="5" />
            <path d="M 518,322 L 456,368 L 432,422" strokeWidth="4.8" />
          </g>
          <g fill="none" stroke="#FF2E3A" strokeLinecap="round" strokeLinejoin="round" filter="url(#mBoltTight)">
            <path d="M 526,14 L 552,104 L 508,162 L 564,242 L 518,322 L 554,412 L 504,504" strokeWidth="3.8" />
            <path d="M 564,242 L 628,286 L 664,344" strokeWidth="2.2" />
            <path d="M 518,322 L 456,368 L 432,422" strokeWidth="2" />
          </g>
          <g fill="none" stroke="#FFE4E6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 526,14 L 552,104 L 508,162 L 564,242 L 518,322 L 554,412 L 504,504" strokeWidth="1.6" />
            <path d="M 564,242 L 628,286 L 664,344" strokeWidth="1" />
            <path d="M 518,322 L 456,368 L 432,422" strokeWidth="0.9" />
          </g>
        </g>
      </svg>

      {/* Secondary sweeping fog cloud drifting behind REMEMBERED. & "26" */}
      <div
        aria-hidden="true"
        className="animate-fog-drift pointer-events-none absolute left-[18%] bottom-[22%] z-0 h-[300px] w-[620px] rounded-full blur-[110px] opacity-55"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(168, 15, 24, 0.28) 0%, rgba(92, 16, 36, 0.18) 52%, transparent 80%)",
        }}
      />

      {/* Clearly visible rising ash & pulsing crimson spores */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {MANIFESTO_SPORES.map((e, idx) => (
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
                filter: "blur(0.45px)",
                backgroundColor: e.ash ? "rgba(232, 224, 218, 0.85)" : "#FF4A38",
                boxShadow: e.ash
                  ? "0 0 8px rgba(232, 224, 218, 0.48)"
                  : "0 0 11px rgba(229, 9, 20, 0.82)",
                "--ember-dur": e.dur,
                "--ember-delay": e.delay,
                "--ember-rise": e.rise,
                "--ember-sway-1": e.x,
                "--ember-sway-2": `-${Math.round(parseInt(e.x, 10) * 0.4)}px`,
                "--ember-end-x": e.x,
                "--ember-op": `${e.op}`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Oversized watermark numeral "27" with scroll parallax */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-[-2%] sm:right-[2%] top-[10%] z-0 select-none font-display font-bold leading-none tracking-[-0.04em] text-white opacity-[0.04] will-change-transform text-[clamp(14rem,34vw,30rem)]"
      >
        27
      </div>

      {/* Asymmetric 2-Column Editorial Spread */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 items-end">
          {/* Left: Scroll-Illuminated Manifesto Statement */}
          <div className="lg:col-span-8">
            <p className="mb-7 sm:mb-9 inline-flex items-center gap-2.5 rounded-full border border-[#40141B] bg-[#111014]/75 px-4 py-1.5 backdrop-blur-xl font-mono text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#A5A0A3]">
              <span
                aria-hidden="true"
                className="animate-open-dot h-1.5 w-1.5 rounded-full bg-[#FF3030] shadow-[0_0_10px_rgba(255,48,48,0.95)]"
              />
              <span>MANIFESTO // 2027</span>
            </p>

            <h2 className="font-display text-[clamp(1.85rem,4vw,3.55rem)] font-semibold leading-[1.16] tracking-[0.015em] text-[#F5F0F0] max-w-[20ch] sm:max-w-[22ch]">
              {MANIFESTO_WORDS.map((word, idx) => {
                const isLast = idx === MANIFESTO_WORDS.length - 1;
                if (isLast) {
                  return (
                    <span
                      key={`${word}-${idx}`}
                      ref={(el) => {
                        wordRefs.current[idx] = el;
                      }}
                      style={{ opacity: 0.24, willChange: "opacity" }}
                      className="relative inline-block"
                    >
                      <span
                        className="animate-neon-flicker font-display italic font-bold tracking-[0.02em] text-[#FF3030]"
                        style={{
                          textShadow:
                            "0 0 18px rgba(255, 48, 48, 0.78), 0 0 40px rgba(178, 7, 16, 0.55)",
                        }}
                      >
                        {word}
                      </span>

                      {/* Clean sleek glowing crimson gradient underline */}
                      <span
                        ref={underlineRef}
                        aria-hidden="true"
                        className="pointer-events-none mt-1.5 block h-[2px] w-full origin-left rounded-full bg-gradient-to-r from-[#E50914] via-[#FF3030] to-transparent will-change-transform"
                        style={{
                          opacity: 0.28,
                          transform: "scaleX(0)",
                          boxShadow: "0 0 12px rgba(255, 48, 48, 0.78)",
                        }}
                      />
                    </span>
                  );
                }

                return (
                  <span
                    key={`${word}-${idx}`}
                    ref={(el) => {
                      wordRefs.current[idx] = el;
                    }}
                    style={{ opacity: 0.24, willChange: "opacity" }}
                    className="inline-block mr-[0.26em]"
                  >
                    {word}
                  </span>
                );
              })}
            </h2>
          </div>

          {/* Right: Borderless Stat Stack with Glowing Crimson Numbers */}
          <div ref={statsRef} className="lg:col-span-4 border-t border-[#40141B]">
            {MANIFESTO_STATS.map((stat) => (
              <div
                key={stat.label}
                className="stat-row group relative flex items-baseline justify-between gap-4 border-b border-[#40141B] py-5 overflow-hidden"
              >
                <span className="stat-row-number st-stat-glow font-display text-3xl sm:text-4xl font-bold tracking-[-0.01em]">
                  <CountUpStat stat={stat} active={statsActive} />
                </span>
                <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[#A5A0A3] text-right">
                  {stat.label}
                </span>
                <span
                  aria-hidden="true"
                  className="stat-row-line pointer-events-none absolute inset-x-0 bottom-0 h-px"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, #E50914 42%, #FF3030 54%, transparent 100%)",
                    boxShadow: "0 0 12px rgba(255, 48, 48, 0.85)",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full-Bleed Broadcast Ticker Banner with Background Crimson Fog Wash */}
      <div className="marquee-wrap relative z-10 mt-20 sm:mt-24 w-full bg-white/[0.015]">
        {/* Slow-moving crimson fog/tendril wash right behind marquee */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="animate-marquee-fog absolute inset-y-[-14px] left-0 w-[48vw] rounded-full blur-[34px] opacity-40"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(229, 9, 20, 0.75) 45%, rgba(142, 18, 36, 0.55) 68%, transparent 100%)",
            }}
          />
        </div>

        {/* Top 1px hairline with traveling crimson scanner beam */}
        <div className="relative h-px w-full bg-white/10 overflow-hidden" aria-hidden="true">
          <div
            className="animate-ticker-beam absolute inset-y-0 left-0 w-[34%] max-w-[460px]"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(229, 9, 20, 0.9) 48%, rgba(255, 224, 220, 0.85) 56%, transparent 100%)",
            }}
          />
        </div>

        {/* Edge-masked scrolling clubs strip */}
        <div
          className="relative z-10 py-4 overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
          }}
        >
          <div className="animate-marquee flex w-max items-center">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1}
                className="flex shrink-0 items-center"
              >
                {MARQUEE_ITEMS.map((item, idx) => (
                  <div
                    key={`${copy}-${item}`}
                    className="flex items-center gap-8 sm:gap-12 pr-8 sm:pr-12"
                  >
                    <span className="ticker-club-name font-mono text-[11px] sm:text-xs font-medium tracking-[0.26em] uppercase text-white/62 whitespace-nowrap cursor-default">
                      {item}
                    </span>
                    <span
                      aria-hidden="true"
                      className="animate-hawkins-dot h-1.5 w-1.5 rounded-full bg-[#E50914] shrink-0"
                      style={
                        {
                          boxShadow: "0 0 8px rgba(229, 9, 20, 0.85)",
                          "--dot-dur": `${(2.2 + ((idx * 37) % 19) * 0.14).toFixed(2)}s`,
                          "--dot-delay": `-${(((idx * 53) % 24) * 0.18).toFixed(2)}s`,
                        } as CSSProperties
                      }
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom 1px hairline with counter-gliding crimson scanner beam */}
        <div className="relative h-px w-full bg-white/10 overflow-hidden" aria-hidden="true">
          <div
            className="animate-ticker-beam-rev absolute inset-y-0 left-0 w-[34%] max-w-[460px]"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(255, 224, 220, 0.8) 44%, rgba(229, 9, 20, 0.9) 56%, transparent 100%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
