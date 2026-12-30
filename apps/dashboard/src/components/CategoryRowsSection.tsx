"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EventArtwork } from "./EventArtwork";
import { useRegistration } from "./RegistrationContext";
import { TendrilAccent } from "./TendrilAccent";

interface HighlightItem {
  title: string;
  detail: string;
  badge?: string;
  live?: boolean;
}

interface CategoryRow {
  id: string;
  index: string;
  anchorId?: string;
  title: string;
  subtitle: string;
  statPill: string;
  description: string;
  ctaLabel: string;
  href?: string;
  opensPassModal?: boolean;
  artwork: "hackathon" | "cultural" | "sports" | "pass";
  highlights: HighlightItem[];
}

const CATEGORY_ROWS: CategoryRow[] = [
  {
    id: "tech-build",
    index: "01",
    title: "Tech & Build",
    subtitle: "Hackathons • AI Labs • Open Source",
    statPill: "6 EVENTS • ₹1.2L+ PRIZES",
    description:
      "Overnight hackathons, guided AI workshops, and open-source sprints hosted inside Block A innovation labs throughout 2027.",
    ctaLabel: "EXPLORE TECH & BUILD",
    href: "/events?category=CODE%20%26%20AI",
    artwork: "hackathon",
    highlights: [
      {
        title: "Signal Zero Hackathon",
        detail: "36-hr overnight build sprint",
        badge: "₹1,20,000",
        live: true,
      },
      {
        title: "AI Labs & Prompt Battles",
        detail: "Hands-on model demos & team challenges",
        live: true,
      },
      {
        title: "Open Source Sprints",
        detail: "Ship PRs & mentored repos with NST-SDC",
      },
    ],
  },
  {
    id: "cultural-stage",
    index: "02",
    title: "Cultural & Stage",
    subtitle: "Music • Dance • Battle of Echoes",
    statPill: "4 EVENTS • ₹55K+ PRIZES",
    description:
      "Live college concerts, battle of the bands, street dance cyphers, and open-air evening showcases at the Pune amphitheater.",
    ctaLabel: "EXPLORE CULTURAL & STAGE",
    href: "/events?category=CULTURAL",
    artwork: "cultural",
    highlights: [
      {
        title: "Afterhours Amplified",
        detail: "Main-stage concert & live synth sets",
        badge: "₹55,000",
        live: true,
      },
      {
        title: "Battle of Echoes",
        detail: "Band, solo vocal & rap face-offs",
      },
      {
        title: "Dance & Street Cyphers",
        detail: "Crew choreography & spotlight showcases",
      },
    ],
  },
  {
    id: "sports-arena",
    index: "03",
    title: "Sports & Arena",
    subtitle: "Cricket • Pickleball • Night Marathons",
    statPill: "5 EVENTS • ₹40K+ PRIZES",
    description:
      "Floodlit basketball knockouts, weekend turf leagues, pickleball doubles, and timed campus runs open to every batch.",
    ctaLabel: "EXPLORE SPORTS & ARENA",
    href: "/events?category=SPORTS",
    artwork: "sports",
    highlights: [
      {
        title: "Floodlit Streetball",
        detail: "Night court 3v3 & 5v5 brackets",
        badge: "₹40,000",
      },
      {
        title: "Cricket & Pickleball",
        detail: "Campus turf leagues & weekend knockouts",
      },
      {
        title: "Night Marathons",
        detail: "Floodlit campus runs & relay heats",
      },
    ],
  },
  {
    id: "passes-access",
    index: "04",
    anchorId: "passes",
    title: "Passes & Access",
    subtitle: "All-Access • Day Passes • Offline QR ID",
    statPill: "FULL YEAR • ₹599 PASS",
    description:
      "One digital credential covers year-round flagship nights, priority workshop seating, and rapid QR check-in at every campus gate.",
    ctaLabel: "EXPLORE PASSES & ACCESS",
    artwork: "pass",
    opensPassModal: true,
    highlights: [
      {
        title: "All-Access Season Pass",
        detail: "Entry to flagship nights, shows & arenas",
        badge: "₹599",
        live: true,
      },
      {
        title: "Single-Day Campus Pass",
        detail: "Flexible pass for specific event days",
      },
      {
        title: "Offline QR Student ID",
        detail: "Instant scan check-in at every venue gate",
      },
    ],
  },
];

function ShowcaseHeaderVisual({ artwork }: { artwork: CategoryRow["artwork"] }) {
  if (artwork === "pass") {
    return (
      <div
        className="relative h-full w-full overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 90% 80% at 62% 28%, #5b101b 0%, #240c18 48%, #0c0910 100%)",
        }}
      >
        <div
          className="absolute right-[-10%] top-[-20%] h-52 w-52 rounded-full blur-[64px] opacity-70"
          style={{ background: "radial-gradient(circle, #e50914 0%, transparent 72%)" }}
        />
        <div
          className="absolute left-[10%] bottom-[-16%] h-44 w-44 rounded-full blur-[60px] opacity-48"
          style={{ background: "radial-gradient(circle, #6d28d9 0%, transparent 72%)" }}
        />
        {/* Tilted glossy VIP credential inside header band */}
        <div className="absolute right-6 bottom-[-14px] w-44 aspect-[1.6/1] -rotate-[8deg] overflow-hidden rounded-2xl border border-white/25 bg-gradient-to-br from-white/[0.16] via-white/[0.06] to-black/55 p-3.5 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_18px_40px_rgba(0,0,0,0.62)]">
          <div
            className="animate-holo-sweep pointer-events-none absolute inset-y-0 left-0 w-[48%]"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.34) 48%, rgba(255,142,148,0.2) 60%, transparent 100%)",
            }}
          />
          <div className="relative z-10 flex h-full flex-col justify-between">
            <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-white/80">
              NST • 2027
            </span>
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium text-white">All-Access</span>
              <span className="font-mono text-[11px] font-semibold text-white">₹599</span>
            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.16] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='fg'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23fg)'/%3E%3C/svg%3E\")",
          }}
        />
      </div>
    );
  }

  return <EventArtwork artworkKey={artwork} />;
}

function RichCategoryCard({
  row,
  onPassClick,
}: {
  row: CategoryRow;
  onPassClick: () => void;
}) {
  return (
    <div className="st-card relative overflow-hidden rounded-[32px]">
      <TendrilAccent position="bottom-right" className="opacity-28" />

      {/* Faint drifting crimson ambient glow inside the card */}
      <div
        aria-hidden="true"
        className="animate-orb-a pointer-events-none absolute -right-12 bottom-6 h-56 w-56 rounded-full blur-[90px] opacity-30"
        style={{
          background: "radial-gradient(circle, rgba(229, 9, 20, 0.72) 0%, transparent 74%)",
        }}
      />

      {/* Atmospheric Header Band (~40%) */}
      <div className="relative h-44 sm:h-48 w-full overflow-hidden">
        <ShowcaseHeaderVisual artwork={row.artwork} />

        {/* Soft gradient seam into dark card body */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#111014] via-[#111014]/38 to-black/30"
        />

        {/* Category stat pill */}
        <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#40141B] bg-[#080808]/78 px-3.5 py-1.5 backdrop-blur-xl font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#F5F0F0] shadow-[inset_0_1px_0_rgba(245,240,240,0.08)]">
            <span className="animate-hawkins-dot h-1.5 w-1.5 rounded-full bg-[#FF3030] shadow-[0_0_8px_rgba(255,48,48,0.95)]" />
            {row.statPill}
          </span>
          <span className="font-mono text-[11px] tracking-[0.22em] text-[#A5A0A3]">
            {row.index}
          </span>
        </div>

        {/* Clean Title Overlay */}
        <div className="absolute inset-x-6 bottom-4">
          <h3 className="st-heading-glow text-2xl sm:text-[1.85rem] font-bold text-[#F5F0F0]">
            {row.title}
          </h3>
        </div>
      </div>

      {/* Body: Plain-English Description + Highlighted Events/Perks + Action Pill */}
      <div className="relative z-10 px-6 pb-6 pt-3">
        <p className="text-sm leading-relaxed text-[#A5A0A3]">
          {row.description}
        </p>

        {/* Highlighted Events / Perks Mini-Rows */}
        <ul className="mt-5 divide-y divide-[#40141B] border-y border-[#40141B]">
          {row.highlights.map((item) => (
            <li
              key={item.title}
              className="flex items-start justify-between gap-4 py-3.5"
            >
              <div className="flex items-start gap-3 min-w-0">
                <span
                  aria-hidden="true"
                  className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                    item.live
                      ? "bg-[#FF3030] shadow-[0_0_8px_rgba(255,48,48,0.9)]"
                      : "bg-[#A5A0A3]/45"
                  }`}
                />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#F5F0F0]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A5A0A3] leading-snug">
                    {item.detail}
                  </p>
                </div>
              </div>

              {item.badge && (
                <span className="st-stat-glow shrink-0 font-mono text-[11px] font-semibold tracking-[0.06em] pt-0.5">
                  {item.badge}
                </span>
              )}
            </li>
          ))}
        </ul>

        {/* Bottom Action Pill Button */}
        <div className="mt-5">
          {row.opensPassModal ? (
            <button
              type="button"
              onClick={onPassClick}
              className="btn-crimson-solid hover-arrow-group w-full min-h-[46px] gap-2 rounded-full px-6 font-mono text-[11px] font-semibold tracking-[0.2em] uppercase cursor-pointer"
            >
              <span className="relative z-10">{row.ctaLabel}</span>
              <ArrowRight className="hover-arrow-target relative z-10 h-3.5 w-3.5" />
            </button>
          ) : (
            <Link
              href={row.href ?? "/events"}
              className="btn-crimson-solid hover-arrow-group w-full min-h-[46px] gap-2 rounded-full px-6 font-mono text-[11px] font-semibold tracking-[0.2em] uppercase"
            >
              <span className="relative z-10">{row.ctaLabel}</span>
              <ArrowRight className="hover-arrow-target relative z-10 h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* Subtle inner 35mm grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='cg'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23cg)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}

export function CategoryRowsSection() {
  const { openRegistration } = useRegistration();
  const [activeId, setActiveId] = useState<string>(CATEGORY_ROWS[0].id);

  const activeRow =
    CATEGORY_ROWS.find((row) => row.id === activeId) ?? CATEGORY_ROWS[0];

  const handlePassModal = () =>
    openRegistration({
      type: "pass",
      label: "All-Access Pass (₹599)",
    });

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="relative scroll-mt-28 overflow-x-clip py-24 sm:py-32"
      style={{
        background:
          "linear-gradient(180deg, #080808 0%, #111014 48%, #210B13 100%)",
      }}
    >
      {/* Drifting ambient glow orbs bleeding subtly across the open canvas */}
      <div
        aria-hidden="true"
        className="animate-orb-b pointer-events-none absolute right-[8%] top-[36%] h-[460px] w-[560px] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(229, 9, 20, 0.22) 0%, rgba(178, 7, 16, 0.16) 50%, transparent 76%)",
        }}
      />
      <div
        aria-hidden="true"
        className="animate-orb-a pointer-events-none absolute left-[4%] bottom-[16%] h-[360px] w-[420px] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(64, 20, 27, 0.36) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 sm:mb-20">
          <p className="inline-flex items-center rounded-full border border-[#40141B] bg-[#111014]/80 px-4 py-1.5 backdrop-blur-xl font-mono text-[10px] tracking-[0.24em] uppercase text-[#A5A0A3] shadow-[inset_0_1px_0_rgba(245,240,240,0.08)]">
            PROGRAMMING // 365 DAYS
          </p>
          <h2
            id="categories-heading"
            className="st-heading-glow mt-5 text-[clamp(2.1rem,4.5vw,3.75rem)] font-bold leading-[1.08] text-[#F5F0F0]"
          >
            What happens <span className="st-crimson-word">all year</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 lg:items-start">
          {/* Left: Open Canvas Editorial Hairline Rows (Mobile expands rich card inline) */}
          <div className="lg:col-span-7 border-t border-[#40141B]">
            {CATEGORY_ROWS.map((row) => {
              const isActive = row.id === activeId;

              return (
                <div
                  key={row.id}
                  id={row.anchorId}
                  className="relative scroll-mt-28 border-b border-[#40141B]"
                >
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onMouseEnter={() => setActiveId(row.id)}
                    onFocus={() => setActiveId(row.id)}
                    onClick={() => setActiveId(row.id)}
                    className="flex w-full items-center justify-between gap-6 py-6 md:py-8 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-5 sm:gap-7 min-w-0">
                      <span
                        className={`font-mono text-xs tracking-[0.2em] shrink-0 transition-colors duration-300 ${
                          isActive ? "text-[#FF3030]" : "text-[#A5A0A3]/60"
                        }`}
                      >
                        {row.index}
                      </span>

                      <div className="min-w-0">
                        <h3
                          className={`font-display text-2xl sm:text-3xl md:text-[2.15rem] font-bold tracking-[0.015em] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isActive
                              ? "text-[#F5F0F0] lg:translate-x-[10px] [text-shadow:0_0_20px_rgba(229,9,20,0.42)]"
                              : "text-[#F5F0F0]/72 translate-x-0"
                          }`}
                        >
                          {row.title}
                        </h3>
                        <p
                          className={`mt-2 font-mono text-[11px] tracking-[0.14em] uppercase transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isActive
                              ? "text-[#F5F0F0]/80 lg:translate-x-[10px]"
                              : "text-[#A5A0A3]/65 translate-x-0"
                          }`}
                        >
                          {row.subtitle}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive
                          ? "border-[#E50914] bg-[#E50914]/22 text-[#F5F0F0] shadow-[0_0_24px_rgba(229,9,20,0.45)]"
                          : "border-[#40141B] bg-[#111014]/60 text-[#A5A0A3]"
                      }`}
                    >
                      <ArrowRight
                        className={`h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive ? "-rotate-45 text-[#FF3030]" : "rotate-0"
                        }`}
                      />
                    </span>
                  </button>

                  {/* Soft crimson hairline glow on active */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 bottom-0 h-px transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                    style={{
                      background:
                        "linear-gradient(90deg, transparent 0%, rgba(239, 68, 68, 0.55) 50%, transparent 100%)",
                    }}
                  />

                  {/* Mobile / Tablet (< 1024px) Smooth Accordion Drawer (plain outer lg:hidden wrapper avoids CSS cascade override) */}
                  <div className="lg:hidden">
                    <div
                      className="accordion-panel"
                      data-open={isActive}
                      aria-hidden={!isActive}
                    >
                      <div className="accordion-inner">
                        <div className="pb-7 pt-1">
                          <RichCategoryCard row={row} onPassClick={handlePassModal} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Desktop Sticky Structured Showcase Card */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <div key={activeRow.id} className="animate-category-enter">
              <RichCategoryCard row={activeRow} onPassClick={handlePassModal} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
