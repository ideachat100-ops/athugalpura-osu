"use client";

import React from "react";
import { getAssetPath } from "@/lib/basePath";
import { useLanguage } from "@/context/LanguageContext";

export default function HeritageSection() {
  const { lang } = useLanguage();

  return (
    <section className="bg-[#F5EBD8] text-[#211D19] relative" id="heritage">
      {/* Main Content Area */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 pt-20 lg:pt-28 pb-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Copy & Stats */}
          <div className="lg:col-span-7 space-y-6">
            {/* Eyebrow Tag */}
            <div className="flex items-center gap-2">
              <span className="font-cinzel font-bold text-xs sm:text-[13px] tracking-[0.2em] text-[#70513A] uppercase">
                {lang === "si" ? "පරම්පරාගත උරුමය" : "HERITAGE & HISTORY"}
              </span>
            </div>

            {/* Main Heading */}
            <h2
              className={`${
                lang === "si" ? "font-abhaya font-extrabold text-4xl sm:text-5xl lg:text-[60px]" : "font-cinzel font-bold text-3xl sm:text-5xl"
              } text-[#581C24] leading-[1.12] tracking-tight`}
            >
              {lang === "si" ? "උරුමය හා ඉතිහාසය" : "Heritage & History"}
            </h2>

            {/* Subtitle */}
            <p
              className={`${
                lang === "si" ? "font-yaldevi text-base sm:text-lg" : "font-playfair italic text-lg sm:text-xl"
              } text-[#70513A] leading-relaxed`}
            >
              {lang === "si"
                ? "පාරම්පරිකව පැවත එන ශාස්ත්‍රීය හැකියාව සහ ගවේෂණාත්මක සොයාගැනීම් තුළින් තහවුරු කරගත් පුරාණ වත්පිළිවෙත් චාරිත්‍ර වාරිත්‍ර නිසිලෙස ආරක්ෂා කොට, සමාජයේ ඇති ගැටලුවලට අවැසි විසඳුම් සඳහා ගුප්ත විද්‍යාත්මකව සත්කාර කිරීම අපගේ උරුමයයි."
                : "Preserving ancient rituals and traditional customs validated through inherited spiritual wisdom and careful research, offering esoteric care and remedies for life’s deepest challenges."}
            </p>

            {/* Ornamental Lotus Divider */}
            <div className="flex items-center gap-3 py-1">
              <div className="h-[1px] w-14 bg-[#C6A15B]" />
              <span className="text-[#C6A15B] text-base">✦</span>
              <div className="h-[1px] w-14 bg-[#C6A15B]" />
            </div>

            {/* Description Body Paragraph */}
            <p
              className={`${
                lang === "si" ? "font-yaldevi" : "font-playfair"
              } text-base sm:text-[17px] text-[#211D19] leading-relaxed max-w-xl`}
            >
              {lang === "si"
                ? "වසර තුන්සීයක ලිඛිත ඉතිහාසයකට උරුමකම් කියන පුස්කොළ පොත් සහ මූලාශ්‍ර කරුණු තුළින් ප්‍රතිනිර්මාණය කරන ලද ගුප්ත විද්‍යාත්මක නිෂ්පාදන අපගේ ඉතිහාසය පිළිබඳ සාක්ෂි දරයි."
                : "Ancient ola-leaf (palm-leaf) manuscripts chronicling over three hundred years of written history and sacred preparations reconstructed from authentic ancestral sources stand as living testimony to our heritage."}
            </p>

            {/* 3 Stats Highlights */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#C6A15B]/30 max-w-lg">
              <div>
                <span className="block font-cinzel font-bold text-3xl sm:text-4xl text-[#581C24]">
                  300+
                </span>
                <span
                  className={`${
                    lang === "si" ? "font-yaldevi" : "font-playfair"
                  } text-xs sm:text-[13px] text-[#70513A] mt-1 block leading-snug`}
                >
                  {lang === "si" ? "වසරක ලිඛිත ඉතිහාසය" : "Years of written heritage"}
                </span>
              </div>
              <div>
                <span className="block font-cinzel font-bold text-3xl sm:text-4xl text-[#581C24]">
                  67+
                </span>
                <span
                  className={`${
                    lang === "si" ? "font-yaldevi" : "font-playfair"
                  } text-xs sm:text-[13px] text-[#70513A] mt-1 block leading-snug`}
                >
                  {lang === "si" ? "පරම්පරා ගණනක ඥානය" : "Generations of knowledge"}
                </span>
              </div>
              <div>
                <span className="block font-cinzel font-bold text-3xl sm:text-4xl text-[#581C24]">
                  100%
                </span>
                <span
                  className={`${
                    lang === "si" ? "font-yaldevi" : "font-playfair"
                  } text-xs sm:text-[13px] text-[#70513A] mt-1 block leading-snug`}
                >
                  {lang === "si" ? "සාම්ප්‍රදායික ගෞරවය" : "Respect for heritage"}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Traditional Visuals (Arch Frame & Offset Card) */}
          <div className="lg:col-span-5 flex items-start justify-center gap-5 sm:gap-6 pt-4 lg:pt-0">
            {/* Arched Torana Frame (Ancient Glowing Ola Leaf Manuscript) */}
            <div className="w-[190px] sm:w-[230px] lg:w-[260px] drop-shadow-xl transform hover:scale-[1.02] transition-transform duration-500">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getAssetPath("/images/figma/heritage_5_164.png")}
                alt="Ancient Ola Leaf Manuscript in traditional arch"
                className="w-full h-auto object-contain block"
              />
            </div>

            {/* Offset Traditional Texts Card */}
            <div className="w-[170px] sm:w-[210px] lg:w-[240px] mt-12 sm:mt-16 lg:mt-24 drop-shadow-xl transform hover:scale-[1.02] transition-transform duration-500">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getAssetPath("/images/figma/heritage_5_178.png")}
                alt="Ola Leaf Manuscript Traditional Texts Card"
                className="w-full h-auto object-contain block"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Second Golden Traditional Liya Wela & Lion Border Band at Bottom */}
      <div className="w-full relative py-3 overflow-hidden border-t border-b border-[#C6A15B]/30 bg-[#F5EBD8]">
        <div
          className="w-full h-16 sm:h-20 lg:h-24 bg-repeat-x bg-center drop-shadow-[0_2px_4px_rgba(0,0,0,0.15)]"
          style={{
            backgroundImage: `url('${getAssetPath("/images/figma/gold_ornament_band.png")}')`,
            backgroundSize: "auto 100%",
          }}
          role="img"
          aria-label="Kandyan Golden Liya Wela & Lion Ornament Band"
        />
      </div>
    </section>
  );
}
