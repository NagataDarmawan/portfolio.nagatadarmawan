"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Language = "id" | "en" | "ja";

export const LOCALE_OPTIONS: {
  code: Language;
  label: string;
  nativeName: string;
  dir: "ltr" | "rtl";
}[] = [
  { code: "id", label: "ID", nativeName: "Indonesia", dir: "ltr" },
  { code: "en", label: "EN", nativeName: "English", dir: "ltr" },
  { code: "ja", label: "JA", nativeName: "日本語", dir: "ltr" },
];

interface LanguageContextType {
  lang: Language;
  dir: "ltr" | "rtl";
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

const STORAGE_KEY = "portfolio_locale";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("id");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as Language | null;
    if (saved && LOCALE_OPTIONS.some((item) => item.code === saved)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLang(saved);
    }
  }, []);

  const currentMeta =
    LOCALE_OPTIONS.find((item) => item.code === lang) ?? LOCALE_OPTIONS[0];

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = currentMeta.dir;
  }, [lang, currentMeta.dir]);

  const toggleLanguage = () => {
    setLang((prev) => {
      if (prev === "id") return "en";
      if (prev === "en") return "ja";
      return "id";
    });
  };

  return (
    <LanguageContext.Provider
      value={{ lang, dir: currentMeta.dir, setLanguage: setLang, toggleLanguage }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}