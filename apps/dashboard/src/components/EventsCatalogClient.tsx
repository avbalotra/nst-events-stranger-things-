"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  CAMPUS_EVENTS,
  EVENT_CATEGORIES,
  type EventCategory,
} from "@/lib/events";
import { EventArtwork } from "./EventArtwork";

export function EventsCatalogClient() {
  const [selectedCategory, setSelectedCategory] = useState<"ALL" | EventCategory>(
    "ALL"
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const param = new URLSearchParams(window.location.search).get("category");
    if (param && EVENT_CATEGORIES.includes(param as "ALL" | EventCategory)) {
      setSelectedCategory(param as "ALL" | EventCategory);
    }
  }, []);

  const filteredEvents =
    selectedCategory === "ALL"
      ? CAMPUS_EVENTS
      : CAMPUS_EVENTS.filter((event) => event.category === selectedCategory);

  return (
    <div>
      {/* Filter Pills */}
      <div
        className="flex flex-wrap gap-2 border-b border-[#40141B] pb-8"
        role="tablist"
        aria-label="Filter events by category"
      >
        {EVENT_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category)}
              className={`min-h-[40px] rounded-full border px-4 py-2 font-mono text-[10px] font-medium tracking-[0.2em] uppercase transition-all duration-250 cursor-pointer ${
                isActive
                  ? "border-[#FF3030] bg-gradient-to-b from-[#E50914] to-[#B20710] text-[#F5F0F0] shadow-[0_0_20px_rgba(229,9,20,0.42)]"
                  : "border-[#40141B] bg-[#111014] text-[#A5A0A3] hover-btn-glass"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Cards Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredEvents.map((event) => (
          <article
            key={event.slug}
            className="glass-card hover-card-lift hover-arrow-group group flex flex-col overflow-hidden rounded-3xl p-3"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#080808]">
              <EventArtwork
                artworkKey={event.artworkKey}
                className="hover-image-zoom"
              />
              <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                <span className="rounded-full border border-[#40141B] bg-[#080808]/80 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[#F5F0F0] backdrop-blur-md">
                  {event.mode}
                </span>
                {event.isLive && (
                  <span className="rounded-full border border-[#FF3030]/45 bg-[#B20710]/90 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.18em] uppercase text-[#F5F0F0] backdrop-blur-md shadow-[0_0_12px_rgba(229,9,20,0.45)]">
                    OPEN
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#FF3030]">
                  {event.category}
                </span>
                <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#A5A0A3]">
                  {event.month}
                </span>
              </div>

              <h2 className="mt-2 font-display text-xl font-bold tracking-[0.015em] leading-snug text-[#F5F0F0]">
                {event.title}
              </h2>

              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#A5A0A3]">
                {event.shortDescription}
              </p>

              <div className="mt-auto pt-5">
                <div className="flex items-end justify-between gap-4 border-t border-[#40141B] pt-4">
                  <div>
                    <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#A5A0A3]">
                      PRIZE POOL
                    </p>
                    <p className="st-stat-glow mt-0.5 font-mono text-base font-bold">
                      {event.prizePool}
                    </p>
                  </div>

                  <Link
                    href={`/events/${event.slug}`}
                    aria-label={`View details for ${event.title}`}
                    className="hover-square-btn inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#40141B] bg-[#080808]/75 text-[#F5F0F0]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
