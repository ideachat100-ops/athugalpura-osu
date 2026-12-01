"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";

export default function GallerySection() {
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
            PHOTO GALLERY
          </span>
          <h2 className="font-abhaya font-extrabold text-4xl sm:text-5xl text-[#F5EBD8]">
            ඡායාරූප ගැලරිය
          </h2>
          <p className="font-playfair text-lg text-[#E2C98F] italic">
            Glimpses of our heritage, craft and community
          </p>
          <div className="flex items-center justify-center gap-3 py-1">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#C6A15B]" />
            <span className="text-[#C6A15B] text-sm">✦</span>
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#C6A15B]" />
          </div>
        </div>

        {/* Gallery Grid with authentic photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
          {/* Large Left Featured Box (6 cols) */}
          <div className="lg:col-span-6 rounded-xl border border-[#C6A15B]/40 bg-[#211D19] relative overflow-hidden min-h-[380px] shadow-xl group hover:border-[#E2C98F] transition-all flex flex-col justify-end p-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getAssetPath("/images/figma/vajra_featured.png")}
              alt="Wadruyudaya Sacred Product"
              className="absolute inset-0 w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#211D19] via-[#211D19]/30 to-transparent" />
            <div className="relative z-10">
              <span className="font-cinzel font-bold text-base text-[#F5EBD8] tracking-widest uppercase block">
                WADRUYUDAYA PRODUCT
              </span>
              <span className="font-playfair text-xs text-[#E2C98F] italic mt-1 block">
                Sacred Vajra Product Craftsmanship
              </span>
            </div>
          </div>

          {/* 4 Smaller Boxes (6 cols in 2x2 grid) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* 1. Medicine Preparation */}
            <div className="rounded-xl border border-[#C6A15B]/40 bg-[#211D19] relative overflow-hidden min-h-[180px] shadow-md group hover:border-[#E2C98F] transition-all flex flex-col justify-end p-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getAssetPath("/images/hero_hela_wedakama.jpg")}
                alt="Medicine Preparation"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211D19] via-[#211D19]/50 to-transparent" />
              <div className="relative z-10">
                <span className="font-cinzel font-bold text-xs text-[#F5EBD8] tracking-widest uppercase block">
                  MEDICINE PREPARATION
                </span>
                <span className="font-yaldevi text-[11px] text-[#E2C98F] block">
                  හෙළ ඔසු නිෂ්පාදනය
                </span>
              </div>
            </div>

            {/* 2. Herbal Ingredients */}
            <div className="rounded-xl border border-[#C6A15B]/40 bg-[#211D19] relative overflow-hidden min-h-[180px] shadow-md group hover:border-[#E2C98F] transition-all flex flex-col justify-end p-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getAssetPath("/images/herbal_ingredients_bags.jpg")}
                alt="Herbal Ingredients"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211D19] via-[#211D19]/50 to-transparent" />
              <div className="relative z-10">
                <span className="font-cinzel font-bold text-xs text-[#F5EBD8] tracking-widest uppercase block">
                  HERBAL INGREDIENTS
                </span>
                <span className="font-yaldevi text-[11px] text-[#E2C98F] block">
                  ස්වාභාවික ඖෂධීය ද්‍රව්‍ය
                </span>
              </div>
            </div>

            {/* 3. Healing Environment */}
            <div className="rounded-xl border border-[#C6A15B]/40 bg-[#211D19] relative overflow-hidden min-h-[180px] shadow-md group hover:border-[#E2C98F] transition-all flex flex-col justify-end p-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getAssetPath("/images/figma/perahera_procession.png")}
                alt="Kandyan Esala Procession"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211D19] via-[#211D19]/50 to-transparent" />
              <div className="relative z-10">
                <span className="font-cinzel font-bold text-xs text-[#F5EBD8] tracking-widest uppercase block">
                  HEALING ENVIRONMENT
                </span>
                <span className="font-yaldevi text-[11px] text-[#E2C98F] block">
                  සුවදායී පරිසරය
                </span>
              </div>
            </div>

            {/* 4. Kandyan Artwork & Ritual */}
            <div className="rounded-xl border border-[#C6A15B]/40 bg-[#211D19] relative overflow-hidden min-h-[180px] shadow-md group hover:border-[#E2C98F] transition-all flex flex-col justify-end p-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getAssetPath("/images/kandyan_dancer_ritual.jpg")}
                alt="Kandyan Artwork"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211D19] via-[#211D19]/50 to-transparent" />
              <div className="relative z-10">
                <span className="font-cinzel font-bold text-xs text-[#F5EBD8] tracking-widest uppercase block">
                  KANDYAN ARTWORK
                </span>
                <span className="font-yaldevi text-[11px] text-[#E2C98F] block">
                  උඩරට සාම්ප්‍රදායික කලා
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Button */}
        <div className="text-center">
          <Link
            href="/photos"
            className="inline-flex items-center justify-center bg-transparent hover:bg-[#C6A15B]/15 text-[#F5EBD8] font-abhaya font-semibold text-base px-8 py-3 rounded border border-[#C6A15B] transition-all"
          >
            සියලු ඡායාරූප බලන්න
          </Link>
        </div>
      </div>
    </section>
  );
}
