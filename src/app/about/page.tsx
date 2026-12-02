"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";
import Nav from "@/components/Nav";
import FooterSection from "@/components/FooterSection";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#211D19] text-[#F5EBD8] flex flex-col selection:bg-[#C6A15B] selection:text-[#211D19]">
      <Nav />

      {/* 1. Page Hero Banner */}
      <section className="relative bg-[#211D19] py-20 lg:py-28 overflow-hidden border-b border-[#C6A15B]/30">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getAssetPath("/images/figma/temple_tooth_kandy.jpg")}
            alt="Temple of the Tooth Kandy"
            className="w-full h-full object-cover object-center opacity-30 filter contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#211D19] via-[#211D19]/80 to-[#211D19]/60" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-[#C6A15B]">
            <Link href="/" className="font-cinzel text-xs tracking-[0.2em] hover:text-[#E2C98F] transition-colors">
              HOME
            </Link>
            <span className="text-xs">/</span>
            <span className="font-cinzel font-bold text-xs tracking-[0.2em] text-[#E2C98F]">
              ABOUT US
            </span>
          </div>

          <h1 className="font-abhaya font-extrabold text-5xl sm:text-6xl lg:text-[76px] text-[#F5EBD8] tracking-tight">
            අප ගැන
          </h1>

          <p className="font-cinzel text-sm sm:text-lg tracking-[0.25em] text-[#E2C98F] uppercase">
            ABOUT ATHUGALPURA OSU
          </p>

          <div className="flex items-center justify-center gap-3 pt-2">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#C6A15B]" />
            <span className="text-[#C6A15B] text-sm">✦</span>
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#C6A15B]" />
          </div>
        </div>
      </section>

      {/* 2. Institution Intro Section */}
      <section className="bg-[#F5EBD8] text-[#211D19] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Text Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2">
                <span className="font-cinzel font-bold text-xs tracking-[0.2em] text-[#70513A] uppercase">
                  THE INSTITUTION
                </span>
                <span className="text-[#C6A15B] text-sm">•</span>
                <span className="font-yaldevi font-semibold text-sm text-[#581C24]">
                  ආයතනය
                </span>
              </div>

              <h2 className="font-abhaya font-extrabold text-4xl sm:text-5xl lg:text-[68px] text-[#581C24] leading-[1.15] tracking-tight">
                ඇතුගල්පුර ඔසු
              </h2>

              <p className="font-playfair italic text-xl sm:text-2xl text-[#70513A] leading-snug">
                A living home for Hela Wedakama.
              </p>

              <div className="flex items-center gap-3 py-1">
                <div className="h-[1px] w-14 bg-[#C6A15B]" />
                <span className="text-[#C6A15B] text-base">✦</span>
                <div className="h-[1px] w-14 bg-[#C6A15B]" />
              </div>

              <p className="font-playfair text-base sm:text-[17px] text-[#211D19] leading-relaxed">
                Athugalpura Osu is a traditional Sri Lankan institution devoted to Hela Wedakama, ancient herbal knowledge and Manthra Shasthraya. Our work is guided by inherited wisdom, careful practice and deep respect for the island’s cultural memory.
              </p>

              <p className="font-yaldevi text-base sm:text-[17px] text-[#581C24] font-medium leading-relaxed bg-[#C6A15B]/15 p-5 rounded border border-[#C6A15B]/30">
                හෙළ වෙදකම, ඖෂධීය දැනුම සහ මන්ත්‍ර ශාස්ත්‍රය රැකගනිමින් එය නව පරපුරට ගෙන යාම අපගේ පරමාර්ථයයි.
              </p>
            </div>

            {/* Right Column: Traditional Herbalist Image in Torana Arch */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#C6A15B]/50 max-w-[440px] w-full aspect-[4/5] bg-[#211D19]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getAssetPath("/images/about_practitioner.jpg")}
                  alt="Athugalpura Osu Traditional Practitioner"
                  className="w-full h-full object-cover object-top transform hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Philosophy Section */}
      <section className="bg-[#211D19] text-[#F5EBD8] py-20 lg:py-28 border-y border-[#C6A15B]/30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="font-cinzel text-xs tracking-[0.25em] text-[#C6A15B] uppercase block">
              PHILOSOPHY OF HELA WEDAKAMA
            </span>
            <h2 className="font-abhaya font-extrabold text-4xl sm:text-5xl text-[#F5EBD8]">
              හෙළ වෙදකමේ දර්ශනය
            </h2>
            <p className="font-playfair text-lg text-[#E2C98F] italic">
              Harmony, lineage and honest practice
            </p>
            <div className="flex items-center justify-center gap-3 py-1">
              <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#C6A15B]" />
              <span className="text-[#C6A15B] text-sm">✦</span>
              <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#C6A15B]" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card I */}
            <div className="bg-[#2A2420] border border-[#C6A15B]/40 rounded-xl p-8 hover:border-[#C6A15B] transition-all duration-300 flex flex-col justify-between">
              <span className="font-cinzel font-bold text-3xl text-[#C6A15B] block mb-4">
                I
              </span>
              <div className="space-y-3">
                <h3 className="font-abhaya font-bold text-2xl text-[#F5EBD8]">
                  ස්වභාවධර්මය සමඟ සමතුලිතතාව
                </h3>
                <span className="font-cinzel font-bold text-xs text-[#C6A15B] tracking-wider uppercase block">
                  BALANCE WITH NATURE
                </span>
                <p className="font-playfair text-sm text-[#F5EBD8]/80 leading-relaxed pt-2">
                  Traditional medicine begins with respect for the plants, seasons and land of Sri Lanka.
                </p>
              </div>
            </div>

            {/* Card II */}
            <div className="bg-[#2A2420] border border-[#C6A15B]/40 rounded-xl p-8 hover:border-[#C6A15B] transition-all duration-300 flex flex-col justify-between">
              <span className="font-cinzel font-bold text-3xl text-[#C6A15B] block mb-4">
                II
              </span>
              <div className="space-y-3">
                <h3 className="font-abhaya font-bold text-2xl text-[#F5EBD8]">
                  පරම්පරාගත දැනුම
                </h3>
                <span className="font-cinzel font-bold text-xs text-[#C6A15B] tracking-wider uppercase block">
                  INHERITED KNOWLEDGE
                </span>
                <p className="font-playfair text-sm text-[#F5EBD8]/80 leading-relaxed pt-2">
                  Wisdom passed from teacher to student, preserved through patient practice.
                </p>
              </div>
            </div>

            {/* Card III */}
            <div className="bg-[#2A2420] border border-[#C6A15B]/40 rounded-xl p-8 hover:border-[#C6A15B] transition-all duration-300 flex flex-col justify-between">
              <span className="font-cinzel font-bold text-3xl text-[#C6A15B] block mb-4">
                III
              </span>
              <div className="space-y-3">
                <h3 className="font-abhaya font-bold text-2xl text-[#F5EBD8]">
                  ගෞරවය හා අවංකභාවය
                </h3>
                <span className="font-cinzel font-bold text-xs text-[#C6A15B] tracking-wider uppercase block">
                  RESPECT & INTEGRITY
                </span>
                <p className="font-playfair text-sm text-[#F5EBD8]/80 leading-relaxed pt-2">
                  Honest guidance without exaggeration, offered with humility and cultural dignity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Values & Mission Section */}
      <section className="bg-[#183A27] text-[#F5EBD8] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center space-y-6">
          <span className="font-cinzel text-xs tracking-[0.25em] text-[#C6A15B] uppercase block">
            VALUES & MISSION
          </span>
          <h2 className="font-abhaya font-extrabold text-4xl sm:text-5xl text-[#F5EBD8]">
            අපගේ අරමුණ සහ වටිනාකම්
          </h2>
          <p className="font-playfair italic text-xl sm:text-2xl text-[#E2C98F] max-w-3xl mx-auto leading-relaxed">
            &ldquo;To preserve and share Hela Wedakama with integrity, keeping Sri Lanka’s healing heritage alive for future generations.&rdquo;
          </p>
        </div>
      </section>

      {/* 5. Generational Timeline */}
      <section className="bg-[#F5EBD8] text-[#211D19] py-20 lg:py-28 border-t border-[#C6A15B]/30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="font-cinzel text-xs tracking-[0.25em] text-[#70513A] uppercase block">
              HERITAGE TIMELINE
            </span>
            <h2 className="font-abhaya font-extrabold text-4xl sm:text-5xl text-[#581C24]">
              පරම්පරාගත ගමන්මග
            </h2>
            <p className="font-playfair text-lg text-[#70513A] italic">
              Milestones in our journey of preservation
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="bg-white/80 p-6 rounded-xl border border-[#C6A15B]/40 shadow-md">
              <span className="font-cinzel font-bold text-xs text-[#C6A15B] tracking-widest uppercase block mb-2">
                KANDYAN ERA
              </span>
              <h3 className="font-abhaya font-bold text-2xl text-[#581C24] mb-1">
                උඩරට යුගයේ උරුමය
              </h3>
              <span className="font-cinzel font-bold text-[11px] text-[#70513A] tracking-wider block mb-3 uppercase">
                KANDYAN-ERA LINEAGE
              </span>
              <p className="font-playfair text-sm text-[#211D19]/80 leading-relaxed">
                Knowledge preserved through royal-era practice and indigenous scholarship.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white/80 p-6 rounded-xl border border-[#C6A15B]/40 shadow-md">
              <span className="font-cinzel font-bold text-xs text-[#C6A15B] tracking-widest uppercase block mb-2">
                LINEAGE
              </span>
              <h3 className="font-abhaya font-bold text-2xl text-[#581C24] mb-1">
                පරම්පරාගත පිළිවෙත
              </h3>
              <span className="font-cinzel font-bold text-[11px] text-[#70513A] tracking-wider block mb-3 uppercase">
                GENERATIONAL PRACTICE
              </span>
              <p className="font-playfair text-sm text-[#211D19]/80 leading-relaxed">
                Teacher to student, family to family — protecting the purity of formulations.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white/80 p-6 rounded-xl border border-[#C6A15B]/40 shadow-md">
              <span className="font-cinzel font-bold text-xs text-[#C6A15B] tracking-widest uppercase block mb-2">
                FOUNDATION
              </span>
              <h3 className="font-abhaya font-bold text-2xl text-[#581C24] mb-1">
                ආයතනය ආරම්භය
              </h3>
              <span className="font-cinzel font-bold text-[11px] text-[#70513A] tracking-wider block mb-3 uppercase">
                ATHUGALPURA OSU FOUNDED
              </span>
              <p className="font-playfair text-sm text-[#211D19]/80 leading-relaxed">
                The institution is established to safeguard ancient treatments under one sanctuary.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-white/80 p-6 rounded-xl border border-[#C6A15B]/40 shadow-md">
              <span className="font-cinzel font-bold text-xs text-[#C6A15B] tracking-widest uppercase block mb-2">
                TODAY & BEYOND
              </span>
              <h3 className="font-abhaya font-bold text-2xl text-[#581C24] mb-1">
                අද සහ හෙට
              </h3>
              <span className="font-cinzel font-bold text-[11px] text-[#70513A] tracking-wider block mb-3 uppercase">
                TODAY & BEYOND
              </span>
              <p className="font-playfair text-sm text-[#211D19]/80 leading-relaxed">
                Sharing heritage and authentic healing wisdom with a new generation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA Band */}
      <section className="bg-[#C6A15B] text-[#211D19] py-14">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-abhaya font-extrabold text-3xl sm:text-4xl text-[#211D19]">
              අප හා සම්බන්ධ වන්න
            </h2>
            <p className="font-playfair text-base sm:text-lg text-[#3E1219]">
              Visit, enquire or learn more about our tradition.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-[#581C24] hover:bg-[#431219] text-[#F5EBD8] font-abhaya font-bold text-lg px-8 py-3.5 rounded shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            සම්බන්ධ වන්න
          </Link>
        </div>
      </section>

      <FooterSection />
    </div>
  );
}
