"use client";

import React from "react";
import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";
import { useLanguage } from "@/context/LanguageContext";
import Nav from "@/components/Nav";
import FooterSection from "@/components/FooterSection";

export default function AboutPage() {
  const { lang } = useLanguage();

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
              {lang === "si" ? "මුල් පිටුව" : "HOME"}
            </Link>
            <span className="text-xs">/</span>
            <span className="font-cinzel font-bold text-xs tracking-[0.2em] text-[#E2C98F]">
              {lang === "si" ? "අප ගැන" : "ABOUT US"}
            </span>
          </div>

          <h1
            className={`${
              lang === "si" ? "font-abhaya font-extrabold text-5xl sm:text-6xl lg:text-[76px]" : "font-cinzel font-bold text-4xl sm:text-5xl lg:text-6xl"
            } text-[#F5EBD8] tracking-tight`}
          >
            {lang === "si" ? "අප ගැන" : "About Athugalpura Osu"}
          </h1>

          <p className="font-cinzel text-sm sm:text-lg tracking-[0.25em] text-[#E2C98F] uppercase">
            {lang === "si" ? "ඇතුගල්පුර ඔසු උරුමය" : "OUR ANCESTRAL HERITAGE"}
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
                  {lang === "si" ? "ආයතනය" : "THE INSTITUTION"}
                </span>
              </div>

              <h2
                className={`${
                  lang === "si" ? "font-abhaya font-extrabold text-4xl sm:text-5xl lg:text-[68px]" : "font-cinzel font-bold text-3xl sm:text-5xl"
                } text-[#581C24] leading-[1.15] tracking-tight`}
              >
                {lang === "si" ? "ඇතුගල්පුර ඔසු" : "Athugalpura Osu"}
              </h2>

              <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair italic"} text-xl sm:text-2xl text-[#70513A] leading-snug`}>
                {lang === "si" ? "හෙළ වෙදකමේ ජීවමාන නිවහන." : "A living home for Hela Wedakama."}
              </p>

              <div className="flex items-center gap-3 py-1">
                <div className="h-[1px] w-14 bg-[#C6A15B]" />
                <span className="text-[#C6A15B] text-base">✦</span>
                <div className="h-[1px] w-14 bg-[#C6A15B]" />
              </div>

              <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-base sm:text-[17px] text-[#211D19] leading-relaxed`}>
                {lang === "si"
                  ? "කුඩා කලපටන් පරම්පරාවේ ආභාෂයත් ගුරුවරු හතර දෙනෙකුගේ ශක්තිමත් අත්තිවාරාම මත ගොඩ නැගී ලංකාවේ ප්‍රසිද්ධ වෙද පරම්පරාවේ හොරිවිල නුවන් සෙනානායක, වෛද්‍ය තුමන් එප්පවල රතනවිසුද්ධි වෙද හිමියන්, සිංගප්පුලි වෛද්‍ය තුමන් ඇතුලු ප්‍රසිද්ධ වෛද්‍ය වරුන්ගේ සෙවනේ ආභාෂය ලබමින් වසර 8 පමණ කාලයක් ගුප්ත වෛද්‍ය සේවයේ කටයුතු කරයි."
                  : "Nurtured from childhood within an ancestral lineage and built upon the strong foundation of four revered teachers — drawing wisdom under the tutelage of renowned Sri Lankan indigenous physicians including Horiwila Nuwan Senanayake, Ven. Eppawala Rathanawisuddhi Weda Himi, and Physician Singappuli — serving in the field of esoteric traditional medicine for over 8 years."}
              </p>

              <p
                className={`${
                  lang === "si" ? "font-yaldevi" : "font-playfair"
                } text-base sm:text-[17px] text-[#581C24] font-medium leading-relaxed bg-[#C6A15B]/15 p-5 rounded border border-[#C6A15B]/30`}
              >
                {lang === "si"
                  ? "හෙළ වෙදකම, ඖෂධීය දැනුම සහ මන්ත්‍ර ශාස්ත්‍රය රැකගනිමින් එය නව පරපුරට ගෙන යාම අපගේ පරමාර්ථයයි."
                  : "Our purpose is to safeguard authentic Hela Wedakama, medicinal wisdom, and Manthra Shasthraya and pass this sacred heritage forward to the next generation."}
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
                  alt={
                    lang === "si"
                      ? "ජෝති හාමි වෙද මහත්මාගේ පිලිරුව"
                      : "Monument of Ancestral Physician Jothi Hami Weda Mahathmaya"
                  }
                  className="w-full h-full object-cover object-top transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#181411] via-[#181411]/85 to-transparent p-5 pt-12">
                  <span className="font-cinzel font-bold text-[10px] text-[#C6A15B] tracking-[0.2em] uppercase block">
                    {lang === "si" ? "පරම්පරාගත වෙද මහත්මයා" : "ANCESTRAL WEDA MAHATHMAYA"}
                  </span>
                  <p className={`${lang === "si" ? "font-abhaya font-bold text-xl" : "font-cinzel font-bold text-base"} text-[#F5EBD8]`}>
                    {lang === "si" ? "ජෝති හාමි වෙද මහත්මාගේ පිලිරුව" : "Statue of Jothi Hami Weda Mahathmaya"}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Lineage Story */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2">
                <span className="font-cinzel font-bold text-xs tracking-[0.2em] text-[#C6A15B] uppercase">
                  {lang === "si" ? "පරම්පරාවේ උරුමය" : "ANCESTRAL LINEAGE"}
                </span>
              </div>

              <h2
                className={`${
                  lang === "si" ? "font-abhaya font-extrabold text-4xl sm:text-5xl lg:text-[56px]" : "font-cinzel font-bold text-3xl sm:text-4xl lg:text-5xl"
                } text-[#F5EBD8] leading-[1.15] tracking-tight`}
              >
                {lang === "si" ? "පරම්පරාගත ජෝති හාමි වෙද මහත්මා" : "Lineage of Ancestral Jothi Hami Weda Mahathmaya"}
              </h2>

              <p className="font-playfair italic text-xl sm:text-2xl text-[#E2C98F] leading-snug">
                {lang === "si"
                  ? "උඩරට සාම්ප්‍රදායික වෙද පරපුරේ ගෞරවනීය වෙද ඇදුරුතුමන්ගේ ඉගැන්වීම් මත පදනම් වූ උරුමය."
                  : "Rooted in the teachings of an esteemed traditional physician of the Kandyan lineage."}
              </p>

              <div className="flex items-center gap-3 py-1">
                <div className="h-[1px] w-14 bg-[#C6A15B]" />
                <span className="text-[#C6A15B] text-base">✦</span>
                <div className="h-[1px] w-14 bg-[#C6A15B]" />
              </div>

              <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-base sm:text-[17px] text-[#F5EBD8]/90 leading-relaxed`}>
                {lang === "si"
                  ? "පරම්පරාවේ 67 වන පුරුක නියෝජනය කරන ඔහු ජීවත්ව සිටින කාලයේ දී දහස් ගනන් රෝගීන් සුවපත් කරමින් දේශීය හා විදේශීය ප්‍රසාදය ලබමින් දස්කම් විස්කම් පැ ඇදුරු වරයෙකු සේම වෛද්‍ය වරයෙකි. එ සේම ඔහු ජනප්‍රිය වූවේ ඇගල්ල වෙද මහත්මයා නමිනි. එම නිසා ඔහුගේ බෂ්මාවශේෂ තැම්පත් කර ප්‍රතිමාවක් ගොඩනගා ඇත. එම පරම්පරාවේ වර්තමාන පුරුක වන ඇතුගල්පුර ඔසු ආයතනයේ නිර්මාතෘවරයානන් ද තම අතීත මුත්තනුවන්ගේ අඩි පාරේ යයි. ඔහු විසින් රචිත පුස්කොල පොත් හතරක් පරම්පරානු ගතව පැවතගෙන ඒ. එ සේම ඔහු සර්වාංග වෙදකම, කැඩුම් බිදුම් වෙදකම, සර්ප වෙදකම, ගෙඩි වෙදකම, යන්ත්‍ර මන්ත්‍ර ශ්‍රාස්ත්‍රය වැනි ශාස්ත්‍ර මනාව ප්‍රගුණ කර ඇත."
                  : "Representing the 67th link of his ancestral lineage, during his lifetime he healed thousands of patients and earned widespread renown both locally and internationally as a master physician and ritual adept, affectionately known as 'Agalla Weda Mahathmaya.' In tribute to his legacy, a memorial statue enshrining his sacred ashes was erected. Walking faithfully in his grandfather’s footsteps, the founder of Athugalpura Osu represents the living continuation of this lineage, safeguarding four ancestral palm-leaf (puskola) manuscripts written by him, encompassing mastery in Sarvanga (general medicine), Kedum-Bidum (orthopedics), Sarpa (snakebite treatment), Gedi-Wana (skin/boil healing), and Yanthra-Manthra Shasthraya."}
              </p>

              <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-base text-[#F5EBD8]/75 leading-relaxed`}>
                {lang === "si"
                  ? "අපගේ පරම්පරාගත වෙද මහත්මයාගේ නිහඬ ප්‍රඥාවෙන් මග පෙන්වනු ලබන සෑම ඖෂධ නිෂ්පාදනයක් සහ උපදේශනයක්ම ශ්‍රී ලාංකික ගුරු-ශිෂ්‍ය සම්ප්‍රදායේ සදාචාරාත්මක පිළිවෙත ආරක්ෂා කරයි."
                  : "Guided by the quiet wisdom of our founding ancestral Weda Mahathmaya, every preparation and consultation preserves the ethical discipline of the traditional Sri Lankan teacher-to-disciple heritage."}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="bg-[#2A2420] border border-[#C6A15B]/30 rounded-lg p-4">
                  <span className={`${lang === "si" ? "font-abhaya font-bold text-lg" : "font-cinzel font-bold text-sm"} text-[#E2C98F] block`}>
                    {lang === "si" ? "පුස්කොළ පොත් උරුමය" : "Ola-Leaf Prescriptions"}
                  </span>
                  <span className="font-playfair text-xs text-[#F5EBD8]/70">
                    {lang === "si" ? "පරම්පරාගත වට්ටෝරු" : "Four Ancestral Manuscripts"}
                  </span>
                </div>
                <div className="bg-[#2A2420] border border-[#C6A15B]/30 rounded-lg p-4">
                  <span className={`${lang === "si" ? "font-abhaya font-bold text-lg" : "font-cinzel font-bold text-sm"} text-[#E2C98F] block`}>
                    {lang === "si" ? "ගුරු කුල පිළිවෙත" : "Guru-Shishya Lineage"}
                  </span>
                  <span className="font-playfair text-xs text-[#F5EBD8]/70">
                    {lang === "si" ? "67 වන පරම්පරාව" : "67th Generation Continuity"}
                  </span>
                </div>
                <div className="bg-[#2A2420] border border-[#C6A15B]/30 rounded-lg p-4">
                  <span className={`${lang === "si" ? "font-abhaya font-bold text-lg" : "font-cinzel font-bold text-sm"} text-[#E2C98F] block`}>
                    {lang === "si" ? "පාරිශුද්ධ සත්කාරය" : "Authentic Heritage Care"}
                  </span>
                  <span className="font-playfair text-xs text-[#F5EBD8]/70">
                    {lang === "si" ? "සර්වාංග හා ගුප්ත ශාස්ත්‍ර" : "Holistic & Esoteric Wisdom"}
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
                  {lang === "si" ? "වජ්‍රායුධයේ ඉතිහාසය" : "SACRED HERITAGE & HISTORY"}
                </span>
              </div>

              <h2
                className={`${
                  lang === "si" ? "font-abhaya font-extrabold text-4xl sm:text-5xl lg:text-[52px]" : "font-cinzel font-bold text-3xl sm:text-4xl lg:text-5xl"
                } text-[#F5EBD8] leading-[1.15] tracking-tight`}
              >
                {lang === "si"
                  ? "වජ්‍රායුධය: දියමන්තියේ නොබිඳිය හැකි ශක්තිය සහ ඉතිහාසය"
                  : "Wadruyudaya: Unbreakable Diamond Strength & Sacred History"}
              </h2>

              <div className="flex items-center gap-3 py-1">
                <div className="h-[1px] w-14 bg-[#C6A15B]" />
                <span className="text-[#C6A15B] text-base">✦</span>
                <div className="h-[1px] w-14 bg-[#C6A15B]" />
              </div>

              <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-base sm:text-[17px] text-[#F5EBD8]/95 leading-relaxed`}>
                {lang === "si"
                  ? "වජ්‍රායුධය (හෝ වජ්‍රය) යනු පුරාණ භාරතීය වේද සාහිත්‍යයේ සිට බෞද්ධ සම්ප්‍රදායන් දක්වා විහිදෙන සුවිශේෂී සංකේතයකි. සංස්කෘත භාෂාවෙන් වජ්‍ර යන්නෙහි අර්ථය “දියමන්තිය” හෝ “අකුණු සැරය” යන්නයි. කිසිවකින් බිඳිය නොහැකි දැඩි බවත්, අවිද්‍යාව බිඳ දමන ක්ෂණික ශක්තියත් එමඟින් නිරූපණය වේ."
                  : "The Vajrayudha (or Vajra) is a revered sacred symbol spanning ancient Vedic literature to Buddhist traditions. In Sanskrit, 'Vajra' signifies both 'diamond' and 'thunderbolt' — representing unbreakable indestructibility alongside the swift potency that dispels ignorance."}
              </p>

              {/* Origins & History */}
              <div className="space-y-4 pt-2">
                <h3 className={`${lang === "si" ? "font-abhaya font-bold text-2xl sm:text-3xl" : "font-cinzel font-bold text-xl sm:text-2xl"} text-[#E2C98F]`}>
                  {lang === "si" ? "මූලාරම්භය සහ ඉතිහාසය" : "Origins & Historical Background"}
                </h3>

                <div className="grid grid-cols-1 gap-4">
                  <div className="bg-[#2A060C]/80 border border-[#C6A15B]/35 rounded-xl p-6 space-y-2">
                    <h4 className={`${lang === "si" ? "font-abhaya font-bold text-xl" : "font-cinzel font-bold text-base"} text-[#C6A15B]`}>
                      {lang === "si" ? "✦ වේද යුගයේ කතාව" : "✦ The Vedic Narrative"}
                    </h4>
                    <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm sm:text-base text-[#F5EBD8]/90 leading-relaxed`}>
                      {lang === "si"
                        ? "පුරාණ කතාවන්ට අනුව, ලෝකය නියඟයට හෙළූ වෘත්‍ර නම් අසුරයා පරාජය කිරීම සඳහා දධීචි මුනිවරයාගේ අස්ථිවලින් විශ්වකර්ම විසින් වජ්‍රායුධය නිර්මාණය කරන ලදී. දෙව්ලොව රජු වූ ඉන්ද්‍ර එම අකුණු සැරයෙන් අසුරයා පරාජය කර නැවත වැසි සහ සශ්‍රීකත්වය උදා කළේය."
                        : "According to ancient Vedic lore, Vishvakarma forged the Vajrayudha from the bones of Sage Dadhichi to defeat Vritra, the asura who held the world in drought. King Indra vanquished Vritra with that thunderbolt, restoring rain and prosperity to the earth."}
                    </p>
                  </div>

                  <div className="bg-[#2A060C]/80 border border-[#C6A15B]/35 rounded-xl p-6 space-y-2">
                    <h4 className={`${lang === "si" ? "font-abhaya font-bold text-xl" : "font-cinzel font-bold text-base"} text-[#C6A15B]`}>
                      {lang === "si" ? "✦ ආධ්‍යාත්මික සංකේතයක් බවට පත්වීම" : "✦ Spiritual Transformation (Dorje)"}
                    </h4>
                    <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm sm:text-base text-[#F5EBD8]/90 leading-relaxed`}>
                      {lang === "si"
                        ? "කාලයත් සමඟ යුද ආයුධයක් ලෙස තිබූ මෙම සංකල්පය වජ්‍රයාන බෞද්ධ සම්ප්‍රදාය තුළ නොබිඳිය හැකි ප්‍රඥාව හා කරුණාව නිරූපණය කරන ආධ්‍යාත්මික සංකේතයක් (ඩෝර්ජේ) බවට පරිවර්තනය විය. වජ්‍රයක දෙපස ඇති සමමිතික තල මඟින් ප්‍රඥාවත් උපාය කෞශල්‍යයත් වෙන් කළ නොහැකි බව පෙන්වයි."
                        : "Over time, what began as a celestial weapon transformed within Vajrayana Buddhist tradition into a spiritual symbol (Dorje) representing indestructible wisdom and compassion. The symmetrical prongs on both ends signify that wisdom and skillful means are inseparable."}
                    </p>
                  </div>
                </div>
              </div>

              {/* Traditional Crafting & Metal Variants */}
              <div className="bg-[#2A060C]/90 border border-[#C6A15B]/45 rounded-xl p-6 space-y-4">
                <h3 className={`${lang === "si" ? "font-abhaya font-bold text-2xl" : "font-cinzel font-bold text-xl"} text-[#E2C98F]`}>
                  {lang === "si"
                    ? "සාම්ප්‍රදායික නිර්මාණ ක්‍රමවේදය සහ ලෝහ වර්ග"
                    : "Traditional Crafting Methodology & Sacred Metals"}
                </h3>
                <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm sm:text-base text-[#F5EBD8]/90 leading-relaxed`}>
                  {lang === "si"
                    ? "මෙම මහා බලගතු වද්‍රයුධය අප ආයතනය නිර්මාණය කිරීමේදී විශේෂ වත් පිළිවෙත් සහ සම්ප්‍රදායවනුකූල ක්‍රමවේදයන් අනුගමනය කරයි. ඒ අනුව වද්‍රායුදයක් නිර්මාණය කරන විට ඒ නිර්මාණය කරන්නේ ඒ පුද්ගලයාගේ ස්වභාවය අනුවයි. නිවැරදි කේන්ද්‍ර පරීක්ෂාවෙන් පසුව අප ඔබේ ග්‍රහ පිහිටීම් අනුව ඔබට ගැලපෙනවාද යන්න පරීක්ෂා කොට බලා සකස් කීරීම අනිවාර්ය වේ. එසේම ජීවමට අවශ්‍ය නැකත් සාදාගැනීම සහ සුදුසු රාජ තෙල් 07න් එකක් වජ්‍රය තුලට ගැබ් කිරීම විශේශ පූජා වත් පිලිවෙත් ඉටු කරයි."
                    : "Every Wadruyudaya crafted at our institution follows strict traditional rituals tailored to the individual's spiritual and astrological nature. Following a careful horoscope examination to confirm planetary compatibility, auspicious hours (Nekath) are calculated for sacred energizing (Jeewam), and one of seven Royal Oils (Raja Thel) is enshrined inside through formal ceremonial offerings."}
                </p>
                <div className="pt-2 border-t border-[#C6A15B]/25 space-y-2">
                  <p className={`${lang === "si" ? "font-abhaya font-bold text-lg" : "font-cinzel font-bold text-sm uppercase tracking-wider"} text-[#C6A15B]`}>
                    {lang === "si"
                      ? "මෙම වජ්‍රායුධය නිර්මාණයේදී භාවිතා කරන ලෝහ වර්ග කිහිපයකි:"
                      : "Metals Used in Forging the Wadruyudaya:"}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="bg-[#211D19]/75 border border-[#C6A15B]/35 rounded-lg px-4 py-3 font-yaldevi text-sm text-[#F5EBD8] flex items-center gap-2">
                      <span className="text-[#C6A15B]">✦</span>
                      <span>{lang === "si" ? "රනින් නිමවන වජ්‍ර්‍ය" : "Gold Edition"}</span>
                    </div>
                    <div className="bg-[#211D19]/75 border border-[#C6A15B]/35 rounded-lg px-4 py-3 font-yaldevi text-sm text-[#F5EBD8] flex items-center gap-2">
                      <span className="text-[#C6A15B]">✦</span>
                      <span>{lang === "si" ? "රිදියෙන් නිමවන වජ්‍ර්‍ය" : "Silver Edition"}</span>
                    </div>
                    <div className="bg-[#211D19]/75 border border-[#C6A15B]/35 rounded-lg px-4 py-3 font-yaldevi text-sm text-[#F5EBD8] flex items-center gap-2">
                      <span className="text-[#C6A15B]">✦</span>
                      <span>{lang === "si" ? "පංච ලෝහ වජ්‍ර්‍යක් (විශේශිත ලෝහ පහකි)" : "Pancha Loha (5 Sacred Metals)"}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/products"
                  className={`inline-flex items-center justify-center bg-[#C6A15B] hover:bg-[#E2C98F] text-[#211D19] ${
                    lang === "si" ? "font-abhaya font-bold text-base" : "font-cinzel font-bold text-xs tracking-wider uppercase"
                  } px-8 py-3.5 rounded shadow-lg transition-all`}
                >
                  {lang === "si" ? "වද්‍රායුදය පිළිබඳව තව බලන්න" : "Explore Wadruyudaya"}
                </Link>
                <Link
                  href="/contact"
                  className={`inline-flex items-center justify-center bg-transparent hover:bg-[#C6A15B]/15 text-[#F5EBD8] ${
                    lang === "si" ? "font-abhaya font-semibold text-base" : "font-cinzel font-semibold text-xs tracking-wider uppercase"
                  } px-7 py-3.5 rounded border border-[#C6A15B] transition-all`}
                >
                  {lang === "si" ? "විමසන්න" : "Inquire"}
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
                {lang === "si" ? "ශ්‍රී ලාංකික පුරාවිද්‍යාත්මක උරුමය" : "ARCHAEOLOGICAL EVIDENCE IN SRI LANKA"}
              </span>
              <h3 className={`${lang === "si" ? "font-abhaya font-extrabold text-3xl sm:text-4xl" : "font-cinzel font-bold text-2xl sm:text-3xl"} text-[#F5EBD8]`}>
                {lang === "si" ? "ශ්‍රී ලංකාවේ පුරාවිද්‍යාත්මක සාක්ෂි" : "Archaeological Evidence in Sri Lanka"}
              </h3>
              <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-base text-[#F5EBD8]/90 leading-relaxed`}>
                {lang === "si"
                  ? "ශ්‍රී ලංකාව ථේරවාද බෞද්ධ රටක් ලෙස ප්‍රකට වුවද, අනුරාධපුර අගභාගයේ සිට පොළොන්නරු යුගය දක්වා (ක්‍රි.ව. 7–10 සියවස්) මහායාන සහ වජ්‍රයාන අදහස් මෙරට කලාවට සහ ආගමික ජීවිතයට බලපෑම් කළ බවට පැහැදිලි සාක්ෂි පවතී:"
                  : "Although Sri Lanka is widely known as a Theravada Buddhist island, historical records from the late Anuradhapura through Polonnaruwa periods (7th–10th centuries CE) show clear influence of Mahayana and Vajrayana traditions upon Sri Lankan sacred art and devotion:"}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#2A060C]/90 border border-[#C6A15B]/40 rounded-xl p-6 space-y-3 hover:border-[#E2C98F] transition-colors">
                <span className="font-cinzel text-xs font-bold text-[#C6A15B] tracking-widest uppercase block">
                  01 · MONARAGALA
                </span>
                <h4 className={`${lang === "si" ? "font-abhaya font-bold text-2xl" : "font-cinzel font-bold text-lg"} text-[#E2C98F]`}>
                  {lang === "si" ? "බුදුරුවගල පර්වත කැටයම් (මොනරාගල)" : "Buduruwagala Rock Carvings (Monaragala)"}
                </h4>
                <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm text-[#F5EBD8]/85 leading-relaxed`}>
                  {lang === "si"
                    ? "අඩි 51ක් පමණ උසැති මධ්‍ය හිටි බුදු පිළිමය දෙපස ඇති බෝධිසත්ව රූප අතර අවලෝකිතේශ්වර, මෛත්‍රේය සහ ඇතැම් විද්වතුන්ට අනුව වජ්‍රපාණී වැනි රූපකායන් හඳුනාගැනේ."
                    : "Flanking the 51-foot standing central Buddha statue are Bodhisattva figures identified by scholars as Avalokiteshvara, Maitreya, and Vajrapani."}
                </p>
              </div>

              <div className="bg-[#2A060C]/90 border border-[#C6A15B]/40 rounded-xl p-6 space-y-3 hover:border-[#E2C98F] transition-colors">
                <span className="font-cinzel text-xs font-bold text-[#C6A15B] tracking-widest uppercase block">
                  02 · ANURADHAPURA
                </span>
                <h4 className={`${lang === "si" ? "font-abhaya font-bold text-2xl" : "font-cinzel font-bold text-lg"} text-[#E2C98F]`}>
                  {lang === "si" ? "අභයගිරි විහාරය" : "Abhayagiri Monastery"}
                </h4>
                <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm text-[#F5EBD8]/85 leading-relaxed`}>
                  {lang === "si"
                    ? "වජිරියවාදය (වජ්‍රයාන) සහ තාන්ත්‍රික බෞද්ධ සම්ප්‍රදායන් පිළිබඳ විදේශීය හා දේශීය ඓතිහාසික වාර්තාවල කේන්ද්‍රස්ථානය ලෙස සැලකේ."
                    : "Celebrated across both domestic and foreign chronicles as the historic center of Vajiriyavada (Vajrayana) and esoteric Buddhist scholarship."}
                </p>
              </div>

              <div className="bg-[#2A060C]/90 border border-[#C6A15B]/40 rounded-xl p-6 space-y-3 hover:border-[#E2C98F] transition-colors">
                <span className="font-cinzel text-xs font-bold text-[#C6A15B] tracking-widest uppercase block">
                  03 · SCULPTURES &amp; ARTIFACTS
                </span>
                <h4 className={`${lang === "si" ? "font-abhaya font-bold text-2xl" : "font-cinzel font-bold text-lg"} text-[#E2C98F]`}>
                  {lang === "si" ? "ලෝකඩ මූර්ති හා කැටයම්" : "Bronze Sculptures & Carvings"}
                </h4>
                <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm text-[#F5EBD8]/85 leading-relaxed`}>
                  {lang === "si"
                    ? "නැඟෙනහිර වෙරළබඩින් හමු වූ රන් ආලේපිත තාරා දේවි මූර්තිය, වෙහෙරගලින් හමු වූ අවලෝකිතේශ්වර බෝධිසත්ව මූර්ති සහ මාතලේ නාලන්දා ගෙඩිගේ වැනි ස්ථාන මෙරට පැවති සංස්කෘතික හා ආගමික හුවමාරුවට භෞතික සාක්ෂි සපයයි."
                    : "The gilt-bronze Tara statue from the east coast, Avalokiteshvara bronzes from Veheragala, and Nalanda Gedige in Matale provide tangible proof of Sri Lanka’s rich religious and artistic exchange."}
                </p>
              </div>
            </div>

            {/* Archaeological Perspective Note */}
            <div className="bg-[#211D19]/75 border-l-4 border-[#C6A15B] rounded-r-xl p-6 sm:p-8 shadow-lg">
              <h4 className={`${lang === "si" ? "font-abhaya font-bold text-2xl" : "font-cinzel font-bold text-lg"} text-[#C6A15B] mb-2`}>
                {lang === "si" ? "පුරාවිද්‍යාත්මක දැක්ම" : "Archaeological Perspective"}
              </h4>
              <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm sm:text-base text-[#F5EBD8]/90 leading-relaxed`}>
                {lang === "si"
                  ? "ඉන්ද්‍රගේ දිව්‍යමය ආයුධය ලෙස හැඳින්විය හැකි භෞතික වස්තුවක් කැණීම්වලින් හමු වී නොමැත. එහෙත් ලෝකඩ වජ්‍ර, මූර්ති සහ කැටයම් හරහා මිනිසුන්ගේ ඇදහිලි, දාර්ශනික අදහස් සහ කලා ශිල්පය ඉතිහාසය පුරා ගමන් කළ ආකාරය අදටත් දැකගත හැකිය."
                  : "While no physical relic excavated directly claims to be Indra’s celestial weapon, surviving bronze vajras, sculptures, and stone carvings reveal how human devotion, philosophy, and craftsmanship evolved throughout history."}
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
              {lang === "si" ? "හෙළ වෙදකමේ මූලධර්ම" : "PHILOSOPHY OF HELA WEDAKAMA"}
            </span>
            <h2 className={`${lang === "si" ? "font-abhaya font-extrabold text-4xl sm:text-5xl" : "font-cinzel font-bold text-3xl sm:text-4xl"} text-[#F5EBD8]`}>
              {lang === "si" ? "හෙළ වෙදකමේ දර්ශනය" : "Philosophy of Hela Wedakama"}
            </h2>
            <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair italic"} text-lg text-[#E2C98F]`}>
              {lang === "si" ? "සමතුලිතතාව, පරම්පරාගත උරුමය සහ අවංක පිළිවෙත" : "Harmony, lineage and honest practice"}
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
              <span className="font-cinzel font-bold text-3xl text-[#C6A15B] block mb-4">I</span>
              <div className="space-y-3">
                <h3 className={`${lang === "si" ? "font-abhaya font-bold text-2xl" : "font-cinzel font-bold text-lg"} text-[#F5EBD8]`}>
                  {lang === "si" ? "ස්වභාවධර්මය සමඟ සමතුලිතතාව" : "Balance with Nature"}
                </h3>
                <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm text-[#F5EBD8]/80 leading-relaxed pt-2`}>
                  {lang === "si"
                    ? "සාම්ප්‍රදායික හෙළ වෙදකම ඇරඹෙන්නේ ශ්‍රී ලංකාවේ ශාකසාර, සෘතු භේද සහ සොබාදහම කෙරෙහි ඇති ගැඹුරු ගෞරවයෙනි."
                    : "Traditional medicine begins with respect for the plants, seasons and land of Sri Lanka."}
                </p>
              </div>
            </div>

            {/* Card II */}
            <div className="bg-[#2A2420] border border-[#C6A15B]/40 rounded-xl p-8 hover:border-[#C6A15B] transition-all duration-300 flex flex-col justify-between">
              <span className="font-cinzel font-bold text-3xl text-[#C6A15B] block mb-4">II</span>
              <div className="space-y-3">
                <h3 className={`${lang === "si" ? "font-abhaya font-bold text-2xl" : "font-cinzel font-bold text-lg"} text-[#F5EBD8]`}>
                  {lang === "si" ? "පරම්පරාගත දැනුම" : "Inherited Knowledge"}
                </h3>
                <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm text-[#F5EBD8]/80 leading-relaxed pt-2`}>
                  {lang === "si"
                    ? "ගුරුවරයාගෙන් ශිෂ්‍යයාට ඉවසිලිවන්ත පුහුණුව හා පිළිවෙත් තුළින් පරම්පරා ගණනාවක් සුරැකුණු උතුම් ශාස්ත්‍රීය ප්‍රඥාව."
                    : "Wisdom passed from teacher to student, preserved through patient practice."}
                </p>
              </div>
            </div>

            {/* Card III */}
            <div className="bg-[#2A2420] border border-[#C6A15B]/40 rounded-xl p-8 hover:border-[#C6A15B] transition-all duration-300 flex flex-col justify-between">
              <span className="font-cinzel font-bold text-3xl text-[#C6A15B] block mb-4">III</span>
              <div className="space-y-3">
                <h3 className={`${lang === "si" ? "font-abhaya font-bold text-2xl" : "font-cinzel font-bold text-lg"} text-[#F5EBD8]`}>
                  {lang === "si" ? "ගෞරවය හා අවංකභාවය" : "Respect & Integrity"}
                </h3>
                <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm text-[#F5EBD8]/80 leading-relaxed pt-2`}>
                  {lang === "si"
                    ? "අතිශයෝක්තියෙන් තොරව, නිහතමානීව සහ සංස්කෘතික අභිමානයෙන් පිරිනමනු ලබන අවංක මග පෙන්වීම."
                    : "Honest guidance without exaggeration, offered with humility and cultural dignity."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Values & Mission Section */}
      <section className="bg-[#183A27] text-[#F5EBD8] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center space-y-6">
          <span className="font-cinzel text-xs tracking-[0.25em] text-[#C6A15B] uppercase block">
            {lang === "si" ? "අපගේ වටිනාකම්" : "VALUES & MISSION"}
          </span>
          <h2 className={`${lang === "si" ? "font-abhaya font-extrabold text-4xl sm:text-5xl" : "font-cinzel font-bold text-3xl sm:text-4xl"} text-[#F5EBD8]`}>
            {lang === "si" ? "අපගේ අරමුණ සහ වටිනාකම්" : "Our Mission & Values"}
          </h2>
          <p className={`${lang === "si" ? "font-yaldevi text-lg sm:text-2xl" : "font-playfair italic text-xl sm:text-2xl"} text-[#E2C98F] max-w-3xl mx-auto leading-relaxed`}>
            {lang === "si"
              ? "“අනාගත පරපුර වෙනුවෙන් ශ්‍රී ලංකාවේ පාරම්පරික සුව කිරීමේ උරුමය ජීවමානව තබා ගනිමින් හෙළ වෙදකම අවංකභාවයෙන් රැකගෙන බෙදා හැරීම අපගේ මෙහෙවරයි.”"
              : "“To preserve and share Hela Wedakama with integrity, keeping Sri Lanka’s healing heritage alive for future generations.”"}
          </p>
        </div>
      </section>

      {/* 7. Generational Timeline */}
      <section className="bg-[#F5EBD8] text-[#211D19] py-20 lg:py-28 border-t border-[#C6A15B]/30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="font-cinzel text-xs tracking-[0.25em] text-[#70513A] uppercase block">
              {lang === "si" ? "ඉතිහාස පියසටහන්" : "HERITAGE TIMELINE"}
            </span>
            <h2 className={`${lang === "si" ? "font-abhaya font-extrabold text-4xl sm:text-5xl" : "font-cinzel font-bold text-3xl sm:text-4xl"} text-[#581C24]`}>
              {lang === "si" ? "පරම්පරාගත ගමන්මග" : "Our Generational Journey"}
            </h2>
            <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair italic"} text-lg text-[#70513A]`}>
              {lang === "si" ? "උරුමය රැකගැනීමේ ගමන් මඟෙහි සුවිශේෂී සන්ධිස්ථාන" : "Milestones in our journey of preservation"}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white/80 p-6 rounded-xl border border-[#C6A15B]/40 shadow-md">
              <span className="font-cinzel font-bold text-xs text-[#C6A15B] tracking-widest uppercase block mb-2">
                {lang === "si" ? "උඩරට යුගය" : "KANDYAN ERA"}
              </span>
              <h3 className={`${lang === "si" ? "font-abhaya font-bold text-2xl" : "font-cinzel font-bold text-lg"} text-[#581C24] mb-3`}>
                {lang === "si" ? "උඩරට යුගයේ උරුමය" : "Kandyan-Era Lineage"}
              </h3>
              <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm text-[#211D19]/80 leading-relaxed`}>
                {lang === "si"
                  ? "රජ දවසේ වෙද පිළිවෙත් සහ දේශීය ශාස්ත්‍රීය අධ්‍යයනයන් ඔස්සේ සුරැකුණු වටිනා දැනුම."
                  : "Knowledge preserved through royal-era practice and indigenous scholarship."}
              </p>
            </div>

            <div className="bg-white/80 p-6 rounded-xl border border-[#C6A15B]/40 shadow-md">
              <span className="font-cinzel font-bold text-xs text-[#C6A15B] tracking-widest uppercase block mb-2">
                {lang === "si" ? "පරම්පරාව" : "LINEAGE"}
              </span>
              <h3 className={`${lang === "si" ? "font-abhaya font-bold text-2xl" : "font-cinzel font-bold text-lg"} text-[#581C24] mb-3`}>
                {lang === "si" ? "පරම්පරාගත පිළිවෙත" : "Generational Practice"}
              </h3>
              <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm text-[#211D19]/80 leading-relaxed`}>
                {lang === "si"
                  ? "ඖෂධ වට්ටෝරුවල පාරිශුද්ධත්වය රකිමින් ගුරු කුලයෙන් පරපුරෙන් පරපුරට ගෙන ආ පිළිවෙත."
                  : "Teacher to student, family to family — protecting the purity of formulations."}
              </p>
            </div>

            <div className="bg-white/80 p-6 rounded-xl border border-[#C6A15B]/40 shadow-md">
              <span className="font-cinzel font-bold text-xs text-[#C6A15B] tracking-widest uppercase block mb-2">
                {lang === "si" ? "ආරම්භය" : "FOUNDATION"}
              </span>
              <h3 className={`${lang === "si" ? "font-abhaya font-bold text-2xl" : "font-cinzel font-bold text-lg"} text-[#581C24] mb-3`}>
                {lang === "si" ? "ආයතනය ආරම්භය" : "Athugalpura Osu Founded"}
              </h3>
              <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm text-[#211D19]/80 leading-relaxed`}>
                {lang === "si"
                  ? "පැරණි ප්‍රතිකාර හා ශාස්ත්‍රීය ක්‍රම එකම වහලක් යට සුරැකීම සඳහා ඇතුගල්පුර ඔසු ස්ථාපිත කිරීම."
                  : "The institution is established to safeguard ancient treatments under one sanctuary."}
              </p>
            </div>

            <div className="bg-white/80 p-6 rounded-xl border border-[#C6A15B]/40 shadow-md">
              <span className="font-cinzel font-bold text-xs text-[#C6A15B] tracking-widest uppercase block mb-2">
                {lang === "si" ? "අද සහ හෙට" : "TODAY & BEYOND"}
              </span>
              <h3 className={`${lang === "si" ? "font-abhaya font-bold text-2xl" : "font-cinzel font-bold text-lg"} text-[#581C24] mb-3`}>
                {lang === "si" ? "අද සහ හෙට" : "Today & Beyond"}
              </h3>
              <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm text-[#211D19]/80 leading-relaxed`}>
                {lang === "si"
                  ? "නව පරපුර වෙත අපගේ උරුමය සහ අව්‍යාජ හෙළ සුව කිරීමේ ප්‍රඥාව බෙදා දීම."
                  : "Sharing heritage and authentic healing wisdom with a new generation."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CTA Band */}
      <section className="bg-[#C6A15B] text-[#211D19] py-14">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className={`${lang === "si" ? "font-abhaya font-extrabold text-3xl sm:text-4xl" : "font-cinzel font-bold text-2xl sm:text-3xl"} text-[#211D19]`}>
              {lang === "si" ? "අප හා සම්බන්ධ වන්න" : "Connect With Us"}
            </h2>
            <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-base sm:text-lg text-[#3E1219]`}>
              {lang === "si"
                ? "අපගේ පාරම්පරික උරුමය පිළිබඳව විමසීමට හෝ පැමිණීමට සම්බන්ධ වන්න."
                : "Visit, enquire or learn more about our tradition."}
            </p>
          </div>
          <Link
            href="/contact"
            className={`inline-flex items-center justify-center bg-[#581C24] hover:bg-[#431219] text-[#F5EBD8] ${
              lang === "si" ? "font-abhaya font-bold text-lg" : "font-cinzel font-bold text-xs tracking-wider uppercase"
            } px-8 py-3.5 rounded shadow-lg transition-all transform hover:-translate-y-0.5`}
          >
            {lang === "si" ? "සම්බන්ධ වන්න" : "Contact Us"}
          </Link>
        </div>
      </section>

      <FooterSection />
    </div>
  );
}
