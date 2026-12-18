"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";
import type { CatalogProduct } from "@/data/products";

interface ProductDetailModalProps {
  product: CatalogProduct | null;
  onClose: () => void;
}

/**
 * Displays a popup modal containing the product's detail brochure image and quick enquiry actions.
 */
export default function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const displaySrc = product.detailImage ?? product.image;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.titleEn}
    >
      <div
        className="relative max-w-4xl w-full bg-[#211D19] border-2 border-[#C6A15B]/70 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#181411] border-b border-[#C6A15B]/30 flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <span className="font-cinzel text-[10px] text-[#C6A15B] tracking-widest uppercase block">
              {product.titleEn}
            </span>
            <h3 className="font-abhaya font-bold text-xl sm:text-2xl text-[#F5EBD8] truncate">
              {product.titleSi}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close popup"
            className="w-9 h-9 rounded-full bg-[#581C24] text-[#F5EBD8] hover:bg-[#C6A15B] hover:text-[#211D19] flex items-center justify-center text-base font-bold transition-colors shrink-0 cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Leaflet / Detail Image */}
        <div className="flex-1 overflow-auto bg-[#14100D] p-3 sm:p-6 flex items-start justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getAssetPath(displaySrc)}
            alt={`${product.titleSi} - ${product.titleEn}`}
            className="max-w-full max-h-[68vh] w-auto h-auto object-contain rounded-lg shadow-xl border border-[#C6A15B]/30"
          />
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-[#181411] border-t border-[#C6A15B]/30 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <span className="font-playfair font-semibold text-sm sm:text-base text-[#E2C98F]">
            {product.price}
          </span>
          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/94768986981?text=${encodeURIComponent(
                `Hello Athugalpura Osu! I would like to inquire about ${product.titleSi} (${product.titleEn}).`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded bg-[#183A27] hover:bg-[#122B1E] text-white font-yaldevi font-medium text-xs sm:text-sm transition-colors"
            >
              WhatsApp ඇණවුම
            </a>
            <Link
              href="/contact"
              className="px-5 py-2 rounded bg-[#C6A15B] hover:bg-[#E2C98F] text-[#211D19] font-abhaya font-bold text-xs sm:text-sm transition-colors"
            >
              විමසන්න
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded border border-[#C6A15B]/60 text-[#E2C98F] hover:bg-[#C6A15B] hover:text-[#211D19] font-cinzel text-xs tracking-wider transition-colors cursor-pointer"
            >
              CLOSE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
