"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import type { CampusEvent } from "@/lib/events";

type TabId = "overview" | "rules" | "leaderboard" | "contacts";

const TABS: { id: TabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "rules", label: "Rules & Judging" },
  { id: "leaderboard", label: "Leaderboard" },
  { id: "contacts", label: "Contacts" },
];

function getRankBadgeClass(rank: 1 | 2 | 3) {
  if (rank === 1) {
    return "border-amber-400/50 bg-amber-400/15 text-amber-300 shadow-[0_0_16px_rgba(251,191,36,0.22)]";
  }
  if (rank === 2) {
    return "border-white/30 bg-white/10 text-[#E6E4DF]";
  }
  return "border-[#E50914]/50 bg-[#E50914]/15 text-[#FF6B73]";
}

function getRankLabel(rank: 1 | 2 | 3) {
  if (rank === 1) return "1ST";
  if (rank === 2) return "2ND";
  return "3RD";
}

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function EventDetailTabs({ event }: { event: CampusEvent }) {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const tabBarRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Record<TabId, HTMLButtonElement | null>>({
    overview: null,
    rules: null,
    leaderboard: null,
    contacts: null,
  });
  const [pillStyle, setPillStyle] = useState<{ x: number; width: number; ready: boolean }>({
    x: 0,
    width: 0,
    ready: false,
  });

  // Jump straight to Leaderboard if linked via #standings
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash === "#standings") {
      setActiveTab("leaderboard");
    }
  }, []);

  const syncPill = useCallback(() => {
    const activeBtn = buttonRefs.current[activeTab];
    const bar = tabBarRef.current;
    if (!activeBtn || !bar) return;
    setPillStyle({
      x: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
      ready: true,
    });
  }, [activeTab]);

  useLayoutEffect(() => {
    syncPill();
  }, [syncPill]);

  useEffect(() => {
    window.addEventListener("resize", syncPill);
    return () => window.removeEventListener("resize", syncPill);
  }, [syncPill]);

  return (
    <div className="min-w-0">
      {/* Sleek Sticky Borderless Frosted-Glass Segmented Tab Bar */}
      <div className="sticky top-20 z-20 -mx-1 px-1 pb-6 pt-1">
        <div className="overflow-x-auto carousel-track rounded-full">
          <div
            ref={tabBarRef}
            role="tablist"
            aria-label="Event detail sections"
            className="relative inline-flex min-w-full sm:min-w-0 items-center gap-1 rounded-full border border-[#40141B] bg-[#0C0A0E]/88 p-1.5 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(245,240,240,0.08),0_14px_40px_rgba(0,0,0,0.62)]"
          >
            {/* Smooth GPU sliding crimson pill indicator */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-1.5 bottom-1.5 left-0 rounded-full bg-gradient-to-r from-[#B20710] via-[#E50914] to-[#B20710] shadow-[0_0_22px_rgba(229,9,20,0.55),inset_0_1px_0_rgba(255,224,220,0.28)] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                pillStyle.ready ? "opacity-100" : "opacity-0"
              }`}
              style={{
                width: `${pillStyle.width}px`,
                transform: `translate3d(${pillStyle.x}px, 0, 0)`,
              }}
            />

            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    buttonRefs.current[tab.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`tab-panel-${tab.id}`}
                  id={`tab-btn-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative z-10 whitespace-nowrap rounded-full px-4 sm:px-5 py-2.5 font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.18em] uppercase transition-colors duration-250 cursor-pointer ${
                    isActive ? "text-white" : "text-white/60 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Animated Distinct Editorial Tab Panels (Directly on Open Dark Canvas) */}
      <div key={activeTab} className="animate-tab-enter pt-4">
        {/* TAB 1: OVERVIEW (Editorial Lead + Glowing Horizontal/Vertical Timeline) */}
        {activeTab === "overview" && (
          <div
            role="tabpanel"
            id="tab-panel-overview"
            aria-labelledby="tab-btn-overview"
            className="space-y-14"
          >
            <div className="space-y-6">
              <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#FF4852]">
                BRIEFING // 2027
              </p>
              {event.overview.map((para, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? "text-xl sm:text-[1.45rem] font-normal leading-[1.5] tracking-[-0.01em] text-[#F5F0F0] max-w-[58ch]"
                      : "text-base sm:text-[17px] leading-[1.7] text-[#A5A0A3] max-w-[62ch]"
                  }
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Sleek open-canvas glowing crimson Format Timeline */}
            <div className="border-t border-[#40141B] pt-10">
              <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-white/50">
                FORMAT &amp; CHECKPOINTS
              </p>

              <div className="relative mt-8">
                {/* Desktop horizontal glowing crimson rail */}
                <div
                  aria-hidden="true"
                  className="hidden md:block absolute left-3 right-3 top-[7px] h-px"
                  style={{
                    background:
                      "linear-gradient(90deg, #E50914 0%, #FF5A63 52%, rgba(229,9,20,0.25) 100%)",
                    boxShadow: "0 0 12px rgba(229, 9, 20, 0.7)",
                  }}
                />
                {/* Mobile vertical glowing crimson rail */}
                <div
                  aria-hidden="true"
                  className="md:hidden absolute left-[7px] top-3 bottom-3 w-px"
                  style={{
                    background:
                      "linear-gradient(180deg, #E50914 0%, #FF5A63 60%, rgba(229,9,20,0.2) 100%)",
                    boxShadow: "0 0 10px rgba(229, 9, 20, 0.65)",
                  }}
                />

                <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-7">
                  {event.formatSpecs.map((spec, idx) => (
                    <div
                      key={spec.stage}
                      className="timeline-step group relative pl-8 md:pl-0 md:pt-10"
                    >
                      <span
                        aria-hidden="true"
                        className="timeline-node absolute left-0 top-1.5 md:left-0 md:top-0.5 h-3.5 w-3.5 rounded-full bg-[#E50914] shadow-[0_0_14px_rgba(229,9,20,0.95)] ring-4 ring-[#100C15]"
                      />
                      <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#FF6B73]">
                        {idx === event.formatSpecs.length - 1
                          ? "FINAL FREEZE"
                          : `PHASE 0${idx + 1}`}
                      </p>
                      <h3 className="mt-2 font-display text-lg font-bold tracking-[0.02em] text-white">
                        {spec.stage}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/65">
                        {spec.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: RULES & JUDGING (2-Column Asymmetric Split) */}
        {activeTab === "rules" && (
          <div
            role="tabpanel"
            id="tab-panel-rules"
            aria-labelledby="tab-btn-rules"
            className="grid grid-cols-1 gap-12 md:grid-cols-12"
          >
            {/* Left: Numbered Rules Separated by Clean Hairlines */}
            <div className="md:col-span-7">
              <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#FF4852]">
                GUIDELINES // 01–0{event.rules.length}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                Rules
              </h2>

              <ol className="mt-6 border-t border-[#40141B] divide-y divide-[#40141B]">
                {event.rules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-5 py-5">
                    <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#FF3030] pt-0.5 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[15px] leading-relaxed text-[#F5F0F0]/86">
                      {rule}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Right: Animated Horizontal Crimson Progress Bars */}
            <div className="md:col-span-5">
              <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#FF4852]">
                RUBRIC // WEIGHTS
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                Judging Criteria
              </h2>

              <div className="mt-6 space-y-6 border-t border-[#40141B] pt-6">
                {event.judgingCriteria.map((row, idx) => (
                  <div key={row.criterion}>
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-sm font-medium text-white">
                        {row.criterion}
                      </p>
                      <span className="font-mono text-xs font-semibold text-[#FF6B73]">
                        {row.weight}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-white/58">
                      {row.detail}
                    </p>
                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="animate-bar-fill h-full origin-left rounded-full bg-gradient-to-r from-[#A80F18] via-[#E50914] to-[#FF6B73] shadow-[0_0_12px_rgba(229,9,20,0.5)]"
                        style={{
                          width: row.weight,
                          animationDelay: `${idx * 90}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: LEADERBOARD (Clean Open Hairline Rows with Crimson Hover Sweep) */}
        {activeTab === "leaderboard" && (
          <div
            id="standings"
            role="tabpanel"
            aria-labelledby="tab-btn-leaderboard"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#40141B]">
              <div>
                <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#FF4852]">
                  ARCHIVE RESULTS // SEASON 2027
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                  Leaderboard &amp; Standings
                </h2>
              </div>
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/48">
                VERIFIED SCORES
              </span>
            </div>

            <div className="divide-y divide-[#40141B] border-b border-[#40141B]">
              {event.leaderboard.map((row) => (
                <div
                  key={row.rank}
                  className="leaderboard-row relative flex flex-wrap items-center justify-between gap-4 py-6 px-2 sm:px-3 overflow-hidden"
                >
                  {/* Soft crimson sweep highlight on row hover */}
                  <span
                    aria-hidden="true"
                    className="leaderboard-row-sweep pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(229,9,20,0.14) 0%, rgba(229,9,20,0.04) 60%, transparent 100%)",
                    }}
                  />

                  <div className="relative z-10 flex items-center gap-4 sm:gap-5 min-w-0">
                    <span
                      className={`inline-flex h-10 w-14 shrink-0 items-center justify-center rounded-full border font-mono text-[11px] font-bold tracking-[0.16em] ${getRankBadgeClass(
                        row.rank
                      )}`}
                    >
                      {getRankLabel(row.rank)}
                    </span>
                    <div className="min-w-0">
                      <p className="text-lg font-medium text-white truncate">
                        {row.name}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] tracking-[0.18em] uppercase text-white/50">
                        {row.squad}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 flex items-center gap-4 shrink-0 ml-auto">
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/55">
                      {row.status}
                    </span>
                    <span className="st-stat-glow font-mono text-base sm:text-lg font-bold tabular-nums">
                      {row.score}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: CONTACTS (Clean 2-Column Open Layout with Glass Initials & Direct Pills) */}
        {activeTab === "contacts" && (
          <div
            role="tabpanel"
            id="tab-panel-contacts"
            aria-labelledby="tab-btn-contacts"
            className="space-y-12"
          >
            <div>
              <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#FF4852]">
                ORGANIZERS // HELPDESK
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                Contacts
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 border-t border-[#40141B] pt-8">
              {event.contacts.map((contact) => (
                <div
                  key={contact.email}
                  className="hover-contact-lift flex flex-col gap-5 pb-6 border-b border-[#40141B]"
                >
                  <div className="flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#40141B] bg-[#210B13]/85 backdrop-blur-xl font-mono text-xs font-semibold tracking-[0.16em] text-[#F5F0F0] shadow-[inset_0_1px_0_rgba(245,240,240,0.1)]"
                    >
                      {getInitials(contact.name)}
                    </span>
                    <div>
                      <p className="text-lg font-medium text-white">
                        {contact.name}
                      </p>
                      <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#FF6B73]">
                        {contact.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                      className="glass-pill-btn inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.06em]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#FF4852]" />
                      <span>{contact.phone}</span>
                    </a>
                    <a
                      href={`mailto:${contact.email}`}
                      className="glass-pill-btn inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.04em] break-all"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#FF4852] shrink-0" />
                      <span>{contact.email}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm text-white/65">
              <MapPin className="h-4 w-4 text-[#FF4852] shrink-0" />
              <span>
                On-site helpdesk opens 60 minutes prior at{" "}
                <strong className="font-medium text-white">{event.venue}</strong>{" "}
                ({event.dateTime}).
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
