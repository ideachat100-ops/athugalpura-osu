"use client";

import React from "react";
import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function CtaBand() {
  const { lang } = useLanguage();

  return (
    <section className="w-full py-12 sm:py-16 bg-gradient-to-r from-[#C6A15B] via-[#D8B673] to-[#C6A15B] border-y border-[#3E1219]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h2
              className={`${
                lang === "si" ? "font-abhaya text-3xl sm:text-4xl font-extrabold" : "font-cinzel text-2xl sm:text-3xl font-bold"
              } text-[#211D19] mb-2`}
            >
              {lang === "si" ? "අප හා සම්බන්ධ වන්න" : "Connect With Us"}
            </h2>
            <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-[#3E1219] text-base sm:text-lg`}>
              {lang === "si"
                ? "ප්‍රතිකාර හා උපදේශන සේවා ලබා ගැනීමට හෝ වජ්‍රායුධය ඇණවුම් කිරීමට අප හා සම්බන්ධ වන්න."
                : "Speak with us about a consultation, or to order Wadruyudaya."}
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 rounded bg-[#3E1219] hover:bg-[#5E1621] text-[#FDFBF7] transition-all shadow-lg hover:shadow-xl shrink-0 group border border-[#211D19]/30"
          >
            <PhoneCall className="w-5 h-5 text-[#C6A15B] group-hover:scale-110 transition-transform" />
            <span className={`${lang === "si" ? "font-abhaya text-lg font-bold" : "font-cinzel text-sm font-bold tracking-wider uppercase"}`}>
              {lang === "si" ? "දැන් අමතන්න" : "Call Now"}
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
