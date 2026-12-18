"use client";

import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";
import { useLanguage } from "@/context/LanguageContext";

const benefitsSi = [
  "දියුණූව ඇතිවේ.",
  "ආකර්ෂණය ඇතිවේ.",
  "ව්‍යාපාර දියුණූවට හේතු වේ.",
  "සමාජයේ කැපී පෙනීමට හේතුවේ.",
  "තරග විභාග වලින් ජය අත්පත් වීමට.",
  "මෙය අත දරන්නෙකු රාජ උදහසට ලක් නොවේ.",
  "ආධ්‍යාත්මික බලය අත දරන්නෙකු බවට පත් වේ.",
  "අමනුෂ්‍ය උපද්‍රාවන් දුරු වේ.",
  "රාජ වශියට ලක්වේ.",
];

const benefitsEn = [
  "Promotes steady personal prosperity and success.",
  "Cultivates natural charisma and positive attraction.",
  "Supports business growth, fortune, and enterprise success.",
  "Enhances recognition, respect, and prominence in society.",
  "Brings clarity and triumph in competitive examinations.",
  "Protects the bearer from the displeasure of rulers and authorities.",
  "Awakens and strengthens inner spiritual energy.",
  "Dispels non-human afflictions and unseen negative influences.",
  "Bestows royal favor and commanding goodwill (Raja Washee).",
];

export default function FeaturedProduct() {
  const { lang } = useLanguage();
  const benefits = lang === "si" ? benefitsSi : benefitsEn;

  return (
    <section className="bg-[#F5EBD8] text-[#211D19] pt-16 lg:pt-24 pb-8 lg:pb-12" id="featured">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Radiant Golden Vajrayudaya in Arch Frame */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#C6A15B]/40 max-w-[500px] w-full aspect-[4/5] bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getAssetPath("/images/figma/vajra_featured.png")}
                alt={lang === "si" ? "වජ්‍රායුදය" : "Wadruyudaya"}
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/20 pointer-events-none" />
            </div>
          </div>

          {/* Right Column: Product Info & Actions */}
          <div className="lg:col-span-6 space-y-6">
            {/* Top Category Tag */}
            <div className="flex items-center gap-2 text-[#70513A] font-semibold">
              <span className="font-cinzel text-xs tracking-[0.2em] uppercase">
                {lang === "si" ? "විශේෂිත නිෂ්පාදනය" : "FEATURED PRODUCT"}
              </span>
            </div>

            {/* Main Title */}
            <div>
              {lang === "si" ? (
                <h2 className="font-abhaya font-extrabold text-5xl sm:text-6xl text-[#581C24] leading-tight">
                  වජ්‍රායුදය
                </h2>
              ) : (
                <h2 className="font-cinzel font-bold text-4xl sm:text-5xl text-[#581C24] tracking-wider uppercase leading-tight">
                  WADRUYUDAYA
                </h2>
              )}
            </div>

            {/* Lotus divider */}
            <div className="flex items-center gap-4">
              <span className="text-[#C6A15B] text-base">✦</span>
              <div className="h-[1px] w-32 bg-gradient-to-r from-[#C6A15B] to-transparent" />
            </div>

            {/* Description Paragraph */}
            <p
              className={`${
                lang === "si" ? "font-yaldevi" : "font-playfair"
              } text-base sm:text-[17px] text-[#70513A] leading-relaxed max-w-xl`}
            >
              {lang === "si"
                ? "පුරාණ ඉන්දියානු සහ හෙළ සම්ප්‍රදායන්හි ගෞරවයට පාත්‍ර වූ අසමසම ශක්තියේ සංකේතයක්; දියමන්තියක දැඩි බවත්, අකුණක වේගවත් බවත් කැටි කරගත් අපරාජිත බලයේ ප්‍රතිමූර්තියකි."
                : "A supreme symbol of invincible strength revered across ancient Indian and Hela traditions — uniting the unbreakable firmness of a diamond with the swift force of a thunderbolt."}
            </p>

            {/* 9 Sacred Bullet Points */}
            <ul
              className={`space-y-3 ${
                lang === "si" ? "font-yaldevi" : "font-playfair"
              } text-sm sm:text-base text-[#211D19]/90 max-w-xl`}
            >
              {benefits.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-[#C6A15B] text-sm mt-0.5">✦</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap gap-4 items-center">
              <Link
                href="/products"
                className={`inline-flex items-center justify-center bg-[#C6A15B] hover:bg-[#E2C98F] text-[#211D19] ${
                  lang === "si" ? "font-yaldevi font-bold text-sm" : "font-cinzel font-bold text-xs tracking-wider uppercase"
                } px-7 py-3 rounded border border-[#E2C98F] transition-all duration-200 shadow`}
              >
                {lang === "si" ? "දැන් ඇණවුම් කරන්න" : "Order Now"}
              </Link>
              <a
                href={`https://wa.me/94768986981?text=${encodeURIComponent(
                  lang === "si"
                    ? "හෙලෝ ඇතුගල්පුර ඔසු! මට වජ්‍රායුධය පිළිබඳ විමසීමට අවශ්‍යයි."
                    : "Hello Athugalpura Osu! I would like to inquire about Wadruyudaya via WhatsApp."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center bg-[#183A27] hover:bg-[#122B1E] text-white ${
                  lang === "si" ? "font-yaldevi font-bold text-sm" : "font-cinzel font-bold text-xs tracking-wider uppercase"
                } px-7 py-3 rounded border border-[#183A27] transition-all duration-200 shadow`}
              >
                {lang === "si" ? "WhatsApp ඇණවුම" : "WhatsApp Order"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
