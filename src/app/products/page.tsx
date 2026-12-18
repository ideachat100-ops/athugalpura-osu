"use client";

import React, { useState } from "react";
import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";
import { catalogProducts, sacredOils, type CatalogProduct } from "@/data/products";
import CatalogProductCard from "@/components/CatalogProductCard";
import ProductDetailModal from "@/components/ProductDetailModal";
import VajrayudayaHistoryPanel from "@/components/VajrayudayaHistoryPanel";
import Nav from "@/components/Nav";
import FooterSection from "@/components/FooterSection";
import { useLanguage } from "@/context/LanguageContext";

const wadruyudayaGallery = [
  { src: "/images/products/vajra_01.jpg", altSi: "වජ්‍රායුධය - රන් නිමාව", altEn: "Wadruyudaya - Gold Detail" },
  { src: "/images/products/vajra_02.jpg", altSi: "වජ්‍රායුධය - පිත්තල නිමාව", altEn: "Wadruyudaya - Brass Craft" },
  { src: "/images/products/vajra_03.jpg", altSi: "වජ්‍රායුධය - රිදී නිමාව", altEn: "Wadruyudaya - Silver Edition" },
  { src: "/images/products/vajra_04.jpg", altSi: "වජ්‍රායුධය - කැටයම් රිදී", altEn: "Wadruyudaya - Ornate Silver" },
];

const mainVajraImage = "/images/products/vajra_main.jpg";

const pageBenefitsSi = [
  "විශ්වීය බලය ඔබ වටා කේන්ද්‍ර වේ",
  "බලය පාලනය කිරීමේ සුවිශේෂී හැකියාව ඇතිවේ.",
  "දේව අශිර්වාදය ලැබෙයි.",
  "බොහෝ දෙනා අතර කැපී පෙනෙයි.",
  "අමනුශ්‍ය දොෂ විනාශවේ.",
];

const pageBenefitsEn = [
  "Universal energy centers gracefully around you.",
  "Develops rare command, focus, and strength of will.",
  "Invokes divine blessings and protective grace.",
  "Brings dignity and prominence among society.",
  "Dispels non-human afflictions and unseen negative forces.",
];

export default function ProductsPage() {
  const { lang } = useLanguage();
  const [selectedImage, setSelectedImage] = useState(mainVajraImage);
  const [selectedProduct, setSelectedProduct] = useState<CatalogProduct | null>(null);
  const benefits = lang === "si" ? pageBenefitsSi : pageBenefitsEn;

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
              {lang === "si" ? "මුල් පිටුව" : "HOME"}
            </Link>
            <span className="text-xs">/</span>
            <span className="font-cinzel font-bold text-xs tracking-[0.2em] text-[#E2C98F]">
              {lang === "si" ? "නිෂ්පාදන" : "PRODUCTS"}
            </span>
          </div>

          <h1
            className={`${
              lang === "si" ? "font-abhaya font-extrabold text-5xl sm:text-6xl lg:text-[76px]" : "font-cinzel font-bold text-4xl sm:text-5xl lg:text-6xl"
            } text-[#F5EBD8] tracking-tight`}
          >
            {lang === "si" ? "අපගේ නිෂ්පාදන" : "Heritage Products"}
          </h1>

          <p className="font-cinzel text-sm sm:text-lg tracking-[0.25em] text-[#E2C98F] uppercase">
            {lang === "si" ? "පාරම්පරික නිර්මාණ සහ ඖෂධීය තෛල" : "SACRED CRAFT & TRADITIONAL FORMULAS"}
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
                  src={getAssetPath(selectedImage)}
                  alt={lang === "si" ? "වජ්‍රායුදය" : "Wadruyudaya"}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-4 gap-4">
                {wadruyudayaGallery.map((thumb) => {
                  const isSelected = selectedImage === thumb.src;
                  return (
                    <button
                      type="button"
                      key={thumb.src}
                      onClick={() =>
                        setSelectedImage(isSelected ? mainVajraImage : thumb.src)
                      }
                      className={`relative aspect-square rounded-lg overflow-hidden border-2 cursor-pointer transition-all group ${isSelected
                        ? "border-[#C6A15B] ring-2 ring-[#C6A15B]/50 shadow-lg"
                        : "border-[#C6A15B]/40 hover:border-[#C6A15B]"
                        }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={getAssetPath(thumb.src)}
                        alt={lang === "si" ? thumb.altSi : thumb.altEn}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Detailed Product Description & Purchase Actions */}
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block px-3 py-1 bg-[#C6A15B]/20 rounded-full font-cinzel font-bold text-xs text-[#70513A] tracking-widest uppercase">
                {lang === "si" ? "විශේෂිත නිෂ්පාදනය" : "FEATURED PRODUCT"}
              </span>

              <div>
                {lang === "si" ? (
                  <h2 className="font-abhaya font-extrabold text-5xl sm:text-6xl text-[#581C24] leading-none mb-2">
                    වජ්‍රායුධය
                  </h2>
                ) : (
                  <h2 className="font-cinzel font-bold text-4xl sm:text-5xl text-[#581C24] tracking-wider uppercase leading-none mb-2">
                    WADRUYUDAYA
                  </h2>
                )}
              </div>

              <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair italic"} text-lg sm:text-xl text-[#70513A] leading-snug`}>
                {lang === "si"
                  ? "පුරාණ ඉන්දියානු සහ හෙළ සම්ප්‍රදායන්හි ගෞරවයට පාත්‍ර වූ අසමසම ශක්තියේ සංකේතයක්; දියමන්තියක දැඩි බවත්, අකුණක වේගවත් බවත් කැටි කරගත් අපරාජිත බලයේ ප්‍රතිමූර්තියකි."
                  : "An unrivaled symbol of strength revered across ancient Indian and Hela traditions — uniting the indestructibility of a diamond with the swift force of a thunderbolt."}
              </p>

              <div className="h-[1px] w-24 bg-[#C6A15B]" />

              <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-base sm:text-[17px] text-[#211D19] leading-relaxed`}>
                {lang === "si"
                  ? "වජ්‍රායුධය යනු ඇතුගල්පුර ඔසු ආයතනයේ සුවිශේෂීතම නිර්මාණයයි — හෙළ වෙදකම් සහ මන්ත්‍ර ශාස්ත්‍රීය සම්ප්‍රදායන් තුළ පාරම්පරික වත්පිළිවෙත් අනුව සකස් කරන උතුම් උරුමයකි."
                  : "Wadruyudaya is the signature creation of Athugalpura Osu — prepared within the Hela Wedakama tradition and presented as a work of cultural heritage."}
              </p>

              {/* Bullet Features */}
              <ul className={`space-y-3 ${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm sm:text-base text-[#211D19]/90`}>
                {benefits.map((b, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="text-[#C6A15B] text-lg">✦</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {/* Specs Box */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[#C6A15B]/30">
                <div>
                  <span className="font-cinzel font-bold text-xs text-[#70513A] uppercase tracking-wider block">
                    {lang === "si" ? "මිල" : "PRICE"}
                  </span>
                  <span className="font-playfair font-semibold text-lg text-[#581C24]">
                    {lang === "si" ? "රු. —, —" : "Rs. —, —"}
                  </span>
                </div>
                <div>
                  <span className="font-cinzel font-bold text-xs text-[#70513A] uppercase tracking-wider block">
                    {lang === "si" ? "ලබාගත හැකි බව" : "AVAILABILITY"}
                  </span>
                  <span className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm text-[#211D19]`}>
                    {lang === "si" ? "ඇණවුම් මත සැකසේ" : "In Stock / By order"}
                  </span>
                </div>
              </div>

              {/* Order Buttons */}
              <div className="pt-4 flex flex-wrap gap-4">
                <a
                  href={`https://wa.me/94768986981?text=${encodeURIComponent(
                    lang === "si"
                      ? "හෙලෝ ඇතුගල්පුර ඔසු! මට වජ්‍රායුධය ඇණවුම් කිරීමට අවශ්‍යයි."
                      : "Hello Athugalpura Osu! I would like to order Wadruyudaya."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`bg-[#C6A15B] hover:bg-[#E2C98F] text-[#211D19] ${
                    lang === "si" ? "font-abhaya font-bold text-base" : "font-cinzel font-bold text-xs tracking-wider uppercase"
                  } px-8 py-3.5 rounded shadow-lg transition-all`}
                >
                  {lang === "si" ? "දැන් ඇණවුම් කරන්න" : "Order Now"}
                </a>
                <a
                  href={`https://wa.me/94768986981?text=${encodeURIComponent(
                    lang === "si"
                      ? "හෙලෝ ඇතුගල්පුර ඔසු! මට WhatsApp හරහා විමසීමට අවශ්‍යයි."
                      : "Hello Athugalpura Osu! I would like to inquire via WhatsApp."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`bg-[#183A27] hover:bg-[#122B1E] text-white ${
                    lang === "si" ? "font-yaldevi font-medium text-base" : "font-cinzel font-bold text-xs tracking-wider uppercase"
                  } px-8 py-3.5 rounded shadow-lg transition-all`}
                >
                  {lang === "si" ? "WhatsApp ඇණවුම" : "WhatsApp Order"}
                </a>
              </div>

              <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair italic"} text-xs text-[#70513A] pt-2`}>
                {lang === "si"
                  ? "සාම්ප්‍රදායික නිෂ්පාදනයකි. කිසිදු රෝගයක් හඳුනා ගැනීම, ප්‍රතිකාර කිරීම හෝ සුව කිරීම සඳහා අදහස් නොකෙරේ."
                  : "Traditional product. Not intended to diagnose, treat or cure any disease."}
              </p>
            </div>
          </div>

          {/* Vajrayudaya History & Archaeological Context */}
          <VajrayudayaHistoryPanel />
        </div>
      </section>

      {/* 3. Full Product Catalog Grid */}
      <section className="bg-[#EDE0C8] text-[#211D19] py-20 lg:py-28 border-t border-[#C6A15B]/40">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="font-cinzel text-xs tracking-[0.25em] text-[#70513A] uppercase block">
              {lang === "si" ? "නිෂ්පාදන නාමාවලිය" : "CATALOGUE"}
            </span>
            <h2 className={`${lang === "si" ? "font-abhaya font-extrabold text-4xl sm:text-5xl" : "font-cinzel font-bold text-3xl sm:text-4xl"} text-[#581C24]`}>
              {lang === "si" ? "සියලු නිෂ්පාදන" : "All Products"}
            </h2>
            <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair italic"} text-lg text-[#70513A]`}>
              {lang === "si" ? "පාරම්පරික වට්ටෝරු සහ සාම්ප්‍රදායික නිර්මාණ" : "Traditional formulas and preparations"}
            </p>
            <div className="flex items-center justify-center gap-3 pt-1">
              <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#C6A15B]" />
              <span className="text-[#C6A15B] text-sm">✦</span>
              <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#C6A15B]" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {catalogProducts.map((p) => (
              <CatalogProductCard
                key={p.id}
                product={p}
                onShowDetails={setSelectedProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Traditional Oils Section (තෙල් වර්ග) */}
      <section className="bg-[#211D19] text-[#F5EBD8] py-20 lg:py-28 border-t border-[#C6A15B]/30" id="oils">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="font-cinzel text-xs tracking-[0.25em] text-[#C6A15B] uppercase block">
              {lang === "si" ? "පූජනීය ඖෂධීය තෛල" : "SACRED TRADITIONAL OILS"}
            </span>
            <h2 className={`${lang === "si" ? "font-abhaya font-extrabold text-4xl sm:text-5xl" : "font-cinzel font-bold text-3xl sm:text-4xl"} text-[#F5EBD8]`}>
              {lang === "si" ? "තෙල් වර්ග" : "Sacred Traditional Oils"}
            </h2>
            <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair italic"} text-lg text-[#E2C98F]`}>
              {lang === "si"
                ? "පාරම්පරික හෙළ වෙදකම හා මන්ත්‍ර ශාස්ත්‍රීය ක්‍රමවේදයන්ට අනුව සකසන ලද දුර්ලභ තෙල් වර්ග"
                : "Rare ancestral oils prepared according to traditional Hela Wedakama & Manthra Shasthraya"}
            </p>
            <div className="flex items-center justify-center gap-3 pt-1">
              <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#C6A15B]" />
              <span className="text-[#C6A15B] text-sm">✦</span>
              <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#C6A15B]" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {sacredOils.map((oil) => (
              <CatalogProductCard
                key={oil.id}
                product={oil}
                onShowDetails={setSelectedProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Product Detail Popup Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      {/* 5. CTA Band */}
      <section className="bg-[#C6A15B] text-[#211D19] py-14">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className={`${lang === "si" ? "font-abhaya font-extrabold text-3xl sm:text-4xl" : "font-cinzel font-bold text-2xl sm:text-3xl"} text-[#211D19]`}>
              {lang === "si" ? "WhatsApp හරහා ඇණවුම් කරන්න" : "Order via WhatsApp"}
            </h2>
            <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-base sm:text-lg text-[#3E1219]`}>
              {lang === "si"
                ? "වජ්‍රායුධය හෝ අපගේ ඕනෑම නිෂ්පාදනයක් ඇණවුම් කිරීමට හා විමසීමට සම්බන්ධ වන්න."
                : "Order Wadruyudaya or enquire about any product."}
            </p>
          </div>
          <a
            href="https://wa.me/94768986981?text=Hello%20Athugalpura%20Osu!%20I%20would%20like%20to%20order%20products."
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center bg-[#183A27] hover:bg-[#122B1E] text-white ${
              lang === "si" ? "font-yaldevi font-bold text-lg" : "font-cinzel font-bold text-xs tracking-wider uppercase"
            } px-8 py-3.5 rounded shadow-lg transition-all transform hover:-translate-y-0.5`}
          >
            {lang === "si" ? "WhatsApp ඇණවුම" : "Order on WhatsApp"}
          </a>
        </div>
      </section>

      <FooterSection />
    </div>
  );
}
