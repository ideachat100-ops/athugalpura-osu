"use client";

import React, { useState } from "react";
import Link from "next/link";
import { catalogProducts, type CatalogProduct } from "@/data/products";
import CatalogProductCard from "@/components/CatalogProductCard";
import ProductDetailModal from "@/components/ProductDetailModal";
import { useLanguage } from "@/context/LanguageContext";

const featuredCatalogProducts = catalogProducts.slice(0, 4);

export default function ProductsSection() {
  const { lang } = useLanguage();
  const [selectedProduct, setSelectedProduct] = useState<CatalogProduct | null>(null);

  return (
    <section className="bg-[#F5EBD8] text-[#211D19] py-20 lg:py-28" id="products">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="font-cinzel text-xs tracking-[0.25em] text-[#C6A15B] uppercase block">
            {lang === "si" ? "අපගේ නිෂ්පාදන" : "OUR PRODUCTS"}
          </span>
          <h2
            className={`${
              lang === "si" ? "font-abhaya font-extrabold text-4xl sm:text-5xl" : "font-cinzel font-bold text-3xl sm:text-4xl"
            } text-[#581C24]`}
          >
            {lang === "si" ? "අපගේ නිෂ්පාදන" : "Traditional Creations"}
          </h2>
          <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair italic"} text-lg sm:text-xl text-[#70513A]`}>
            {lang === "si"
              ? "උඩරට සාම්ප්‍රදායික ගෞරවයෙන් යුතුව පිළිගන්වනු ලබන පාරම්පරික නිර්මාණ"
              : "Traditional creations, presented with Kandyan elegance"}
          </p>
          <div className="flex items-center justify-center gap-3 py-1">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#C6A15B]" />
            <span className="text-[#C6A15B] text-sm">✦</span>
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#C6A15B]" />
          </div>
        </div>

        {/* 4 Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-14">
          {featuredCatalogProducts.map((item) => (
            <CatalogProductCard
              key={item.id}
              product={item}
              onShowDetails={setSelectedProduct}
            />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link
            href="/products"
            className={`inline-flex items-center justify-center bg-[#581C24] hover:bg-[#3B0A11] text-[#F5EBD8] ${
              lang === "si" ? "font-abhaya font-semibold text-base" : "font-cinzel font-bold text-xs tracking-wider uppercase"
            } px-8 py-3 rounded border border-[#C6A15B]/60 transition-all shadow-md`}
          >
            {lang === "si" ? "සියලු නිෂ්පාදන බලන්න" : "View All Products"}
          </Link>
        </div>
      </div>

      {/* Product Detail Popup Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}
