"use client";

import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";

const services = [
  {
    no: "NO. 01",
    titleSi: "හෙළ වෙදකම් උපදේශන",
    titleEn: "HELA WEDAKAMA CONSULTATION",
    desc: "Unhurried, respectful consultations rooted in traditional Sinhala medical knowledge.",
  },
  {
    no: "NO. 02",
    titleSi: "ඖෂධීය සත්කාර සේවා",
    titleEn: "HERBAL TREATMENT SERVICES",
    desc: "Traditional herbal preparations and guidance, shared in the spirit of heritage practice.",
  },
  {
    no: "NO. 03",
    titleSi: "මන්ත්‍ර ශාස්ත්‍ර සේවා",
    titleEn: "MANTHRA SHASTHRAYA",
    desc: "Cultural mantra knowledge preserved and offered through the traditional lineage.",
  },
];

export default function ServicesSection() {
  return (
    <section className="bg-[#183A27] text-[#F5EBD8] pt-20 pb-16 relative overflow-hidden" id="services">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="font-cinzel text-xs tracking-[0.25em] text-[#C6A15B] uppercase block">
            OUR SERVICES
          </span>
          <h2 className="font-abhaya font-bold text-4xl sm:text-5xl text-[#F5EBD8]">
            අපගේ සේවා
          </h2>
          <p className="font-playfair text-lg text-[#E2C98F] italic">
            Traditional healing practices, offered with respect for heritage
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
              className="rounded-xl overflow-hidden border border-[#C6A15B]/50 shadow-xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#E2C98F]"
            >
              {/* Top Half of Card: Dark Green with gold emblem */}
              <div className="bg-[#122B1E] p-8 flex flex-col items-center justify-center text-center border-b border-[#C6A15B]/40 min-h-[170px]">
                <span className="text-3xl text-[#C6A15B] mb-2">✦</span>
                <span className="font-cinzel text-xs font-bold tracking-[0.15em] text-[#E2C98F] uppercase">
                  SERVICE ILLUSTRATION
                </span>
                <span className="font-playfair text-xs text-[#F5EBD8]/70 italic mt-0.5">
                  Kandyan-style artwork
                </span>
              </div>

              {/* Bottom Half of Card: Warm Cream Container */}
              <div className="bg-[#FDFBF7] p-7 text-[#211D19] flex-1 flex flex-col justify-between">
                <div>
                  <span className="font-cinzel font-bold text-xs text-[#C6A15B] tracking-wider block mb-1">
                    {service.no}
                  </span>
                  <h3 className="font-abhaya font-bold text-2xl text-[#581C24] leading-snug mb-1">
                    {service.titleSi}
                  </h3>
                  <span className="font-cinzel font-bold text-[13px] text-[#211D19] tracking-wider block mb-3">
                    {service.titleEn}
                  </span>
                  <p className="font-playfair text-sm text-[#70513A] leading-relaxed mb-6">
                    {service.desc}
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <a
                    href="#contact"
                    className="flex-1 text-center py-2 px-3 border border-[#581C24] text-[#581C24] hover:bg-[#581C24] hover:text-white rounded font-abhaya font-semibold text-sm transition-colors"
                  >
                    වැඩි විස්තර
                  </a>
                  <a
                    href="https://wa.me/94771234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2 px-3 bg-[#581C24] hover:bg-[#3B0A11] text-[#F5EBD8] rounded font-abhaya font-semibold text-sm transition-colors shadow"
                  >
                    විමසන්න
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Services Button */}
        <div className="text-center mb-16">
          <a
            href="#contact"
            className="inline-flex items-center justify-center bg-transparent hover:bg-[#C6A15B]/15 text-[#F5EBD8] font-abhaya font-semibold text-base px-8 py-3 rounded border border-[#C6A15B] transition-all"
          >
            සියලු සේවා බලන්න
          </a>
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
