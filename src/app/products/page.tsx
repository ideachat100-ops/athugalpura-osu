"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";
import Nav from "@/components/Nav";
import FooterSection from "@/components/FooterSection";

const allProducts = [
  {
    id: 1,
    cat: "FEATURED CREATION",
    titleSi: "වඩ්‍රයුදය",
    titleEn: "WADRUYUDAYA",
    desc: "The flagship traditional creation of Athugalpura Osu, prepared within the Hela Wedakama tradition.",
    price: "Rs. 0,000",
    image: "/images/figma/vajra_featured.png",
  },
  {
    id: 2,
    cat: "TRADITIONAL FORMULA",
    titleSi: "ඖෂධීය තෙල",
    titleEn: "HERBAL OIL",
    desc: "Classical decoction oil prepared according to ancient indigenous palm leaf recipes.",
    price: "Rs. 0,000",
    image: "/images/herbal_ingredients_bags.jpg",
  },
  {
    id: 3,
    cat: "TRADITIONAL FORMULA",
    titleSi: "කසාය කට්ටලය",
    titleEn: "KASHAYA BLEND",
    desc: "Curated blend of dried traditional herbs for authentic wellness decoctions.",
    price: "Rs. 0,000",
    image: "/images/herbal_ingredients_bags.jpg",
  },
  {
    id: 4,
    cat: "TRADITIONAL FORMULA",
    titleSi: "ඖෂධීය චූර්ණ",
    titleEn: "HERBAL POWDER",
    desc: "Finely ground herbal powders processed with sacred traditional purity.",
    price: "Rs. 0,000",
    image: "/images/herbal_ingredients_bags.jpg",
  },
  {
    id: 5,
    cat: "HERITAGE COLLECTION",
    titleSi: "තෑගි කට්ටලය",
    titleEn: "HERITAGE GIFT SET",
    desc: "An elegant presentation of authentic Ayurvedic remedies in a traditional keepsake box.",
    price: "Rs. 0,000",
    image: "/images/figma/vajra_featured.png",
  },
  {
    id: 6,
    cat: "BESPOKE PREPARATION",
    titleSi: "ඇණවුම් මත",
    titleEn: "MADE TO ORDER",
    desc: "Custom herbal preparations handcrafted upon consultation with our practitioners.",
    price: "Rs. 0,000",
    image: "/images/hero_hela_wedakama.jpg",
  },
];

export default function ProductsPage() {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <div className="min-h-screen bg-[#211D19] text-[#F5EBD8] flex flex-col selection:bg-[#C6A15B] selection:text-[#211D19]">
      <Nav />

      {/* 1. Page Hero Banner */}
      <section className="relative bg-[#211D19] py-20 lg:py-28 overflow-hidden border-b border-[#C6A15B]/30">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getAssetPath("/images/hero_hela_wedakama.jpg")}
            alt="Heritage Products"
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
              PRODUCTS
            </span>
          </div>

          <h1 className="font-abhaya font-extrabold text-5xl sm:text-6xl lg:text-[76px] text-[#F5EBD8] tracking-tight">
            අපගේ නිෂ්පාදන
          </h1>

          <p className="font-cinzel text-sm sm:text-lg tracking-[0.25em] text-[#E2C98F] uppercase">
            HERITAGE PRODUCTS
          </p>

          <div className="flex items-center justify-center gap-3 pt-2">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#C6A15B]" />
            <span className="text-[#C6A15B] text-sm">✦</span>
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#C6A15B]" />
          </div>
        </div>
      </section>

      {/* 2. Featured Product Detail – WADRUYUDAYA */}
      <section className="bg-[#F5EBD8] text-[#211D19] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Product Showcase Image & Gallery Thumbnails */}
            <div className="lg:col-span-6 space-y-6">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#C6A15B]/50 aspect-square bg-[#211D19]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getAssetPath("/images/figma/vajra_featured.png")}
                  alt="වජ්‍රායුදය - Wadruyudaya"
                  className="w-full h-full object-contain p-8 transform hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-4 gap-4">
                {["MAIN", "DETAIL 1", "DETAIL 2", "PACKAGING"].map((t, idx) => (
                  <div
                    key={t}
                    className="aspect-square bg-[#211D19]/10 rounded-lg border border-[#C6A15B]/40 flex flex-col items-center justify-center cursor-pointer hover:border-[#C6A15B] transition-all p-2 text-center"
                  >
                    <span className="font-cinzel font-bold text-[10px] text-[#70513A] tracking-wider">
                      {t}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Detailed Product Description & Purchase Actions */}
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block px-3 py-1 bg-[#C6A15B]/20 rounded-full font-cinzel font-bold text-xs text-[#70513A] tracking-widest uppercase">
                FEATURED PRODUCT
              </span>

              <div>
                <h2 className="font-abhaya font-extrabold text-5xl sm:text-6xl text-[#581C24] leading-none mb-2">
                  වඩ්‍රයුදය
                </h2>
                <h3 className="font-cinzel font-bold text-2xl sm:text-3xl text-[#211D19] tracking-wider">
                  WADRUYUDAYA
                </h3>
              </div>

              <p className="font-playfair italic text-lg sm:text-xl text-[#70513A] leading-snug">
                A traditional creation of Athugalpura Osu, offered with the dignity of Kandyan heritage.
              </p>

              <div className="h-[1px] w-24 bg-[#C6A15B]" />

              <p className="font-playfair text-base sm:text-[17px] text-[#211D19] leading-relaxed">
                Wadruyudaya is the signature creation of Athugalpura Osu — prepared within the Hela Wedakama tradition and presented as a work of cultural heritage.
              </p>

              {/* Bullet Features */}
              <ul className="space-y-3 font-playfair text-sm sm:text-base text-[#211D19]/90">
                <li className="flex items-center gap-3">
                  <span className="text-[#C6A15B] text-lg">✦</span>
                  <span>Prepared in the traditional Hela Wedakama manner</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-[#C6A15B] text-lg">✦</span>
                  <span>Heritage-inspired presentation and packaging</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-[#C6A15B] text-lg">✦</span>
                  <span>Guidance shared by experienced practitioners</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-[#C6A15B] text-lg">✦</span>
                  <span>Made with respect for ancestral knowledge</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-[#C6A15B] text-lg">✦</span>
                  <span>Honest information — no exaggerated claims</span>
                </li>
              </ul>

              {/* Specs Box */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[#C6A15B]/30">
                <div>
                  <span className="font-cinzel font-bold text-xs text-[#70513A] uppercase tracking-wider block">
                    PRICE
                  </span>
                  <span className="font-playfair font-semibold text-lg text-[#581C24]">
                    Rs. —, —
                  </span>
                </div>
                <div>
                  <span className="font-cinzel font-bold text-xs text-[#70513A] uppercase tracking-wider block">
                    AVAILABILITY
                  </span>
                  <span className="font-playfair text-sm text-[#211D19]">
                    In Stock / By order
                  </span>
                </div>
              </div>

              {/* Order Buttons */}
              <div className="pt-4 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/94771234567?text=Hello%20Athugalpura%20Osu!%20I%20would%20like%20to%20order%20Wadruyudaya."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#C6A15B] hover:bg-[#E2C98F] text-[#211D19] font-abhaya font-bold text-base px-8 py-3.5 rounded shadow-lg transition-all"
                >
                  දැන් ඇණවුම් කරන්න
                </a>
                <a
                  href="https://wa.me/94771234567?text=Hello%20Athugalpura%20Osu!%20I%20would%20like%20to%20inquire%20via%20WhatsApp."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#183A27] hover:bg-[#122B1E] text-white font-yaldevi font-medium text-base px-8 py-3.5 rounded shadow-lg transition-all"
                >
                  WhatsApp ඇණවුම
                </a>
              </div>

              <p className="font-playfair italic text-xs text-[#70513A] pt-2">
                Traditional product. Not intended to diagnose, treat or cure any disease.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full Product Catalog Grid */}
      <section className="bg-[#211D19] text-[#F5EBD8] py-20 lg:py-28 border-t border-[#C6A15B]/30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="font-cinzel text-xs tracking-[0.25em] text-[#C6A15B] uppercase block">
              CATALOGUE
            </span>
            <h2 className="font-abhaya font-extrabold text-4xl sm:text-5xl text-[#F5EBD8]">
              සියලු නිෂ්පාදන
            </h2>
            <p className="font-playfair text-lg text-[#E2C98F] italic">
              Traditional formulas and preparations
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProducts.map((p) => (
              <div
                key={p.id}
                className="bg-[#2A2420] border border-[#C6A15B]/40 rounded-xl overflow-hidden flex flex-col justify-between shadow-xl hover:border-[#E2C98F] transition-all duration-300"
              >
                <div className="relative aspect-video w-full bg-[#1C1815] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getAssetPath(p.image)}
                    alt={p.titleEn}
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#581C24] text-[#F5EBD8] font-cinzel font-bold text-[10px] px-2.5 py-1 rounded-sm tracking-wider uppercase">
                    {p.cat}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-abhaya font-bold text-2xl sm:text-3xl text-[#F5EBD8]">
                      {p.titleSi}
                    </h3>
                    <span className="font-cinzel font-bold text-xs text-[#C6A15B] tracking-wider block uppercase mt-0.5">
                      {p.titleEn}
                    </span>
                    <p className="font-playfair text-sm text-[#F5EBD8]/80 leading-relaxed mt-3">
                      {p.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#C6A15B]/20 flex items-center justify-between">
                    <span className="font-playfair font-semibold text-lg text-[#E2C98F]">
                      {p.price}
                    </span>
                    <Link
                      href="/contact"
                      className="px-5 py-2 bg-[#C6A15B] hover:bg-[#E2C98F] text-[#211D19] font-abhaya font-bold text-sm rounded transition-colors"
                    >
                      විමසන්න
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA Band */}
      <section className="bg-[#C6A15B] text-[#211D19] py-14">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-abhaya font-extrabold text-3xl sm:text-4xl text-[#211D19]">
              WhatsApp හරහා ඇණවුම් කරන්න
            </h2>
            <p className="font-playfair text-base sm:text-lg text-[#3E1219]">
              Order Wadruyudaya or enquire about any product.
            </p>
          </div>
          <a
            href="https://wa.me/94771234567?text=Hello%20Athugalpura%20Osu!%20I%20would%20like%20to%20order%20products."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-[#183A27] hover:bg-[#122B1E] text-white font-yaldevi font-bold text-lg px-8 py-3.5 rounded shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            WhatsApp ඇණවුම
          </a>
        </div>
      </section>

      <FooterSection />
    </div>
  );
}
