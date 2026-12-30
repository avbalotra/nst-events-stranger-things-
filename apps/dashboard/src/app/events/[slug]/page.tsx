import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { EventArtwork } from "@/components/EventArtwork";
import { EventDetailHeroTitle } from "@/components/EventDetailHeroTitle";
import { EventDetailTabs } from "@/components/EventDetailTabs";
import { StickyEntryCard } from "@/components/StickyEntryCard";
import { CAMPUS_EVENTS, getEventBySlug } from "@/lib/events";

interface EventDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CAMPUS_EVENTS.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: EventDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return { title: "Event Not Found • NST Events" };
  return {
    title: `${event.title} • NST Events Pune 2027`,
    description: event.tagline,
  };
}

const DETAIL_EMBERS = [
  { left: "8%", bottom: "14%", size: 2.5, dur: "14s", delay: "-2s", rise: "-220px", x: "24px", op: 0.48, ash: false },
  { left: "22%", bottom: "32%", size: 2, dur: "17s", delay: "-7s", rise: "-190px", x: "20px", op: 0.36, ash: true },
  { left: "44%", bottom: "20%", size: 3, dur: "13s", delay: "-4s", rise: "-240px", x: "28px", op: 0.44, ash: false },
  { left: "68%", bottom: "28%", size: 2.2, dur: "16s", delay: "-9s", rise: "-200px", x: "20px", op: 0.38, ash: true },
  { left: "86%", bottom: "16%", size: 2.8, dur: "15s", delay: "-5s", rise: "-215px", x: "22px", op: 0.46, ash: false },
  { left: "14%", bottom: "56%", size: 2.2, dur: "18s", delay: "-11s", rise: "-180px", x: "18px", op: 0.32, ash: true, desktopOnly: true },
  { left: "58%", bottom: "60%", size: 2.4, dur: "16.5s", delay: "-3s", rise: "-190px", x: "24px", op: 0.36, ash: false, desktopOnly: true },
  { left: "92%", bottom: "48%", size: 2, dur: "17.5s", delay: "-8s", rise: "-185px", x: "16px", op: 0.34, ash: true, desktopOnly: true },
];

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) notFound();

  return (
    <div
      className="relative min-h-screen overflow-x-clip text-[#F5F0F0]"
      style={{
        background:
          "linear-gradient(180deg, #080808 0%, #111014 48%, #080808 100%)",
      }}
    >
      {/* Ambient orbs, rising ash/embers & 35mm film grain */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="animate-orb-a absolute -left-24 top-[18%] h-[520px] w-[620px] rounded-full blur-[130px] opacity-65"
          style={{
            background:
              "radial-gradient(circle, rgba(229, 9, 20, 0.2) 0%, rgba(155, 22, 42, 0.14) 50%, transparent 76%)",
          }}
        />
        <div
          className="animate-orb-b absolute -right-20 top-[52%] h-[500px] w-[600px] rounded-full blur-[130px] opacity-60"
          style={{
            background:
              "radial-gradient(circle, rgba(88, 70, 140, 0.18) 0%, rgba(155, 22, 42, 0.12) 55%, transparent 78%)",
          }}
        />

        {DETAIL_EMBERS.map((e, idx) => (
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
                backgroundColor: e.ash ? "rgba(232, 224, 218, 0.72)" : "#FF4A38",
                boxShadow: e.ash
                  ? "0 0 6px rgba(232, 224, 218, 0.35)"
                  : "0 0 10px rgba(229, 9, 20, 0.7)",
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

        <div
          className="absolute inset-0 opacity-[0.035] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='dg'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23dg)'/%3E%3C/svg%3E\")",
          }}
        />
      </div>

      {/* Hero Header Banner */}
      <section className="relative z-10 overflow-x-clip pt-28 pb-12 sm:pt-36 sm:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] opacity-38 lg:block"
        >
          <EventArtwork artworkKey={event.artworkKey} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/68 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/60" />
        </div>

        {/* Breathing deep-crimson atmospheric glow behind hero headline */}
        <div
          aria-hidden="true"
          className="animate-orb-a pointer-events-none absolute left-[6%] top-[24%] h-[320px] w-[560px] rounded-full blur-[115px] opacity-45"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(229, 9, 20, 0.48) 0%, rgba(155, 22, 42, 0.22) 52%, transparent 78%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <Link
            href="/events"
            className="hover-arrow-group glass-pill-btn inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.22em] uppercase text-white/88"
          >
            <ArrowLeft className="hover-arrow-target h-3.5 w-3.5 text-[#FF4852]" />
            <span>ALL EVENTS</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-[#40141B] bg-[#210B13]/80 px-3.5 py-1.5 backdrop-blur-xl font-mono text-[10px] font-medium tracking-[0.22em] uppercase text-[#FF3030]">
              {event.category} • {event.code}
            </span>
            <span className="rounded-full border border-[#40141B] bg-[#111014]/85 px-3.5 py-1.5 backdrop-blur-xl font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#F5F0F0]">
              {event.mode}
            </span>
            {event.isLive && (
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E50914]/50 bg-[#210B13]/85 px-3.5 py-1.5 backdrop-blur-xl font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#F5F0F0]">
                <span className="animate-open-dot h-2 w-2 rounded-full bg-[#FF3030] shadow-[0_0_10px_rgba(255,48,48,0.95)]" />
                REGISTRATION OPEN
              </span>
            )}
          </div>

          <EventDetailHeroTitle title={event.title} tagline={event.tagline} />
        </div>
      </section>

      {/* Glowing crimson gradient hairline separating hero from tabbed body */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8" aria-hidden="true">
        <div
          className="h-px w-full"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(229, 9, 20, 0.72) 28%, rgba(255, 86, 94, 0.9) 50%, rgba(229, 9, 20, 0.72) 72%, transparent 100%)",
            boxShadow: "0 0 18px rgba(229, 9, 20, 0.55)",
          }}
        />
      </div>

      {/* 2-Column Body: 4-Part Animated Tab Switcher + Sticky Entry Sidebar */}
      <section className="relative z-10 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
            <div className="lg:col-span-8">
              <EventDetailTabs event={event} />
            </div>

            <aside className="lg:col-span-4 lg:sticky lg:top-28">
              <StickyEntryCard event={event} />
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
