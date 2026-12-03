"use client";

import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";
import { catalogProducts } from "@/data/products";

const featuredCatalogProducts = catalogProducts.slice(0, 4);

export default function ProductsSection() {
  return (
    <section className="bg-[#F5EBD8] text-[#211D19] py-20 lg:py-28" id="products">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="font-cinzel text-xs tracking-[0.25em] text-[#C6A15B] uppercase block">
            OUR PRODUCTS
          </span>
          <h2 className="font-abhaya font-extrabold text-4xl sm:text-5xl text-[#581C24]">
            අපගේ නිෂ්පාදන
          </h2>
          <p className="font-playfair text-lg sm:text-xl text-[#70513A] italic">
            Traditional creations, presented with Kandyan elegance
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
            <div
              key={item.id}
              className="group bg-[#FDFBF7] rounded-xl overflow-hidden border border-[#C6A15B]/40 shadow-lg flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              {/* Card Photo Top Half */}
              <div className="relative aspect-[4/3] w-full bg-[#211D19] overflow-hidden border-b border-[#C6A15B]/30">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getAssetPath(item.image)}
                  alt={item.titleEn}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Card Details Bottom Half */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="font-cinzel text-[10px] text-[#70513A] tracking-wider uppercase block mb-1">
                    {item.cat}
                  </span>
                  <h3 className="font-abhaya font-bold text-2xl text-[#581C24] leading-snug">
                    {item.titleSi}
                  </h3>
                  <span className="font-cinzel font-semibold text-xs text-[#211D19] tracking-wider uppercase block mb-2">
                    {item.titleEn}
                  </span>
                  <p className="font-playfair text-xs text-[#70513A] leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#C6A15B]/30">
                  <span className="font-playfair font-semibold text-sm text-[#211D19]">
                    {item.price}
                  </span>
                  <Link
                    href="/contact"
                    className="px-4 py-1.5 rounded border border-[#581C24] text-[#581C24] hover:bg-[#581C24] hover:text-white text-xs font-abhaya font-semibold transition-colors"
                  >
                    විමසන්න
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link
            href="/products"
            className="inline-flex items-center justify-center bg-[#581C24] hover:bg-[#3B0A11] text-[#F5EBD8] font-abhaya font-semibold text-base px-8 py-3 rounded border border-[#C6A15B]/60 transition-all shadow-md"
          >
            සියලු නිෂ්පාදන බලන්න
          </Link>
        </div>
      </div>
    </section>
  );
}
