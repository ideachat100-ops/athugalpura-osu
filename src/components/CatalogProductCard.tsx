"use client";

import React from "react";
import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";
import type { CatalogProduct } from "@/data/products";

interface CatalogProductCardProps {
  product: CatalogProduct;
  onShowDetails: (product: CatalogProduct) => void;
}

/**
 * Renders a product catalog card with its image, title, price, Details popup trigger, and Enquiry link.
 */
export default function CatalogProductCard({
  product,
  onShowDetails,
}: CatalogProductCardProps) {
  return (
    <div className="group bg-[#FDFBF7] border border-[#C6A15B]/40 rounded-xl overflow-hidden flex flex-col justify-between shadow-lg hover:border-[#C6A15B] hover:-translate-y-1 hover:shadow-2xl transition-all duration-300">
      {/* Top Half: Product Studio Image */}
      <div className="relative aspect-[4/3] w-full bg-[#211D19] overflow-hidden border-b border-[#C6A15B]/30">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={getAssetPath(product.image)}
          alt={product.titleEn}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Bottom Half: Details & Actions */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        <div>
          <span className="font-cinzel font-semibold text-[10px] text-[#70513A] tracking-[0.15em] uppercase block mb-1.5">
            {product.cat}
          </span>
          <h3 className="font-abhaya font-bold text-xl sm:text-[22px] text-[#581C24] leading-snug">
            {product.titleSi}
          </h3>
          <span className="font-cinzel font-bold text-[11px] text-[#211D19] tracking-wider block uppercase mt-1 leading-snug">
            {product.titleEn}
          </span>
          <p className="font-playfair text-xs text-[#70513A] leading-relaxed mt-3">
            {product.desc}
          </p>
        </div>

        <div className="pt-3.5 border-t border-[#C6A15B]/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-playfair font-semibold text-sm text-[#211D19]">
              {product.price}
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onShowDetails(product)}
              className="flex-1 py-1.5 px-3 rounded border border-[#581C24] text-[#581C24] hover:bg-[#581C24] hover:text-[#F5EBD8] font-abhaya font-semibold text-xs transition-colors cursor-pointer text-center"
            >
              විස්තර
            </button>
            <Link
              href="/contact"
              className="flex-1 py-1.5 px-3 rounded bg-[#581C24] hover:bg-[#3B0A11] text-[#F5EBD8] font-abhaya font-semibold text-xs transition-colors text-center"
            >
              විමසන්න
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
