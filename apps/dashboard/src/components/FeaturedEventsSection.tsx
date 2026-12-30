"use client";

import { useEffect, useRef, type CSSProperties, type MouseEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CAMPUS_EVENTS } from "@/lib/events";
import { EventArtwork } from "./EventArtwork";

const CAROUSEL_EMBERS = [
  { left: "5%", bottom: "14%", size: 2.8, dur: "13s", delay: "-2s", rise: "-220px", x: "26px", op: 0.56, ash: false },
  { left: "16%", bottom: "26%", size: 2.2, dur: "16s", delay: "-7s", rise: "-190px", x: "22px", op: 0.46, ash: true },
  { left: "28%", bottom: "10%", size: 3.2, dur: "12s", delay: "-4s", rise: "-240px", x: "30px", op: 0.58, ash: false },
  { left: "40%", bottom: "22%", size: 2.4, dur: "15s", delay: "-9s", rise: "-195px", x: "20px", op: 0.42, ash: true },
  { left: "52%", bottom: "12%", size: 3, dur: "14s", delay: "-5s", rise: "-225px", x: "24px", op: 0.54, ash: false },
  { left: "64%", bottom: "24%", size: 2.2, dur: "17s", delay: "-11s", rise: "-185px", x: "18px", op: 0.42, ash: true },
  { left: "76%", bottom: "14%", size: 3, dur: "13.5s", delay: "-3s", rise: "-215px", x: "24px", op: 0.52, ash: false },
  { left: "86%", bottom: "26%", size: 2.4, dur: "15.5s", delay: "-8s", rise: "-190px", x: "18px", op: 0.44, ash: true },
  { left: "94%", bottom: "16%", size: 2.8, dur: "14.2s", delay: "-6s", rise: "-210px", x: "20px", op: 0.5, ash: false },
  // Desktop-only extra layer (total 20 spores)
  { left: "11%", bottom: "42%", size: 2.2, dur: "18s", delay: "-1s", rise: "-175px", x: "22px", op: 0.36, ash: true, desktopOnly: true },
  { left: "22%", bottom: "48%", size: 2.8, dur: "15s", delay: "-6s", rise: "-190px", x: "26px", op: 0.44, ash: false, desktopOnly: true },
  { left: "34%", bottom: "38%", size: 2, dur: "19s", delay: "-12s", rise: "-170px", x: "18px", op: 0.34, ash: true, desktopOnly: true },
  { left: "46%", bottom: "46%", size: 2.8, dur: "14.5s", delay: "-3s", rise: "-195px", x: "24px", op: 0.42, ash: false, desktopOnly: true },
  { left: "58%", bottom: "36%", size: 2.2, dur: "17.5s", delay: "-10s", rise: "-180px", x: "20px", op: 0.36, ash: true, desktopOnly: true },
  { left: "70%", bottom: "44%", size: 3, dur: "14s", delay: "-4s", rise: "-205px", x: "24px", op: 0.46, ash: false, desktopOnly: true },
  { left: "81%", bottom: "38%", size: 2.2, dur: "18.5s", delay: "-9s", rise: "-175px", x: "18px", op: 0.36, ash: true, desktopOnly: true },
  { left: "91%", bottom: "46%", size: 2.6, dur: "15.5s", delay: "-2s", rise: "-190px", x: "20px", op: 0.42, ash: false, desktopOnly: true },
  { left: "3%", bottom: "32%", size: 2.4, dur: "16.5s", delay: "-11s", rise: "-185px", x: "22px", op: 0.4, ash: true, desktopOnly: true },
  { left: "49%", bottom: "30%", size: 3.2, dur: "13.2s", delay: "-7s", rise: "-215px", x: "28px", op: 0.48, ash: false, desktopOnly: true },
  { left: "97%", bottom: "30%", size: 2.2, dur: "17s", delay: "-5s", rise: "-175px", x: "16px", op: 0.36, ash: true, desktopOnly: true },
];

const CARD_MINI_EMBERS = [
  { left: "18%", bottom: "16%", size: 2.5, dur: "5.2s", delay: "-0.8s", rise: "-130px", x: "14px" },
  { left: "44%", bottom: "10%", size: 3, dur: "6.4s", delay: "-2.9s", rise: "-155px", x: "-12px" },
  { left: "68%", bottom: "18%", size: 2.2, dur: "4.8s", delay: "-1.6s", rise: "-125px", x: "16px" },
  { left: "84%", bottom: "12%", size: 2.6, dur: "5.9s", delay: "-3.8s", rise: "-145px", x: "-10px" },
];

const FLOAT_TIMINGS = [
  { dur: "5.4s", delay: "0s" },
  { dur: "6.1s", delay: "-1.8s" },
  { dur: "5.8s", delay: "-3.2s" },
  { dur: "6.4s", delay: "-0.9s" },
  { dur: "5.2s", delay: "-2.5s" },
  { dur: "6.0s", delay: "-4.1s" },
];

export function FeaturedEventsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const tiltRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const finePointerRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    finePointerRef.current = fine && !reduced;
  }, []);

  const scrollTrack = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.min(364, el.clientWidth * 0.8);
    el.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  const handleCardMove = (idx: number, e: MouseEvent<HTMLAnchorElement>) => {
    if (!finePointerRef.current) return;
    const card = tiltRefs.current[idx];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * 10;
    const rotX = (0.5 - py) * 8;
    card.style.transform = `perspective(900px) translateY(-12px) scale(1.02) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
  };

  const handleCardLeave = (idx: number) => {
    const card = tiltRefs.current[idx];
    if (card) card.style.transform = "";
  };

  return (
    <section
      id="featured-events"
      aria-labelledby="featured-events-heading"
      className="relative overflow-x-clip py-20 sm:py-28"
      style={{
        background:
          "linear-gradient(180deg, #210B13 0%, #111014 48%, #080808 100%)",
      }}
    >
      {/* Slow breathing deep-crimson fog drifting behind middle card zone */}
      <div
        aria-hidden="true"
        className="animate-carousel-fog pointer-events-none absolute left-1/2 top-[56%] z-0 h-[420px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] opacity-65"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(229, 9, 20, 0.28) 0%, rgba(140, 18, 36, 0.22) 50%, transparent 78%)",
        }}
      />

      {/* Distant red lightning ambient pulse & jagged bolt behind right edge */}
      <div
        aria-hidden="true"
        className="animate-carousel-flash pointer-events-none absolute right-[-4%] top-[14%] z-0 h-[460px] w-[520px] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(229, 9, 20, 0.85) 0%, rgba(155, 22, 42, 0.38) 48%, transparent 76%)",
        }}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 360 480"
        preserveAspectRatio="xMaxYMid slice"
        className="animate-carousel-bolt pointer-events-none absolute right-[2%] top-[6%] z-0 h-[70%] w-auto max-w-[360px] overflow-visible"
      >
        <defs>
          <filter id="cBoltGlow" x="-40%" y="-20%" width="180%" height="140%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>
        <g fill="none" stroke="#E50914" strokeLinecap="round" strokeLinejoin="round" filter="url(#cBoltGlow)">
          <path d="M 218,0 L 194,78 L 234,126 L 182,196 L 218,264 L 172,344 L 204,422" strokeWidth="8.5" />
          <path d="M 182,196 L 122,242 L 96,288" strokeWidth="4.5" />
          <path d="M 218,264 L 274,302" strokeWidth="4" />
        </g>
        <g fill="none" stroke="#FFE4E6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 218,0 L 194,78 L 234,126 L 182,196 L 218,264 L 172,344 L 204,422" strokeWidth="1.5" />
          <path d="M 182,196 L 122,242 L 96,288" strokeWidth="0.95" />
        </g>
      </svg>

      <div
        aria-hidden="true"
        className="animate-orb-b pointer-events-none absolute left-[4%] bottom-[12%] z-0 h-[360px] w-[460px] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(88, 70, 140, 0.18) 0%, transparent 74%)",
        }}
      />

      {/* Faint drifting ash & embers behind carousel */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {CAROUSEL_EMBERS.map((e, idx) => (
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
                backgroundColor: e.ash ? "rgba(232, 224, 218, 0.8)" : "#FF4A38",
                boxShadow: e.ash
                  ? "0 0 6px rgba(232, 224, 218, 0.42)"
                  : "0 0 10px rgba(229, 9, 20, 0.72)",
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

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex items-center justify-between gap-4 mb-4">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#40141B] bg-[#111014]/82 px-3.5 py-1.5 backdrop-blur-xl font-mono text-[10px] tracking-[0.24em] uppercase text-[#F5F0F0]/88 shadow-[inset_0_1px_0_rgba(245,240,240,0.08)]">
            <span className="animate-open-dot h-1.5 w-1.5 rounded-full bg-[#FF3030] shadow-[0_0_8px_rgba(255,48,48,0.95)]" />
            <span>SEASON 2027 // LINEUP</span>
          </p>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollTrack("prev")}
                aria-label="Scroll featured events left"
                className="hover-square-btn inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#40141B] bg-[#111014]/85 backdrop-blur-xl text-[#F5F0F0] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack("next")}
                aria-label="Scroll featured events right"
                className="hover-square-btn inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#40141B] bg-[#111014]/85 backdrop-blur-xl text-[#F5F0F0] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <Link
              href="/events"
              className="hover-arrow-group glass-pill-btn inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[10px] sm:text-[11px] tracking-[0.2em] uppercase"
            >
              <span>ALL EVENTS</span>
              <ArrowRight className="hover-arrow-target h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="relative mb-6 md:mb-8 w-fit">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -bottom-2 h-8 rounded-full blur-2xl opacity-50"
            style={{
              background:
                "linear-gradient(90deg, rgba(229, 9, 20, 0.55) 0%, rgba(178, 7, 16, 0.35) 60%, transparent 100%)",
            }}
          />
          <h2
            id="featured-events-heading"
            className="st-heading-glow relative z-10 text-[clamp(2.35rem,6vw,4.9rem)] font-bold leading-[1.04] text-[#F5F0F0] select-none"
          >
            Featured <span className="st-crimson-word">events</span>
          </h2>
        </div>

        {/* Horizontal Scroll Track of Balanced Rounded-Square Cards */}
        <div
          ref={trackRef}
          className="carousel-track relative z-20 flex gap-6 overflow-x-auto snap-x snap-mandatory py-8 -mx-5 px-5 sm:mx-0 sm:px-0"
          role="region"
          aria-label="Featured NST Events carousel"
        >
          {CAMPUS_EVENTS.map((event, idx) => {
            const floatSpec = FLOAT_TIMINGS[idx % FLOAT_TIMINGS.length];
            return (
              <div
                key={event.slug}
                className="poster-float-wrap aspect-square w-[280px] sm:w-[320px] md:w-[340px] shrink-0 snap-start"
                style={
                  {
                    "--poster-float-dur": floatSpec.dur,
                    "--poster-float-delay": floatSpec.delay,
                  } as CSSProperties
                }
              >
                <Link
                  href={`/events/${event.slug}`}
                  ref={(el) => {
                    tiltRefs.current[idx] = el;
                  }}
                  onMouseMove={(e) => handleCardMove(idx, e)}
                  onMouseLeave={() => handleCardLeave(idx)}
                  aria-label={`View details for ${event.title}`}
                  className="poster-card group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[32px] border border-[#40141B] bg-[#111014] backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(245,240,240,0.08),0_22px_54px_rgba(0,0,0,0.68)] will-change-transform"
                >
                  {/* Full-bleed atmospheric backdrop (scales smoothly on hover) */}
                  <div className="poster-card-media absolute inset-0">
                    <EventArtwork artworkKey={event.artworkKey} />
                  </div>

                  {/* Faint rising embers inside each card (brighten softly on hover) */}
                  <div
                    aria-hidden="true"
                    className="poster-card-embers pointer-events-none absolute inset-0 z-10 overflow-hidden"
                  >
                    {CARD_MINI_EMBERS.map((m, mIdx) => (
                      <span
                        key={mIdx}
                        className="animate-fire-ember absolute rounded-full"
                        style={
                          {
                            left: m.left,
                            bottom: m.bottom,
                            width: `${m.size}px`,
                            height: `${m.size}px`,
                            backgroundColor: mIdx % 2 === 0 ? "#FF5C42" : "#FFD2A6",
                            boxShadow: "0 0 8px rgba(229, 9, 20, 0.85)",
                            "--ember-dur": m.dur,
                            "--ember-delay": m.delay,
                            "--ember-rise": m.rise,
                            "--ember-sway-1": m.x,
                            "--ember-sway-2": `-${m.x}`,
                            "--ember-end-x": m.x,
                            "--ember-op": "0.85",
                          } as CSSProperties
                        }
                      />
                    ))}
                  </div>

                  {/* Hawkins radio/VHS subtle CRT scanlines (opacity: 0.04) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 opacity-[0.04]"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(to bottom, transparent 0px, transparent 2px, rgba(255, 255, 255, 0.65) 3px, transparent 4px)",
                    }}
                  />

                  {/* Soft glowing VHS scan bar sweeping downward once on hover */}
                  <div
                    aria-hidden="true"
                    className="poster-card-scanbar pointer-events-none absolute inset-x-0 top-0 z-10 h-16"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 0%, rgba(255, 72, 82, 0.16) 50%, rgba(255, 236, 232, 0.12) 60%, transparent 100%)",
                    }}
                  />

                  {/* Glossy diagonal glass sheen sweeping across on hover */}
                  <div
                    aria-hidden="true"
                    className="poster-card-sheen pointer-events-none absolute inset-y-0 left-0 z-10 w-[56%]"
                    style={{
                      background:
                        "linear-gradient(105deg, transparent 0%, rgba(255, 255, 255, 0.2) 46%, rgba(255, 198, 190, 0.12) 58%, transparent 100%)",
                    }}
                  />

                  {/* Bottom dark gradient scrim for razor-sharp copy */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#08060B]/95 via-[#08060B]/55 to-transparent"
                  />
                  {/* Subtle top scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20 bg-gradient-to-b from-black/50 to-transparent"
                  />

                  {/* Top Row: Sleek status pill + dim mono index */}
                  <div className="relative z-20 flex items-center justify-between gap-2 px-6 pt-5">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#40141B] bg-[#080808]/80 px-3 py-1 backdrop-blur-xl font-mono text-[9px] font-medium tracking-[0.2em] uppercase text-[#F5F0F0] shadow-[inset_0_1px_0_rgba(245,240,240,0.08)]">
                      {event.isLive && (
                        <span
                          className="animate-hawkins-dot h-1.5 w-1.5 rounded-full bg-[#E50914] shadow-[0_0_8px_rgba(229,9,20,0.95)]"
                          style={
                            {
                              "--dot-dur": `${(2.1 + ((idx * 37) % 13) * 0.14).toFixed(2)}s`,
                              "--dot-delay": `-${(((idx * 43) % 19) * 0.17).toFixed(2)}s`,
                            } as CSSProperties
                          }
                        />
                      )}
                      <span>{event.isLive ? `${event.mode} • OPEN` : event.mode}</span>
                    </span>

                    <span className="font-mono text-[11px] tracking-[0.2em] text-white/50">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Bottom Compact Typography inside Square Frame */}
                  <div className="relative z-20 px-6 pb-5">
                    <p className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-[#FF3030]">
                      {event.category}
                    </p>

                    <h3 className="poster-card-title mt-1.5 line-clamp-2 font-display text-xl sm:text-[1.45rem] font-bold leading-[1.15] tracking-[0.015em] text-[#F5F0F0]">
                      {event.title}
                    </h3>

                    <div className="mt-4 flex items-end justify-between gap-4 border-t border-[#40141B] pt-3.5">
                      <div>
                        <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#A5A0A3]">
                          PRIZE POOL
                        </p>
                        <p className="st-stat-glow mt-0.5 font-mono text-sm sm:text-base font-bold tracking-[0.06em]">
                          {event.prizePool}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className="poster-card-arrow inline-flex h-10 w-10 min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-full border border-[#40141B] bg-[#111014]/80 text-[#F5F0F0] backdrop-blur-md"
                      >
                        <ArrowRight className="poster-card-arrow-icon h-4 w-4" />
                      </span>
                    </div>
                  </div>

                  {/* Pulsing crimson Upside Down rift rim glow on hover */}
                  <span
                    aria-hidden="true"
                    className="poster-card-rim pointer-events-none absolute inset-0 z-30 rounded-[32px]"
                    style={{
                      boxShadow: "inset 0 0 0 1px rgba(229, 9, 20, 0.72), inset 0 0 26px rgba(229, 9, 20, 0.34)",
                    }}
                  />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
