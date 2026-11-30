"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";
import Nav from "@/components/Nav";
import FooterSection from "@/components/FooterSection";

const galleryItems = [
  {
    id: 1,
    titleSi: "වඩ්‍රයුදය ප්‍රධාන නිර්මාණය",
    titleEn: "WADRUYUDAYA",
    category: "WADRUYUDAYA",
    image: "/images/figma/vajra_featured.png",
  },
  {
    id: 2,
    titleSi: "හෙළ ඔසු නිෂ්පාදනය",
    titleEn: "MEDICINE PREPARATION",
    category: "MEDICINE PREPARATION",
    image: "/images/hero_hela_wedakama.jpg",
  },
  {
    id: 3,
    titleSi: "ඇතුගල්පුර ආයතනික පරිශ්‍රය",
    titleEn: "INSTITUTION",
    category: "INSTITUTION",
    image: "/images/figma/temple_tooth_kandy.jpg",
  },
  {
    id: 4,
    titleSi: "ස්වභාවික ඖෂධීය ද්‍රව්‍ය",
    titleEn: "HERBAL INGREDIENTS",
    category: "HERBAL INGREDIENTS",
    image: "/images/herbal_ingredients_bags.jpg",
  },
  {
    id: 5,
    titleSi: "උඩරට සාම්ප්‍රදායික කලා",
    titleEn: "KANDYAN ARTWORK",
    category: "KANDYAN ARTWORK",
    image: "/images/kandyan_dancer_ritual.jpg",
  },
  {
    id: 6,
    titleSi: "සුවදායී පරිසරය හා පෙරහැර",
    titleEn: "HEALING ENVIRONMENT",
    category: "HEALING ENVIRONMENT",
    image: "/images/figma/perahera_procession.png",
  },
  {
    id: 7,
    titleSi: "පුරාණ බිතුසිතුවම් කලාව",
    titleEn: "KANDYAN WALL PAINTING",
    category: "KANDYAN ARTWORK",
    image: "/images/kandyan_dancer_ritual.jpg",
  },
  {
    id: 8,
    titleSi: "වඩ්‍රයුදය සියුම් කැටයම්",
    titleEn: "WADRUYUDAYA DETAIL",
    category: "WADRUYUDAYA",
    image: "/images/figma/vajra_featured.png",
  },
  {
    id: 9,
    titleSi: "සාම්ප්‍රදායික ඖෂධ සකස් කිරීම",
    titleEn: "HERBAL PREPARATION",
    category: "MEDICINE PREPARATION",
    image: "/images/figma/traditional_herbalist.jpg",
  },
  {
    id: 10,
    titleSi: "පුස්කොළ පොත් ලේඛන",
    titleEn: "OLA LEAF MANUSCRIPT",
    category: "INSTITUTION",
    image: "/images/figma/heritage_5_164.png",
  },
  {
    id: 11,
    titleSi: "ඓතිහාසික විහාර කලා",
    titleEn: "TEMPLE ARTWORK",
    category: "KANDYAN ARTWORK",
    image: "/images/figma/temple_tooth_kandy.jpg",
  },
  {
    id: 12,
    titleSi: "සත්කාර කටයුතු",
    titleEn: "ACTIVITIES",
    category: "HEALING ENVIRONMENT",
    image: "/images/hero_hela_wedakama.jpg",
  },
];

const categories = [
  "ALL",
  "MEDICINE PREPARATION",
  "HERBAL INGREDIENTS",
  "HEALING ENVIRONMENT",
  "KANDYAN ARTWORK",
  "WADRUYUDAYA",
  "INSTITUTION",
];

export default function PhotosPage() {
  const [selectedCat, setSelectedCat] = useState("ALL");
  const [selectedPhoto, setSelectedPhoto] = useState<any>(null);

  const filteredItems =
    selectedCat === "ALL"
      ? galleryItems
      : galleryItems.filter((i) => i.category === selectedCat);

  return (
    <div className="min-h-screen bg-[#211D19] text-[#F5EBD8] flex flex-col selection:bg-[#C6A15B] selection:text-[#211D19]">
      <Nav />

      {/* 1. Page Hero Banner */}
      <section className="relative bg-[#211D19] py-20 lg:py-28 overflow-hidden border-b border-[#C6A15B]/30">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getAssetPath("/images/kandyan_dancer_ritual.jpg")}
            alt="Gallery Heritage"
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
              PHOTOS
            </span>
          </div>

          <h1 className="font-abhaya font-extrabold text-5xl sm:text-6xl lg:text-[76px] text-[#F5EBD8] tracking-tight">
            ඡායාරූප ගැලරිය
          </h1>

          <p className="font-cinzel text-sm sm:text-lg tracking-[0.25em] text-[#E2C98F] uppercase">
            PHOTO GALLERY
          </p>

          <div className="flex items-center justify-center gap-3 pt-2">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#C6A15B]" />
            <span className="text-[#C6A15B] text-sm">✦</span>
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#C6A15B]" />
          </div>
        </div>
      </section>

      {/* 2. Filter Category Pills */}
      <section className="bg-[#1C1815] py-6 border-b border-[#C6A15B]/20 sticky top-[84px] z-20 backdrop-blur-md bg-opacity-95">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto no-scrollbar py-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 rounded-full font-cinzel text-xs tracking-wider transition-all whitespace-nowrap ${
                  selectedCat === cat
                    ? "bg-[#C6A15B] text-[#211D19] font-bold shadow-md"
                    : "bg-transparent text-[#F5EBD8]/70 hover:text-[#E2C98F] border border-[#C6A15B]/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Photo Masonry Grid */}
      <section className="bg-[#211D19] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedPhoto(item)}
                className="group relative rounded-xl overflow-hidden bg-[#2A2420] border border-[#C6A15B]/40 shadow-xl cursor-pointer aspect-[4/3] transform hover:-translate-y-1 hover:border-[#E2C98F] transition-all duration-300"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getAssetPath(item.image)}
                  alt={item.titleEn}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />

                {/* Dark Vignette Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#211D19] via-[#211D19]/60 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="transform group-hover:-translate-y-1 transition-transform duration-300">
                    <span className="font-cinzel font-bold text-[10px] text-[#C6A15B] tracking-widest uppercase block mb-1">
                      {item.titleEn}
                    </span>
                    <h3 className="font-abhaya font-bold text-2xl text-[#F5EBD8] leading-tight">
                      {item.titleSi}
                    </h3>
                  </div>

                  {/* View Details prompt on hover */}
                  <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#C6A15B]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="font-yaldevi text-xs text-[#E2C98F]">
                      ඡායාරූපය බලන්න
                    </span>
                    <span className="w-7 h-7 rounded-full bg-[#C6A15B] text-[#211D19] font-bold flex items-center justify-center text-sm">
                      +
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#211D19] border border-[#C6A15B]/50 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#581C24] text-white flex items-center justify-center text-lg hover:bg-[#C6A15B] hover:text-[#211D19] transition-colors"
            >
              ✕
            </button>
            <div className="relative aspect-video w-full bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getAssetPath(selectedPhoto.image)}
                alt={selectedPhoto.titleEn}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-6 bg-[#181411] flex items-center justify-between">
              <div>
                <span className="font-cinzel text-xs text-[#C6A15B] tracking-widest uppercase">
                  {selectedPhoto.titleEn}
                </span>
                <h3 className="font-abhaya font-bold text-2xl text-[#F5EBD8]">
                  {selectedPhoto.titleSi}
                </h3>
              </div>
              <button
                onClick={() => setSelectedPhoto(null)}
                className="px-5 py-2 rounded border border-[#C6A15B] text-[#E2C98F] font-cinzel text-xs tracking-wider hover:bg-[#C6A15B] hover:text-[#211D19] transition-colors"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}

      <FooterSection />
    </div>
  );
}
