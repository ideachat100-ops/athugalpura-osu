"use client";

import React from "react";

/**
 * Displays the historical origin and Sri Lankan archaeological context of the Vajrayudaya
 * on cream heritage backgrounds.
 */
export default function VajrayudayaHistoryPanel() {
  return (
    <div className="mt-14 lg:mt-16 pt-12 border-t border-[#C6A15B]/35 space-y-12">
      {/* Traditional Crafting & Rituals + Metal Types */}
      <div className="bg-[#FDFBF7] border-2 border-[#C6A15B]/55 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-md space-y-6">
        <div className="space-y-3">
          <span className="font-cinzel font-bold text-xs tracking-[0.2em] text-[#70513A] uppercase block">
            SACRED PREPARATION &amp; LINEAGE RITUAL
          </span>
          <h3 className="font-abhaya font-extrabold text-2xl sm:text-3xl text-[#581C24] leading-snug">
            සාම්ප්‍රදායික නිර්මාණ ක්‍රමවේදය සහ වත්පිළිවෙත්
          </h3>
          <div className="flex items-center gap-3">
            <div className="h-[1px] w-14 bg-[#C6A15B]" />
            <span className="text-[#C6A15B] text-sm">✦</span>
            <div className="h-[1px] w-14 bg-[#C6A15B]" />
          </div>
        </div>

        <div className="space-y-4 font-yaldevi text-sm sm:text-base text-[#211D19]/90 leading-relaxed">
          <p>
            මෙම මහා බලගතු වද්‍රයුධය අප ආයතනය නිර්මාණය කිරීමේදී විශේෂ වත් පිළිවෙත් සහ සම්ප්‍රදායවනුකූල ක්‍රමවේදයන් අනුගමනය කරයි.
          </p>
          <p>
            ඒ අනුව වද්‍රායුදයක් නිර්මාණය කරන විට ඒ නිර්මාණය කරන්නේ ඒ පුද්ගලයාගේ ස්වභාවය අනුවයි. නිවැරදි කේන්ද්‍ර පරීක්ෂාවෙන් පසුව අප ඔබේ ග්‍රහ පිහිටීම් අනුව ඔබට ගැලපෙනවාද යන්න පරීක්ෂා කොට බලා සකස් කීරීම අනිවාර්ය වේ. එසේම ජීවමට අවශ්‍ය නැකත් සාදාගැනීම සහ සුදුසු රාජ තෙල් 07න් එකක් වජ්‍රය තුලට ගැබ් කිරීම විශේශ පූජා වත් පිලිවෙත් ඉටු කරයි.
          </p>
        </div>

        {/* Metal Types */}
        <div className="pt-4 border-t border-[#C6A15B]/30 space-y-4">
          <h4 className="font-abhaya font-bold text-xl sm:text-2xl text-[#581C24]">
            මෙම වජ්‍රායුධය නිර්මාණයේදී භාවිතා කරන ලෝහ වර්ග කිහිපයකි:
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#F5EBD8]/70 border border-[#C6A15B]/50 rounded-xl p-4 flex items-center gap-3">
              <span className="text-[#C6A15B] text-lg shrink-0">✦</span>
              <div>
                <p className="font-abhaya font-bold text-lg text-[#581C24] leading-snug">
                  රනින් නිමවන වජ්‍ර්‍ය
                </p>
                <span className="font-cinzel text-[10px] text-[#70513A] tracking-wider uppercase">
                  GOLD EDITION
                </span>
              </div>
            </div>
            <div className="bg-[#F5EBD8]/70 border border-[#C6A15B]/50 rounded-xl p-4 flex items-center gap-3">
              <span className="text-[#C6A15B] text-lg shrink-0">✦</span>
              <div>
                <p className="font-abhaya font-bold text-lg text-[#581C24] leading-snug">
                  රිදියෙන් නිමවන වජ්‍ර්‍ය
                </p>
                <span className="font-cinzel text-[10px] text-[#70513A] tracking-wider uppercase">
                  SILVER EDITION
                </span>
              </div>
            </div>
            <div className="bg-[#F5EBD8]/70 border border-[#C6A15B]/50 rounded-xl p-4 flex items-center gap-3">
              <span className="text-[#C6A15B] text-lg shrink-0">✦</span>
              <div>
                <p className="font-abhaya font-bold text-lg text-[#581C24] leading-snug">
                  පංච ලෝහ වජ්‍ර්‍යක් (විශේශිත ලෝහ පහකි)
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
          HERITAGE &amp; HISTORICAL SIGNIFICANCE
        </span>
        <h3 className="font-abhaya font-extrabold text-3xl sm:text-4xl text-[#581C24] leading-tight">
          වජ්‍රායුධය: දියමන්තියේ නොබිඳිය හැකි ශක්තිය සහ ඉතිහාසය
        </h3>
        <div className="flex items-center gap-3">
          <div className="h-[1px] w-14 bg-[#C6A15B]" />
          <span className="text-[#C6A15B] text-sm">✦</span>
          <div className="h-[1px] w-14 bg-[#C6A15B]" />
        </div>
        <p className="font-yaldevi text-sm sm:text-base text-[#211D19]/90 leading-relaxed">
          වජ්‍රායුධය (හෝ වජ්‍රය) යනු පුරාණ භාරතීය වේද සාහිත්‍යයේ සිට බෞද්ධ සම්ප්‍රදායන් දක්වා විහිදෙන සුවිශේෂී සංකේතයකි. සංස්කෘත භාෂාවෙන් වජ්‍ර යන්නෙහි අර්ථය &ldquo;දියමන්තිය&rdquo; හෝ &ldquo;අකුණු සැරය&rdquo; යන්නයි. කිසිවකින් බිඳිය නොහැකි දැඩි බවත්, අවිද්‍යාව බිඳ දමන ක්ෂණික ශක්තියත් එමඟින් නිරූපණය වේ.
        </p>
      </div>

      {/* මූලාරම්භය සහ ඉතිහාසය */}
      <div className="space-y-4">
        <h4 className="font-abhaya font-bold text-2xl sm:text-3xl text-[#581C24]">
          මූලාරම්භය සහ ඉතිහාසය
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#FDFBF7] border border-[#C6A15B]/45 rounded-xl p-6 shadow-sm space-y-2">
            <h5 className="font-abhaya font-bold text-xl text-[#581C24]">
              ✦ වේද යුගයේ කතාව
            </h5>
            <p className="font-yaldevi text-sm text-[#211D19]/85 leading-relaxed">
              පුරාණ කතාවන්ට අනුව, ලෝකය නියඟයට හෙළූ වෘත්‍ර නම් අසුරයා පරාජය කිරීම සඳහා දධීචි මුනිවරයාගේ අස්ථිවලින් විශ්වකර්ම විසින් වජ්‍රායුධය නිර්මාණය කරන ලදී. දෙව්ලොව රජු වූ ඉන්ද්‍ර එම අකුණු සැරයෙන් අසුරයා පරාජය කර නැවත වැසි සහ සශ්‍රීකත්වය උදා කළේය.
            </p>
          </div>

          <div className="bg-[#FDFBF7] border border-[#C6A15B]/45 rounded-xl p-6 shadow-sm space-y-2">
            <h5 className="font-abhaya font-bold text-xl text-[#581C24]">
              ✦ ආධ්‍යාත්මික සංකේතයක් බවට පත්වීම
            </h5>
            <p className="font-yaldevi text-sm text-[#211D19]/85 leading-relaxed">
              කාලයත් සමඟ යුද ආයුධයක් ලෙස තිබූ මෙම වජ්‍රය විශ්වයේ ශක්තිය කැටිවන මෙවලමකි. මෙය භාවනායෝගීන්, ආධ්‍යාත්මික ශක්තිය දියුණුකරන්නන් විසින් භාවිතා කරයි.
            </p>
          </div>
        </div>
      </div>

      {/* ශ්‍රී ලංකාවේ පුරාවිද්‍යාත්මක සාක්ෂි */}
      <div className="space-y-5">
        <div className="max-w-4xl space-y-2">
          <h4 className="font-abhaya font-bold text-2xl sm:text-3xl text-[#581C24]">
            ශ්‍රී ලංකාවේ පුරාවිද්‍යාත්මක සාක්ෂි
          </h4>
          <p className="font-yaldevi text-sm sm:text-base text-[#211D19]/90 leading-relaxed">
            ශ්‍රී ලංකාව ථේරවාද බෞද්ධ රටක් ලෙස ප්‍රකට වුවද, අනුරාධපුර අගභාගයේ සිට පොළොන්නරු යුගය දක්වා (ක්‍රි.ව. 7–10 සියවස්) මහායාන සහ වජ්‍රයාන අදහස් මෙරට කලාවට සහ ආගමික ජීවිතයට බලපෑම් කළ බවට පැහැදිලි සාක්ෂි පවතී:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#FDFBF7] border border-[#C6A15B]/45 rounded-xl p-6 shadow-sm space-y-2">
            <span className="font-cinzel text-[11px] font-bold text-[#70513A] tracking-widest uppercase block">
              01 · MONARAGALA
            </span>
            <h5 className="font-abhaya font-bold text-xl text-[#581C24]">
              බුදුරුවගල පර්වත කැටයම් (මොනරාගල)
            </h5>
            <p className="font-yaldevi text-sm text-[#211D19]/85 leading-relaxed">
              අඩි 51ක් පමණ උසැති මධ්‍ය හිටි බුදු පිළිමය වම් පස ඇති ඉන්ද්‍ර දෙවියන්ගේ හෝ වද්‍රපාණීන්ගේ හස්ථයෙහි ඇති වද්‍රයුදය ලංකාවේ පවතින එකම ශෛලමය වද්‍රායුදයයි.
            </p>
          </div>

          <div className="bg-[#FDFBF7] border border-[#C6A15B]/45 rounded-xl p-6 shadow-sm space-y-2">
            <span className="font-cinzel text-[11px] font-bold text-[#70513A] tracking-widest uppercase block">
              02 · ANURADHAPURA
            </span>
            <h5 className="font-abhaya font-bold text-xl text-[#581C24]">
              අභයගිරි විහාරය
            </h5>
            <p className="font-yaldevi text-sm text-[#211D19]/85 leading-relaxed">
              වජිරියවාදය (වජ්‍රයාන) සහ තාන්ත්‍රික බෞද්ධ සම්ප්‍රදායන් පිළිබඳ විදේශීය හා දේශීය ඓතිහාසික වාර්තාවල කේන්ද්‍රස්ථානය ලෙස සැලකේ.
            </p>
          </div>

          <div className="bg-[#FDFBF7] border border-[#C6A15B]/45 rounded-xl p-6 shadow-sm space-y-2">
            <span className="font-cinzel text-[11px] font-bold text-[#70513A] tracking-widest uppercase block">
              03 · SCULPTURES &amp; ARTIFACTS
            </span>
            <h5 className="font-abhaya font-bold text-xl text-[#581C24]">
              පොළොන්නරුවේ ගල් විහාරයේ ඇති වද්‍රය
            </h5>
            <p className="font-yaldevi text-sm text-[#211D19]/85 leading-relaxed">
              පොළොන්නරුවේ මෙන්ම අනුරධපුරයේද මෙම වද්‍රායුදය භාවිතා කල බවට පොළොන්නරුව ගල් විහාරයෙන් හමුවී ඇති වද්‍රාසනයේ කොටා ඇති වද්‍රායුද කැටයමෙන් පැහැදිලි වේ.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
