"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

/**
 * Displays the historical origin and Sri Lankan archaeological context of the Vajrayudaya
 * on cream heritage backgrounds in both Sinhala and English.
 */
export default function VajrayudayaHistoryPanel() {
  const { lang } = useLanguage();

  return (
    <div className="mt-14 lg:mt-16 pt-12 border-t border-[#C6A15B]/35 space-y-12">
      {/* Traditional Crafting & Rituals + Metal Types */}
      <div className="bg-[#FDFBF7] border-2 border-[#C6A15B]/55 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-md space-y-6">
        <div className="space-y-3">
          <span className="font-cinzel font-bold text-xs tracking-[0.2em] text-[#70513A] uppercase block">
            {lang === "si" ? "පූජනීය නිර්මාණය සහ වත්පිළිවෙත්" : "SACRED PREPARATION & LINEAGE RITUAL"}
          </span>
          <h3
            className={`${
              lang === "si" ? "font-abhaya font-extrabold text-2xl sm:text-3xl" : "font-cinzel font-bold text-2xl sm:text-3xl"
            } text-[#581C24] leading-snug`}
          >
            {lang === "si"
              ? "සාම්ප්‍රදායික නිර්මාණ ක්‍රමවේදය සහ වත්පිළිවෙත්"
              : "Traditional Crafting Methodology & Sacred Rituals"}
          </h3>
          <div className="flex items-center gap-3">
            <div className="h-[1px] w-14 bg-[#C6A15B]" />
            <span className="text-[#C6A15B] text-sm">✦</span>
            <div className="h-[1px] w-14 bg-[#C6A15B]" />
          </div>
        </div>

        <div
          className={`space-y-4 ${
            lang === "si" ? "font-yaldevi" : "font-playfair"
          } text-sm sm:text-base text-[#211D19]/90 leading-relaxed`}
        >
          {lang === "si" ? (
            <>
              <p>
                මෙම මහා බලගතු වද්‍රයුධය අප ආයතනය නිර්මාණය කිරීමේදී විශේෂ වත් පිළිවෙත් සහ සම්ප්‍රදායවනුකූල ක්‍රමවේදයන් අනුගමනය කරයි.
              </p>
              <p>
                ඒ අනුව වද්‍රායුදයක් නිර්මාණය කරන විට ඒ නිර්මාණය කරන්නේ ඒ පුද්ගලයාගේ ස්වභාවය අනුවයි. නිවැරදි කේන්ද්‍ර පරීක්ෂාවෙන් පසුව අප ඔබේ ග්‍රහ පිහිටීම් අනුව ඔබට ගැලපෙනවාද යන්න පරීක්ෂා කොට බලා සකස් කීරීම අනිවාර්ය වේ. එසේම ජීවමට අවශ්‍ය නැකත් සාදාගැනීම සහ සුදුසු රාජ තෙල් 07න් එකක් වජ්‍රය තුලට ගැබ් කිරීම විශේශ පූජා වත් පිලිවෙත් ඉටු කරයි.
              </p>
            </>
          ) : (
            <>
              <p>
                When crafting this extraordinarily powerful Wadruyudaya, our institution strictly adheres to sacred rituals and authentic ancestral traditions.
              </p>
              <p>
                Each Wadruyudaya is specially commissioned and forged in accordance with the individual&apos;s personal nature. Following an accurate horoscope examination, we verify your planetary alignments to ensure harmony before crafting. In addition, auspicious times (Nekath) are calculated for spiritual energizing (Jeewam), and one of seven sacred Royal Oils (Raja Thel) is enshrined within the Vajra through dedicated ceremonial offerings.
              </p>
            </>
          )}
        </div>

        {/* Metal Types */}
        <div className="pt-4 border-t border-[#C6A15B]/30 space-y-4">
          <h4
            className={`${
              lang === "si" ? "font-abhaya font-bold text-xl sm:text-2xl" : "font-cinzel font-bold text-lg sm:text-xl"
            } text-[#581C24]`}
          >
            {lang === "si"
              ? "මෙම වජ්‍රායුධය නිර්මාණයේදී භාවිතා කරන ලෝහ වර්ග කිහිපයකි:"
              : "Sacred Metals Used in Crafting the Wadruyudaya:"}
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#F5EBD8]/70 border border-[#C6A15B]/50 rounded-xl p-4 flex items-center gap-3">
              <span className="text-[#C6A15B] text-lg shrink-0">✦</span>
              <div>
                <p
                  className={`${
                    lang === "si" ? "font-abhaya font-bold text-lg" : "font-cinzel font-bold text-base"
                  } text-[#581C24] leading-snug`}
                >
                  {lang === "si" ? "රනින් නිමවන වජ්‍ර්‍ය" : "Gold Wadruyudaya"}
                </p>
                <span className="font-cinzel text-[10px] text-[#70513A] tracking-wider uppercase">
                  GOLD EDITION
                </span>
              </div>
            </div>
            <div className="bg-[#F5EBD8]/70 border border-[#C6A15B]/50 rounded-xl p-4 flex items-center gap-3">
              <span className="text-[#C6A15B] text-lg shrink-0">✦</span>
              <div>
                <p
                  className={`${
                    lang === "si" ? "font-abhaya font-bold text-lg" : "font-cinzel font-bold text-base"
                  } text-[#581C24] leading-snug`}
                >
                  {lang === "si" ? "රිදියෙන් නිමවන වජ්‍ර්‍ය" : "Silver Wadruyudaya"}
                </p>
                <span className="font-cinzel text-[10px] text-[#70513A] tracking-wider uppercase">
                  SILVER EDITION
                </span>
              </div>
            </div>
            <div className="bg-[#F5EBD8]/70 border border-[#C6A15B]/50 rounded-xl p-4 flex items-center gap-3">
              <span className="text-[#C6A15B] text-lg shrink-0">✦</span>
              <div>
                <p
                  className={`${
                    lang === "si" ? "font-abhaya font-bold text-lg" : "font-cinzel font-bold text-base"
                  } text-[#581C24] leading-snug`}
                >
                  {lang === "si" ? "පංච ලෝහ වජ්‍ර්‍යක් (විශේශිත ලෝහ පහකි)" : "Pancha Loha Wadruyudaya (5 Sacred Metals)"}
                </p>
                <span className="font-cinzel text-[10px] text-[#70513A] tracking-wider uppercase">
                  PANCHA LOHA
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Header & Intro */}
      <div className="max-w-4xl space-y-4">
        <span className="font-cinzel font-bold text-xs tracking-[0.2em] text-[#70513A] uppercase block">
          {lang === "si" ? "උරුමය හා ඓතිහාසික වැදගත්කම" : "HERITAGE & HISTORICAL SIGNIFICANCE"}
        </span>
        <h3
          className={`${
            lang === "si" ? "font-abhaya font-extrabold text-3xl sm:text-4xl" : "font-cinzel font-bold text-2xl sm:text-4xl"
          } text-[#581C24] leading-tight`}
        >
          {lang === "si"
            ? "වජ්‍රායුධය: දියමන්තියේ නොබිඳිය හැකි ශක්තිය සහ ඉතිහාසය"
            : "Vajrayudha: The Unbreakable Power of the Diamond & Its History"}
        </h3>
        <div className="flex items-center gap-3">
          <div className="h-[1px] w-14 bg-[#C6A15B]" />
          <span className="text-[#C6A15B] text-sm">✦</span>
          <div className="h-[1px] w-14 bg-[#C6A15B]" />
        </div>
        <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm sm:text-base text-[#211D19]/90 leading-relaxed`}>
          {lang === "si"
            ? "වජ්‍රායුධය (හෝ වජ්‍රය) යනු පුරාණ භාරතීය වේද සාහිත්‍යයේ සිට බෞද්ධ සම්ප්‍රදායන් දක්වා විහිදෙන සුවිශේෂී සංකේතයකි. සංස්කෘත භාෂාවෙන් වජ්‍ර යන්නෙහි අර්ථය “දියමන්තිය” හෝ “අකුණු සැරය” යන්නයි. කිසිවකින් බිඳිය නොහැකි දැඩි බවත්, අවිද්‍යාව බිඳ දමන ක්ෂණික ශක්තියත් එමඟින් නිරූපණය වේ."
            : "The Vajrayudha (or Vajra) is an extraordinary sacred symbol spanning from ancient Vedic literature to Buddhist traditions. In Sanskrit, 'Vajra' signifies both 'diamond' and 'thunderbolt' — representing unbreakable firmness and the swift power that shatters ignorance."}
        </p>
      </div>

      {/* Origins & History */}
      <div className="space-y-4">
        <h4
          className={`${
            lang === "si" ? "font-abhaya font-bold text-2xl sm:text-3xl" : "font-cinzel font-bold text-xl sm:text-2xl"
          } text-[#581C24]`}
        >
          {lang === "si" ? "මූලාරම්භය සහ ඉතිහාසය" : "Origins & Historical Background"}
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#FDFBF7] border border-[#C6A15B]/45 rounded-xl p-6 shadow-sm space-y-2">
            <h5 className={`${lang === "si" ? "font-abhaya font-bold text-xl" : "font-cinzel font-bold text-lg"} text-[#581C24]`}>
              {lang === "si" ? "✦ වේද යුගයේ කතාව" : "✦ The Vedic Narrative"}
            </h5>
            <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm text-[#211D19]/85 leading-relaxed`}>
              {lang === "si"
                ? "පුරාණ කතාවන්ට අනුව, ලෝකය නියඟයට හෙළූ වෘත්‍ර නම් අසුරයා පරාජය කිරීම සඳහා දධීචි මුනිවරයාගේ අස්ථිවලින් විශ්වකර්ම විසින් වජ්‍රායුධය නිර්මාණය කරන ලදී. දෙව්ලොව රජු වූ ඉන්ද්‍ර එම අකුණු සැරයෙන් අසුරයා පරාජය කර නැවත වැසි සහ සශ්‍රීකත්වය උදා කළේය."
                : "According to ancient chronicles, the Vajrayudha was forged by Vishvakarma from the bones of Sage Dadhichi to defeat the asura Vritra, who had plunged the world into drought. King Indra wielded this thunderbolt to vanquish Vritra and restore rain and prosperity."}
            </p>
          </div>

          <div className="bg-[#FDFBF7] border border-[#C6A15B]/45 rounded-xl p-6 shadow-sm space-y-2">
            <h5 className={`${lang === "si" ? "font-abhaya font-bold text-xl" : "font-cinzel font-bold text-lg"} text-[#581C24]`}>
              {lang === "si" ? "✦ ආධ්‍යාත්මික සංකේතයක් බවට පත්වීම" : "✦ Transformation into a Spiritual Instrument"}
            </h5>
            <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm text-[#211D19]/85 leading-relaxed`}>
              {lang === "si"
                ? "කාලයත් සමඟ යුද ආයුධයක් ලෙස තිබූ මෙම වජ්‍රය විශ්වයේ ශක්තිය කැටිවන මෙවලමකි. මෙය භාවනායෝගීන්, ආධ්‍යාත්මික ශක්තිය දියුණුකරන්නන් විසින් භාවිතා කරයි."
                : "Over the centuries, once regarded as a divine weapon, this sacred Vajra evolved into an instrument embodying universal energy — revered and used by meditators and seekers cultivating higher spiritual power."}
            </p>
          </div>
        </div>
      </div>

      {/* Sri Lankan Archaeological Evidence */}
      <div className="space-y-5">
        <div className="max-w-4xl space-y-2">
          <h4
            className={`${
              lang === "si" ? "font-abhaya font-bold text-2xl sm:text-3xl" : "font-cinzel font-bold text-xl sm:text-2xl"
            } text-[#581C24]`}
          >
            {lang === "si" ? "ශ්‍රී ලංකාවේ පුරාවිද්‍යාත්මක සාක්ෂි" : "Archaeological Evidence in Sri Lanka"}
          </h4>
          <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm sm:text-base text-[#211D19]/90 leading-relaxed`}>
            {lang === "si"
              ? "ශ්‍රී ලංකාව ථේරවාද බෞද්ධ රටක් ලෙස ප්‍රකට වුවද, අනුරාධපුර අගභාගයේ සිට පොළොන්නරු යුගය දක්වා (ක්‍රි.ව. 7–10 සියවස්) මහායාන සහ වජ්‍රයාන අදහස් මෙරට කලාවට සහ ආගමික ජීවිතයට බලපෑම් කළ බවට පැහැදිලි සාක්ෂි පවතී:"
              : "Although Sri Lanka is renowned as a Theravada Buddhist nation, clear historical and archaeological evidence shows that Mahayana and Vajrayana traditions influenced local sacred art and spiritual heritage from the late Anuradhapura to Polonnaruwa periods (7th–10th centuries CE):"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#FDFBF7] border border-[#C6A15B]/45 rounded-xl p-6 shadow-sm space-y-2">
            <span className="font-cinzel text-[11px] font-bold text-[#70513A] tracking-widest uppercase block">
              01 · MONARAGALA
            </span>
            <h5 className={`${lang === "si" ? "font-abhaya font-bold text-xl" : "font-cinzel font-bold text-base"} text-[#581C24]`}>
              {lang === "si" ? "බුදුරුවගල පර්වත කැටයම් (මොනරාගල)" : "Buduruwagala Rock Carvings (Monaragala)"}
            </h5>
            <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm text-[#211D19]/85 leading-relaxed`}>
              {lang === "si"
                ? "අඩි 51ක් පමණ උසැති මධ්‍ය හිටි බුදු පිළිමය වම් පස ඇති ඉන්ද්‍ර දෙවියන්ගේ හෝ වද්‍රපාණීන්ගේ හස්ථයෙහි ඇති වද්‍රයුදය ලංකාවේ පවතින එකම ශෛලමය වද්‍රායුදයයි."
                : "To the left of the 51-foot standing Buddha statue stands a figure identified as Indra or Vajrapani holding a stone Vajrayudha — the only monumental rock-carved Vajrayudha known in Sri Lanka."}
            </p>
          </div>

          <div className="bg-[#FDFBF7] border border-[#C6A15B]/45 rounded-xl p-6 shadow-sm space-y-2">
            <span className="font-cinzel text-[11px] font-bold text-[#70513A] tracking-widest uppercase block">
              02 · ANURADHAPURA
            </span>
            <h5 className={`${lang === "si" ? "font-abhaya font-bold text-xl" : "font-cinzel font-bold text-base"} text-[#581C24]`}>
              {lang === "si" ? "අභයගිරි විහාරය" : "Abhayagiri Monastery"}
            </h5>
            <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm text-[#211D19]/85 leading-relaxed`}>
              {lang === "si"
                ? "වජිරියවාදය (වජ්‍රයාන) සහ තාන්ත්‍රික බෞද්ධ සම්ප්‍රදායන් පිළිබඳ විදේශීය හා දේශීය ඓතිහාසික වාර්තාවල කේන්ද්‍රස්ථානය ලෙස සැලකේ."
                : "Recognized in both local and foreign historical chronicles as the principal center of Vajiriyavada (Vajrayana) and esoteric Buddhist traditions in ancient Lanka."}
            </p>
          </div>

          <div className="bg-[#FDFBF7] border border-[#C6A15B]/45 rounded-xl p-6 shadow-sm space-y-2">
            <span className="font-cinzel text-[11px] font-bold text-[#70513A] tracking-widest uppercase block">
              03 · SCULPTURES &amp; ARTIFACTS
            </span>
            <h5 className={`${lang === "si" ? "font-abhaya font-bold text-xl" : "font-cinzel font-bold text-base"} text-[#581C24]`}>
              {lang === "si" ? "පොළොන්නරුවේ ගල් විහාරයේ ඇති වද්‍රය" : "Gal Viharaya Vajra Carving (Polonnaruwa)"}
            </h5>
            <p className={`${lang === "si" ? "font-yaldevi" : "font-playfair"} text-sm text-[#211D19]/85 leading-relaxed`}>
              {lang === "si"
                ? "පොළොන්නරුවේ මෙන්ම අනුරධපුරයේද මෙම වද්‍රායුදය භාවිතා කල බවට පොළොන්නරුව ගල් විහාරයෙන් හමුවී ඇති වද්‍රාසනයේ කොටා ඇති වද්‍රායුද කැටයමෙන් පැහැදිලි වේ."
                : "The Vajrayudha motif engraved upon the Vajrasana at Polonnaruwa Gal Viharaya provides unmistakable proof of the reverence held for the Vajrayudha across both Polonnaruwa and Anuradhapura."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
