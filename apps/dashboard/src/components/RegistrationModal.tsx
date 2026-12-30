"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, X } from "lucide-react";
import { CAMPUS_EVENTS } from "@/lib/events";
import { useRegistration } from "./RegistrationContext";

export function RegistrationModal() {
  const { isOpen, selection, closeRegistration } = useRegistration();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [studentId, setStudentId] = useState("");
  const [track, setTrack] = useState(selection.label);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTrack(selection.label);
      setSubmittedRef(null);
      const timer = window.setTimeout(() => nameInputRef.current?.focus(), 60);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, selection.label]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRegistration();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeRegistration]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 8999);
    setSubmittedRef(`NST-PNQ-27-${randomCode}`);
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-[#060606]/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="registration-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeRegistration();
      }}
    >
      <div className="relative w-full max-w-lg rounded-3xl glass-card text-[#F5F0F0] overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.85),0_0_48px_rgba(229,9,20,0.22)]">
        <div
          className="h-[2px] w-full"
          style={{
            background:
              "linear-gradient(90deg, #B20710 0%, #E50914 35%, #FF3030 50%, #E50914 65%, #B20710 100%)",
            boxShadow: "0 0 14px rgba(255, 48, 48, 0.8)",
          }}
          aria-hidden="true"
        />

        <button
          type="button"
          onClick={closeRegistration}
          aria-label="Close registration modal"
          className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#40141B] bg-[#080808]/80 text-[#F5F0F0] hover-square-btn cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="p-6 sm:p-8">
          <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#FF3030]">
            {selection.type === "pass"
              ? "SEASON PASS // CHECKOUT"
              : "NST EVENTS // REGISTRATION"}
          </p>
          <h2
            id="registration-modal-title"
            className="st-heading-glow mt-2 text-2xl sm:text-3xl font-bold text-[#F5F0F0]"
          >
            {submittedRef ? "Entry Logged" : "Reserve Your Spot"}
          </h2>

          {submittedRef ? (
            <div className="mt-6 space-y-5">
              <div className="rounded-2xl border border-[#E50914]/55 bg-[#210B13]/80 p-4 flex items-start gap-3 shadow-[0_0_24px_rgba(229,9,20,0.18)]">
                <CheckCircle2 className="h-5 w-5 text-[#FF3030] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF3030]">
                    CONFIRMATION // {submittedRef}
                  </p>
                  <p className="text-sm text-[#F5F0F0]/88 leading-relaxed">
                    Registration preview saved for{" "}
                    <span className="font-semibold text-[#F5F0F0]">{name}</span> ({track}).
                    Official campus dispatch confirmation is sent to{" "}
                    <span className="font-mono text-xs text-[#F5F0F0]">{email}</span>.
                  </p>
                </div>
              </div>
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#A5A0A3]">
                DEMO MODE — NO PAYMENT OR EXTERNAL DATA TRANSMITTED.
              </p>
              <button
                type="button"
                onClick={closeRegistration}
                className="btn-crimson-solid w-full min-h-[48px] rounded-full px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.2em] uppercase cursor-pointer"
              >
                <span className="relative z-10">DONE</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="reg-track"
                  className="block font-mono text-[11px] tracking-[0.18em] uppercase text-[#A5A0A3] mb-1.5"
                >
                  Program / Pass
                </label>
                <select
                  id="reg-track"
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                  className="w-full rounded-2xl border border-[#40141B] bg-[#080808] px-4 py-2.5 text-sm text-[#F5F0F0] focus:border-[#E50914]"
                >
                  <option value="NST Events 2027 — Pune Campus">
                    NST Events 2027 — General Registration
                  </option>
                  <option value="All-Access Pass (₹599)">
                    All-Access Pass — ₹599 (-25% OFF)
                  </option>
                  {CAMPUS_EVENTS.map((ev) => (
                    <option key={ev.slug} value={ev.title}>
                      {ev.title} ({ev.category})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="reg-name"
                  className="block font-mono text-[11px] tracking-[0.18em] uppercase text-[#A5A0A3] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  ref={nameInputRef}
                  id="reg-name"
                  required
                  type="text"
                  placeholder="Aarav Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-2xl border border-[#40141B] bg-[#080808] px-4 py-2.5 text-sm text-[#F5F0F0] placeholder:text-[#A5A0A3]/55 focus:border-[#E50914]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="reg-email"
                    className="block font-mono text-[11px] tracking-[0.18em] uppercase text-[#A5A0A3] mb-1.5"
                  >
                    Campus Email
                  </label>
                  <input
                    id="reg-email"
                    required
                    type="email"
                    placeholder="you@nst.edu.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-2xl border border-[#40141B] bg-[#080808] px-4 py-2.5 text-sm text-[#F5F0F0] placeholder:text-[#A5A0A3]/55 focus:border-[#E50914]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="reg-id"
                    className="block font-mono text-[11px] tracking-[0.18em] uppercase text-[#A5A0A3] mb-1.5"
                  >
                    Student ID
                  </label>
                  <input
                    id="reg-id"
                    required
                    type="text"
                    placeholder="NST-PNQ-2027"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    className="w-full rounded-2xl border border-[#40141B] bg-[#080808] px-4 py-2.5 text-sm font-mono text-[#F5F0F0] placeholder:text-[#A5A0A3]/55 focus:border-[#E50914]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn-crimson-solid mt-2 w-full min-h-[48px] rounded-full px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.2em] uppercase cursor-pointer"
              >
                <span className="relative z-10">CONFIRM REGISTRATION</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
