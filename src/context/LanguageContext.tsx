"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Language = "si" | "en";

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (si: string, en: string) => string;
}

const STORAGE_KEY = "athugalpura_lang";

const LanguageContext = createContext<LanguageContextValue>({
  lang: "si",
  setLang: () => {},
  toggleLang: () => {},
  t: (si) => si,
});

/**
 * Provides site-wide Sinhala ("si") and English ("en") language state persisted in localStorage.
 */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("si");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "si") {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
    }
  };

  const toggleLang = () => setLang(lang === "si" ? "en" : "si");

  const t = (si: string, en: string) => (lang === "si" ? si : en);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
