"use client";

import React from "react";

const testimonials = [
  {
    quote: "A calm and respectful consultation, guided by real knowledge of our traditions.",
    author: "A. PERERA",
    location: "Kandy",
  },
  {
    quote: "The presentation of Wadruyudaya reflects genuine pride in Sri Lankan heritage.",
    author: "N. SILVA",
    location: "Colombo",
  },
  {
    quote: "Warm hospitality and honest guidance — it felt like visiting a family lineage.",
    author: "S. FERNANDO",
    location: "Galle",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="relative w-full bg-[#211D19] py-20 px-6 sm:px-12 lg:px-20 border-t border-[#C6A15B]/20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-cinzel text-xs uppercase tracking-[0.25em] text-[#C6A15B] mb-2">
            TESTIMONIALS
          </p>
          <h2 className="font-abhaya text-3xl sm:text-5xl font-extrabold text-[#F5EBD8] mb-3">
            පාරිභෝගික අදහස්
          </h2>
          <p className="font-playfair italic text-lg sm:text-xl text-[#E2C98F]">
            Voices from our community
          </p>
          <div className="flex items-center justify-center gap-3 mt-4">
            <span className="h-px w-12 bg-[#C6A15B]/40" />
            <span className="w-2 h-2 rotate-45 bg-[#C6A15B]" />
            <span className="h-px w-12 bg-[#C6A15B]/40" />
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="relative bg-[#FDFBF7] rounded-sm p-8 shadow-md border border-[#C6A15B]/40 flex flex-col justify-between hover:shadow-xl transition-all duration-300"
            >
              <div>
                {/* Decorative Quotation Mark */}
                <span className="block font-playfair font-semibold text-5xl text-[#C6A15B] leading-none mb-3">
                  “
                </span>
                <p className="font-playfair text-[#211D19] text-base sm:text-lg leading-relaxed italic mb-6">
                  {t.quote}
                </p>
              </div>

              <div className="pt-4 border-t border-[#C6A15B]/20">
                <h4 className="font-cinzel font-bold text-sm text-[#581C24] tracking-wider">
                  {t.author}
                </h4>
                <p className="font-playfair text-xs text-[#70513A] italic">
                  {t.location}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footnote */}
        <p className="text-center font-playfair text-xs text-[#F5EBD8]/60 mt-12 italic">
          Sample testimonials — replace with genuine customer feedback.
        </p>
      </div>
    </section>
  );
}
