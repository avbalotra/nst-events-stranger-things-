"use client";

import { useEffect, useRef, type CSSProperties, type MouseEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface TrackCardData {
  id: string;
  index: string;
  title: string;
  pitch: string;
  href: string;
  bgClass: string;
  textClass: string;
  mutedClass: string;
  badgeClass: string;
  restFanClass: string;
  underGlow: string;
  sliceOffset: string;
  floatDur: string;
  floatDelay: string;
  isCenter?: boolean;
}

const GRAIN_BG =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='tg'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23tg)'/%3E%3C/svg%3E\")";

const TRACK_CARDS: TrackCardData[] = [
  {
    id: "tech",
    index: "01",
    title: "Tech & Hackathons",
    pitch:
      "Overnight build sprints, AI lab sessions, and open-source shipping cohorts led by campus engineers.",
    href: "/events?category=CODE%20%26%20AI",
    bgClass:
      "bg-gradient-to-b from-[#171218] to-[#0E0C10] border border-[#40141B] shadow-[inset_0_1px_0_rgba(245,240,240,0.08),0_22px_52px_rgba(0,0,0,0.68)]",
    textClass: "text-[#F5F0F0]",
    mutedClass: "text-[#A5A0A3]",
    badgeClass: "border-[#40141B] bg-[#210B13]/80 text-[#FF3030]",
    restFanClass: "md:-rotate-[2deg] md:translate-y-2 md:z-10",
    underGlow: "radial-gradient(ellipse at center, rgba(178, 7, 16, 0.28) 0%, transparent 72%)",
    sliceOffset: "0%",
    floatDur: "5.8s",
    floatDelay: "0s",
  },
  {
    id: "flagship",
    index: "02",
    title: "Flagship Nights & Pro Shows",
    pitch:
      "Main-stage amphitheater concerts, live synth sets, battle of bands, and packed seasonal showcases.",
    href: "/events/afterhours-amplified",
    bgClass:
      "bg-gradient-to-b from-[#450A14] via-[#210B13] to-[#11080B] border border-[#E50914]/65 shadow-[inset_0_1px_0_rgba(255,220,214,0.16),0_28px_68px_rgba(0,0,0,0.72),0_0_48px_rgba(229,9,20,0.34)]",
    textClass: "text-[#F5F0F0]",
    mutedClass: "text-[#F5F0F0]/80",
    badgeClass: "border-[#FF3030]/45 bg-[#E50914]/22 text-[#F5F0F0]",
    restFanClass: "md:-translate-y-4 md:scale-[1.03] md:z-30",
    underGlow: "radial-gradient(ellipse at center, rgba(229, 9, 20, 0.56) 0%, transparent 72%)",
    sliceOffset: "-100%",
    floatDur: "6.4s",
    floatDelay: "-2.1s",
    isCenter: true,
  },
  {
    id: "sports",
    index: "03",
    title: "Sports, Clubs & Quick Matches",
    pitch:
      "Floodlight basketball, campus cricket, pickleball brackets, and rapid weekend club throwdowns.",
    href: "/events/floodlight-streetball",
    bgClass:
      "bg-gradient-to-b from-[#111014] to-[#080808] border border-[#40141B] shadow-[inset_0_1px_0_rgba(245,240,240,0.08),0_22px_52px_rgba(0,0,0,0.68)]",
    textClass: "text-[#F5F0F0]",
    mutedClass: "text-[#A5A0A3]",
    badgeClass: "border-[#40141B] bg-[#210B13]/80 text-[#FF3030]",
    restFanClass: "md:rotate-[2deg] md:translate-y-2 md:z-20",
    underGlow: "radial-gradient(ellipse at center, rgba(178, 7, 16, 0.3) 0%, transparent 72%)",
    sliceOffset: "-200%",
    floatDur: "7.0s",
    floatDelay: "-4.2s",
  },
];

function SharedCrimsonSliceVisual({ offset }: { offset: string }) {
  return (
    <div
      className="pointer-events-none absolute top-0 bottom-0 w-[300%]"
      style={{
        left: offset,
        background:
          "radial-gradient(ellipse 46% 68% at 50% 48%, #e50914 0%, #8f0c14 34%, #240b14 68%, #120d14 100%)",
      }}
    >
      <svg
        viewBox="0 0 1200 500"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-60"
      >
        <defs>
          <linearGradient id="sliceMist" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#080808" stopOpacity="0.65" />
            <stop offset="48%" stopColor="#B20710" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#210B13" stopOpacity="0.94" />
          </linearGradient>
        </defs>
        <path
          d="M0,310 Q240,220 480,275 Q720,195 960,260 Q1100,225 1200,285 L1200,500 L0,500 Z"
          fill="#100406"
          opacity="0.72"
        />
        <rect width="1200" height="500" fill="url(#sliceMist)" />
        <line
          x1="0"
          y1="252"
          x2="1200"
          y2="252"
          stroke="rgba(255, 224, 214, 0.24)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

export function TrackFanSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const fanRefs = useRef<(HTMLDivElement | null)[]>([]);
  const overlayRefs = useRef<(HTMLDivElement | null)[]>([]);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tiltRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const glareRefs = useRef<(HTMLDivElement | null)[]>([]);
  const finePointerRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof window === "undefined") return;

    const desktopMedia = window.matchMedia("(min-width: 768px)");
    const reducedMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    finePointerRef.current =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !reducedMedia.matches;

    // Rest fan layout values matching: left -2deg ty+8, center ty-16 scale1.03, right +2deg ty+8
    const applyFan = (p: number) => {
      const eased = 1 - Math.pow(1 - p, 3);
      const isDesktop = desktopMedia.matches;

      fanRefs.current.forEach((wrapper, i) => {
        if (!wrapper) return;
        if (!isDesktop) {
          wrapper.style.transform = "";
          wrapper.style.zIndex = "";
          return;
        }
        if (i === 0) {
          const tx = -18 * eased;
          const ty = 8 * eased;
          const rot = -2 * eased;
          wrapper.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
          wrapper.style.zIndex = "1";
        } else if (i === 1) {
          const ty = -16 * eased;
          const sc = 1 + 0.03 * eased;
          wrapper.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0) scale(${sc.toFixed(3)})`;
          wrapper.style.zIndex = "3";
        } else {
          const tx = 18 * eased;
          const ty = 8 * eased;
          const rot = 2 * eased;
          wrapper.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
          wrapper.style.zIndex = "2";
        }
      });

      const overlayOpacity = isDesktop ? Math.max(0, 1 - eased * 1.45) : 0;
      const contentOpacity = isDesktop ? Math.min(1, 0.18 + eased * 1.0) : 1;

      overlayRefs.current.forEach((el) => {
        if (el) el.style.opacity = overlayOpacity.toFixed(3);
      });
      contentRefs.current.forEach((el) => {
        if (el) el.style.opacity = contentOpacity.toFixed(3);
      });
    };

    if (reducedMedia.matches) {
      applyFan(1);
      return;
    }

    let rafId = 0;

    const tick = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const start = vh * 0.92;
      const end = vh * 0.24;
      const raw = (start - rect.top) / (start - end);
      const progress = Math.max(0, Math.min(1, raw));
      applyFan(progress);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleCardEnter = (idx: number) => {
    if (!finePointerRef.current) return;
    const card = tiltRefs.current[idx];
    if (card) {
      // Crisp responsive tracking while moving inside the card
      card.style.transition = "transform 110ms ease-out";
    }
  };

  const handleCardMove = (idx: number, e: MouseEvent<HTMLAnchorElement>) => {
    if (!finePointerRef.current) return;
    const card = tiltRefs.current[idx];
    const glare = glareRefs.current[idx];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 14;
    const rotateX = (0.5 - py) * 12;

    card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(18px) scale(1.03)`;
    if (glare) {
      glare.style.opacity = "1";
      glare.style.background = `radial-gradient(circle 250px at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.08) 40%, transparent 72%)`;
    }
  };

  const handleCardLeave = (idx: number) => {
    const card = tiltRefs.current[idx];
    const glare = glareRefs.current[idx];
    if (card) {
      // Damped spring return on mouse leave
      card.style.transition = "transform 560ms cubic-bezier(0.22, 1, 0.36, 1)";
      card.style.transform = "";
    }
    if (glare) glare.style.opacity = "0";
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="tracks-heading"
      className="relative overflow-x-clip py-24 sm:py-32"
      style={{
        background:
          "linear-gradient(180deg, #210B13 0%, #111014 48%, #080808 100%)",
      }}
    >
      {/* Slowly breathing crimson radial glow behind the 3-card row */}
      <div
        aria-hidden="true"
        className="animate-orb-a pointer-events-none absolute left-1/2 top-[58%] z-0 h-[440px] w-[860px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(229, 9, 20, 0.28) 0%, rgba(178, 7, 16, 0.2) 48%, rgba(33, 11, 19, 0.18) 72%, transparent 86%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center mb-16 sm:mb-22">
          <p className="inline-flex items-center rounded-full border border-[#40141B] bg-[#111014]/80 px-4 py-1.5 backdrop-blur-xl font-mono text-[10px] tracking-[0.24em] uppercase text-[#A5A0A3] shadow-[inset_0_1px_0_rgba(245,240,240,0.08)]">
            CHOOSE YOUR TRACK
          </p>
          <h2
            id="tracks-heading"
            className="st-heading-glow mt-5 text-[clamp(2.1rem,4.6vw,3.75rem)] font-bold leading-[1.08] text-[#F5F0F0]"
          >
            Where are you at <span className="st-crimson-word">NST?</span>
          </h2>
        </div>

        {/* Shared 3D perspective container */}
        <div
          className="flex flex-col gap-6 md:flex-row md:gap-5 md:items-stretch md:justify-center"
          style={{ perspective: "1200px" }}
        >
          {TRACK_CARDS.map((card, idx) => (
            <div
              key={card.id}
              ref={(el) => {
                fanRefs.current[idx] = el;
              }}
              className={`md:w-1/3 will-change-transform ${card.restFanClass}`}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Idle staggered float wrapper (pauses cleanly on hover) */}
              <div
                className="track-float-wrap h-full"
                style={
                  {
                    "--card-float-dur": card.floatDur,
                    "--card-float-delay": card.floatDelay,
                    transformStyle: "preserve-3d",
                  } as CSSProperties
                }
              >
                {/* 3D Tilt Link — NO overflow:hidden here so translateZ children genuinely float in 3D */}
                <Link
                  href={card.href}
                  ref={(el) => {
                    tiltRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => handleCardEnter(idx)}
                  onMouseMove={(e) => handleCardMove(idx, e)}
                  onMouseLeave={() => handleCardLeave(idx)}
                  className="hover-arrow-group group relative flex h-full min-h-[290px] sm:min-h-[340px] md:min-h-[410px] flex-col justify-between rounded-[28px] p-7 sm:p-9 active:scale-[0.98] md:active:scale-100 will-change-transform"
                  style={{
                    transformStyle: "preserve-3d",
                    transition: "transform 560ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  {/* BACK DEPTH LAYER (-10px): Ambient shadow & crimson halo */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -inset-2 rounded-[34px] blur-2xl ${
                      card.isCenter ? "opacity-90" : "opacity-55"
                    }`}
                    style={{
                      transform: "translateZ(-10px)",
                      background: card.underGlow,
                    }}
                  />

                  {/* SURFACE LAYER (0px): Clipped rounded-[28px] fill, top rim, 35mm grain & glare */}
                  <div
                    className={`pointer-events-none absolute inset-0 overflow-hidden rounded-[28px] ${card.bgClass}`}
                  >
                    {/* Subtle 35mm film grain (opacity: 0.04) */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
                      style={{
                        backgroundImage: GRAIN_BG,
                        backgroundSize: "190px 190px",
                      }}
                    />

                    {/* Subtle internal top sheen on laminated card */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-28 opacity-25"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(255,255,255,0.28) 0%, transparent 100%)",
                      }}
                    />

                    {/* Seamless crimson slice overlay fading out as cards fan */}
                    <div
                      ref={(el) => {
                        overlayRefs.current[idx] = el;
                      }}
                      aria-hidden="true"
                      className="hidden md:block absolute inset-0 will-change-opacity"
                      style={{ opacity: 0 }}
                    >
                      <SharedCrimsonSliceVisual offset={card.sliceOffset} />
                    </div>

                    {/* Mouse-tracking glossy specular glare */}
                    <div
                      ref={(el) => {
                        glareRefs.current[idx] = el;
                      }}
                      aria-hidden="true"
                      className="absolute inset-0 opacity-0 transition-opacity duration-300"
                    />
                  </div>

                  {/* FLOATING PARALLAX CONTENT WRAPPER */}
                  <div
                    ref={(el) => {
                      contentRefs.current[idx] = el;
                    }}
                    className="relative z-10 flex h-full flex-col justify-between will-change-opacity"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {/* Mid-front depth (+26px): Badge & circular arrow */}
                    <div
                      className="flex items-center justify-between gap-2"
                      style={{ transform: "translateZ(26px)" }}
                    >
                      <span
                        className={`rounded-full border px-3 py-1 font-mono text-[10px] font-medium tracking-[0.2em] uppercase ${card.badgeClass}`}
                      >
                        TRACK {card.index}
                      </span>
                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-full border ${card.badgeClass}`}
                      >
                        <ArrowRight
                          className={`hover-arrow-target h-4 w-4 ${card.textClass}`}
                        />
                      </span>
                    </div>

                    {/* Front depth (+36px): Title & description floating physically above surface */}
                    <div
                      className="mt-16"
                      style={{ transform: "translateZ(36px)" }}
                    >
                      <h3
                        className={`font-display text-2xl sm:text-[1.65rem] font-bold leading-[1.16] tracking-[0.015em] ${card.textClass}`}
                      >
                        {card.title}
                      </h3>
                      <p
                        className={`mt-3 text-sm leading-relaxed ${card.mutedClass}`}
                      >
                        {card.pitch}
                      </p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
