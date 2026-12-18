"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";
import { useLanguage } from "@/context/LanguageContext";

export function KandyanBorderBand() {
  return (
    <div className="w-full bg-[#181411] border-y border-[#C6A15B]/50 py-3 overflow-hidden flex items-center justify-center">
      <div className="flex items-center gap-3 text-[#C6A15B] text-xs font-mono select-none tracking-widest opacity-80 whitespace-nowrap">
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} className="inline-flex items-center gap-3">
            <span>◇</span>
            <span>•</span>
            <span>◈</span>
            <span>•</span>
          </span>
        ))}
      </div>
    </div>
  );
}

const heroSlides = [
  {
    image: "/images/hero_hela_wedakama.jpg",
    titleSi: "හෙළ වෙද පරපුර",
    titleEn: "Ancient Hela Wedakama Lineage",
  },
  {
    image: "/images/kandyan_dancer_ritual.jpg",
    titleSi: "මන්ත්‍ර ශාස්ත්‍රය",
    titleEn: "Sacred Kandyan Ritual Arts",
  },
  {
    image: "/images/herbal_ingredients_bags.jpg",
    titleSi: "ස්වභාවික ඖෂධ",
    titleEn: "Pure Indigenous Herbs",
  },
];

export default function Hero() {
  const { lang } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);

  // Auto rotate background every 6.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative bg-[#211D19] overflow-hidden min-h-[calc(100vh-80px)] lg:min-h-[94vh] flex flex-col justify-between">
      {/* Dynamic Background Slides with Deep Heritage Vignette */}
      <div className="absolute inset-0 z-0">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === activeSlide ? "opacity-35" : "opacity-0"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getAssetPath(slide.image)}
              alt={lang === "si" ? slide.titleSi : slide.titleEn}
              className="w-full h-full object-cover object-center filter contrast-110 brightness-95 scale-105 transition-transform duration-10000"
            />
          </div>
        ))}

        {/* Multi-layered Vignettes to eliminate any text ghosting and guarantee crisp readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#211D19] via-[#211D19]/85 to-[#211D19]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#211D19] via-transparent to-[#211D19]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(198,161,91,0.08),transparent_70%)]" />
      </div>

      {/* Main Content Area - Generously Extended Downwards */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-16 pt-16 pb-28 lg:pt-24 lg:pb-36 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center w-full">
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Top Category Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C6A15B]/10 border border-[#C6A15B]/30 text-[#C6A15B]">
              <span className="text-sm">✦</span>
              <span className="font-cinzel font-bold text-[12px] sm:text-[13px] tracking-[0.2em] uppercase">
                {lang === "si"
                  ? "හෙළ වෙදකම · මන්ත්‍ර ශාස්ත්‍රය"
                  : "HELA WEDAKAMA · MANTHRA SHASTHRAYA"}
              </span>
            </div>

            {/* Main Heading */}
            {lang === "si" ? (
              <h1 className="font-abhaya font-extrabold text-4xl sm:text-6xl lg:text-[70px] text-[#F5EBD8] leading-[1.12] tracking-tight">
                හෙළ වෙදකමේ අභිමානය, <br />
                <span className="text-[#E2C98F]">පරම්පරාවෙන් පරම්පරාවට</span>
              </h1>
            ) : (
              <h1 className="font-cinzel font-bold text-3xl sm:text-5xl lg:text-[58px] text-[#F5EBD8] leading-[1.16] tracking-tight">
                The Pride of Hela Wedakama, <br />
                <span className="text-[#E2C98F]">From Generation to Generation</span>
              </h1>
            )}

            {/* Subtitle */}
            <p className="font-playfair text-[#E2C98F] text-lg sm:text-2xl font-normal italic leading-snug">
              {lang === "si"
                ? "පෙර රජ දවසේ සිට සුරැකි හෙළ වෙදකම සහ ගුප්ත ශාස්ත්‍රීය උරුමය."
                : "Preserving the dignity of traditional Sri Lankan healing and Kandyan sacred wisdom."}
            </p>

            {/* Lotus divider */}
            <div className="flex items-center gap-4 py-1">
              <span className="text-[#C6A15B] text-lg">✦</span>
              <div className="h-[1px] w-36 bg-gradient-to-r from-[#C6A15B] to-transparent" />
            </div>

            {/* Body */}
            <p
              className={`${
                lang === "si" ? "font-yaldevi text-base sm:text-[18px]" : "font-playfair text-base sm:text-[17px]"
              } text-[#F5EBD8]/90 leading-relaxed max-w-xl`}
            >
              {lang === "si"
                ? "පෙර රජ දවසේ සිට පරම්පරා ගණනාවක් ආරක්ෂා වී ආ හෙළ වෙදකම, ඖෂධීය දැනුම සහ මන්ත්‍ර ශාස්ත්‍රය ඔබ වෙත ගෙන එන්නෙමු."
                : "Athugalpura Osu preserves traditional Sri Lankan medicine, ancestral herbal heritage, and sacred Manthra Shasthraya with the dignity of the Kandyan royal era."}
            </p>

            {/* CTAs */}
            <div className="pt-4 flex flex-wrap gap-4 items-center">
              <Link
                href="/products"
                className={`inline-flex items-center justify-center bg-[#C6A15B] hover:bg-[#E2C98F] text-[#211D19] ${
                  lang === "si" ? "font-yaldevi font-bold text-base" : "font-cinzel font-bold text-xs tracking-wider uppercase"
                } px-8 py-4 rounded-sm border border-[#E2C98F] transition-all duration-200 shadow-xl transform hover:-translate-y-0.5`}
              >
                {lang === "si" ? "අපගේ නිෂ්පාදන බලන්න" : "Explore Products"}
              </Link>
              <Link
                href="/contact"
                className={`inline-flex items-center justify-center bg-[#581C24]/40 hover:bg-[#581C24] text-[#F5EBD8] ${
                  lang === "si" ? "font-yaldevi font-medium text-base" : "font-cinzel font-semibold text-xs tracking-wider uppercase"
                } px-8 py-4 rounded-sm border border-[#C6A15B]/60 transition-all duration-200 backdrop-blur-sm`}
              >
                {lang === "si" ? "අප හා සම්බන්ධ වන්න" : "Contact Us"}
              </Link>
            </div>

            {/* Background Image Switcher Indicators */}
            <div className="pt-6 flex items-center gap-3">
              <span className="font-cinzel text-[11px] text-[#C6A15B] tracking-widest uppercase">
                {lang === "si" ? "උරුම ගැලරිය:" : "HERITAGE GALLERY:"}
              </span>
              <div className="flex items-center gap-2">
                {heroSlides.map((slide, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveSlide(i)}
                    className={`h-2 transition-all duration-300 rounded-full ${
                      i === activeSlide
                        ? "w-8 bg-[#C6A15B]"
                        : "w-2 bg-[#C6A15B]/30 hover:bg-[#C6A15B]/60"
                    }`}
                    title={lang === "si" ? slide.titleSi : slide.titleEn}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Majestic Royal Elephant Logo (hidden on mobile view) */}
          <div className="hidden lg:flex lg:col-span-5 flex-col items-center justify-center relative">
            <div className="relative group p-4 flex flex-col items-center">
              {/* Soft gold halo glow behind elephant */}
              <div className="absolute inset-0 bg-[#C6A15B]/15 rounded-full blur-3xl -z-10 group-hover:bg-[#C6A15B]/25 transition-all duration-700" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getAssetPath("/images/figma/logo_elephant.png")}
                alt="ඇතුගල්පුර ඔසු - Athugalpura Osu Royal Elephant"
                className="w-full max-w-[420px] lg:max-w-[500px] h-auto object-contain filter drop-shadow-[0_25px_50px_rgba(0,0,0,0.85)] transform transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Kandyan Geometric Border Band at Bottom */}
      <KandyanBorderBand />
    </section>
  );
}
