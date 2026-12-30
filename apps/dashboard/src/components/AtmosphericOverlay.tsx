"use client";

import { useEffect, useRef, type CSSProperties } from "react";

// Lightweight global Upside Down dust/spore particles (GPU transform-only)
const GLOBAL_DUST = [
  { left: "4%", bottom: "6%", size: 2, dur: "22s", delay: "-3s", rise: "-78vh", x: "32px", op: 0.36, ember: false },
  { left: "13%", bottom: "18%", size: 2.5, dur: "26s", delay: "-11s", rise: "-72vh", x: "24px", op: 0.42, ember: true },
  { left: "24%", bottom: "8%", size: 1.8, dur: "24s", delay: "-6s", rise: "-82vh", x: "-22px", op: 0.3, ember: false },
  { left: "36%", bottom: "14%", size: 2.2, dur: "28s", delay: "-15s", rise: "-74vh", x: "28px", op: 0.34, ember: false },
  { left: "48%", bottom: "4%", size: 2.6, dur: "21s", delay: "-8s", rise: "-85vh", x: "20px", op: 0.4, ember: true },
  { left: "61%", bottom: "12%", size: 2, dur: "25s", delay: "-13s", rise: "-76vh", x: "-26px", op: 0.32, ember: false },
  { left: "73%", bottom: "6%", size: 2.5, dur: "23s", delay: "-4s", rise: "-80vh", x: "30px", op: 0.44, ember: true },
  { left: "84%", bottom: "16%", size: 1.8, dur: "27s", delay: "-17s", rise: "-70vh", x: "-18px", op: 0.28, ember: false },
  { left: "93%", bottom: "10%", size: 2.4, dur: "20s", delay: "-9s", rise: "-78vh", x: "22px", op: 0.38, ember: true },
  // Extra subtle dust layer on desktop
  { left: "9%", bottom: "38%", size: 1.8, dur: "29s", delay: "-5s", rise: "-62vh", x: "20px", op: 0.26, ember: false, desktopOnly: true },
  { left: "29%", bottom: "42%", size: 2.2, dur: "24s", delay: "-14s", rise: "-60vh", x: "-24px", op: 0.3, ember: true, desktopOnly: true },
  { left: "54%", bottom: "36%", size: 1.8, dur: "30s", delay: "-7s", rise: "-64vh", x: "26px", op: 0.24, ember: false, desktopOnly: true },
  { left: "79%", bottom: "40%", size: 2.2, dur: "25s", delay: "-16s", rise: "-58vh", x: "-20px", op: 0.3, ember: true, desktopOnly: true },
];

const TRAIL_COUNT = 6;

export function AtmosphericOverlay() {
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const target = { x: -100, y: -100 };
    const points = Array.from({ length: TRAIL_COUNT }, () => ({ x: -100, y: -100 }));
    let active = false;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!active) {
        active = true;
        for (const p of points) {
          p.x = target.x;
          p.y = target.y;
        }
      }
    };

    const onLeave = () => {
      active = false;
      dotRefs.current.forEach((el) => {
        if (el) el.style.opacity = "0";
      });
    };

    const tick = () => {
      if (active) {
        points[0].x += (target.x - points[0].x) * 0.35;
        points[0].y += (target.y - points[0].y) * 0.35;

        for (let i = 1; i < TRAIL_COUNT; i++) {
          points[i].x += (points[i - 1].x - points[i].x) * 0.32;
          points[i].y += (points[i - 1].y - points[i].y) * 0.32;
        }

        for (let i = 0; i < TRAIL_COUNT; i++) {
          const el = dotRefs.current[i];
          if (!el) continue;
          const size = Math.max(2, 6 - i * 0.7);
          const alpha = (1 - i / TRAIL_COUNT) * 0.55;
          el.style.transform = `translate3d(${(points[i].x - size / 2).toFixed(1)}px, ${(points[i].y - size / 2).toFixed(1)}px, 0)`;
          el.style.opacity = alpha.toFixed(3);
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* 35mm film grain */}
      <div className="film-grain-overlay" aria-hidden="true" />

      {/* Subtle Upside Down ambient red lighting, faint fog & rare lightning sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
      >
        <div
          className="animate-red-aura absolute -left-[10%] top-[24%] h-[460px] w-[540px] rounded-full blur-[140px]"
          style={{
            background:
              "radial-gradient(circle, rgba(178, 7, 16, 0.24) 0%, rgba(33, 11, 19, 0.2) 55%, transparent 80%)",
          }}
        />
        <div
          className="animate-red-aura absolute -right-[8%] bottom-[12%] h-[420px] w-[500px] rounded-full blur-[140px]"
          style={{
            animationDelay: "-9s",
            background:
              "radial-gradient(circle, rgba(229, 9, 20, 0.16) 0%, rgba(33, 11, 19, 0.18) 58%, transparent 82%)",
          }}
        />

        {/* Occasional distant lightning-inspired ambient flash (very sparing) */}
        <div
          className="animate-ambient-flash absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% 10%, rgba(255, 48, 48, 0.55) 0%, rgba(178, 7, 16, 0.22) 45%, transparent 75%)",
          }}
        />

        {/* Subtle Upside Down floating dust & ash particles */}
        {GLOBAL_DUST.map((p, idx) => (
          <span
            key={idx}
            className={`animate-fire-ember absolute rounded-full ${
              p.desktopOnly ? "hidden md:block" : "block"
            }`}
            style={
              {
                left: p.left,
                bottom: p.bottom,
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: p.ember ? "#FF3030" : "rgba(245, 240, 240, 0.65)",
                boxShadow: p.ember
                  ? "0 0 8px rgba(229, 9, 20, 0.72)"
                  : "0 0 4px rgba(245, 240, 240, 0.28)",
                filter: "blur(0.4px)",
                "--ember-dur": p.dur,
                "--ember-delay": p.delay,
                "--ember-rise": p.rise,
                "--ember-sway-1": p.x,
                "--ember-sway-2": `-${Math.round(parseInt(p.x, 10) * 0.45)}px`,
                "--ember-end-x": p.x,
                "--ember-op": `${p.op}`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Subtle glowing red cursor trail (desktop fine pointer only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[90] hidden md:block overflow-hidden"
      >
        {Array.from({ length: TRAIL_COUNT }).map((_, i) => {
          const size = Math.max(2, 6 - i * 0.7);
          return (
            <span
              key={i}
              ref={(el) => {
                dotRefs.current[i] = el;
              }}
              className="fixed top-0 left-0 rounded-full opacity-0 will-change-transform"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                backgroundColor: i === 0 ? "#FF3030" : "#E50914",
                boxShadow:
                  i === 0
                    ? "0 0 12px rgba(255, 48, 48, 0.95), 0 0 22px rgba(229, 9, 20, 0.6)"
                    : "0 0 8px rgba(229, 9, 20, 0.65)",
              }}
            />
          );
        })}
      </div>
    </>
  );
}
