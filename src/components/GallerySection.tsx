"use client";

import React from "react";
import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";
import { useLanguage } from "@/context/LanguageContext";

export default function GallerySection() {
  const { lang } = useLanguage();

  return (
    <section className="relative bg-[#3B0A11] text-[#F5EBD8] py-20 lg:py-28 overflow-hidden" id="gallery">
      {/* Traditional Kandyan Mural Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={getAssetPath("/images/gallery_kandyan_mural_bg.jpg")}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-left opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#3B0A11]/25 via-[#3B0A11]/65 to-[#3B0A11]/95" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#3B0A11]/60 via-transparent to-[#3B0A11]/70" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="font-cinzel text-xs tracking-[0.25em] text-[#C6A15B] uppercase block">
            {lang === "si" ? "ඡායාරූප එකතුව" : "PHOTO GALLERY"}
          </span>
          <h2
            className={`${
              lang === "si" ? "font-abhaya font-extrabold text-4xl sm:text-5xl" : "font-cinzel font-bold text-3xl sm:text-4xl"
            } text-[#F5EBD8]`}
          >
            {lang === "si" ? "ඡායාරූප ගැලරිය" : "Moments of Heritage"}
          </h2>
          <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair italic"} text-lg text-[#E2C98F]`}>
            {lang === "si"
              ? "අපගේ උරුමය, ශිල්පීය ක්‍රම සහ ප්‍රජා සේවාවන්හි දසුන්"
              : "Glimpses of our heritage, craft and community"}
          </p>
          <div className="flex items-center justify-center gap-3 py-1">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#C6A15B]" />
            <span className="text-[#C6A15B] text-sm">✦</span>
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#C6A15B]" />
          </div>
        </div>

        {/* Gallery Grid with authentic Gallery photos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
          {/* Large Left Featured Box (6 cols) */}
          <Link
            href="/photos"
            className="lg:col-span-6 rounded-xl border border-[#C6A15B]/40 bg-[#211D19] relative overflow-hidden min-h-[380px] lg:min-h-[440px] shadow-xl group hover:border-[#E2C98F] transition-all flex flex-col justify-end p-8"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getAssetPath("/images/gallery/gallery_01.jpg")}
              alt={
                lang === "si"
                  ? "ඇතුගල්පුර ඔසු වෙද මැදුරේ යන්ත්‍ර ජීවම් කරන අවස්ථවක්"
                  : "Sacred Yanthra Energizing Ceremony at Athugalpura Osu"
              }
              className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#211D19] via-[#211D19]/35 to-transparent" />
            <div className="relative z-10">
              <span className="font-cinzel font-bold text-xs sm:text-sm text-[#C6A15B] tracking-widest uppercase block">
                {lang === "si" ? "පූජා හා චාරිත්‍ර" : "RITUALS & CEREMONIES"}
              </span>
              <span
                className={`${
                  lang === "si" ? "font-abhaya font-bold text-xl sm:text-2xl" : "font-cinzel font-bold text-lg sm:text-xl"
                } text-[#F5EBD8] mt-1 block leading-snug`}
              >
                {lang === "si"
                  ? "ඇතුගල්පුර ඔසු වෙද මැදුරේ යන්ත්‍ර ජීවම් කරන අවස්ථවක්"
                  : "Sacred Yanthra Energizing Ceremony at Athugalpura Osu"}
              </span>
            </div>
          </Link>

          {/* 4 Smaller Boxes (6 cols in 2x2 grid) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* 1. Sacred Incense & Offerings */}
            <Link
              href="/photos"
              className="rounded-xl border border-[#C6A15B]/40 bg-[#211D19] relative overflow-hidden min-h-[205px] shadow-md group hover:border-[#E2C98F] transition-all flex flex-col justify-end p-5"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getAssetPath("/images/gallery/gallery_06.jpg")}
                alt={lang === "si" ? "සුවඳ දූප ජීවම් කරන අවසථවක්" : "Energizing Sacred Herbal Incense"}
                className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211D19] via-[#211D19]/45 to-transparent" />
              <div className="relative z-10">
                <span className="font-cinzel font-bold text-[11px] text-[#C6A15B] tracking-widest uppercase block">
                  {lang === "si" ? "සුවඳ දුම් හා පූජා" : "SACRED INCENSE & OFFERINGS"}
                </span>
                <span
                  className={`${
                    lang === "si" ? "font-yaldevi text-xs" : "font-playfair text-sm"
                  } text-[#F5EBD8] block mt-0.5 leading-snug`}
                >
                  {lang === "si" ? "සුවඳ දූප ජීවම් කරන අවසථවක්" : "Energizing Sacred Herbal Incense"}
                </span>
              </div>
            </Link>

            {/* 2. Heritage Lineage Research */}
            <Link
              href="/photos"
              className="rounded-xl border border-[#C6A15B]/40 bg-[#211D19] relative overflow-hidden min-h-[205px] shadow-md group hover:border-[#E2C98F] transition-all flex flex-col justify-end p-5"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getAssetPath("/images/gallery/gallery_08.jpg")}
                alt={lang === "si" ? "වද්‍රායුදය පිලිබද විමර්ශනාත්මක ගවේෂණය" : "Investigative Research on the Wadruyudaya"}
                className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211D19] via-[#211D19]/45 to-transparent" />
              <div className="relative z-10">
                <span className="font-cinzel font-bold text-[11px] text-[#C6A15B] tracking-widest uppercase block">
                  {lang === "si" ? "පාරම්පරික පරපුර" : "HERITAGE LINEAGE"}
                </span>
                <span
                  className={`${
                    lang === "si" ? "font-yaldevi text-xs" : "font-playfair text-sm"
                  } text-[#F5EBD8] block mt-0.5 leading-snug`}
                >
                  {lang === "si"
                    ? "වද්‍රායුදය පිලිබද විමර්ශනාත්මක ගවේෂණය"
                    : "Investigative Research on the Wadruyudaya"}
                </span>
              </div>
            </Link>

            {/* 3. Sacred Shrine & Decoction */}
            <Link
              href="/photos"
              className="rounded-xl border border-[#C6A15B]/40 bg-[#211D19] relative overflow-hidden min-h-[205px] shadow-md group hover:border-[#E2C98F] transition-all flex flex-col justify-end p-5"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getAssetPath("/images/gallery/gallery_12.jpg")}
                alt={
                  lang === "si"
                    ? "ඇතුගල්පුර ඔසු වෙද මැදුරේ තෙල් ජීවම් කරන අවස්ථවක්"
                    : "Ceremonial Energizing of Sacred Oils"
                }
                className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211D19] via-[#211D19]/45 to-transparent" />
              <div className="relative z-10">
                <span className="font-cinzel font-bold text-[11px] text-[#C6A15B] tracking-widest uppercase block">
                  {lang === "si" ? "ඖෂධ පිළියෙළ කිරීම" : "MEDICINE PREPARATION"}
                </span>
                <span
                  className={`${
                    lang === "si" ? "font-yaldevi text-xs" : "font-playfair text-sm"
                  } text-[#F5EBD8] block mt-0.5 leading-snug`}
                >
                  {lang === "si"
                    ? "ඇතුගල්පුර ඔසු වෙද මැදුරේ තෙල් ජීවම් කරන අවස්ථවක්"
                    : "Ceremonial Energizing of Sacred Oils"}
                </span>
              </div>
            </Link>

            {/* 4. Monastic Blessing & Dialogue */}
            <Link
              href="/photos"
              className="rounded-xl border border-[#C6A15B]/40 bg-[#211D19] relative overflow-hidden min-h-[205px] shadow-md group hover:border-[#E2C98F] transition-all flex flex-col justify-end p-5"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getAssetPath("/images/gallery/gallery_14.jpg")}
                alt={lang === "si" ? "මහා සංඝරත්නයේ ආශිර්වාදය" : "Blessings of the Maha Sangha"}
                className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211D19] via-[#211D19]/45 to-transparent" />
              <div className="relative z-10">
                <span className="font-cinzel font-bold text-[11px] text-[#C6A15B] tracking-widest uppercase block">
                  {lang === "si" ? "වෙද මැදුරු පරිසරය" : "HEALING ENVIRONMENT"}
                </span>
                <span
                  className={`${
                    lang === "si" ? "font-yaldevi text-xs" : "font-playfair text-sm"
                  } text-[#F5EBD8] block mt-0.5 leading-snug`}
                >
                  {lang === "si" ? "මහා සංඝරත්නයේ ආශිර්වාදය" : "Blessings of the Maha Sangha"}
                </span>
              </div>
            </Link>
          </div>
        </div>

        {/* Bottom Button */}
        <div className="text-center">
          <Link
            href="/photos"
            className={`inline-flex items-center justify-center bg-transparent hover:bg-[#C6A15B]/15 text-[#F5EBD8] ${
              lang === "si" ? "font-abhaya font-semibold text-base" : "font-cinzel font-bold text-xs tracking-wider uppercase"
            } px-8 py-3 rounded border border-[#C6A15B] transition-all`}
          >
            {lang === "si" ? "සියලු ඡායාරූප බලන්න" : "View All Photos"}
          </Link>
        </div>
      </div>
    </section>
  );
}
