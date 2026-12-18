"use client";

import React, { useState } from "react";
import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";
import { useLanguage } from "@/context/LanguageContext";
import Nav from "@/components/Nav";
import FooterSection from "@/components/FooterSection";

interface GalleryItem {
  id: number;
  titleSi: string;
  titleEn: string;
  category: string;
  catLabelSi: string;
  image: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    titleSi: "ඇතුගල්පුර ඔසු වෙද මැදුරේ යන්ත්‍ර ජීවම් කරන අවස්ථවක්",
    titleEn: "SACRED BLESSING RITUAL",
    category: "RITUALS & CEREMONIES",
    catLabelSi: "පූජා හා චාරිත්‍ර",
    image: "/images/gallery/gallery_01.jpg",
  },
  {
    id: 2,
    titleSi: "ඇතුගල්පුර ඔසු වෙද මැදුරේ යන්ත්‍ර ජීවම් කරන අවස්ථවක්",
    titleEn: "GOKKOLA ALTAR & CEREMONY",
    category: "RITUALS & CEREMONIES",
    catLabelSi: "පූජා හා චාරිත්‍ර",
    image: "/images/gallery/gallery_02.jpg",
  },
  {
    id: 3,
    titleSi: "ඇතුගල්පුර ඔසු වෙද මැදුරේ යන්ත්‍ර ජීවම් කරන අවස්ථවක්",
    titleEn: "TRADITIONAL HEALING RITUAL",
    category: "RITUALS & CEREMONIES",
    catLabelSi: "පූජා හා චාරිත්‍ර",
    image: "/images/gallery/gallery_03.jpg",
  },
  {
    id: 4,
    titleSi: "ඇතුගල්පුර ඔසු වෙද මැදුරේ යන්ත්‍ර ජීවම් කරන අවස්ථවක්",
    titleEn: "COMMUNITY BLESSING SESSION",
    category: "HEALING ENVIRONMENT",
    catLabelSi: "වෙද මැදුරු පරිසරය",
    image: "/images/gallery/gallery_04.jpg",
  },
  {
    id: 5,
    titleSi: "ඇතුගල්පුර ඔසු වෙද මැදුරේ යන්ත්‍ර ජීවම් කරන අවස්ථවක්",
    titleEn: "PAVILION RITUAL GATHERING",
    category: "HEALING ENVIRONMENT",
    catLabelSi: "වෙද මැදුරු පරිසරය",
    image: "/images/gallery/gallery_05.jpg",
  },
  {
    id: 6,
    titleSi: "සුවඳ දූප ජීවම් කරන අවසථවක්",
    titleEn: "SACRED INCENSE & OFFERINGS",
    category: "RITUALS & CEREMONIES",
    catLabelSi: "පූජා හා චාරිත්‍ර",
    image: "/images/gallery/gallery_06.jpg",
  },
  {
    id: 7,
    titleSi: "වද්‍රායුදය පිලිබද විමර්ශනාත්මක ගවේෂණය",
    titleEn: "ANCIENT HERITAGE SITE",
    category: "INSTITUTION",
    catLabelSi: "ආයතනය",
    image: "/images/gallery/gallery_07.jpg",
  },
  {
    id: 8,
    titleSi: "වද්‍රායුදය පිලිබද විමර්ශනාත්මක ගවේෂණය",
    titleEn: "HERITAGE LINEAGE PORTRAIT",
    category: "INSTITUTION",
    catLabelSi: "ආයතනය",
    image: "/images/gallery/gallery_08.jpg",
  },
  {
    id: 9,
    titleSi: "වද්‍රායුදය පිලිබද විමර්ශනාත්මක ගවේෂණය",
    titleEn: "TRADITIONAL ATTIRE & HERITAGE",
    category: "INSTITUTION",
    catLabelSi: "ආයතනය",
    image: "/images/gallery/gallery_09.jpg",
  },
  {
    id: 10,
    titleSi: "ඇතුගල්පුර ඔසු වෙද මැදුරේ යන්ත්‍ර ජීවම් කරන අවස්ථවක්",
    titleEn: "HANDCRAFTED GOKKOLA ART",
    category: "KANDYAN ARTWORK",
    catLabelSi: "උඩරට කලා නිර්මාණ",
    image: "/images/gallery/gallery_10.jpg",
  },
  {
    id: 11,
    titleSi: "සාම්ප්‍රදායික ඖෂධ සැකසීම",
    titleEn: "HERBAL & SEED PREPARATION",
    category: "MEDICINE PREPARATION",
    catLabelSi: "ඖෂධ පිළියෙළ කිරීම",
    image: "/images/gallery/gallery_11.jpg",
  },
  {
    id: 12,
    titleSi: "ඇතුගල්පුර ඔසු වෙද මැදුරේ තෙල් ජීවම් කරන අවස්ථවක්",
    titleEn: "SACRED SHRINE & DECOCTION",
    category: "MEDICINE PREPARATION",
    catLabelSi: "ඖෂධ පිළියෙළ කිරීම",
    image: "/images/gallery/gallery_12.jpg",
  },
  {
    id: 13,
    titleSi: "මාධ්‍ය සාකච්ඡා හා දැනුම බෙදාගැනීම",
    titleEn: "MEDIA & WISDOM SHARING",
    category: "INSTITUTION",
    catLabelSi: "ආයතනය",
    image: "/images/gallery/gallery_13.jpg",
  },
  {
    id: 14,
    titleSi: "මහා සංඝරත්නයේ ආශිර්වාදය",
    titleEn: "MONASTIC BLESSING & DIALOGUE",
    category: "HEALING ENVIRONMENT",
    catLabelSi: "වෙද මැදුරු පරිසරය",
    image: "/images/gallery/gallery_14.jpg",
  },
  {
    id: 15,
    titleSi: "ඇතුගල්පුර ඔසු වෙද මැදුරේ යන්ත්‍ර ජීවම් කරන අවස්ථවක්",
    titleEn: "SACRED THREAD & OFFERINGS",
    category: "RITUALS & CEREMONIES",
    catLabelSi: "පූජා හා චාරිත්‍ර",
    image: "/images/gallery/gallery_15.jpg",
  },
];

const categories = [
  { key: "ALL", labelSi: "සියල්ල", labelEn: "ALL" },
  { key: "RITUALS & CEREMONIES", labelSi: "පූජා හා චාරිත්‍ර", labelEn: "RITUALS & CEREMONIES" },
  { key: "MEDICINE PREPARATION", labelSi: "ඖෂධ පිළියෙළ කිරීම", labelEn: "MEDICINE PREPARATION" },
  { key: "HEALING ENVIRONMENT", labelSi: "වෙද මැදුරු පරිසරය", labelEn: "HEALING ENVIRONMENT" },
  { key: "KANDYAN ARTWORK", labelSi: "උඩරට කලා නිර්මාණ", labelEn: "KANDYAN ARTWORK" },
  { key: "INSTITUTION", labelSi: "ආයතනය", labelEn: "INSTITUTION" },
];

export default function PhotosPage() {
  const { lang } = useLanguage();
  const [selectedCat, setSelectedCat] = useState("ALL");
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  const filteredItems =
    selectedCat === "ALL"
      ? galleryItems
      : galleryItems.filter((i) => i.category === selectedCat);

  const selectedIndex = selectedPhoto
    ? filteredItems.findIndex((item) => item.id === selectedPhoto.id)
    : -1;

  const showPrevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex > 0) {
      setSelectedPhoto(filteredItems[selectedIndex - 1]);
    } else if (filteredItems.length > 0) {
      setSelectedPhoto(filteredItems[filteredItems.length - 1]);
    }
  };

  const showNextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex >= 0 && selectedIndex < filteredItems.length - 1) {
      setSelectedPhoto(filteredItems[selectedIndex + 1]);
    } else if (filteredItems.length > 0) {
      setSelectedPhoto(filteredItems[0]);
    }
  };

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
              {lang === "si" ? "මුල් පිටුව" : "HOME"}
            </Link>
            <span className="text-xs">/</span>
            <span className="font-cinzel font-bold text-xs tracking-[0.2em] text-[#E2C98F]">
              {lang === "si" ? "ඡායාරූප" : "PHOTOS"}
            </span>
          </div>

          <h1
            className={`${
              lang === "si" ? "font-abhaya font-extrabold text-5xl sm:text-6xl lg:text-[76px]" : "font-cinzel font-bold text-4xl sm:text-5xl lg:text-6xl"
            } text-[#F5EBD8] tracking-tight`}
          >
            {lang === "si" ? "ඡායාරූප ගැලරිය" : "Photo Gallery"}
          </h1>

          <p className="font-cinzel text-sm sm:text-lg tracking-[0.25em] text-[#E2C98F] uppercase">
            {lang === "si" ? "අපගේ උරුමය සහ චාරිත්‍ර එකතුව" : "HERITAGE RITUALS & MOMENTS"}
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
                key={cat.key}
                onClick={() => setSelectedCat(cat.key)}
                className={`px-4 py-2 rounded-full ${
                  lang === "si" ? "font-yaldevi text-xs" : "font-cinzel text-xs tracking-wider"
                } transition-all whitespace-nowrap ${
                  selectedCat === cat.key
                    ? "bg-[#C6A15B] text-[#211D19] font-bold shadow-md"
                    : "bg-transparent text-[#F5EBD8]/70 hover:text-[#E2C98F] border border-[#C6A15B]/30"
                }`}
              >
                {lang === "si" ? cat.labelSi : cat.labelEn}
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
                className="group relative rounded-xl overflow-hidden bg-[#2A2420] border border-[#C6A15B]/40 shadow-xl cursor-pointer aspect-[4/5] transform hover:-translate-y-1 hover:border-[#E2C98F] transition-all duration-300"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getAssetPath(item.image)}
                  alt={lang === "si" ? item.titleSi : item.titleEn}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />

                {/* Dark Vignette Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#211D19] via-[#211D19]/60 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="transform group-hover:-translate-y-1 transition-transform duration-300">
                    <span className="font-cinzel font-bold text-[10px] text-[#C6A15B] tracking-widest uppercase block mb-1">
                      {lang === "si" ? item.catLabelSi : item.category}
                    </span>
                    <h3
                      className={`${
                        lang === "si" ? "font-abhaya font-bold text-2xl" : "font-cinzel font-bold text-base uppercase tracking-wide"
                      } text-[#F5EBD8] leading-tight`}
                    >
                      {lang === "si" ? item.titleSi : item.titleEn}
                    </h3>
                  </div>

                  {/* View Details prompt on hover */}
                  <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#C6A15B]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className={`${lang === "si" ? "font-yaldevi" : "font-cinzel uppercase tracking-wider"} text-xs text-[#E2C98F]`}>
                      {lang === "si" ? "ඡායාරූපය බලන්න" : "View Photo"}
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
              aria-label={lang === "si" ? "වසන්න" : "Close lightbox"}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#581C24] text-white flex items-center justify-center text-lg hover:bg-[#C6A15B] hover:text-[#211D19] transition-colors"
            >
              ✕
            </button>
            <div className="relative h-[65vh] sm:h-[72vh] w-full bg-black flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getAssetPath(selectedPhoto.image)}
                alt={lang === "si" ? selectedPhoto.titleSi : selectedPhoto.titleEn}
                className="w-full h-full object-contain"
              />
              {filteredItems.length > 1 && (
                <>
                  <button
                    onClick={showPrevPhoto}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#211D19]/80 border border-[#C6A15B]/50 text-[#E2C98F] hover:bg-[#C6A15B] hover:text-[#211D19] flex items-center justify-center text-lg transition-colors"
                  >
                    ‹
                  </button>
                  <button
                    onClick={showNextPhoto}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#211D19]/80 border border-[#C6A15B]/50 text-[#E2C98F] hover:bg-[#C6A15B] hover:text-[#211D19] flex items-center justify-center text-lg transition-colors"
                  >
                    ›
                  </button>
                </>
              )}
            </div>
            <div className="p-6 bg-[#181411] flex items-center justify-between gap-4">
              <div>
                <span className="font-cinzel text-xs text-[#C6A15B] tracking-widest uppercase block">
                  {lang === "si" ? selectedPhoto.catLabelSi : selectedPhoto.category}
                </span>
                <h3 className={`${lang === "si" ? "font-abhaya font-bold text-2xl" : "font-cinzel font-bold text-lg uppercase"} text-[#F5EBD8]`}>
                  {lang === "si" ? selectedPhoto.titleSi : selectedPhoto.titleEn}
                </h3>
              </div>
              <button
                onClick={() => setSelectedPhoto(null)}
                className="px-5 py-2 rounded border border-[#C6A15B] text-[#E2C98F] font-cinzel text-xs tracking-wider hover:bg-[#C6A15B] hover:text-[#211D19] transition-colors shrink-0"
              >
                {lang === "si" ? "වසන්න" : "CLOSE"}
              </button>
            </div>
          </div>
        </div>
      )}

      <FooterSection />
    </div>
  );
}
