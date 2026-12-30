import type { Metadata } from "next";
import { EventRegisterButton } from "@/components/EventRegisterButton";
import { TendrilAccent } from "@/components/TendrilAccent";
import { MERCH_ITEMS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Merch • NST Events Pune 2027",
  description: "Official NST Events 2027 Pune Campus apparel and archive drops.",
};

export default function MerchPage() {
  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F0F0]">
      <section
        className="relative overflow-x-clip border-b border-[#40141B] pt-28 pb-14 sm:pt-36 sm:pb-16"
        style={{
          background:
            "radial-gradient(ellipse 68% 82% at 50% 80%, rgba(229, 9, 20, 0.22) 0%, rgba(33, 11, 19, 0.72) 56%, #080808 100%)",
        }}
      >
        <TendrilAccent position="bottom-left" className="opacity-26" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#40141B] bg-[#111014]/80 px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[0.24em] uppercase text-[#FF3030]">
            <span className="animate-open-dot h-1.5 w-1.5 rounded-full bg-[#FF3030] shadow-[0_0_8px_rgba(255,48,48,0.9)]" />
            <span>ARCHIVE DROPS // 2027</span>
          </p>
          <h1 className="st-heading-glow mt-4 text-4xl sm:text-5xl font-extrabold text-[#F5F0F0]">
            Campus <span className="st-crimson-word">Merch</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A5A0A3]">
            Small-batch heavyweight essentials designed for NST Events Pune
            Campus. All-Access Pass holders receive priority reservation alerts
            on every restock.
          </p>
        </div>
      </section>

      <section className="paper-surface py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {MERCH_ITEMS.map((item) => (
              <article
                key={item.id}
                className="st-card flex flex-col rounded-3xl overflow-hidden"
              >
                <div
                  className="relative flex items-center justify-between border-b border-[#40141B] px-5 py-6 text-[#F5F0F0]"
                  style={{
                    background:
                      "linear-gradient(135deg, #210B13 0%, #111014 68%, #080808 100%)",
                  }}
                >
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#FF3030]">
                      {item.code}
                    </p>
                    <p className="st-heading-glow mt-1 text-2xl font-bold text-[#F5F0F0]">
                      {item.name}
                    </p>
                  </div>
                  <span className="rounded-full border border-[#E50914]/55 bg-[#E50914]/20 px-3 py-1 font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-[#FF3030] shadow-[0_0_16px_rgba(229,9,20,0.22)] shrink-0">
                    {item.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#A5A0A3]">
                      {item.edition}
                    </span>
                    <span className="st-stat-glow font-mono text-xl font-bold">
                      {item.price}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#A5A0A3]">
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.sizes.map((size) => (
                      <span
                        key={size}
                        className="rounded-full border border-[#40141B] bg-[#080808]/80 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#F5F0F0]"
                      >
                        {size}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-6">
                    <EventRegisterButton
                      eventTitle={`${item.name} (${item.price})`}
                      label="RESERVE DROP"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
