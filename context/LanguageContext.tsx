"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Language = "pt" | "en";

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
);

const STORAGE_KEY = "lc-portfolio-lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("en");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang")?.toLowerCase();

    if (urlLang === "pt" || urlLang === "en") {
      setLangState(urlLang);
      localStorage.setItem(STORAGE_KEY, urlLang);
      document.documentElement.lang = urlLang === "pt" ? "pt-BR" : "en";
      return;
    }

    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "pt" || saved === "en") {
      setLangState(saved);
      document.documentElement.lang = saved === "pt" ? "pt-BR" : "en";
      return;
    }

    const browserLang = navigator.language?.toLowerCase() ?? "en";
    const detected: Language = browserLang.startsWith("pt") ? "pt" : "en";
    setLangState(detected);
    document.documentElement.lang = detected === "pt" ? "pt-BR" : "en";
  }, []);

  const setLang = (next: Language) => {
    setLangState(next);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.lang = next === "pt" ? "pt-BR" : "en";
      const url = new URL(window.location.href);
      url.searchParams.set("lang", next);
      window.history.replaceState({}, "", url.toString());
    }
  };

  const toggleLang = () => {
    setLang(lang === "pt" ? "en" : "pt");
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
