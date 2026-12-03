"use client";

import React from "react";
import Script from "next/script";

export default function TestimonialsSection() {
  return (
    <section className="relative w-full bg-[#211D19] py-20 px-6 sm:px-12 lg:px-20 border-t border-[#C6A15B]/20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-cinzel text-xs uppercase tracking-[0.25em] text-[#C6A15B] mb-2">
            GOOGLE REVIEWS
          </p>
          <h2 className="font-abhaya text-3xl sm:text-5xl font-extrabold text-[#F5EBD8] mb-3">
            පාරිභෝගික අදහස්
          </h2>
          <p className="font-playfair italic text-lg sm:text-xl text-[#E2C98F]">
            Voices from our community
          </p>
          <div className="flex items-center justify-center gap-3 mt-4">
            <span className="h-px w-12 bg-[#C6A15B]/40" />
            <span className="w-2 h-2 rotate-45 bg-[#C6A15B]" />
            <span className="h-px w-12 bg-[#C6A15B]/40" />
          </div>
        </div>

        {/* Elfsight Google Reviews | Untitled Google Reviews */}
        <Script
          src="https://elfsightcdn.com/platform.js"
          strategy="afterInteractive"
        />
        <div className="w-full min-h-[200px]">
          <div
            className="elfsight-app-966a8f34-cef9-4871-b99f-24ae2ac553cf"
            data-elfsight-app-lazy
          />
        </div>
      </div>
    </section>
  );
}
