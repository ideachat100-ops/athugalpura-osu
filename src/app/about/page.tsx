"use client";

import React from "react";
import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";
import Nav from "@/components/Nav";
import FooterSection from "@/components/FooterSection";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#211D19] text-[#F5EBD8] flex flex-col selection:bg-[#C6A15B] selection:text-[#211D19]">
      <Nav />

      {/* 1. Page Hero Banner */}
      <section className="relative bg-[#211D19] py-20 lg:py-28 overflow-hidden border-b border-[#C6A15B]/30">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getAssetPath("/images/figma/temple_tooth_kandy.jpg")}
            alt="Temple of the Tooth Kandy"
            className="w-full h-full object-cover object-center opacity-30 filter contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#211D19] via-[#211D19]/80 to-[#211D19]/60" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-[#C6A15B]">
            <Link href="/" className="font-cinzel text-xs tracking-[0.2em] hover:text-[#E2C98F] transition-colors">
              HOME
            </Link>
            <span className="text-xs">/</span>
            <span className="font-cinzel font-bold text-xs tracking-[0.2em] text-[#E2C98F]">
              ABOUT US
            </span>
          </div>

          <h1 className="font-abhaya font-extrabold text-5xl sm:text-6xl lg:text-[76px] text-[#F5EBD8] tracking-tight">
            අප ගැන
          </h1>

          <p className="font-cinzel text-sm sm:text-lg tracking-[0.25em] text-[#E2C98F] uppercase">
            ABOUT ATHUGALPURA OSU
          </p>

          <div className="flex items-center justify-center gap-3 pt-2">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#C6A15B]" />
            <span className="text-[#C6A15B] text-sm">✦</span>
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#C6A15B]" />
          </div>
        </div>
      </section>

      {/* 2. Institution Intro Section */}
      <section className="bg-[#F5EBD8] text-[#211D19] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Text Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2">
                <span className="font-cinzel font-bold text-xs tracking-[0.2em] text-[#70513A] uppercase">
                  THE INSTITUTION
                </span>
                <span className="text-[#C6A15B] text-sm">•</span>
                <span className="font-yaldevi font-semibold text-sm text-[#581C24]">
                  ආයතනය
                </span>
              </div>

              <h2 className="font-abhaya font-extrabold text-4xl sm:text-5xl lg:text-[68px] text-[#581C24] leading-[1.15] tracking-tight">
                ඇතුගල්පුර ඔසු
              </h2>

              <p className="font-playfair italic text-xl sm:text-2xl text-[#70513A] leading-snug">
                A living home for Hela Wedakama.
              </p>

              <div className="flex items-center gap-3 py-1">
                <div className="h-[1px] w-14 bg-[#C6A15B]" />
                <span className="text-[#C6A15B] text-base">✦</span>
                <div className="h-[1px] w-14 bg-[#C6A15B]" />
              </div>

              <p className="font-playfair text-base sm:text-[17px] text-[#211D19] leading-relaxed">
                කුඩා කලපටන් පරම්පරාවේ ආභාෂයත් ගුරුවරු හතර දෙනෙකුගේ ශක්තිමත් අත්තිවාරාම මත ගොඩ නැගී ලංකාවේ ප්‍රසිද්ධ වෙද පරම්පරාවේ හොරිවිල නුවන් සෙනානායක, වෛද්‍ය තුමන් එප්පවල රතනවිසුද්ධි වෙද හිමියන්, සිංගප්පුලි වෛද්‍ය තුමන් ඇතුලු ප්‍රසිද්ධ  වෛද්‍ය වරුන්ගේ සෙවනේ ආභාෂය ලබමින් වසර 8 පමණ කාලයක් ගුප්ත වෛද්‍ය සේවයේ කටයුතු කරයි.
              </p>

              <p className="font-yaldevi text-base sm:text-[17px] text-[#581C24] font-medium leading-relaxed bg-[#C6A15B]/15 p-5 rounded border border-[#C6A15B]/30">
                හෙළ වෙදකම, ඖෂධීය දැනුම සහ මන්ත්‍ර ශාස්ත්‍රය රැකගනිමින් එය නව පරපුරට ගෙන යාම අපගේ පරමාර්ථයයි.
              </p>
            </div>

            {/* Right Column: Traditional Herbalist Image in Torana Arch */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#C6A15B]/50 max-w-[440px] w-full aspect-[4/5] bg-[#211D19]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getAssetPath("/images/about_practitioner.jpg")}
                  alt="Athugalpura Osu Traditional Practitioner"
                  className="w-full h-full object-cover object-top transform hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Ancestral Traditional Physician Section */}
      <section className="bg-[#211D19] text-[#F5EBD8] py-20 lg:py-28 border-t border-[#C6A15B]/30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Ancestral Weda Mahathmaya Portrait */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#C6A15B]/50 max-w-[440px] w-full aspect-[4/5] bg-[#181411]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getAssetPath("/images/ancestral_weda_statue.jpg")}
                  alt="ජෝති හාමි වෙද මහත්මාගේ පිලිරුව - Ancestral Traditional Physician"
                  className="w-full h-full object-cover object-top transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#181411] via-[#181411]/85 to-transparent p-5 pt-12">
                  <span className="font-cinzel font-bold text-[10px] text-[#C6A15B] tracking-[0.2em] uppercase block">
                    ANCESTRAL WEDA MAHATHMAYA
                  </span>
                  <p className="font-abhaya font-bold text-xl text-[#F5EBD8]">
                    ජෝති හාමි වෙද මහත්මාගේ පිලිරුව
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Lineage Story */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2">
                <span className="font-cinzel font-bold text-xs tracking-[0.2em] text-[#C6A15B] uppercase">
                  ANCESTRAL LINEAGE
                </span>
                <span className="text-[#C6A15B] text-sm">•</span>
                <span className="font-yaldevi font-semibold text-sm text-[#E2C98F]">
                  පරම්පරාවේ උරුමය
                </span>
              </div>

              <h2 className="font-abhaya font-extrabold text-4xl sm:text-5xl lg:text-[56px] text-[#F5EBD8] leading-[1.15] tracking-tight">
                පරම්පරාගත ජෝති හාමි වෙද මහත්මා
              </h2>

              <p className="font-playfair italic text-xl sm:text-2xl text-[#E2C98F] leading-snug">
                Rooted in the teachings of an esteemed traditional physician of the Kandyan lineage.
              </p>

              <div className="flex items-center gap-3 py-1">
                <div className="h-[1px] w-14 bg-[#C6A15B]" />
                <span className="text-[#C6A15B] text-base">✦</span>
                <div className="h-[1px] w-14 bg-[#C6A15B]" />
              </div>

              <p className="font-yaldevi text-base sm:text-[17px] text-[#F5EBD8]/90 leading-relaxed">
                පරම්පරාවේ 67 වන පුරුක නියෝජනය කරන ඔහු ජීවත්ව සිටින කාලයේ දී දහස් ගනන් රෝගීන් සුවපත් කරමින් දේශීය හා විදේශීය ප්‍රසාදය ලබමින් දස්කම් විස්කම් පැ ඇදුරු වරයෙකු සේම වෛද්‍ය වරයෙකි.එ සේම ඔහු ජනප්‍රිය වූවේ ඇගල්ල වෙද මහත්මයා නමිනි.එම නිසා ඔහුගේ බෂ්මාවශේෂ තැම්පත් කර ප්‍රතිමාවක් ගොඩනගා ඇත. එම පරම්පරාවේ වර්තමාන පුරුක වන ඇතුගල්පුර ඔසු ආයතනයේ නිර්මාතෘවරයානන් ද තම අතීත මුත්තනුවන්ගේ අඩි පාරේ යයි. ඔහු විසින් රචිත පුස්කොල පොත් හතරක් පරම්පරානු ගතව පැවතගෙන ඒ. එ සේම ඔහු සර්වාංග වෙදකම, කැඩුම් බිදුම් වෙදකම, සර්ප වෙදකම, ගෙඩි වෙදකම, යන්ත්‍ර මන්ත්‍ර ශ්‍රාස්ත්‍රය වැනි ශාස්ත්‍ර මනාව ප්‍රගුණ කර  ඇත.
              </p>

              <p className="font-playfair text-base text-[#F5EBD8]/75 leading-relaxed">
                Guided by the quiet wisdom of our founding ancestral Weda Mahathmaya, every preparation and consultation preserves the ethical discipline of the traditional Sri Lankan teacher-to-disciple heritage.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="bg-[#2A2420] border border-[#C6A15B]/30 rounded-lg p-4">
                  <span className="font-abhaya font-bold text-lg text-[#E2C98F] block">
                    පුස්කොළ පොත් උරුමය
                  </span>
                  <span className="font-playfair text-xs text-[#F5EBD8]/70">
                    Ola-Leaf Prescriptions
                  </span>
                </div>
                <div className="bg-[#2A2420] border border-[#C6A15B]/30 rounded-lg p-4">
                  <span className="font-abhaya font-bold text-lg text-[#E2C98F] block">
                    ගුරු කුල පිළිවෙත
                  </span>
                  <span className="font-playfair text-xs text-[#F5EBD8]/70">
                    Guru-Shishya Lineage
                  </span>
                </div>
                <div className="bg-[#2A2420] border border-[#C6A15B]/30 rounded-lg p-4">
                  <span className="font-abhaya font-bold text-lg text-[#E2C98F] block">
                    පාරිශුද්ධ සත්කාරය
                  </span>
                  <span className="font-playfair text-xs text-[#F5EBD8]/70">
                    Authentic Heritage Care
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. About the Sacred Wadruyudaya Section */}
      <section className="bg-[#3B0A11] text-[#F5EBD8] py-20 lg:py-28 border-t border-[#C6A15B]/30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-16">
          {/* Top Row: Introduction, Origins & Photos */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Wadruyudaya Explanation */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2">
                <span className="font-cinzel font-bold text-xs tracking-[0.2em] text-[#C6A15B] uppercase">
                  SACRED HERITAGE &amp; HISTORY
                </span>
                <span className="text-[#C6A15B] text-sm">•</span>
                <span className="font-yaldevi font-semibold text-sm text-[#E2C98F]">
                  වජ්‍රායුධයේ ඉතිහාසය
                </span>
              </div>

              <h2 className="font-abhaya font-extrabold text-4xl sm:text-5xl lg:text-[52px] text-[#F5EBD8] leading-[1.15] tracking-tight">
                වජ්‍රායුධය: දියමන්තියේ නොබිඳිය හැකි ශක්තිය සහ ඉතිහාසය
              </h2>

              <div className="flex items-center gap-3 py-1">
                <div className="h-[1px] w-14 bg-[#C6A15B]" />
                <span className="text-[#C6A15B] text-base">✦</span>
                <div className="h-[1px] w-14 bg-[#C6A15B]" />
              </div>

              <p className="font-yaldevi text-base sm:text-[17px] text-[#F5EBD8]/95 leading-relaxed">
                වජ්‍රායුධය (හෝ වජ්‍රය) යනු පුරාණ භාරතීය වේද සාහිත්‍යයේ සිට බෞද්ධ සම්ප්‍රදායන් දක්වා විහිදෙන සුවිශේෂී සංකේතයකි. සංස්කෘත භාෂාවෙන් වජ්‍ර යන්නෙහි අර්ථය &ldquo;දියමන්තිය&rdquo; හෝ &ldquo;අකුණු සැරය&rdquo; යන්නයි. කිසිවකින් බිඳිය නොහැකි දැඩි බවත්, අවිද්‍යාව බිඳ දමන ක්ෂණික ශක්තියත් එමඟින් නිරූපණය වේ.
              </p>

              {/* Origins & History */}
              <div className="space-y-4 pt-2">
                <h3 className="font-abhaya font-bold text-2xl sm:text-3xl text-[#E2C98F]">
                  මූලාරම්භය සහ ඉතිහාසය
                </h3>

                <div className="grid grid-cols-1 gap-4">
                  <div className="bg-[#2A060C]/80 border border-[#C6A15B]/35 rounded-xl p-6 space-y-2">
                    <h4 className="font-abhaya font-bold text-xl text-[#C6A15B]">
                      ✦ වේද යුගයේ කතාව
                    </h4>
                    <p className="font-yaldevi text-sm sm:text-base text-[#F5EBD8]/90 leading-relaxed">
                      පුරාණ කතාවන්ට අනුව, ලෝකය නියඟයට හෙළූ වෘත්‍ර නම් අසුරයා පරාජය කිරීම සඳහා දධීචි මුනිවරයාගේ අස්ථිවලින් විශ්වකර්ම විසින් වජ්‍රායුධය නිර්මාණය කරන ලදී. දෙව්ලොව රජු වූ ඉන්ද්‍ර එම අකුණු සැරයෙන් අසුරයා පරාජය කර නැවත වැසි සහ සශ්‍රීකත්වය උදා කළේය.
                    </p>
                  </div>

                  <div className="bg-[#2A060C]/80 border border-[#C6A15B]/35 rounded-xl p-6 space-y-2">
                    <h4 className="font-abhaya font-bold text-xl text-[#C6A15B]">
                      ✦ ආධ්‍යාත්මික සංකේතයක් බවට පත්වීම
                    </h4>
                    <p className="font-yaldevi text-sm sm:text-base text-[#F5EBD8]/90 leading-relaxed">
                      කාලයත් සමඟ යුද ආයුධයක් ලෙස තිබූ මෙම සංකල්පය වජ්‍රයාන බෞද්ධ සම්ප්‍රදාය තුළ නොබිඳිය හැකි ප්‍රඥාව හා කරුණාව නිරූපණය කරන ආධ්‍යාත්මික සංකේතයක් (ඩෝර්ජේ) බවට පරිවර්තනය විය. වජ්‍රයක දෙපස ඇති සමමිතික තල මඟින් ප්‍රඥාවත් උපාය කෞශල්‍යයත් වෙන් කළ නොහැකි බව පෙන්වයි.
                    </p>
                  </div>
                </div>
              </div>

              {/* Traditional Crafting & Metal Variants */}
              <div className="bg-[#2A060C]/90 border border-[#C6A15B]/45 rounded-xl p-6 space-y-4">
                <h3 className="font-abhaya font-bold text-2xl text-[#E2C98F]">
                  සාම්ප්‍රදායික නිර්මාණ ක්‍රමවේදය සහ ලෝහ වර්ග
                </h3>
                <p className="font-yaldevi text-sm sm:text-base text-[#F5EBD8]/90 leading-relaxed">
                  මෙම මහා බලගතු වද්‍රයුධය අප ආයතනය නිර්මාණය කිරීමේදී විශේෂ වත් පිළිවෙත් සහ සම්ප්‍රදායවනුකූල ක්‍රමවේදයන් අනුගමනය කරයි. ඒ අනුව වද්‍රායුදයක් නිර්මාණය කරන විට ඒ නිර්මාණය කරන්නේ ඒ පුද්ගලයාගේ ස්වභාවය අනුවයි. නිවැරදි කේන්ද්‍ර පරීක්ෂාවෙන් පසුව අප ඔබේ ග්‍රහ පිහිටීම් අනුව ඔබට ගැලපෙනවාද යන්න පරීක්ෂා කොට බලා සකස් කීරීම අනිවාර්ය වේ. එසේම ජීවමට අවශ්‍ය නැකත් සාදාගැනීම සහ සුදුසු රාජ තෙල් 07න් එකක් වජ්‍රය තුලට ගැබ් කිරීම විශේශ පූජා වත් පිලිවෙත් ඉටු කරයි.
                </p>
                <div className="pt-2 border-t border-[#C6A15B]/25 space-y-2">
                  <p className="font-abhaya font-bold text-lg text-[#C6A15B]">
                    මෙම වජ්‍රායුධය නිර්මාණයේදී භාවිතා කරන ලෝහ වර්ග කිහිපයකි:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="bg-[#211D19]/75 border border-[#C6A15B]/35 rounded-lg px-4 py-3 font-yaldevi text-sm text-[#F5EBD8] flex items-center gap-2">
                      <span className="text-[#C6A15B]">✦</span>
                      <span>රනින් නිමවන වජ්‍ර්‍ය</span>
                    </div>
                    <div className="bg-[#211D19]/75 border border-[#C6A15B]/35 rounded-lg px-4 py-3 font-yaldevi text-sm text-[#F5EBD8] flex items-center gap-2">
                      <span className="text-[#C6A15B]">✦</span>
                      <span>රිදියෙන් නිමවන වජ්‍ර්‍ය</span>
                    </div>
                    <div className="bg-[#211D19]/75 border border-[#C6A15B]/35 rounded-lg px-4 py-3 font-yaldevi text-sm text-[#F5EBD8] flex items-center gap-2">
                      <span className="text-[#C6A15B]">✦</span>
                      <span>පංච ලෝහ වජ්‍ර්‍යක් (විශේශිත ලෝහ පහකි)</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center bg-[#C6A15B] hover:bg-[#E2C98F] text-[#211D19] font-abhaya font-bold text-base px-8 py-3.5 rounded shadow-lg transition-all"
                >
                  වද්‍රායුදය පිළිබඳව තව බලන්න
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center bg-transparent hover:bg-[#C6A15B]/15 text-[#F5EBD8] font-abhaya font-semibold text-base px-7 py-3.5 rounded border border-[#C6A15B] transition-all"
                >
                  විමසන්න
                </Link>
              </div>
            </div>

            {/* Right Column: Wadruyudaya Showcase Photos */}
            <div className="lg:col-span-5 flex flex-col items-center gap-5 lg:sticky lg:top-28">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#C6A15B]/60 max-w-[420px] w-full aspect-square bg-[#181411]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getAssetPath("/images/products/vajra_main.jpg")}
                  alt="වද්‍රායුදය - Sacred Wadruyudaya"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="grid grid-cols-2 gap-4 max-w-[420px] w-full">
                <div className="rounded-xl overflow-hidden border border-[#C6A15B]/40 aspect-square bg-[#211D19] shadow-lg">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getAssetPath("/images/products/vajra_01.jpg")}
                    alt="Wadruyudaya Gold Finish"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-xl overflow-hidden border border-[#C6A15B]/40 aspect-square bg-[#211D19] shadow-lg">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getAssetPath("/images/products/vajra_04.jpg")}
                    alt="Wadruyudaya Silver Finish"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Block: Archaeological Evidence in Sri Lanka */}
          <div className="pt-12 border-t border-[#C6A15B]/30 space-y-8">
            <div className="max-w-4xl space-y-3">
              <span className="font-cinzel font-bold text-xs tracking-[0.25em] text-[#C6A15B] uppercase block">
                ARCHAEOLOGICAL EVIDENCE IN SRI LANKA
              </span>
              <h3 className="font-abhaya font-extrabold text-3xl sm:text-4xl text-[#F5EBD8]">
                ශ්‍රී ලංකාවේ පුරාවිද්‍යාත්මක සාක්ෂි
              </h3>
              <p className="font-yaldevi text-base text-[#F5EBD8]/90 leading-relaxed">
                ශ්‍රී ලංකාව ථේරවාද බෞද්ධ රටක් ලෙස ප්‍රකට වුවද, අනුරාධපුර අගභාගයේ සිට පොළොන්නරු යුගය දක්වා (ක්‍රි.ව. 7–10 සියවස්) මහායාන සහ වජ්‍රයාන අදහස් මෙරට කලාවට සහ ආගමික ජීවිතයට බලපෑම් කළ බවට පැහැදිලි සාක්ෂි පවතී:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#2A060C]/90 border border-[#C6A15B]/40 rounded-xl p-6 space-y-3 hover:border-[#E2C98F] transition-colors">
                <span className="font-cinzel text-xs font-bold text-[#C6A15B] tracking-widest uppercase block">
                  01 · MONARAGALA
                </span>
                <h4 className="font-abhaya font-bold text-2xl text-[#E2C98F]">
                  බුදුරුවගල පර්වත කැටයම් (මොනරාගල)
                </h4>
                <p className="font-yaldevi text-sm text-[#F5EBD8]/85 leading-relaxed">
                  අඩි 51ක් පමණ උසැති මධ්‍ය හිටි බුදු පිළිමය දෙපස ඇති බෝධිසත්ව රූප අතර අවලෝකිතේශ්වර, මෛත්‍රේය සහ ඇතැම් විද්වතුන්ට අනුව වජ්‍රපාණී වැනි රූපකායන් හඳුනාගැනේ.
                </p>
              </div>

              <div className="bg-[#2A060C]/90 border border-[#C6A15B]/40 rounded-xl p-6 space-y-3 hover:border-[#E2C98F] transition-colors">
                <span className="font-cinzel text-xs font-bold text-[#C6A15B] tracking-widest uppercase block">
                  02 · ANURADHAPURA
                </span>
                <h4 className="font-abhaya font-bold text-2xl text-[#E2C98F]">
                  අභයගිරි විහාරය
                </h4>
                <p className="font-yaldevi text-sm text-[#F5EBD8]/85 leading-relaxed">
                  වජිරියවාදය (වජ්‍රයාන) සහ තාන්ත්‍රික බෞද්ධ සම්ප්‍රදායන් පිළිබඳ විදේශීය හා දේශීය ඓතිහාසික වාර්තාවල කේන්ද්‍රස්ථානය ලෙස සැලකේ.
                </p>
              </div>

              <div className="bg-[#2A060C]/90 border border-[#C6A15B]/40 rounded-xl p-6 space-y-3 hover:border-[#E2C98F] transition-colors">
                <span className="font-cinzel text-xs font-bold text-[#C6A15B] tracking-widest uppercase block">
                  03 · SCULPTURES &amp; ARTIFACTS
                </span>
                <h4 className="font-abhaya font-bold text-2xl text-[#E2C98F]">
                  ලෝකඩ මූර්ති හා කැටයම්
                </h4>
                <p className="font-yaldevi text-sm text-[#F5EBD8]/85 leading-relaxed">
                  නැඟෙනහිර වෙරළබඩින් හමු වූ රන් ආලේපිත තාරා දේවි මූර්තිය, වෙහෙරගලින් හමු වූ අවලෝකිතේශ්වර බෝධිසත්ව මූර්ති සහ මාතලේ නාලන්දා ගෙඩිගේ වැනි ස්ථාන මෙරට පැවති සංස්කෘතික හා ආගමික හුවමාරුවට භෞතික සාක්ෂි සපයයි.
                </p>
              </div>
            </div>

            {/* Archaeological Perspective Note */}
            <div className="bg-[#211D19]/75 border-l-4 border-[#C6A15B] rounded-r-xl p-6 sm:p-8 shadow-lg">
              <h4 className="font-abhaya font-bold text-2xl text-[#C6A15B] mb-2">
                පුරාවිද්‍යාත්මක දැක්ම
              </h4>
              <p className="font-yaldevi text-sm sm:text-base text-[#F5EBD8]/90 leading-relaxed">
                ඉන්ද්‍රගේ දිව්‍යමය ආයුධය ලෙස හැඳින්විය හැකි භෞතික වස්තුවක් කැණීම්වලින් හමු වී නොමැත. එහෙත් ලෝකඩ වජ්‍ර, මූර්ති සහ කැටයම් හරහා මිනිසුන්ගේ ඇදහිලි, දාර්ශනික අදහස් සහ කලා ශිල්පය ඉතිහාසය පුරා ගමන් කළ ආකාරය අදටත් දැකගත හැකිය.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Philosophy Section */}
      <section className="bg-[#211D19] text-[#F5EBD8] py-20 lg:py-28 border-y border-[#C6A15B]/30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="font-cinzel text-xs tracking-[0.25em] text-[#C6A15B] uppercase block">
              PHILOSOPHY OF HELA WEDAKAMA
            </span>
            <h2 className="font-abhaya font-extrabold text-4xl sm:text-5xl text-[#F5EBD8]">
              හෙළ වෙදකමේ දර්ශනය
            </h2>
            <p className="font-playfair text-lg text-[#E2C98F] italic">
              Harmony, lineage and honest practice
            </p>
            <div className="flex items-center justify-center gap-3 py-1">
              <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#C6A15B]" />
              <span className="text-[#C6A15B] text-sm">✦</span>
              <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#C6A15B]" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card I */}
            <div className="bg-[#2A2420] border border-[#C6A15B]/40 rounded-xl p-8 hover:border-[#C6A15B] transition-all duration-300 flex flex-col justify-between">
              <span className="font-cinzel font-bold text-3xl text-[#C6A15B] block mb-4">
                I
              </span>
              <div className="space-y-3">
                <h3 className="font-abhaya font-bold text-2xl text-[#F5EBD8]">
                  ස්වභාවධර්මය සමඟ සමතුලිතතාව
                </h3>
                <span className="font-cinzel font-bold text-xs text-[#C6A15B] tracking-wider uppercase block">
                  BALANCE WITH NATURE
                </span>
                <p className="font-playfair text-sm text-[#F5EBD8]/80 leading-relaxed pt-2">
                  Traditional medicine begins with respect for the plants, seasons and land of Sri Lanka.
                </p>
              </div>
            </div>

            {/* Card II */}
            <div className="bg-[#2A2420] border border-[#C6A15B]/40 rounded-xl p-8 hover:border-[#C6A15B] transition-all duration-300 flex flex-col justify-between">
              <span className="font-cinzel font-bold text-3xl text-[#C6A15B] block mb-4">
                II
              </span>
              <div className="space-y-3">
                <h3 className="font-abhaya font-bold text-2xl text-[#F5EBD8]">
                  පරම්පරාගත දැනුම
                </h3>
                <span className="font-cinzel font-bold text-xs text-[#C6A15B] tracking-wider uppercase block">
                  INHERITED KNOWLEDGE
                </span>
                <p className="font-playfair text-sm text-[#F5EBD8]/80 leading-relaxed pt-2">
                  Wisdom passed from teacher to student, preserved through patient practice.
                </p>
              </div>
            </div>

            {/* Card III */}
            <div className="bg-[#2A2420] border border-[#C6A15B]/40 rounded-xl p-8 hover:border-[#C6A15B] transition-all duration-300 flex flex-col justify-between">
              <span className="font-cinzel font-bold text-3xl text-[#C6A15B] block mb-4">
                III
              </span>
              <div className="space-y-3">
                <h3 className="font-abhaya font-bold text-2xl text-[#F5EBD8]">
                  ගෞරවය හා අවංකභාවය
                </h3>
                <span className="font-cinzel font-bold text-xs text-[#C6A15B] tracking-wider uppercase block">
                  RESPECT & INTEGRITY
                </span>
                <p className="font-playfair text-sm text-[#F5EBD8]/80 leading-relaxed pt-2">
                  Honest guidance without exaggeration, offered with humility and cultural dignity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Values & Mission Section */}
      <section className="bg-[#183A27] text-[#F5EBD8] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center space-y-6">
          <span className="font-cinzel text-xs tracking-[0.25em] text-[#C6A15B] uppercase block">
            VALUES & MISSION
          </span>
          <h2 className="font-abhaya font-extrabold text-4xl sm:text-5xl text-[#F5EBD8]">
            අපගේ අරමුණ සහ වටිනාකම්
          </h2>
          <p className="font-playfair italic text-xl sm:text-2xl text-[#E2C98F] max-w-3xl mx-auto leading-relaxed">
            &ldquo;To preserve and share Hela Wedakama with integrity, keeping Sri Lanka’s healing heritage alive for future generations.&rdquo;
          </p>
        </div>
      </section>

      {/* 5. Generational Timeline */}
      <section className="bg-[#F5EBD8] text-[#211D19] py-20 lg:py-28 border-t border-[#C6A15B]/30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="font-cinzel text-xs tracking-[0.25em] text-[#70513A] uppercase block">
              HERITAGE TIMELINE
            </span>
            <h2 className="font-abhaya font-extrabold text-4xl sm:text-5xl text-[#581C24]">
              පරම්පරාගත ගමන්මග
            </h2>
            <p className="font-playfair text-lg text-[#70513A] italic">
              Milestones in our journey of preservation
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="bg-white/80 p-6 rounded-xl border border-[#C6A15B]/40 shadow-md">
              <span className="font-cinzel font-bold text-xs text-[#C6A15B] tracking-widest uppercase block mb-2">
                KANDYAN ERA
              </span>
              <h3 className="font-abhaya font-bold text-2xl text-[#581C24] mb-1">
                උඩරට යුගයේ උරුමය
              </h3>
              <span className="font-cinzel font-bold text-[11px] text-[#70513A] tracking-wider block mb-3 uppercase">
                KANDYAN-ERA LINEAGE
              </span>
              <p className="font-playfair text-sm text-[#211D19]/80 leading-relaxed">
                Knowledge preserved through royal-era practice and indigenous scholarship.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white/80 p-6 rounded-xl border border-[#C6A15B]/40 shadow-md">
              <span className="font-cinzel font-bold text-xs text-[#C6A15B] tracking-widest uppercase block mb-2">
                LINEAGE
              </span>
              <h3 className="font-abhaya font-bold text-2xl text-[#581C24] mb-1">
                පරම්පරාගත පිළිවෙත
              </h3>
              <span className="font-cinzel font-bold text-[11px] text-[#70513A] tracking-wider block mb-3 uppercase">
                GENERATIONAL PRACTICE
              </span>
              <p className="font-playfair text-sm text-[#211D19]/80 leading-relaxed">
                Teacher to student, family to family — protecting the purity of formulations.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white/80 p-6 rounded-xl border border-[#C6A15B]/40 shadow-md">
              <span className="font-cinzel font-bold text-xs text-[#C6A15B] tracking-widest uppercase block mb-2">
                FOUNDATION
              </span>
              <h3 className="font-abhaya font-bold text-2xl text-[#581C24] mb-1">
                ආයතනය ආරම්භය
              </h3>
              <span className="font-cinzel font-bold text-[11px] text-[#70513A] tracking-wider block mb-3 uppercase">
                ATHUGALPURA OSU FOUNDED
              </span>
              <p className="font-playfair text-sm text-[#211D19]/80 leading-relaxed">
                The institution is established to safeguard ancient treatments under one sanctuary.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-white/80 p-6 rounded-xl border border-[#C6A15B]/40 shadow-md">
              <span className="font-cinzel font-bold text-xs text-[#C6A15B] tracking-widest uppercase block mb-2">
                TODAY & BEYOND
              </span>
              <h3 className="font-abhaya font-bold text-2xl text-[#581C24] mb-1">
                අද සහ හෙට
              </h3>
              <span className="font-cinzel font-bold text-[11px] text-[#70513A] tracking-wider block mb-3 uppercase">
                TODAY & BEYOND
              </span>
              <p className="font-playfair text-sm text-[#211D19]/80 leading-relaxed">
                Sharing heritage and authentic healing wisdom with a new generation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA Band */}
      <section className="bg-[#C6A15B] text-[#211D19] py-14">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-abhaya font-extrabold text-3xl sm:text-4xl text-[#211D19]">
              අප හා සම්බන්ධ වන්න
            </h2>
            <p className="font-playfair text-base sm:text-lg text-[#3E1219]">
              Visit, enquire or learn more about our tradition.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-[#581C24] hover:bg-[#431219] text-[#F5EBD8] font-abhaya font-bold text-lg px-8 py-3.5 rounded shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            සම්බන්ධ වන්න
          </Link>
        </div>
      </section>

      <FooterSection />
    </div>
  );
}
