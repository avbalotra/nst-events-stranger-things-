"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { Calendar, Clock, MapPin, Ticket, Trophy, Users } from "lucide-react";
import type { CampusEvent } from "@/lib/events";
import { EventRegisterButton } from "./EventRegisterButton";

interface StickyEntryCardProps {
  event: CampusEvent;
}

export function StickyEntryCard({ event }: StickyEntryCardProps) {
  const glareRef = useRef<HTMLDivElement>(null);
  const finePointerRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    finePointerRef.current =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!finePointerRef.current || !glareRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    glareRef.current.style.opacity = "1";
    glareRef.current.style.background = `radial-gradient(circle 220px at ${px.toFixed(1)}% ${py.toFixed(1)}%, rgba(255,255,255,0.22) 0%, rgba(229,9,20,0.08) 44%, transparent 72%)`;
  };

  const handleLeave = () => {
    if (glareRef.current) glareRef.current.style.opacity = "0";
  };

  const summaryRows = [
    { icon: Ticket, label: "ENTRY", value: event.entryFee },
    { icon: Users, label: "FORMAT", value: event.format },
    { icon: Trophy, label: "PRIZE POOL", value: event.prizePool, highlight: true },
    { icon: Clock, label: "DURATION", value: event.duration },
    { icon: Calendar, label: "DATE & TIME", value: event.dateTime },
    { icon: MapPin, label: "VENUE", value: event.venue },
  ];

  return (
    <div className="relative">
      {/* Breathing crimson ambient glow behind sticky registration card */}
      <div
        aria-hidden="true"
        className="animate-orb-a pointer-events-none absolute -inset-6 z-0 rounded-[40px] blur-[80px] opacity-45"
        style={{
          background:
            "radial-gradient(circle, rgba(229, 9, 20, 0.36) 0%, rgba(155, 22, 42, 0.16) 56%, transparent 80%)",
        }}
      />

      <div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="relative z-10 overflow-hidden rounded-[28px] border border-[#40141B] bg-[#111014]/94 backdrop-blur-2xl text-[#F5F0F0] shadow-[0_26px_64px_rgba(0,0,0,0.72),0_0_28px_rgba(229,9,20,0.16),inset_0_1px_0_rgba(245,240,240,0.08)]"
      >
        {/* Mouse-tracking specular glare */}
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        />

        {/* Soft crimson top accent rail */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, #E50914 35%, #FF6B73 50%, #E50914 65%, transparent 100%)",
          }}
        />

        <div className="relative z-10 p-6 sm:p-7">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#A5A0A3]">
              ENTRY FEE
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#40141B] bg-[#210B13]/85 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.18em] uppercase text-[#F5F0F0]">
              <span className="animate-open-dot h-1.5 w-1.5 rounded-full bg-[#FF3030]" />
              {event.isLive ? "OPEN" : "UPCOMING"}
            </span>
          </div>

          <p className="st-stat-glow mt-2.5 font-mono text-2xl font-bold">
            {event.entryFee}
          </p>
          <p className="mt-1.5 font-mono text-[11px] tracking-[0.16em] uppercase text-[#A5A0A3]">
            DEADLINE: <span className="text-[#F5F0F0]">{event.deadline}</span>
          </p>

          <div className="mt-6">
            <EventRegisterButton eventTitle={event.title} />
          </div>

          <dl className="mt-6 divide-y divide-[#40141B] border-t border-[#40141B]">
            {summaryRows.map(({ icon: Icon, label, value, highlight }) => (
              <div
                key={label}
                className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <dt className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-[#A5A0A3] shrink-0">
                  <Icon className="h-3.5 w-3.5 text-[#FF3030]" />
                  {label}
                </dt>
                <dd
                  className={`font-mono text-xs sm:text-right ${
                    highlight ? "st-stat-glow text-sm font-bold" : "text-[#F5F0F0]"
                  }`}
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
