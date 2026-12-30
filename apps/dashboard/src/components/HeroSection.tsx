"use client";

import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { HeroRiftScene } from "./HeroRiftScene";
import { useRegistration } from "./RegistrationContext";

export function HeroSection() {
  const { openRegistration } = useRegistration();

  return (
    <section
      aria-label="NST Events Hero"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-x-clip overflow-y-hidden px-5 pt-28 pb-20 sm:px-8"
    >
      {/* Layered Stranger Things–inspired Upside Down Rift, treeline, radio tower & spores */}
      <HeroRiftScene />

      {/* Centered Display Stack */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <p className="hero-enter hero-enter-delay-1 inline-flex items-center gap-2 rounded-full border border-[#40141B] bg-[#111014]/80 px-4 py-1.5 backdrop-blur-xl font-mono text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-[#F5F0F0]/92 shadow-[inset_0_1px_0_rgba(245,240,240,0.12),0_0_24px_rgba(229,9,20,0.18)]">
          <span className="animate-open-dot h-1.5 w-1.5 rounded-full bg-[#FF3030] shadow-[0_0_10px_rgba(255,48,48,0.95)]" />
          <span>NEWTON SCHOOL OF TECHNOLOGY • PUNE</span>
        </p>

        {/* Iconic Opening Title Sequence Lockup */}
        <div className="hero-enter hero-enter-delay-2 mt-7 sm:mt-8 w-full max-w-[920px]">
          <div className="st-title-bar mx-auto w-[92%] sm:w-[86%] md:w-[82%]" aria-hidden="true" />

          <h1 className="my-3 sm:my-4 flex items-center justify-center">
            <span className="st-title-lockup text-[clamp(2.75rem,10.8vw,7.4rem)]">
              <span className="st-title-bloom" aria-hidden="true">
                NST EVENTS
              </span>
              <span className="st-title-main">NST EVENTS</span>
            </span>
          </h1>

          <div
            className="mx-auto flex w-[92%] sm:w-[86%] md:w-[82%] items-center gap-3 sm:gap-5"
            aria-hidden="true"
          >
            <span className="st-title-bar-flank flex-1" />
            <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.32em] uppercase text-[#FF3030] drop-shadow-[0_0_12px_rgba(255,48,48,0.75)]">
              2027
            </span>
            <span className="st-title-bar-flank flex-1" />
          </div>
        </div>

        <p className="hero-enter hero-enter-delay-3 mt-6 sm:mt-7 max-w-xl text-[15px] sm:text-[17px] leading-relaxed text-[#A5A0A3] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
          Year-round hackathons, cultural nights, sports, and campus stories
          built by students at Newton School of Technology, Pune Campus.
        </p>

        <div className="hero-enter hero-enter-delay-4 mt-10 sm:mt-11 flex w-full max-w-sm sm:max-w-none flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => openRegistration()}
            className="btn-crimson-solid w-full sm:w-auto min-w-[178px] min-h-[50px] rounded-full px-8 font-mono text-[11px] font-semibold tracking-[0.22em] uppercase cursor-pointer"
          >
            <span className="relative z-10">REGISTER</span>
          </button>

          <Link
            href="#featured-events"
            className="glass-pill-btn hover-arrow-group inline-flex w-full sm:w-auto min-w-[208px] min-h-[50px] items-center justify-center gap-2 rounded-full px-7 font-mono text-[11px] font-medium tracking-[0.2em] uppercase"
          >
            <span>EXPLORE EVENTS</span>
            <ArrowRight className="hover-arrow-target h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Minimal Animated Scroll Cue */}
      <div
        aria-hidden="true"
        className="hero-enter hero-enter-delay-4 pointer-events-none absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5"
      >
        <span className="h-8 w-px bg-gradient-to-b from-transparent via-white/35 to-white/65" />
        <ChevronDown className="animate-scroll-cue h-4 w-4 text-white/65" />
      </div>
    </section>
  );
}
