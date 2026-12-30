import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { TendrilAccent } from "@/components/TendrilAccent";
import { SCHEDULE_ENTRIES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Schedule • NST Events Pune 2027",
  description: "Full 2027 year-round calendar of NST Events on Pune Campus.",
};

export default function SchedulePage() {
  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F0F0]">
      <section
        className="relative overflow-x-clip border-b border-[#40141B] pt-28 pb-14 sm:pt-36 sm:pb-16"
        style={{
          background:
            "radial-gradient(ellipse 68% 82% at 50% 80%, rgba(229, 9, 20, 0.22) 0%, rgba(33, 11, 19, 0.72) 56%, #080808 100%)",
        }}
      >
        <TendrilAccent position="bottom-right" className="opacity-26" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#40141B] bg-[#111014]/80 px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[0.24em] uppercase text-[#FF3030]">
            <span className="animate-open-dot h-1.5 w-1.5 rounded-full bg-[#FF3030] shadow-[0_0_8px_rgba(255,48,48,0.9)]" />
            <span>SECTOR: PUNE // 365 DAYS</span>
          </p>
          <h1 className="st-heading-glow mt-4 text-4xl sm:text-5xl font-extrabold text-[#F5F0F0]">
            2027 Campus <span className="st-crimson-word">Calendar</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A5A0A3]">
            Track upcoming hackathons, live nights, tournaments, and seasonal
            showcases across Newton School of Technology, Pune Campus.
          </p>
        </div>
      </section>

      <section className="paper-surface py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="glass-card overflow-hidden rounded-3xl divide-y divide-[#40141B]">
            {SCHEDULE_ENTRIES.map((entry) => (
              <div
                key={entry.id}
                className="hover-paper-row group flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 transition-all duration-250"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 min-w-0">
                  <div className="sm:w-32 shrink-0">
                    <p className="st-stat-glow font-mono text-sm font-bold tracking-[0.12em]">
                      {entry.date}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] tracking-[0.18em] uppercase text-[#A5A0A3]">
                      {entry.day} • {entry.month}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-[#A5A0A3]">
                      {entry.category} • {entry.time}
                    </p>
                    <h2 className="mt-1 font-display text-xl font-bold tracking-[0.015em] text-[#F5F0F0]">
                      {entry.title}
                    </h2>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-[#A5A0A3]">
                      <MapPin className="h-3.5 w-3.5 text-[#FF3030]" />
                      {entry.venue}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0 sm:justify-end">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-bold tracking-[0.18em] uppercase ${
                      entry.status === "OPEN"
                        ? "border-[#E50914]/65 bg-[#E50914]/20 text-[#FF3030] shadow-[0_0_16px_rgba(229,9,20,0.28)]"
                        : "border-[#40141B] bg-[#080808]/75 text-[#A5A0A3]"
                    }`}
                  >
                    {entry.status === "OPEN" && (
                      <span className="animate-open-dot h-1.5 w-1.5 rounded-full bg-[#FF3030]" />
                    )}
                    {entry.status}
                  </span>

                  {entry.slug ? (
                    <Link
                      href={`/events/${entry.slug}`}
                      aria-label={`Open ${entry.title}`}
                      className="hover-square-btn inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#40141B] bg-[#080808]/80 text-[#F5F0F0]"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#40141B]/50 text-[#A5A0A3]/35"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
