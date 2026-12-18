"use client";

import React from "react";
import Script from "next/script";
import { useLanguage } from "@/context/LanguageContext";

export default function TestimonialsSection() {
  const { lang } = useLanguage();

  return (
    <section
      id="testimonials"
      className="py-16 sm:py-24 bg-[#EAE0C8]/40 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="font-cinzel text-xs font-bold tracking-[0.25em] text-[#9A3324] uppercase block mb-2">
            {lang === "si" ? "ගූගල් පාරිභෝගික ඇගයීම්" : "GOOGLE REVIEWS"}
          </span>
          <h2
            className={`${
              lang === "si" ? "font-abhaya text-3xl sm:text-5xl font-bold" : "font-cinzel text-3xl sm:text-4xl font-bold"
            } text-[#3E1219] mb-2`}
          >
            {lang === "si" ? "පාරිභෝගික අදහස්" : "Client Testimonials"}
          </h2>
          <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-base sm:text-lg text-[#70513A]`}>
            {lang === "si" ? "අපගේ සේවාවන් ලබාගත් පිරිසගේ සැබෑ අත්දැකීම්" : "Voices from our community"}
          </p>
        </div>

        {/* Elfsight Google Reviews Widget */}
        <div className="w-full min-h-[280px]">
          <Script
            src="https://elfsightcdn.com/platform.js"
            strategy="afterInteractive"
          />
          <div
            className="elfsight-app-966a8f34-cef9-4871-b99f-24ae2ac553cf"
            data-elfsight-app-lazy
          />
        </div>
      </div>
    </section>
  );
}
