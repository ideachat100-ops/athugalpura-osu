"use client";

import React, { useEffect, useState } from "react";
import { getAssetPath } from "@/lib/basePath";
import { useLanguage } from "@/context/LanguageContext";

const STORAGE_KEY = "athugalpura_intro_seen";

export default function InitialLoader() {
  const [phase, setPhase] = useState<"visible" | "fading" | "hidden">("visible");
  const { lang } = useLanguage();

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") {
        document.documentElement.dataset.loader = "done";
        setPhase("hidden");
        return;
      }
    } catch {
      // Ignore storage access errors in restricted modes
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const fadeTimer = window.setTimeout(() => {
      setPhase("fading");
    }, 3300);

    const doneTimer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Ignore storage access errors
      }
      document.documentElement.dataset.loader = "done";
      document.body.style.overflow = previousOverflow;
      setPhase("hidden");
    }, 4000);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (phase === "hidden") {
    return null;
  }

  return (
    <div
      id="initial-loader"
      role="status"
      aria-label="Loading Athugalpura Osu"
      className={`fixed inset-0 z-[100] bg-[#0B0907] flex flex-col items-center justify-center px-6 transition-opacity duration-700 ease-out ${
        phase === "fading" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Subtle radial heritage backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(88,28,36,0.28)_0%,rgba(11,9,7,0.95)_65%)] pointer-events-none" />

      {/* Centerpiece Sacred Vajra & Rotating Aura Rings */}
      <div className="relative flex items-center justify-center w-64 h-64 sm:w-72 sm:h-72">
        {/* Pulsing Golden Halo */}
        <div className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(198,161,91,0.32)_0%,transparent_70%)] animate-loader-halo pointer-events-none" />

        {/* Outer Rotating Sacred Ring */}
        <div className="absolute inset-0 rounded-full border border-[#C6A15B]/20 border-t-[#C6A15B] border-r-[#E2C98F]/60 animate-loader-spin pointer-events-none" />

        {/* Inner Counter-Rotating Dotted Ring */}
        <div className="absolute inset-5 rounded-full border border-dashed border-[#C6A15B]/35 animate-loader-spin-reverse pointer-events-none" />

        {/* Corner Diamond Accents */}
        <span className="absolute -top-1 text-[#E2C98F] text-xs animate-pulse">✦</span>
        <span className="absolute -bottom-1 text-[#E2C98F] text-xs animate-pulse">✦</span>

        {/* Sacred Rotating Vajra Emblem */}
        <div className="relative z-10 w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center animate-vajra-rotate">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getAssetPath("/images/loader_vajra.png")}
            alt="වජ්‍රායුදය - Athugalpura Osu"
            className="w-full h-full object-contain drop-shadow-[0_0_28px_rgba(226,201,143,0.5)]"
          />
        </div>
      </div>

      {/* Brand Wordmark & Golden Progress Line */}
      <div className="relative z-10 mt-6 text-center space-y-2 animate-loader-text">
        {lang === "si" ? (
          <h2 className="font-abhaya font-extrabold text-3xl sm:text-4xl text-[#C6A15B] tracking-wide">
            ඇතුගල්පුර ඔසු
          </h2>
        ) : (
          <h2 className="font-cinzel font-extrabold text-2xl sm:text-3xl text-[#C6A15B] tracking-[0.22em] uppercase">
            ATHUGALPURA OSU
          </h2>
        )}
        <p className="font-cinzel text-[11px] sm:text-xs tracking-[0.35em] text-[#E2C98F]/85 uppercase">
          {lang === "si" ? "හෙළ වෙදකම හා මන්ත්‍ර ශාස්ත්‍රය" : "HELA WEDAKAMA & MANTHRA SHASTHRAYA"}
        </p>

        {/* Golden Progress Track */}
        <div className="pt-4 flex justify-center">
          <div className="w-44 h-[2px] bg-[#C6A15B]/20 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#A57F3A] via-[#E2C98F] to-[#C6A15B] animate-loader-progress" />
          </div>
        </div>
      </div>
    </div>
  );
}
