"use client";

import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";

export default function FeaturedProduct() {
  return (
    <section className="bg-[#F5EBD8] text-[#211D19] pt-16 lg:pt-24 pb-8 lg:pb-12" id="featured">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Radiant Golden Vajrayudaya in Arch Frame */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#C6A15B]/40 max-w-[500px] w-full aspect-[4/5] bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getAssetPath("/images/figma/vajra_featured.png")}
                alt="වජ්‍රායුදය - Wadruyudaya"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/20 pointer-events-none" />
            </div>
          </div>

          {/* Right Column: Product Info & Actions */}
          <div className="lg:col-span-6 space-y-6">
            {/* Top Category Tag */}
            <div className="flex items-center gap-2 text-[#70513A] font-semibold">
              <span className="font-cinzel text-xs tracking-[0.2em] uppercase">
                FEATURED PRODUCT
              </span>
              <span>·</span>
              <span className="font-yaldevi text-xs">
                විශේෂිත නිෂ්පාදනය
              </span>
            </div>

            {/* Main Title */}
            <div>
              <h2 className="font-abhaya font-extrabold text-5xl sm:text-6xl text-[#581C24] leading-tight mb-1">
                වජ්‍රායුදය
              </h2>
              <p className="font-cinzel text-2xl text-[#211D19] tracking-widest uppercase font-semibold">
                WADRUYUDAYA
              </p>
            </div>

            {/* Lotus divider */}
            <div className="flex items-center gap-4">
              <span className="text-[#C6A15B] text-base">✦</span>
              <div className="h-[1px] w-32 bg-gradient-to-r from-[#C6A15B] to-transparent" />
            </div>

            {/* Description Paragraph */}
            <p className="font-playfair text-base sm:text-[17px] text-[#70513A] leading-relaxed max-w-xl">
              A revered traditional creation of Athugalpura Osu, prepared within the Hela Wedakama tradition and presented with the dignity of Kandyan-era craftsmanship.
            </p>

            {/* 4 Sacred Bullet Points */}
            <ul className="space-y-3 font-yaldevi text-sm sm:text-base text-[#211D19]/90 max-w-xl">
              <li className="flex items-start gap-3">
                <span className="text-[#C6A15B] text-sm mt-0.5">✦</span>
                <span>Prepared in keeping with traditional Hela methods</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#C6A15B] text-sm mt-0.5">✦</span>
                <span>Guided by generations of inherited knowledge</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#C6A15B] text-sm mt-0.5">✦</span>
                <span>Crafted with respect for heritage and detail</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#C6A15B] text-sm mt-0.5">✦</span>
                <span>Offered with honest, claim-free guidance</span>
              </li>
            </ul>

            {/* Price Box */}
            <div className="pt-4 border-t border-[#C6A15B]/30">
              <span className="font-cinzel text-[11px] font-bold text-[#70513A] tracking-widest uppercase block mb-1">
                PRICE
              </span>
              <span className="font-abhaya font-bold text-3xl sm:text-4xl text-[#581C24]">
                Rs. —,— <span className="text-base text-[#70513A] font-normal">(price placeholder)</span>
              </span>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap gap-4 items-center">
              <a
                href="https://wa.me/94771234567?text=Hello%20Athugalpura%20Osu!%20I%20would%20like%20to%20order%20Wadruyudaya."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#C6A15B] hover:bg-[#E2C98F] text-[#211D19] font-yaldevi font-bold text-sm px-7 py-3 rounded border border-[#E2C98F] transition-all duration-200 shadow"
              >
                දැන් ඇණවුම් කරන්න
              </a>
              <a
                href="https://wa.me/94771234567?text=Hello%20Athugalpura%20Osu!%20I%20would%20like%20to%20inquire%20about%20Wadruyudaya%20via%20WhatsApp."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#183A27] hover:bg-[#122B1E] text-white font-yaldevi font-bold text-sm px-7 py-3 rounded border border-[#183A27] transition-all duration-200 shadow"
              >
                WhatsApp ඇණවුම
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
