import type { Metadata } from "next";
import { EventsCatalogClient } from "@/components/EventsCatalogClient";

export const metadata: Metadata = {
  title: "All Events • NST Events Pune 2027",
  description:
    "Browse year-round hackathons, cultural nights, esports cups, sports leagues, design sprints, and robotics trials at NST Pune Campus.",
};

export default function EventsIndexPage() {
  return (
    <div
      className="min-h-screen pt-28 pb-20 sm:pt-36 sm:pb-28"
      style={{
        background:
          "radial-gradient(ellipse 75% 50% at 22% 14%, rgba(229, 9, 20, 0.16) 0%, transparent 62%), radial-gradient(ellipse 70% 50% at 84% 72%, rgba(33, 11, 19, 0.65) 0%, transparent 64%), linear-gradient(180deg, #080808 0%, #111014 54%, #080808 100%)",
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#40141B] bg-[#111014]/80 px-3.5 py-1 font-mono text-[10px] tracking-[0.26em] uppercase text-[#A5A0A3]">
            <span className="animate-open-dot h-1.5 w-1.5 rounded-full bg-[#FF3030] shadow-[0_0_8px_rgba(255,48,48,0.9)]" />
            <span>SEASON 2027 // COMPLETE INDEX</span>
          </p>
          <h1 className="st-heading-glow mt-5 text-[clamp(2.4rem,5.5vw,4.35rem)] font-bold leading-[1.06] text-[#F5F0F0]">
            All <span className="st-crimson-word">events</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A5A0A3]">
            Explore every flagship sprint, stage night, tournament, and workshop
            running throughout 2027 at Newton School of Technology, Pune Campus.
          </p>
        </div>

        <EventsCatalogClient />
      </div>
    </div>
  );
}
