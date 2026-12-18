"use client";

import React, { useState } from "react";
import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";
import Nav from "@/components/Nav";
import FooterSection from "@/components/FooterSection";

interface ServiceItem {
  num: string;
  titleSi: string;
  titleEn: string;
  desc: string;
  image: string;
}

const servicesList: ServiceItem[] = [
  {
    num: "NO. 01",
    titleSi: "කේන්දර බැලීම",
    titleEn: "HOROSCOPE READING",
    desc: "Horoscope readings are conducted using traditional methods.",
    image: "/images/services/service_01.jpg",
  },
  {
    num: "NO. 02",
    titleSi: "ඖෂධීය සත්කාර සේවා",
    titleEn: "TRADITIONAL HERBAL TREATMENT",
    desc: "Herbal preparations and guidance shared in the spirit of heritage practice.",
    image: "/images/services/service_02.jpg",
  },
  {
    num: "NO. 03",
    titleSi: "මන්ත්‍ර ශාස්ත්‍ර සේවා",
    titleEn: "MANTHRA SHASTHRAYA SERVICES",
    desc: "Cultural mantra knowledge preserved and offered through the traditional lineage.",
    image: "/images/services/service_03.jpg",
  },
  {
    num: "NO. 04",
    titleSi: "නැකත් පත්‍ර සැදීම",
    titleEn: "PREPARATION OF AUSPICIOUS TIME CHARTS",
    desc: "For wedding occasions",
    image: "/images/services/service_04.jpg",
  },
  {
    num: "NO. 05",
    titleSi: "නිවස ආරක්ෂා කිරීම.",
    titleEn: "PROTECTING THE HOME.",
    desc: "Security measures for homes",
    image: "/images/services/service_05.jpg",
  },
];

const specialServicesList: ServiceItem[] = [
  {
    num: "NO. 06",
    titleSi: "නවග්‍රහා පූජාවන් පැවැත්වීම",
    titleEn: "NAWAGRAHA PUJA CEREMONIES",
    desc: "සෙනසුරු, රාහු ඇතුළු නවග්‍රහ අපල දුරුකර සෙත් ශාන්තිය උදා කිරීම සඳහා පවත්වන සාම්ප්‍රදායික නවග්‍රහ පූජාවන්.",
    image: "/images/gallery/gallery_04.jpg",
  },
  {
    num: "NO. 07",
    titleSi: "වින දෝෂ ඉවත් කිරීම",
    titleEn: "WINA DOSHA REMOVAL",
    desc: "අණවින, කොඩිවින හා අමනුෂ්‍ය දෝෂ ඉවත් කර පවුලේ සහ නිවසේ ආරක්ෂාව සලසා දීමේ සාම්ප්‍රදායික ශාන්තිකර්ම.",
    image: "/images/gallery/gallery_03.jpg",
  },
  {
    num: "NO. 08",
    titleSi: "යන්ත්‍ර පැළඳවීම",
    titleEn: "SACRED YANTHRA WEARING",
    desc: "කේන්ද්‍ර පරීක්ෂාවෙන් පසු පුද්ගලයාට ගැලපෙන යන්ත්‍ර නිසි නැකැත් හා වත්පිළිවෙත් අනුව ජීවම් කර පැළඳවීම.",
    image: "/images/services/service_03.jpg",
  },
  {
    num: "NO. 09",
    titleSi: "වඩ්‍රායුද ජීවම් කිරීම",
    titleEn: "WADRUYUDAYA ENERGIZING RITUAL",
    desc: "පුද්ගලයාගේ කේන්ද්‍ර සටහන හා ග්‍රහ පිහිටීම පරීක්ෂා කර සුදුසු නැකතින් රාජ තෙල් 07න් එකක් ගැබ් කර වඩ්‍රායුදය ජීවම් කිරීම.",
    image: "/images/products/vajra_main.jpg",
  },
  {
    num: "NO. 10",
    titleSi: "බහිරව පූජා තැබීම හා පැවැත්වීම",
    titleEn: "BAHIRAWA PUJA CEREMONIES",
    desc: "නිවාස, ඉඩකඩම් හා ව්‍යාපාරික ස්ථානවල භූමි ආරක්ෂාව හා සශ්‍රීකත්වය උදෙසා පාරම්පරික පිළිවෙතට බහිරව පූජා පැවැත්වීම.",
    image: "/images/gallery/gallery_15.jpg",
  },
  {
    num: "NO. 11",
    titleSi: "පොරොන්දම් ගැලපීම",
    titleEn: "PORONDAM MATCHING",
    desc: "විවාහ අපේක්ෂිත දෙපළගේ කේන්ද්‍ර සටහන් පාරම්පරික ජ්‍යොතිෂ ශාස්ත්‍රානුකූලව පරීක්ෂා කර පොරොන්දම් ගැලපීම.",
    image: "/images/services/service_01.jpg",
  },
  {
    num: "NO. 12",
    titleSi: "මුල් ගල් නැකත් සැදීම",
    titleEn: "FOUNDATION STONE NEKATH",
    desc: "නව නිවාස හා ගොඩනැගිලි ඉදිකිරීමේදී මුල් ගල තැබීමට වාස්තු හා ශුභ මුහුර්ත නැකත් පත්‍ර සැකසීම.",
    image: "/images/services/service_04.jpg",
  },
  {
    num: "NO. 13",
    titleSi: "ව්‍යාපාර දියුණුවට තෙල් වර්ග හා යන්ත්‍ර ජීවම් කිරීම",
    titleEn: "BUSINESS PROSPERITY OILS & YANTHRA",
    desc: "ව්‍යාපාරික ස්ථානවල ආකර්ෂණය, සශ්‍රීකත්වය හා දියුණුව උදෙසා සාම්ප්‍රදායික තෙල් වර්ග සහ යන්ත්‍ර ජීවම් කර ලබා දීම.",
    image: "/images/products/oil_01.jpg",
  },
  {
    num: "NO. 14",
    titleSi: "අධ්‍යාපන කටයුතු සඳහා යන්ත්‍ර පැළඳවීම",
    titleEn: "EDUCATION & WISDOM YANTHRA",
    desc: "දූ දරුවන්ගේ ධාරණ ශක්තිය, විභාග ජයග්‍රහණය සහ අධ්‍යාපනික දියුණුව උදෙසා සරස්වතී යන්ත්‍ර ආදිය ජීවම් කර පැළඳවීම.",
    image: "/images/products/oil_07.jpg",
  },
  {
    num: "NO. 15",
    titleSi: "රාජ වශීයට හා දියුණුවට තෙල් වර්ග ලබා දීම හා යන්ත්‍ර පැළඳීම",
    titleEn: "RAJA WASHEE OILS & YANTHRA",
    desc: "සමාජ ආකර්ෂණය, ගෞරවය, රාජ වශීය හා පෞද්ගලික දියුණුව උදෙසා විශේෂිත රාජ තෙල් වර්ග සහ යන්ත්‍ර ලබා දීම.",
    image: "/images/products/oil_12.jpg",
  },
  {
    num: "NO. 16",
    titleSi: "ජයග්‍රහණ සඳහා යන්ත්‍ර පැළඳවීම",
    titleEn: "VICTORY & SUCCESS YANTHRA",
    desc: "තරඟ විභාග, වෘත්තීය අභියෝග හා ජීවිතයේ විවිධ කටයුතුවලින් ජයග්‍රහණ අත්පත් කරගැනීම සඳහා යන්ත්‍ර ජීවම් කර පැළඳවීම.",
    image: "/images/products/oil_03.jpg",
  },
  {
    num: "NO. 17",
    titleSi: "ග්‍රහ අපල වලට යන්ත්‍ර පැළඳවීම",
    titleEn: "PLANETARY AFFLICTION PROTECTION",
    desc: "සෙනසුරු, රාහු, කේතු ආදී ග්‍රහ අපල හා ඒරාෂ්ටක දෝෂ සමනය කරගැනීම සඳහා නිසි නැකතින් යන්ත්‍ර ජීවම් කර පැළඳවීම.",
    image: "/images/gallery/gallery_01.jpg",
  },
  {
    num: "NO. 18",
    titleSi: "භූමි දෝෂ පරීක්ෂාව",
    titleEn: "BHOOMI DOSHA LAND INSPECTION",
    desc: "නිවාස සහ ඉඩකඩම්වල පවතින භූමි දෝෂ හා වාස්තු දෝෂ පාරම්පරික ශාස්ත්‍රීය ක්‍රමවේදයන්ට අනුව පරීක්ෂා කර පිළියම් යෙදීම.",
    image: "/images/services/service_05.jpg",
  },
];

const steps = [
  {
    num: "1",
    titleSi: "සම්බන්ධ වන්න",
    titleEn: "REACH OUT",
    desc: "Contact us by phone, WhatsApp or the enquiry form.",
  },
  {
    num: "2",
    titleSi: "උපදේශනය",
    titleEn: "CONSULTATION",
    desc: "Share your questions in an unhurried conversation.",
  },
  {
    num: "3",
    titleSi: "සම්ප්‍රදායික මග පෙන්වීම",
    titleEn: "TRADITIONAL GUIDANCE",
    desc: "Receive guidance rooted in Hela Wedakama.",
  },
  {
    num: "4",
    titleSi: "පසු විපරම",
    titleEn: "FOLLOW-UP",
    desc: "Stay in touch for further questions and support.",
  },
];

// Reusable Traditional Lotus Watermark / Emblem
function LotusEmblem() {
  return (
    <div className="w-10 h-10 relative flex items-center justify-center text-[#C6A15B] select-none">
      <svg
        viewBox="0 0 48 48"
        fill="currentColor"
        className="w-8 h-8 opacity-90 drop-shadow-sm"
      >
        <path d="M24 4 C24 14, 18 20, 4 24 C18 28, 24 34, 24 44 C24 34, 30 28, 44 24 C30 20, 24 14, 24 4 Z" />
        <circle cx="24" cy="24" r="3.5" fill="#E2C98F" />
      </svg>
    </div>
  );
}

function ServiceCard({
  service,
  onSelect,
}: {
  service: ServiceItem;
  onSelect: (s: ServiceItem) => void;
}) {
  return (
    <div className="group rounded-xl overflow-hidden border border-[#C6A15B]/50 shadow-xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#E2C98F] hover:shadow-2xl">
      {/* Top Half of Card: Heritage Service Photo */}
      <div className="bg-[#183A27] aspect-[16/10] w-full relative overflow-hidden border-b border-[#C6A15B]/30">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={getAssetPath(service.image)}
          alt={service.titleEn}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Bottom Half of Card: Clean Cream Background */}
      <div className="bg-[#FDFBF7] p-7 flex-1 flex flex-col justify-between space-y-5">
        <div>
          <span className="font-cinzel font-bold text-xs text-[#70513A] tracking-widest uppercase block mb-1">
            {service.num}
          </span>
          <h3 className="font-abhaya font-bold text-2xl sm:text-[26px] text-[#581C24] leading-tight">
            {service.titleSi}
          </h3>
          <span className="font-cinzel font-bold text-[11px] sm:text-xs text-[#211D19] tracking-wider block uppercase mt-1">
            {service.titleEn}
          </span>
          <p className="font-yaldevi text-sm text-[#211D19]/80 leading-relaxed mt-3">
            {service.desc}
          </p>
        </div>

        {/* Buttons */}
        <div className="pt-4 border-t border-[#C6A15B]/20 flex items-center gap-3">
          <button
            type="button"
            onClick={() => onSelect(service)}
            className="flex-1 py-2.5 rounded bg-white hover:bg-[#FAF6EF] text-[#211D19] border border-[#C6A15B]/60 font-abhaya font-semibold text-sm transition-colors text-center shadow-sm cursor-pointer"
          >
            වැඩි විස්තර
          </button>
          <Link
            href="/contact"
            className="flex-1 py-2.5 rounded bg-[#581C24] hover:bg-[#431219] text-[#F5EBD8] font-abhaya font-semibold text-sm transition-colors text-center shadow-sm"
          >
            විමසන්න
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <div className="min-h-screen bg-[#211D19] text-[#F5EBD8] flex flex-col selection:bg-[#C6A15B] selection:text-[#211D19]">
      <Nav />

      {/* 1. Page Hero Banner */}
      <section className="relative bg-[#211D19] py-20 lg:py-28 overflow-hidden border-b border-[#C6A15B]/30">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getAssetPath("/images/figma/kandyan_dancer_hero.jpg")}
            alt="Kandyan Traditional Arts"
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
              SERVICES
            </span>
          </div>

          <h1 className="font-abhaya font-extrabold text-5xl sm:text-6xl lg:text-[76px] text-[#F5EBD8] tracking-tight">
            අපගේ සේවා
          </h1>

          <p className="font-cinzel text-sm sm:text-lg tracking-[0.25em] text-[#E2C98F] uppercase">
            OUR TRADITIONAL SERVICES
          </p>

          <div className="flex items-center justify-center gap-3 pt-2">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#C6A15B]" />
            <span className="text-[#C6A15B] text-sm">✦</span>
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#C6A15B]" />
          </div>
        </div>
      </section>

      {/* 2. Intro Statement */}
      <section className="bg-[#F5EBD8] text-[#211D19] py-16 text-center border-b border-[#C6A15B]/30">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-playfair text-2xl sm:text-3xl text-[#581C24] leading-relaxed mb-4">
            Traditional consultations and heritage practices, offered with care.
          </h2>
          <p className="font-playfair italic text-sm sm:text-base text-[#70513A]">
            Our services are traditional and cultural in nature. We do not promise guaranteed cures or outcomes.
          </p>
        </div>
      </section>

        {/* 3. Services Grid matching Figma design strictly */}
        <section className="relative bg-[#F5EBD8] text-[#211D19] py-20 lg:py-28 overflow-hidden">
          {/* Traditional Kandyan Lotus Ceiling Artwork Background */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getAssetPath("/images/services_lotus_ceiling_bg.jpg")}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover object-center opacity-55"
            />
            <div className="absolute inset-0 bg-[#F5EBD8]/25" />
          </div>

          <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Cards 1 through 5 */}
              {servicesList.map((s) => (
                <ServiceCard key={s.num} service={s} onSelect={setSelectedService} />
              ))}

              {/* Card 6: Special "Need Guidance" Maroon Card */}
              <div className="rounded-xl overflow-hidden bg-[#581C24] border border-[#C6A15B]/60 shadow-xl flex flex-col justify-between p-8 text-center text-[#F5EBD8] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl relative">
                <div className="space-y-4 my-auto py-6">
                  <div className="flex justify-center">
                    <LotusEmblem />
                  </div>

                  <h3 className="font-abhaya font-extrabold text-3xl sm:text-4xl text-[#F5EBD8] leading-tight">
                    මග පෙන්වීමක් අවශ්‍යද?
                  </h3>

                  <p className="font-playfair text-base sm:text-[17px] text-[#E2C98F] leading-relaxed max-w-xs mx-auto">
                    Not sure which service is right? Speak with us and we will gladly guide you.
                  </p>

                  <div className="pt-4">
                    <Link
                      href="/contact"
                      className="inline-block w-full py-3.5 px-6 rounded bg-[#C6A15B] hover:bg-[#E2C98F] text-[#211D19] font-abhaya font-bold text-lg shadow-md transition-all transform hover:-translate-y-0.5"
                    >
                      අප හා සම්බන්ධ වන්න
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Specialised Pujas, Yanthra-Manthra & Nekath Services */}
        <section className="bg-[#211D19] text-[#F5EBD8] py-20 lg:py-28 border-t border-[#C6A15B]/30" id="special-services">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
              <span className="font-cinzel text-xs tracking-[0.25em] text-[#C6A15B] uppercase block">
                SACRED RITUALS &amp; SPECIALISED SERVICES
              </span>
              <h2 className="font-abhaya font-extrabold text-4xl sm:text-5xl text-[#F5EBD8] leading-tight">
                විශේෂිත පූජා, යන්ත්‍ර මන්ත්‍ර හා ශාස්ත්‍රීය සේවාවන්
              </h2>
              <p className="font-playfair text-lg text-[#E2C98F] italic">
                Traditional pujas, energizing rituals, and auspicious guidance conducted with strict lineage observance
              </p>
              <div className="flex items-center justify-center gap-3 pt-1">
                <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#C6A15B]" />
                <span className="text-[#C6A15B] text-sm">✦</span>
                <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#C6A15B]" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {specialServicesList.map((s) => (
                <ServiceCard key={s.num} service={s} onSelect={setSelectedService} />
              ))}
            </div>
          </div>
        </section>

        {/* 5. How It Works Section */}
        <section className="bg-[#183A27] text-[#F5EBD8] py-20 lg:py-28 border-t border-[#C6A15B]/30">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
                  <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
                      <span className="font-cinzel text-xs tracking-[0.25em] text-[#C6A15B] uppercase block">
                        THE PROCESS
                      </span>
                        <h2 className="font-abhaya font-extrabold text-4xl sm:text-5xl text-[#F5EBD8]">
                          සේවාව ලබාගන්නා ආකාරය
                        </h2>
                          <p className="font-playfair text-lg text-[#E2C98F] italic">
                            A simple, respectful step-by-step approach
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                          {steps.map((st) => (
                            <div
                              key={st.num}
                              className="bg-[#122B1E] p-8 rounded-xl border border-[#C6A15B]/40 shadow-xl flex flex-col justify-between hover:border-[#E2C98F] transition-all"
                            >
                              <div>
                                  <div className="w-10 h-10 rounded-full bg-[#C6A15B] text-[#211D19] font-cinzel font-bold text-base flex items-center justify-center mb-4 shadow">
                                    {st.num}
                                  </div>
                                    <h3 className="font-abhaya font-bold text-2xl text-[#F5EBD8] mb-1">
                                      {st.titleSi}
                                    </h3>
                                      <span className="font-cinzel font-bold text-[11px] text-[#C6A15B] tracking-wider block mb-3 uppercase">
                                        {st.titleEn}
                                      </span>
                                        <p className="font-playfair text-sm text-[#F5EBD8]/80 leading-relaxed">
                                          {st.desc}
                                        </p>
                                      </div>
                                    </div>
            ))}
                                </div>
                              </div>
                            </section>

      {/* 5. CTA Band */ }
                            < section className = "bg-[#C6A15B] text-[#211D19] py-14" >
                            <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
                              <div>
                                <h2 className="font-abhaya font-extrabold text-3xl sm:text-4xl text-[#211D19]">
                                  උපදේශනයක් වෙන්කරවා ගන්න
                                </h2>
                                <p className="font-playfair text-base sm:text-lg text-[#3E1219]">
                                  Reach out to arrange a traditional consultation.
                                </p>
                              </div>
                              <a
                                href="tel:+94768986981"
                                className="inline-flex items-center justify-center bg-[#581C24] hover:bg-[#431219] text-[#F5EBD8] font-abhaya font-bold text-lg px-8 py-3.5 rounded shadow-lg transition-all transform hover:-translate-y-0.5"
                              >
                                දැන් අමතන්න
                              </a>
                            </div>
      </section>

                        {/* Details Modal */}
                        {selectedService && (
                          <div
                            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
                            onClick={() => setSelectedService(null)}
                          >
                            <div
                              className="bg-[#FDFBF7] text-[#211D19] max-w-lg w-full rounded-2xl p-8 border-2 border-[#C6A15B] shadow-2xl relative"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <button
                                type="button"
                                onClick={() => setSelectedService(null)}
                                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-[#211D19]/80 text-[#F5EBD8] hover:text-[#C6A15B] font-bold text-base flex items-center justify-center cursor-pointer"
                              >
                                ✕
                              </button>
                              <div className="aspect-[16/9] w-full rounded-xl overflow-hidden mb-5 border border-[#C6A15B]/40 bg-[#183A27]">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={getAssetPath(selectedService.image)}
                                  alt={selectedService.titleEn}
                                  className="w-full h-full object-cover object-top"
                                />
                              </div>
                              <span className="font-cinzel font-bold text-xs text-[#70513A] tracking-widest uppercase block mb-1">
                                {selectedService.num}
                              </span>
                              <h3 className="font-abhaya font-bold text-3xl text-[#581C24] mb-1">
                                {selectedService.titleSi}
                              </h3>
                              <span className="font-cinzel font-bold text-xs text-[#211D19] tracking-wider block mb-4 uppercase">
                                {selectedService.titleEn}
                              </span>
                              <div className="h-[1px] w-20 bg-[#C6A15B] mb-4" />
                              <p className="font-yaldevi text-base text-[#211D19]/90 leading-relaxed mb-6">
                                {selectedService.desc}
                              </p>
                              <div className="flex gap-4">
                                <Link
                                  href="/contact"
                                  className="flex-1 text-center py-3 rounded bg-[#581C24] text-white font-abhaya font-bold text-base hover:bg-[#431219] transition-colors"
                                >
                                  විමසීමක් කරන්න
                                </Link>
                                <button
                                  onClick={() => setSelectedService(null)}
                                  className="px-6 py-3 rounded border border-[#C6A15B] font-cinzel text-xs font-bold hover:bg-[#FAF6EF]"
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
