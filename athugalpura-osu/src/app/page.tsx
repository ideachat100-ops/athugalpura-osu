import React from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import FeaturedProduct from "@/components/FeaturedProduct";
import ProcessionBanner from "@/components/ProcessionBanner";
import ServicesSection from "@/components/ServicesSection";
import HeritageSection from "@/components/HeritageSection";
import ProductsSection from "@/components/ProductsSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CtaBand from "@/components/CtaBand";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#211D19] text-[#F5EBD8] flex flex-col selection:bg-[#C6A15B] selection:text-[#211D19]">
      {/* 1. Sticky Nav */}
      <Nav />

      {/* Main Content Sections strictly in Figma Order */}
      <main className="flex-1 flex flex-col">
        {/* 2. Hero Section */}
        <section id="home">
          <Hero />
        </section>

        {/* 3. Featured Arch Product Section (Wadruyudaya) */}
        <section id="wadruyudaya">
          <FeaturedProduct />
        </section>

        {/* 4. Kandyan Procession (Esala Perahera) Banner */}
        <ProcessionBanner />

        {/* 5. Services Section */}
        <section id="services">
          <ServicesSection />
        </section>

        {/* 6. Heritage & History Section */}
        <section id="heritage">
          <HeritageSection />
        </section>

        {/* 7. Products Section */}
        <section id="products">
          <ProductsSection />
        </section>

        {/* 8. Gallery Section */}
        <section id="photos">
          <GallerySection />
        </section>

        {/* 9. Testimonials Section */}
        <section id="testimonials">
          <TestimonialsSection />
        </section>

        {/* 10. Ochre Gold CTA Band */}
        <section id="contact">
          <CtaBand />
        </section>
      </main>

      {/* 11. Footer Section */}
      <FooterSection />
    </div>
  );
}
