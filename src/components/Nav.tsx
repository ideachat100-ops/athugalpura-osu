"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { getAssetPath } from "@/lib/basePath";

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

  return (
    <nav className="sticky top-0 z-50 bg-[#211D19] border-b border-[#C6A15B]/20 shadow-xl">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-[84px] flex items-center justify-between">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-3.5 group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getAssetPath("/images/figma/logo_elephant.png")}
            alt="ඇතුගල්පුර ඔසු - Athugalpura Osu"
            className="w-12 h-12 object-contain filter drop-shadow group-hover:scale-105 transition-transform"
          />
          <div className="flex flex-col leading-none">
            <span className="font-abhaya font-extrabold text-[28px] text-[#C6A15B] tracking-tight">
              ඇතුගල්පුර ඔසු
            </span>
            <span className="font-cinzel text-[10px] text-[#F5EBD8] tracking-[0.25em] font-normal uppercase mt-0.5">
              ATHUGALPURA OSU
            </span>
          </div>
        </Link>

        {/* Desktop Dual-Language Links */}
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

        {/* Right CTA Button */}
        <div className="flex items-center gap-4">
          <a
            href="https://wa.me/94768986981?text=Hello%20Athugalpura%20Osu!%20I%20would%20like%20to%20order."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex flex-col items-center justify-center bg-[#C6A15B] hover:bg-[#E2C98F] text-[#211D19] px-6 py-2 rounded border border-[#E2C98F] transition-all duration-200 shadow-md group"
          >
            <span className="font-abhaya font-semibold text-[17px] leading-tight">
              ඇණවුම
            </span>
            <span className="font-cinzel font-bold text-[11px] tracking-wider uppercase leading-tight">
              ORDER NOW
            </span>
          </a>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#C6A15B] hover:text-[#F5EBD8]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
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
          <div className="pt-2">
            <a
              href="https://wa.me/94768986981?text=Hello%20Athugalpura%20Osu!%20I%20would%20like%20to%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center py-3 bg-[#C6A15B] text-[#211D19] font-abhaya font-bold text-lg rounded shadow"
            >
              ඇණවුම / ORDER NOW
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
