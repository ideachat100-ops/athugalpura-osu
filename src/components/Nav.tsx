"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Globe } from "lucide-react";
import { getAssetPath } from "@/lib/basePath";
import { useLanguage } from "@/context/LanguageContext";

const navItems = [
  { si: "මුල් පිටුව", en: "HOME", href: "/" },
  { si: "අප ගැන", en: "ABOUT", href: "/about" },
  { si: "සේවා", en: "SERVICES", href: "/services" },
  { si: "නිෂ්පාදන", en: "PRODUCTS", href: "/products" },
  { si: "ඡායාරූප", en: "PHOTOS", href: "/photos" },
  { si: "සම්බන්ධ වන්න", en: "CONTACT", href: "/contact" },
];

export default function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();

  return (
    <nav className="sticky top-0 z-50 bg-[#211D19] border-b border-[#C6A15B]/20 shadow-xl">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 h-[84px] flex items-center justify-between gap-4">
        {/* Logo Section — Always Bilingual */}
        <Link href="/" className="flex items-center gap-3.5 group shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getAssetPath("/images/figma/logo_elephant.png")}
            alt="ඇතුගල්පුර ඔසු - Athugalpura Osu"
            className="w-11 h-11 sm:w-12 sm:h-12 object-contain filter drop-shadow group-hover:scale-105 transition-transform"
          />
          <div className="flex flex-col leading-none">
            <span className="font-abhaya font-extrabold text-[24px] sm:text-[28px] text-[#C6A15B] tracking-tight">
              ඇතුගල්පුර ඔසු
            </span>
            <span className="font-cinzel text-[9px] sm:text-[10px] text-[#F5EBD8] tracking-[0.25em] font-normal uppercase mt-0.5">
              ATHUGALPURA OSU
            </span>
          </div>
        </Link>

        {/* Desktop Dual-Language Links — Always Bilingual */}
        <div className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.en}
                href={item.href}
                className="flex flex-col items-center group py-1 transition-colors relative"
              >
                <span
                  className={`font-yaldevi text-[13px] font-medium leading-tight ${
                    isActive
                      ? "text-[#C6A15B] font-semibold"
                      : "text-[#F5EBD8] group-hover:text-[#C6A15B]"
                  }`}
                >
                  {item.si}
                </span>
                <span
                  className={`font-cinzel text-[11px] tracking-widest ${
                    isActive
                      ? "text-[#E2C98F]"
                      : "text-[#C6A15B] group-hover:text-[#E2C98F]"
                  }`}
                >
                  {item.en}
                </span>
                {isActive && (
                  <span className="absolute -bottom-1 w-6 h-[2px] bg-[#C6A15B] rounded-full" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right Controls: Language Switcher + Mobile Menu */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* Language Switcher Pill */}
          <div
            role="group"
            aria-label="Select Language"
            className="inline-flex items-center bg-[#181411] border border-[#C6A15B]/50 rounded-full p-0.5 shadow-inner"
          >
            <Globe className="w-3.5 h-3.5 text-[#C6A15B] ml-2 mr-1 hidden sm:block" />
            <button
              type="button"
              onClick={() => setLang("si")}
              className={`px-2.5 py-1 rounded-full font-yaldevi text-[11px] sm:text-xs font-semibold transition-all cursor-pointer ${
                lang === "si"
                  ? "bg-[#C6A15B] text-[#211D19] shadow-sm"
                  : "text-[#F5EBD8]/75 hover:text-[#E2C98F]"
              }`}
            >
              සිංහල
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2.5 py-1 rounded-full font-cinzel text-[11px] sm:text-xs font-bold tracking-wider transition-all cursor-pointer ${
                lang === "en"
                  ? "bg-[#C6A15B] text-[#211D19] shadow-sm"
                  : "text-[#F5EBD8]/75 hover:text-[#E2C98F]"
              }`}
            >
              EN
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#C6A15B] hover:text-[#F5EBD8]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer — Always Bilingual */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#211D19] border-t border-[#C6A15B]/30 px-6 py-4 space-y-3">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.en}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between py-2.5 border-b border-[#C6A15B]/15 ${
                  isActive ? "text-[#C6A15B]" : "text-[#F5EBD8]"
                }`}
              >
                <span className="font-yaldevi text-base">{item.si}</span>
                <span className="font-cinzel text-xs tracking-wider">{item.en}</span>
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
}
