"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/data";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-x-clip py-20 sm:py-28"
      style={{
        background:
          "linear-gradient(180deg, #080808 0%, #111014 54%, #080808 100%)",
      }}
    >
      {/* Drifting ambient crimson & burgundy orbs behind FAQ cards */}
      <div
        aria-hidden="true"
        className="animate-orb-b pointer-events-none absolute right-[12%] top-[46%] h-[420px] w-[540px] -translate-y-1/2 rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(229, 9, 20, 0.2) 0%, rgba(178, 7, 16, 0.16) 50%, transparent 76%)",
        }}
      />
      <div
        aria-hidden="true"
        className="animate-orb-a pointer-events-none absolute left-[8%] top-[24%] h-[340px] w-[420px] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(33, 11, 19, 0.55) 0%, transparent 74%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8">
        <div className="mb-12 sm:mb-14">
          <p className="inline-flex items-center rounded-full border border-[#40141B] bg-[#111014]/80 px-4 py-1.5 backdrop-blur-xl font-mono text-[10px] tracking-[0.24em] uppercase text-[#A5A0A3] shadow-[inset_0_1px_0_rgba(245,240,240,0.08)]">
            FAQ // 2027
          </p>
          <h2
            id="faq-heading"
            className="st-heading-glow mt-5 text-[clamp(2rem,4vw,3.15rem)] font-bold leading-[1.08] text-[#F5F0F0]"
          >
            Common <span className="st-crimson-word">questions</span>
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${item.number}`;
            const triggerId = `faq-trigger-${item.number}`;

            return (
              <div
                key={item.number}
                className={`glass-panel faq-card-item rounded-2xl ${
                  isOpen
                    ? "border-[#E50914]/60 shadow-[0_18px_42px_rgba(0,0,0,0.68),0_0_24px_rgba(229,9,20,0.18)]"
                    : ""
                }`}
              >
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full min-h-[68px] items-center justify-between gap-5 px-6 sm:px-7 py-5 text-left cursor-pointer"
                  >
                    <span className="flex items-baseline gap-4 sm:gap-5">
                      <span className="font-mono text-[11px] tracking-[0.18em] text-[#FF3030] shrink-0">
                        {item.number}
                      </span>
                      <span className="text-base sm:text-lg font-medium leading-snug text-[#F5F0F0]">
                        {item.question}
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-250 ${
                        isOpen
                          ? "border-[#E50914] bg-[#E50914]/22 text-[#FF3030] shadow-[0_0_16px_rgba(229,9,20,0.35)]"
                          : "border-[#40141B] bg-[#080808]/60 text-[#A5A0A3]"
                      }`}
                    >
                      <Plus
                        className={`faq-plus-icon h-4 w-4 ${
                          isOpen ? "rotate-45 text-[#FF3030]" : "rotate-0"
                        }`}
                      />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  data-open={isOpen}
                  className="accordion-panel"
                >
                  <div className="accordion-inner">
                    <p className="px-6 sm:px-7 pb-6 pl-14 sm:pl-[4.25rem] text-[15px] leading-relaxed text-[#A5A0A3]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
