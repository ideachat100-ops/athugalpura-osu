"use client";

import React from "react";
import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";
import { CatalogProduct } from "@/data/products";
import { useLanguage } from "@/context/LanguageContext";

interface CatalogProductCardProps {
  product: CatalogProduct;
  onShowDetails?: (product: CatalogProduct) => void;
}

export default function CatalogProductCard({ product, onShowDetails }: CatalogProductCardProps) {
  const { lang } = useLanguage();

  return (
    <div className="bg-[#FDFBF7] rounded-xl border border-[#C6A15B]/35 overflow-hidden shadow-md hover:shadow-xl hover:border-[#C6A15B] transition-all flex flex-col group">
      {/* Image */}
      <div className="aspect-[16/11] w-full bg-[#211D19] relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={getAssetPath(product.image)}
          alt={lang === "si" ? product.titleSi : product.titleEn}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
      </div>

      {/* Body */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <span className="font-cinzel text-[10px] tracking-[0.2em] text-[#70513A] uppercase font-bold block mb-1.5">
            {lang === "si" ? product.catSi : product.catEn}
          </span>
          <h3
            className={`${
              lang === "si" ? "font-abhaya text-2xl font-bold" : "font-cinzel text-lg font-bold tracking-wide"
            } text-[#3E1219] leading-tight mb-2`}
          >
            {lang === "si" ? product.titleSi : product.titleEn}
          </h3>
          <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-xs text-[#70513A] leading-relaxed`}>
            {lang === "si" ? product.descSi : product.descEn}
          </p>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-[#C6A15B]/20 flex items-center justify-between gap-2">
          <span className="font-playfair font-bold text-[#211D19] text-sm">
            {lang === "si" ? product.priceSi : product.priceEn}
          </span>
          <div className="flex items-center gap-2">
            {product.detailImage && onShowDetails && (
              <button
                type="button"
                onClick={() => onShowDetails(product)}
                className={`${
                  lang === "si" ? "font-abhaya font-bold text-xs" : "font-cinzel font-bold text-[10px] tracking-wider uppercase"
                } px-3.5 py-1.5 rounded bg-[#C6A15B] text-[#211D19] hover:bg-[#581C24] hover:text-white transition-all shadow-sm`}
              >
                {lang === "si" ? "විස්තර" : "Details"}
              </button>
            )}
            <Link
              href="/contact"
              className={`${
                lang === "si" ? "font-abhaya font-bold text-xs" : "font-cinzel font-bold text-[10px] tracking-wider uppercase"
              } px-3.5 py-1.5 rounded border border-[#581C24]/30 text-[#581C24] hover:bg-[#581C24] hover:text-white transition-all`}
            >
              {lang === "si" ? "විමසන්න" : "Inquire"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
