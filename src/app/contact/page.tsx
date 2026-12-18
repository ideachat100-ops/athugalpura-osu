"use client";

import React, { useState } from "react";
import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";
import { useLanguage } from "@/context/LanguageContext";
import Nav from "@/components/Nav";
import FooterSection from "@/components/FooterSection";

export default function ContactPage() {
  const { lang } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#211D19] text-[#F5EBD8] flex flex-col selection:bg-[#C6A15B] selection:text-[#211D19]">
      <Nav />

      {/* 1. Page Hero Banner */}
      <section className="relative bg-[#211D19] py-20 lg:py-28 overflow-hidden border-b border-[#C6A15B]/30">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getAssetPath("/images/figma/temple_tooth_kandy.jpg")}
            alt="Contact Athugalpura Osu"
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
              {lang === "si" ? "සම්බන්ධ වන්න" : "CONTACT"}
            </span>
          </div>

          <h1
            className={`${
              lang === "si" ? "font-abhaya font-extrabold text-5xl sm:text-6xl lg:text-[76px]" : "font-cinzel font-bold text-4xl sm:text-5xl lg:text-6xl"
            } text-[#F5EBD8] tracking-tight`}
          >
            {lang === "si" ? "සම්බන්ධ වන්න" : "Contact Us"}
          </h1>

          <p className="font-cinzel text-sm sm:text-lg tracking-[0.25em] text-[#E2C98F] uppercase">
            {lang === "si" ? "උපදේශන සහ ඇණවුම් විමසීම්" : "CONSULTATIONS & ENQUIRIES"}
          </p>

          <div className="flex items-center justify-center gap-3 pt-2">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#C6A15B]" />
            <span className="text-[#C6A15B] text-sm">✦</span>
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#C6A15B]" />
          </div>
        </div>
      </section>

      {/* 2. Contact Main (Form & Info) */}
      <section className="bg-[#F5EBD8] text-[#211D19] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Enquiry Form */}
            <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-2xl border border-[#C6A15B]/40 shadow-xl space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-cinzel font-bold text-xs tracking-[0.2em] text-[#70513A] uppercase">
                    {lang === "si" ? "පණිවිඩයක් එවන්න" : "SEND AN ENQUIRY"}
                  </span>
                </div>
                <h2 className={`${lang === "si" ? "font-abhaya font-extrabold text-3xl sm:text-4xl" : "font-cinzel font-bold text-2xl sm:text-3xl"} text-[#581C24]`}>
                  {lang === "si" ? "අප හා සම්බන්ධ වන්න" : "Connect With Us"}
                </h2>
              </div>

              {submitted ? (
                <div className="bg-[#183A27] text-[#F5EBD8] p-8 rounded-xl text-center space-y-3">
                  <span className="text-3xl text-[#C6A15B]">✦</span>
                  <h3 className={`${lang === "si" ? "font-abhaya font-bold text-2xl" : "font-cinzel font-bold text-xl"}`}>
                    {lang === "si" ? "ඔබගේ පණිවිඩය සාර්ථකව ලැබුණි!" : "Your Message Has Been Received!"}
                  </h3>
                  <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm text-[#F5EBD8]/90`}>
                    {lang === "si"
                      ? "ඔබගේ විමසීම අප වෙත ලැබී ඇති අතර, හැකි ඉක්මනින් අප ඔබ හා සම්බන්ධ වන්නෙමු."
                      : "We have received your enquiry and will respond with traditional care shortly."}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block mb-1.5">
                        <span className={`${lang === "si" ? "font-yaldevi text-sm" : "font-cinzel text-xs uppercase tracking-wider"} text-[#211D19] font-medium`}>
                          {lang === "si" ? "නම" : "Full Name"}
                        </span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={lang === "si" ? "ඔබගේ සම්පූර්ණ නම" : "Your full name"}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded border border-[#C6A15B]/40 bg-[#FAF6EF] text-[#211D19] focus:outline-none focus:border-[#581C24] font-playfair text-sm"
                      />
                    </div>

                    <div>
                      <label className="block mb-1.5">
                        <span className={`${lang === "si" ? "font-yaldevi text-sm" : "font-cinzel text-xs uppercase tracking-wider"} text-[#211D19] font-medium`}>
                          {lang === "si" ? "දුරකථන අංකය" : "Phone Number"}
                        </span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+94 XX XXX XXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded border border-[#C6A15B]/40 bg-[#FAF6EF] text-[#211D19] focus:outline-none focus:border-[#581C24] font-playfair text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block mb-1.5">
                      <span className={`${lang === "si" ? "font-yaldevi text-sm" : "font-cinzel text-xs uppercase tracking-wider"} text-[#211D19] font-medium`}>
                        {lang === "si" ? "විද්‍යුත් තැපෑල" : "Email Address"}
                      </span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded border border-[#C6A15B]/40 bg-[#FAF6EF] text-[#211D19] focus:outline-none focus:border-[#581C24] font-playfair text-sm"
                    />
                  </div>

                  <div>
                    <label className="block mb-1.5">
                      <span className={`${lang === "si" ? "font-yaldevi text-sm" : "font-cinzel text-xs uppercase tracking-wider"} text-[#211D19] font-medium`}>
                        {lang === "si" ? "පණිවිඩය" : "Message"}
                      </span>
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder={lang === "si" ? "ඔබගේ පණිවිඩය හෝ විමසීම මෙහි සඳහන් කරන්න..." : "Write your message or question…"}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded border border-[#C6A15B]/40 bg-[#FAF6EF] text-[#211D19] focus:outline-none focus:border-[#581C24] font-playfair text-sm"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap gap-4">
                    <button
                      type="submit"
                      className={`bg-[#581C24] hover:bg-[#431219] text-[#F5EBD8] ${
                        lang === "si" ? "font-abhaya font-bold text-base" : "font-cinzel font-bold text-xs tracking-wider uppercase"
                      } px-8 py-3.5 rounded shadow-lg transition-all`}
                    >
                      {lang === "si" ? "පණිවිඩය යවන්න" : "Send Message"}
                    </button>
                    <a
                      href={`https://wa.me/94768986981?text=${encodeURIComponent(
                        lang === "si"
                          ? "හෙලෝ ඇතුගල්පුර ඔසු! මට විමසීමක් කිරීමට අවශ්‍යයි."
                          : "Hello Athugalpura Osu! I would like to send an enquiry."
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center bg-[#183A27] hover:bg-[#122B1E] text-white ${
                        lang === "si" ? "font-yaldevi font-medium text-base" : "font-cinzel font-bold text-xs tracking-wider uppercase"
                      } px-7 py-3.5 rounded shadow-lg transition-all`}
                    >
                      {lang === "si" ? "WhatsApp ඇණවුම" : "WhatsApp Enquiry"}
                    </a>
                  </div>
                </form>
              )}
            </div>

            {/* Right: Contact Details & Opening Hours */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-[#211D19] text-[#F5EBD8] p-8 rounded-2xl border border-[#C6A15B]/40 shadow-xl space-y-6">
                <div>
                  <span className="font-cinzel font-bold text-xs text-[#C6A15B] tracking-widest uppercase block mb-1">
                    {lang === "si" ? "සෘජු ඇමතුම්" : "COMMUNICATIONS"}
                  </span>
                  <h3 className={`${lang === "si" ? "font-abhaya font-bold text-2xl" : "font-cinzel font-bold text-xl"} text-[#F5EBD8]`}>
                    {lang === "si" ? "සෘජු සම්බන්ධතා" : "Direct Contact Details"}
                  </h3>
                </div>

                <div className={`space-y-4 ${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm text-[#F5EBD8]/90`}>
                  <div className="border-b border-[#C6A15B]/20 pb-3">
                    <span className="font-cinzel text-xs text-[#C6A15B] block mb-0.5">
                      {lang === "si" ? "දුරකථන අංකය" : "TELEPHONE"}
                    </span>
                    <a
                      href="tel:+94768986981"
                      className="font-medium text-base text-[#E2C98F] hover:underline"
                    >
                      076 898 6981 / +94 76 898 6981
                    </a>
                  </div>

                  <div className="border-b border-[#C6A15B]/20 pb-3">
                    <span className="font-cinzel text-xs text-[#C6A15B] block mb-0.5">WHATSAPP</span>
                    <a
                      href="https://wa.me/94768986981"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base text-[#E2C98F] hover:underline"
                    >
                      +94 76 898 6981 {lang === "si" ? "(සම්බන්ධ වීමට ඔබන්න)" : "(tap to chat)"}
                    </a>
                  </div>

                  <div className="border-b border-[#C6A15B]/20 pb-3">
                    <span className="font-cinzel text-xs text-[#C6A15B] block mb-0.5">
                      {lang === "si" ? "විද්‍යුත් තැපෑල" : "EMAIL"}
                    </span>
                    <a href="mailto:info@athugalpuraosu.lk" className="text-base text-[#E2C98F] hover:underline">
                      info@athugalpuraosu.lk
                    </a>
                  </div>

                  <div>
                    <span className="font-cinzel text-xs text-[#C6A15B] block mb-0.5">
                      {lang === "si" ? "ලිපිනය" : "ADDRESS"}
                    </span>
                    <p className="text-base text-[#F5EBD8]">
                      {lang === "si" ? "G92H+MCX, මරළුවාව" : "G92H+MCX, Maraluwawa"}
                    </p>
                    <p className="text-xs text-[#F5EBD8]/70">
                      {lang === "si" ? "කුරුණෑගල 60000, ශ්‍රී ලංකාව" : "Kurunegala 60000, Sri Lanka"}
                    </p>
                    <a
                      href="https://maps.app.goo.gl/3N8kfVWBRSgQACSy5"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-2 font-cinzel text-[11px] tracking-wider text-[#C6A15B] hover:text-[#E2C98F] underline"
                    >
                      {lang === "si" ? "GOOGLE MAPS වලින් බලන්න ↗" : "OPEN IN GOOGLE MAPS ↗"}
                    </a>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="pt-4 border-t border-[#C6A15B]/30">
                  <span className="font-cinzel font-bold text-xs text-[#C6A15B] tracking-widest uppercase block mb-3">
                    {lang === "si" ? "විවෘත වේලාවන්" : "BUSINESS HOURS"}
                  </span>
                  <div className={`space-y-2 text-xs ${lang === "si" ? "font-yaldevi" : "font-playfair"}`}>
                    <div className="flex justify-between text-[#F5EBD8]/90">
                      <span>{lang === "si" ? "සඳුදා – සිකුරාදා:" : "Monday – Friday:"}</span>
                      <span className="font-semibold text-[#E2C98F]">
                        {lang === "si" ? "පෙ.ව. 9:00 – ප.ව. 5:00" : "9:00 AM – 5:00 PM"}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#F5EBD8]/90">
                      <span>{lang === "si" ? "සෙනසුරාදා:" : "Saturday:"}</span>
                      <span>{lang === "si" ? "කලින් වේලාවන් වෙන්කරවාගෙන" : "By Appointment"}</span>
                    </div>
                    <div className="flex justify-between text-[#F5EBD8]/60">
                      <span>{lang === "si" ? "ඉරිදා සහ පොහොය දින:" : "Sunday & Poya days:"}</span>
                      <span>{lang === "si" ? "වසා ඇත" : "Closed / Observance"}</span>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="pt-4 border-t border-[#C6A15B]/20 flex items-center gap-3">
                  <span className="font-cinzel text-xs text-[#C6A15B] tracking-wider uppercase">
                    {lang === "si" ? "අනුගමනය කරන්න:" : "FOLLOW:"}
                  </span>
                  {[
                    { label: "FB", href: "#" },
                    { label: "IG", href: "#" },
                    { label: "YT", href: "#" },
                    { label: "WA", href: "https://wa.me/94768986981" },
                  ].map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="w-8 h-8 rounded-full border border-[#C6A15B] flex items-center justify-center font-cinzel text-[11px] font-bold text-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#211D19] transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Google Maps Location Section */}
      <section className="bg-[#1C1815] py-16 border-t border-[#C6A15B]/30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-10 space-y-2">
            <span className="font-cinzel text-xs tracking-[0.25em] text-[#C6A15B] uppercase block">
              {lang === "si" ? "පිහිටීම" : "LOCATION"}
            </span>
            <h2 className={`${lang === "si" ? "font-abhaya font-extrabold text-3xl sm:text-4xl" : "font-cinzel font-bold text-2xl sm:text-3xl"} text-[#F5EBD8]`}>
              {lang === "si" ? "ස්ථානය" : "Find Us"}
            </h2>
            <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair italic"} text-sm text-[#E2C98F]`}>
              {lang === "si"
                ? "G92H+MCX, මරළුවාව, කුරුණෑගල 60000, ශ්‍රී ලංකාව"
                : "Visit Athugalpura Osu at G92H+MCX, Maraluwawa, Kurunegala 60000, Sri Lanka"}
            </p>
          </div>

          <div className="w-full h-[420px] rounded-2xl overflow-hidden border-2 border-[#C6A15B]/40 shadow-2xl relative bg-[#2A2420]">
            <iframe
              title="Athugalpura Osu Location - Maraluwawa, Kurunegala"
              src="https://maps.google.com/maps?q=7.5016875,80.3785625&cid=6853523004812441658&z=16&output=embed"
              className="w-full h-full border-0 filter contrast-110"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="mt-6 text-center">
            <a
              href="https://maps.app.goo.gl/3N8kfVWBRSgQACSy5"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center bg-[#C6A15B] hover:bg-[#E2C98F] text-[#211D19] ${
                lang === "si" ? "font-abhaya font-bold text-base" : "font-cinzel font-bold text-xs tracking-widest uppercase"
              } px-7 py-3 rounded shadow-lg transition-all`}
            >
              {lang === "si" ? "GOOGLE MAPS හරහා මඟ පෙන්වීම ලබාගන්න ↗" : "GET DIRECTIONS ON GOOGLE MAPS ↗"}
            </a>
          </div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
}
