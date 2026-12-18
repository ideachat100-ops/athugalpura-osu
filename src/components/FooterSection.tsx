"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";
import { useLanguage } from "@/context/LanguageContext";

// Kandyan Ornamental Border Band matching Figma
function KandyanBorderBand() {
  return (
    <div className="w-full h-3 bg-gradient-to-r from-[#3B0A11] via-[#581C24] to-[#3B0A11] flex items-center justify-around overflow-hidden border-t border-b border-[#C6A15B]/40">
      {Array.from({ length: 48 }).map((_, i) => (
        <span
          key={i}
          className="w-1.5 h-1.5 rotate-45 bg-[#C6A15B] opacity-80 shrink-0 mx-1"
        />
      ))}
    </div>
  );
}

export default function FooterSection() {
  const { lang } = useLanguage();

  const quickLinks =
    lang === "si"
      ? [
          { name: "මුල් පිටුව", href: "/" },
          { name: "අප ගැන", href: "/about" },
          { name: "සේවා", href: "/services" },
          { name: "නිෂ්පාදන", href: "/products" },
          { name: "ඡායාරූප", href: "/photos" },
          { name: "අමතන්න", href: "/contact" },
        ]
      : [
          { name: "Home", href: "/" },
          { name: "About Us", href: "/about" },
          { name: "Services", href: "/services" },
          { name: "Products", href: "/products" },
          { name: "Photos", href: "/photos" },
          { name: "Contact", href: "/contact" },
        ];

  const footerServices =
    lang === "si"
      ? [
          "හෙළ වෙදකම් උපදේශන",
          "ඖෂධීය සත්කාර සේවා",
          "මන්ත්‍ර ශාස්ත්‍ර සේවා",
          "දේශීය සුවතා ප්‍රතිකාර",
          "පෞද්ගලික උපදේශන සේවා",
        ]
      : [
          "Hela Wedakama Consultation",
          "Herbal Treatment",
          "Manthra Shasthraya",
          "Indigenous Wellness",
          "Personalised Consultation",
        ];

  return (
    <footer className="relative w-full bg-[#211D19] text-[#F5EBD8]">
      {/* Decorative Top Band */}
      <KandyanBorderBand />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand Col (2 cols wide on desktop) */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 relative shrink-0">
                <Image
                  src={getAssetPath("/images/figma/logo_elephant.png")}
                  alt="Athugalpura Osu Crest"
                  fill
                  className="object-contain group-hover:scale-105 transition-transform"
                />
              </div>
              <div>
                <h3
                  className={`${
                    lang === "si"
                      ? "font-abhaya text-2xl sm:text-3xl font-extrabold"
                      : "font-cinzel text-lg sm:text-xl font-bold tracking-wider"
                  } text-[#C6A15B] leading-none`}
                >
                  {lang === "si" ? "ඇතුගල්පුර ඔසු" : "ATHUGALPURA OSU"}
                </h3>
                <p className="font-cinzel text-[10px] tracking-[0.22em] text-[#F5EBD8]/80 mt-1">
                  {lang === "si" ? "හෙළ වෙදකම හා මන්ත්‍ර ශාස්ත්‍රය" : "HELA WEDAKAMA & MANTHRA SHASTHRAYA"}
                </p>
              </div>
            </Link>

            <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm text-[#F5EBD8]/80 leading-relaxed max-w-sm`}>
              {lang === "si"
                ? "පරම්පරා ගණනාවක් පුරා හෙළ වෙදකම, ඖෂධීය උරුමය සහ මන්ත්‍ර ශාස්ත්‍රය ආරක්ෂා කරමින් ඉදිරියට ගෙන යන සාම්ප්‍රදායික ශ්‍රී ලාංකික ආයතනය."
                : "A traditional Sri Lankan institution preserving Hela Wedakama, herbal heritage and Manthra Shasthraya across generations."}
            </p>

            {/* Social Icons (FB, IG, YT, WA) */}
            <div className="flex items-center gap-3 pt-2">
              {["FB", "IG", "YT", "WA"].map((item) => (
                <a
                  key={item}
                  href={item === "WA" ? "https://wa.me/94768986981" : "#"}
                  target={item === "WA" ? "_blank" : undefined}
                  rel={item === "WA" ? "noopener noreferrer" : undefined}
                  className="w-8 h-8 rounded-full border border-[#C6A15B] flex items-center justify-center font-cinzel text-[11px] font-bold text-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#211D19] transition-colors duration-200"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-cinzel text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B] mb-4">
              {lang === "si" ? "ක්ෂණික සබැඳි" : "QUICK LINKS"}
            </h4>
            <ul className={`space-y-2.5 ${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm text-[#F5EBD8]/85`}>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#C6A15B] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-cinzel text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B] mb-4">
              {lang === "si" ? "සේවාවන්" : "SERVICES"}
            </h4>
            <ul className={`space-y-2.5 ${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm text-[#F5EBD8]/85`}>
              {footerServices.map((service) => (
                <li key={service}>
                  <Link href="/services" className="hover:text-[#C6A15B] transition-colors">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-cinzel text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B] mb-4">
              {lang === "si" ? "සම්බන්ධ වන්න" : "CONTACT"}
            </h4>
            <div className={`space-y-2.5 ${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm text-[#F5EBD8]/85`}>
              <p>
                {lang === "si" ? "දුරකථන:" : "Tel:"}{" "}
                <a href="tel:+94768986981" className="hover:text-[#C6A15B] transition-colors">
                  076 898 6981
                </a>
              </p>
              <p>
                WhatsApp:{" "}
                <a
                  href="https://wa.me/94768986981"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C6A15B] transition-colors"
                >
                  +94 76 898 6981
                </a>
              </p>
              <p>
                <a
                  href="mailto:info@athugalpuraosu.lk"
                  className="hover:text-[#C6A15B] transition-colors"
                >
                  info@athugalpuraosu.lk
                </a>
              </p>
              <p className="text-xs text-[#F5EBD8]/70 pt-1">
                {lang === "si"
                  ? "G92H+MCX, මරළුවාව, කුරුණෑගල 60000, ශ්‍රී ලංකාව"
                  : "G92H+MCX, Maraluwawa, Kurunegala 60000, Sri Lanka"}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Sub-bar */}
        <div className={`mt-12 pt-8 border-t border-[#C6A15B]/20 flex flex-col md:flex-row items-center justify-between gap-4 text-xs ${lang === "si" ? "font-yaldevi" : "font-playfair"} text-[#F5EBD8]/60`}>
          <p>
            {lang === "si"
              ? "© 2026 ඇතුගල්පුර ඔසු (Athugalpura Osu). සියලුම හිමිකම් ඇවිරිණි."
              : "© 2026 Athugalpura Osu. All rights reserved."}
          </p>
          <p className="italic">
            {lang === "si"
              ? "සාම්ප්‍රදායික නිෂ්පාදන වෘත්තීය වෛද්‍ය උපදෙස් සඳහා ආදේශකයක් නොවේ."
              : "Traditional products are not a substitute for professional medical advice."}
          </p>
        </div>
      </div>
    </footer>
  );
}
