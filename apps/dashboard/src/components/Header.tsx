"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useRegistration } from "./RegistrationContext";

const NAV_LINKS = [
  { href: "/events", label: "EVENTS" },
  { href: "/schedule", label: "SCHEDULE" },
  { href: "/#passes", label: "PASSES" },
  { href: "/#faq", label: "FAQ" },
];

function NstLogoBadge() {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span
        aria-label="Newton School of Technology"
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E50914]/45 bg-[#111014] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(245,240,240,0.12),0_0_16px_rgba(229,9,20,0.34)] transition-shadow duration-300 group-hover:shadow-[inset_0_1px_0_rgba(255,224,220,0.2),0_0_24px_rgba(255,48,48,0.58)]"
      >
        <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
          <path
            d="M7 24V8h3.4l8.2 10.6V8H22v16h-3.2L10.4 13.1V24H7Z"
            fill="#F5F0F0"
          />
          <circle cx="24.5" cy="9.5" r="2.6" fill="#FF3030" />
        </svg>
      </span>
    );
  }

  return (
    <img
      src="/nst-logo.png"
      alt="Newton School of Technology"
      width={32}
      height={32}
      onError={() => setImgFailed(true)}
      className="h-8 w-8 shrink-0 rounded-lg object-contain border border-[#40141B] bg-[#111014]/80 backdrop-blur-md p-0.5 shadow-[0_0_14px_rgba(229,9,20,0.28)]"
    />
  );
}

export function Header() {
  const pathname = usePathname();
  const { openRegistration } = useRegistration();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "bg-[#080808]/80 backdrop-blur-2xl border-b border-[#40141B] shadow-[inset_0_-1px_0_rgba(229,9,20,0.16),0_12px_40px_rgba(0,0,0,0.72)]"
            : "bg-[#080808]/35 backdrop-blur-md border-b border-[#40141B]/30"
        }`}
      >
        {/* Top storm-cloud mist gradient blending seamlessly into hero (fades out when solid scrolled) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-24 overflow-hidden transition-opacity duration-500 ${
            scrolled ? "opacity-0" : "opacity-100"
          }`}
          style={{
            background:
              "linear-gradient(to bottom, rgba(8,8,8,0.92) 0%, rgba(33,11,19,0.36) 55%, transparent 100%)",
          }}
        >
          {/* Drifting storm-cloud wisps across very top edge */}
          <div
            className="animate-nav-cloud-a absolute -left-[12%] -top-4 h-20 w-[56vw] rounded-full blur-2xl opacity-55"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(33, 11, 19, 0.9) 0%, rgba(17, 16, 20, 0.45) 55%, transparent 80%)",
            }}
          />
          <div
            className="animate-nav-cloud-b absolute -right-[10%] -top-3 h-18 w-[50vw] rounded-full blur-2xl opacity-50"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(64, 20, 27, 0.8) 0%, rgba(8, 8, 8, 0.4) 58%, transparent 82%)",
            }}
          />
          {/* Ultra-faint crackling crimson bottom mist edge pulsing with distant lightning */}
          <div
            className="animate-nav-lightning-edge absolute inset-x-[12%] bottom-6 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(229, 9, 20, 0.55) 36%, rgba(255, 48, 48, 0.72) 50%, rgba(229, 9, 20, 0.55) 64%, transparent 100%)",
              boxShadow: "0 0 18px rgba(229, 9, 20, 0.55)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto flex h-16 sm:h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Left NST Logo + Illuminated Wordmark */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 shrink-0 whitespace-nowrap"
            aria-label="NST Events Home"
          >
            <NstLogoBadge />
            <span
              className="font-display text-[13px] sm:text-[14px] font-bold tracking-[0.2em] uppercase text-[#F5F0F0] transition-all duration-300 group-hover:text-[#FFFFFF]"
              style={{
                textShadow:
                  "0 0 12px rgba(229, 9, 20, 0.55), 0 0 24px rgba(178, 7, 16, 0.32)",
              }}
            >
              NST <span className="text-[#FF3030]">EVENTS</span>
            </span>
          </Link>

          {/* Centered Tracked Mono Navigation with Active Red Underline & Glow */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-9"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/events"
                  ? pathname === "/events" || pathname.startsWith("/events/")
                  : link.href === "/schedule"
                  ? pathname === "/schedule"
                  : false;

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative py-1 font-mono text-[11px] tracking-[0.24em] uppercase transition-all duration-250 ${
                    isActive
                      ? "text-[#F5F0F0] [text-shadow:0_0_12px_rgba(255,48,48,0.68)]"
                      : "text-[#A5A0A3] hover:text-[#F5F0F0] hover:[text-shadow:0_0_12px_rgba(255,48,48,0.45)]"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 -bottom-1 h-[1.5px] rounded-full bg-gradient-to-r from-[#B20710] via-[#FF3030] to-[#B20710] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "scale-x-100 opacity-100 shadow-[0_0_10px_rgba(255,48,48,0.85)]"
                        : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-70"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right Minimal Register Button with Lightning-Glint Hover Sweep */}
          <div className="hidden md:flex items-center shrink-0">
            <button
              type="button"
              onClick={() => openRegistration()}
              className="btn-nav-glint relative overflow-hidden rounded-full border border-[#40141B] px-5 py-2 font-mono text-[11px] font-medium tracking-[0.22em] uppercase text-[#F5F0F0] cursor-pointer"
            >
              <span className="relative z-10">REGISTER</span>
            </button>
          </div>

          {/* Mobile Menu Toggle (min 44x44px) */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-fullscreen-drawer"
            className="md:hidden inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#40141B]/70 bg-[#111014]/70 text-[#F5F0F0] cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Full-Screen Dark Slide Drawer (< 768px) */}
      <div
        id="mobile-fullscreen-drawer"
        aria-hidden={!drawerOpen}
        className={`md:hidden fixed inset-0 z-[70] flex flex-col bg-[#080808]/95 backdrop-blur-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          drawerOpen
            ? "translate-x-0 pointer-events-auto"
            : "translate-x-full pointer-events-none"
        }`}
      >
        <div className="flex h-20 items-center justify-between px-6 border-b border-[#40141B]">
          <span className="flex items-center gap-2.5">
            <NstLogoBadge />
            <span
              className="font-display text-[14px] font-bold tracking-[0.2em] uppercase text-[#F5F0F0]"
              style={{ textShadow: "0 0 12px rgba(229, 9, 20, 0.5)" }}
            >
              NST <span className="text-[#FF3030]">EVENTS</span>
            </span>
          </span>

          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close menu"
            className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#40141B] bg-[#111014] text-[#F5F0F0] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="flex flex-1 flex-col justify-center px-6 space-y-3"
        >
          {[...NAV_LINKS, { href: "/merch", label: "MERCH" }].map((link, idx) => {
            const isActive =
              link.href === "/events"
                ? pathname === "/events" || pathname.startsWith("/events/")
                : pathname === link.href;

            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setDrawerOpen(false)}
                className={`glass-panel flex items-baseline gap-4 rounded-2xl px-6 py-5 transition-colors ${
                  isActive
                    ? "border-[#E50914] bg-[#210B13]/70 text-[#F5F0F0] shadow-[0_0_24px_rgba(229,9,20,0.22)]"
                    : "text-[#F5F0F0]"
                }`}
              >
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#FF3030]">
                  0{idx + 1}
                </span>
                <span className="font-display text-xl font-semibold tracking-[0.06em]">
                  {link.label.charAt(0) + link.label.slice(1).toLowerCase()}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="p-6 border-t border-[#40141B]">
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              openRegistration();
            }}
            className="btn-crimson-solid w-full min-h-[52px] rounded-full font-mono text-xs font-semibold tracking-[0.22em] uppercase cursor-pointer"
          >
            <span className="relative z-10">REGISTER</span>
          </button>
          <p className="mt-4 text-center font-mono text-[10px] tracking-[0.2em] uppercase text-[#A5A0A3]">
            NEWTON SCHOOL OF TECHNOLOGY • PUNE
          </p>
        </div>
      </div>
    </>
  );
}
