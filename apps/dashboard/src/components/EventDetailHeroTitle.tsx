"use client";

import { useEffect, useRef } from "react";

interface EventDetailHeroTitleProps {
  title: string;
  tagline: string;
}

export function EventDetailHeroTitle({
  title,
  tagline,
}: EventDetailHeroTitleProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;

    const update = () => {
      const y = window.scrollY;
      const progress = Math.min(1, Math.max(0, y / 420));
      const ty = progress * 34;
      const opacity = Math.max(0.2, 1 - progress * 0.85);
      el.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
      el.style.opacity = opacity.toFixed(3);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={ref} className="will-change-[transform,opacity]">
      <h1 className="st-heading-glow mt-5 max-w-4xl text-4xl sm:text-5xl lg:text-[4.25rem] font-extrabold leading-[1.04] text-[#F5F0F0]">
        {title}
      </h1>

      <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#A5A0A3]">
        {tagline}
      </p>
    </div>
  );
}
