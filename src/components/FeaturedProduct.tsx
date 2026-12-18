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
              පුරාණ ඉන්දියානු සහ හෙළ සම්ප්‍රදායන්හි ගෞරවයට පාත්‍ර වූ අසමසම ශක්තියේ සංකේතයක්; දියමන්තියක දැඩි බවත්, අකුණක වේගවත් බවත් කැටි කරගත් අපරාජිත බලයේ ප්‍රතිමූර්තියකි
            </p>

            {/* 4 Sacred Bullet Points */}
            <ul className="space-y-3 font-yaldevi text-sm sm:text-base text-[#211D19]/90 max-w-xl">
              <li className="flex items-start gap-3">
                <span className="text-[#C6A15B] text-sm mt-0.5">✦</span>
                <span>දියුණූව ඇතිවේ.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#C6A15B] text-sm mt-0.5">✦</span>
                <span>ආකර්ෂණය ඇතිවේ.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#C6A15B] text-sm mt-0.5">✦</span>
                <span>ව්‍යාපාර දියුණූවට හේතු වේ.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#C6A15B] text-sm mt-0.5">✦</span>
                <span>සමාජයේ කැපී පෙනීමට හේතුවේ.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#C6A15B] text-sm mt-0.5">✦</span>
                <span>තරග විභාග වලින් ජය අත්පත් වීමට..</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#C6A15B] text-sm mt-0.5">✦</span>
                <span>මෙය අත දරන්නෙකු රාජ උදහසට ලක් නොවේ.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#C6A15B] text-sm mt-0.5">✦</span>
                <span>ආධ්‍යාත්මික බලය අත දරන්නෙකු බවට පත් වේ</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#C6A15B] text-sm mt-0.5">✦</span>
                <span>අමනුෂ්‍ය උපද්‍රාවන් දුරු වේ.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#C6A15B] text-sm mt-0.5">✦</span>
                <span>රාජ වශියට ලක්වේ.</span>
              </li>
            </ul>


            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap gap-4 items-center">
              <Link
                href="/products"
                className="inline-flex items-center justify-center bg-[#C6A15B] hover:bg-[#E2C98F] text-[#211D19] font-yaldevi font-bold text-sm px-7 py-3 rounded border border-[#E2C98F] transition-all duration-200 shadow"
              >
                දැන් ඇණවුම් කරන්න
              </Link>
              <a
                href="https://wa.me/94768986981?text=Hello%20Athugalpura%20Osu!%20I%20would%20like%20to%20inquire%20about%20Wadruyudaya%20via%20WhatsApp."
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
