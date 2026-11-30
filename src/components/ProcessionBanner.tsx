"use client";

import React from "react";
import { getAssetPath } from "@/lib/basePath";

export default function ProcessionBanner() {
  return (
    <div className="w-full bg-[#F5EBD8] overflow-hidden flex justify-center items-end pt-2 sm:pt-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={getAssetPath("/images/figma/perahera_procession.png")}
        alt="Kandyan Esala Perahera Procession"
        className="w-full max-w-[1240px] xl:max-w-[1320px] h-auto object-contain block select-none pointer-events-none drop-shadow-sm -mb-[2px]"
      />
    </div>
  );
}
