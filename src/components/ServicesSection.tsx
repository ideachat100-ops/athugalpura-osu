"use client";

import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";
import { useLanguage } from "@/context/LanguageContext";

const services = [
  {
    no: "NO. 01",
    titleSi: "හෙළ වෙදකම් උපදේශන",
    titleEn: "HELA WEDAKAMA CONSULTATION",
    descSi: "පාරම්පරික සිංහල වෙදකමේ ශාස්ත්‍රීය දැනුම මත පදනම් වූ ගෞරවනීය හා සැලකිලිමත් උපදේශන සේවාව.",
    descEn: "Unhurried, respectful consultations rooted in traditional Sinhala medical knowledge.",
    image: "/images/services/service_01.jpg",
  },
  {
    no: "NO. 02",
    titleSi: "ඖෂධීය සත්කාර සේවා",
    titleEn: "HERBAL TREATMENT SERVICES",
    descSi: "පාරම්පරික උරුමයට අනුකූලව සකසන ලද ස්වභාවික ඖෂධීය සත්කාර හා මඟපෙන්වීම්.",
    descEn: "Traditional herbal preparations and guidance, shared in the spirit of heritage practice.",
    image: "/images/services/service_02.jpg",
  },
  {
    no: "NO. 03",
    titleSi: "මන්ත්‍ර ශාස්ත්‍ර සේවා",
    titleEn: "MANTHRA SHASTHRAYA",
    descSi: "පාරම්පරික පරපුරෙන් සුරැකුණු සංස්කෘතික හා ගුප්ත මන්ත්‍ර ශාස්ත්‍රීය ශාන්තිකර්ම සේවා.",
    descEn: "Cultural mantra knowledge preserved and offered through the traditional lineage.",
    image: "/images/services/service_03.jpg",
  },
];

export default function ServicesSection() {
  const { lang } = useLanguage();

  return (
    <section className="bg-[#183A27] text-[#F5EBD8] pt-20 pb-16 relative overflow-hidden" id="services">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="font-cinzel text-xs tracking-[0.25em] text-[#C6A15B] uppercase block">
            {lang === "si" ? "අපගේ සේවාවන්" : "OUR SERVICES"}
          </span>
          <h2
            className={`${
              lang === "si" ? "font-abhaya font-bold text-4xl sm:text-5xl" : "font-cinzel font-bold text-3xl sm:text-4xl"
            } text-[#F5EBD8]`}
          >
            {lang === "si" ? "අපගේ සේවා" : "Sacred Healing Services"}
          </h2>
          <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair italic"} text-lg text-[#E2C98F]`}>
            {lang === "si"
              ? "පාරම්පරික උරුමයට ගරු කරමින් පිරිනමනු ලබන හෙළ සත්කාර සේවාවන්"
              : "Traditional healing practices, offered with respect for heritage"}
          </p>
          <div className="flex items-center justify-center gap-3 py-1">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#C6A15B]" />
            <span className="text-[#C6A15B] text-sm">✦</span>
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#C6A15B]" />
          </div>
        </div>

        {/* 3 Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
          {services.map((service) => (
            <div
              key={service.no}
              className="group rounded-xl overflow-hidden border border-[#C6A15B]/50 shadow-xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#E2C98F]"
            >
              {/* Top Half of Card: Heritage Service Photo */}
              <div className="bg-[#122B1E] aspect-[16/10] w-full relative overflow-hidden border-b border-[#C6A15B]/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getAssetPath(service.image)}
                  alt={lang === "si" ? service.titleSi : service.titleEn}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Bottom Half of Card: Warm Cream Container */}
              <div className="bg-[#FDFBF7] p-7 text-[#211D19] flex-1 flex flex-col justify-between">
                <div>
                  <span className="font-cinzel font-bold text-xs text-[#C6A15B] tracking-wider block mb-1">
                    {service.no}
                  </span>
                  <h3
                    className={`${
                      lang === "si" ? "font-abhaya font-bold text-2xl" : "font-cinzel font-bold text-lg tracking-wide"
                    } text-[#581C24] leading-snug mb-3`}
                  >
                    {lang === "si" ? service.titleSi : service.titleEn}
                  </h3>
                  <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm text-[#70513A] leading-relaxed mb-6`}>
                    {lang === "si" ? service.descSi : service.descEn}
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <Link
                    href="/services"
                    className={`flex-1 text-center py-2 px-3 border border-[#581C24] text-[#581C24] hover:bg-[#581C24] hover:text-white rounded ${
                      lang === "si" ? "font-abhaya font-semibold text-sm" : "font-cinzel font-bold text-[11px] uppercase tracking-wider"
                    } transition-colors`}
                  >
                    {lang === "si" ? "වැඩි විස්තර" : "Learn More"}
                  </Link>
                  <Link
                    href="/contact"
                    className={`flex-1 text-center py-2 px-3 bg-[#581C24] hover:bg-[#3B0A11] text-[#F5EBD8] rounded ${
                      lang === "si" ? "font-abhaya font-semibold text-sm" : "font-cinzel font-bold text-[11px] uppercase tracking-wider"
                    } transition-colors shadow`}
                  >
                    {lang === "si" ? "විමසන්න" : "Inquire"}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Services Button */}
        <div className="text-center mb-16">
          <Link
            href="/services"
            className={`inline-flex items-center justify-center bg-transparent hover:bg-[#C6A15B]/15 text-[#F5EBD8] ${
              lang === "si" ? "font-abhaya font-semibold text-base" : "font-cinzel font-bold text-xs tracking-wider uppercase"
            } px-8 py-3 rounded border border-[#C6A15B] transition-all`}
          >
            {lang === "si" ? "සියලු සේවා බලන්න" : "View All Services"}
          </Link>
        </div>
      </div>

      {/* Golden Traditional Liya Wela & Lion Border Band at Bottom */}
      <div className="w-full relative py-3 overflow-hidden border-t border-b border-[#C6A15B]/40 bg-[#122c1e]">
        <div
          className="w-full h-16 sm:h-20 lg:h-24 bg-repeat-x bg-center drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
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
