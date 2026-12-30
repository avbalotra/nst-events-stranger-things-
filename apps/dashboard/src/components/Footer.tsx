import Link from "next/link";
import { ChristmasLightsStrip } from "./ChristmasLightsStrip";
import { TendrilAccent } from "./TendrilAccent";

export function Footer() {
  return (
    <footer className="relative overflow-x-clip bg-[#080808] text-[#F5F0F0]">
      {/* Animated crimson top horizon glow line */}
      <div className="mx-auto max-w-6xl px-8">
        <div className="footer-horizon-glow w-full" aria-hidden="true" />
      </div>

      {/* Tasteful 1980s Hawkins Christmas-light string */}
      <div className="mx-auto max-w-6xl px-4 pt-2">
        <ChristmasLightsStrip />
      </div>

      {/* Ambient dark-burgundy glow bleeding behind footer card */}
      <div
        aria-hidden="true"
        className="animate-orb-a pointer-events-none absolute left-1/2 bottom-0 h-[280px] w-[640px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(178, 7, 16, 0.24) 0%, rgba(33, 11, 19, 0.28) 55%, transparent 78%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 pt-6 pb-14 sm:pt-8 sm:pb-16">
        <div className="glass-panel relative overflow-hidden rounded-3xl p-8 sm:p-10">
          <TendrilAccent position="bottom-right" className="opacity-30" />
          <TendrilAccent position="top-left" className="opacity-20" />

          <div className="relative z-10 grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-6 space-y-4">
              <Link href="/" className="group inline-flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="animate-open-dot h-2 w-2 rounded-full bg-[#FF3030] shadow-[0_0_12px_rgba(255,48,48,0.9)]"
                />
                <span
                  className="font-display text-[15px] font-bold tracking-[0.2em] uppercase text-[#F5F0F0]"
                  style={{ textShadow: "0 0 12px rgba(229, 9, 20, 0.5)" }}
                >
                  NST <span className="text-[#FF3030]">EVENTS</span>
                </span>
              </Link>
              <p className="max-w-sm text-sm leading-relaxed text-[#A5A0A3]">
                Year-round hackathons, cultural nights, sports, and campus
                stories hosted by students at Newton School of Technology, Pune
                Campus.
              </p>
            </div>

            <div className="md:col-span-2 space-y-3">
              <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#FF3030]/85">
                INDEX
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="/events" className="hover-nav-link text-[#A5A0A3]">
                    Events
                  </Link>
                </li>
                <li>
                  <Link href="/schedule" className="hover-nav-link text-[#A5A0A3]">
                    Schedule
                  </Link>
                </li>
                <li>
                  <Link href="/#passes" className="hover-nav-link text-[#A5A0A3]">
                    Passes
                  </Link>
                </li>
                <li>
                  <Link href="/merch" className="hover-nav-link text-[#A5A0A3]">
                    Merch
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#FF3030]/85">
                PUNE CAMPUS
              </p>
              <p className="text-sm text-[#F5F0F0]/88 leading-relaxed">
                Newton School of Technology
                <br />
                Pune, Maharashtra, India
              </p>
              <p className="font-mono text-xs tracking-[0.12em] text-[#A5A0A3]">
                events@nstevents.in
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-10 flex flex-col gap-3 border-t border-[#40141B] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#A5A0A3]">
              © 2027 NST EVENTS • PUNE CAMPUS
            </p>
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#A5A0A3]/75">
              18.5204° N, 73.8567° E
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
