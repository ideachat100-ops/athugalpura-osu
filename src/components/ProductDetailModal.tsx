"use client";

import React from "react";
import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";
import { CatalogProduct } from "@/data/products";
import { useLanguage } from "@/context/LanguageContext";

interface ProductDetailModalProps {
  product: CatalogProduct | null;
  onClose: () => void;
}

export default function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const { lang } = useLanguage();

  if (!product) return null;

  const title = lang === "si" ? product.titleSi : product.titleEn;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative max-w-3xl w-full bg-[#FDFBF7] border-2 border-[#C6A15B] rounded-2xl overflow-hidden shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#3E1219] px-6 py-4 flex items-center justify-between border-b border-[#C6A15B]/40">
          <div>
            <span className="font-cinzel text-[10px] tracking-[0.2em] text-[#C6A15B] uppercase block">
              {lang === "si" ? product.catSi : product.catEn}
            </span>
            <h3
              className={`${
                lang === "si" ? "font-abhaya text-2xl sm:text-3xl font-bold" : "font-cinzel text-lg sm:text-2xl font-bold tracking-wide"
              } text-[#F5EBD8] leading-tight`}
            >
              {title}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label={lang === "si" ? "වසන්න" : "Close details"}
            className="w-9 h-9 rounded-full bg-[#C6A15B]/20 text-[#F5EBD8] hover:bg-[#C6A15B] hover:text-[#211D19] flex items-center justify-center font-bold transition-colors shrink-0"
          >
            ✕
          </button>
        </div>

        {/* Leaflet Detail Image */}
        <div className="bg-[#211D19] flex items-center justify-center max-h-[70vh] overflow-y-auto p-3 sm:p-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getAssetPath(product.detailImage ?? product.image)}
            alt={`${title} Leaflet`}
            className="w-full h-auto max-h-[65vh] object-contain rounded-lg shadow-lg"
          />
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-[#F5EBD8] border-t border-[#C6A15B]/30 flex flex-wrap items-center justify-between gap-3">
          <div className="font-playfair font-bold text-[#3E1219] text-base">
            {lang === "si" ? product.priceSi : product.priceEn}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`https://wa.me/94768986981?text=${encodeURIComponent(
                lang === "si"
                  ? `හෙලෝ ඇතුගල්පුර ඔසු! මට "${product.titleSi}" පිළිබඳ විස්තර සහ ඇණවුම් කිරීමට අවශ්‍යයි.`
                  : `Hello Athugalpura Osu! I would like to inquire/order ${product.titleEn} (${product.titleSi}).`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded bg-[#183A27] hover:bg-[#122B1E] text-white font-yaldevi font-medium text-xs sm:text-sm transition-colors shadow-sm"
            >
              {lang === "si" ? "WhatsApp ඇණවුම" : "WhatsApp Order"}
            </a>
            <Link
              href="/contact"
              onClick={onClose}
              className={`${
                lang === "si" ? "font-abhaya font-bold text-xs sm:text-sm" : "font-cinzel font-bold text-xs uppercase tracking-wider"
              } px-5 py-2 rounded bg-[#C6A15B] hover:bg-[#581C24] text-[#211D19] hover:text-white transition-colors shadow-sm`}
            >
              {lang === "si" ? "විමසන්න" : "Inquire"}
            </Link>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded border border-[#581C24]/40 text-[#581C24] hover:bg-[#581C24] hover:text-white font-cinzel font-bold text-xs tracking-wider uppercase transition-colors"
            >
              {lang === "si" ? "වසන්න" : "CLOSE"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
