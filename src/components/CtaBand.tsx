"use client";

import React from "react";
import Link from "next/link";
import { PhoneCall } from "lucide-react";

export default function CtaBand() {
  return (
    <section className="relative w-full bg-[#C6A15B] py-14 px-6 sm:px-12 lg:px-20 border-y border-[#B89248]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
        {/* Texts */}
        <div>
          <h2 className="font-abhaya text-3xl sm:text-4xl font-extrabold text-[#211D19] mb-2">
            අප හා සම්බන්ධ වන්න
          </h2>
          <p className="font-playfair text-[#3E1219] text-base sm:text-lg">
            Speak with us about a consultation, or to order Wadruyudaya.
          </p>
        </div>

        {/* CTA Button */}
        <div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-8 py-3.5 bg-[#581C24] hover:bg-[#431219] text-[#F5EBD8] font-abhaya text-lg font-semibold rounded-sm shadow-md transition-all duration-200 transform hover:-translate-y-0.5"
          >
            <PhoneCall className="w-5 h-5 text-[#E2C98F]" />
            <span>දැන් අමතන්න</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
