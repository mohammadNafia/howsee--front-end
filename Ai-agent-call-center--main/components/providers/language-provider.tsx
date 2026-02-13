"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";
import {
  translations,
  type Dictionary,
  type Language,
} from "@/lib/translations";

type LanguageContextValue = {
  language: Language;
  dir: "ltr" | "rtl";
  dictionary: Dictionary;
  t: (key: string) => string;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);
const STORAGE_KEY = "howsee-language";

function resolveValue(key: string, dictionary: Dictionary): unknown {
  return key.split(".").reduce((acc: unknown, segment) => {
    if (acc && typeof acc === "object" && segment in acc) {
      return (acc as Record<string, unknown>)[segment];
    }
    return undefined;
  }, dictionary as unknown);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem(STORAGE_KEY) as Language | null;
    if (stored) {
      setLanguage(stored);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  const dictionary = translations[language];
  const dir: "ltr" | "rtl" = language === "ar" ? "rtl" : "ltr";

  const t = useCallback(
    (key: string) => {
      const value = resolveValue(key, dictionary);
      return typeof value === "string" ? value : key;
    },
    [dictionary]
  );

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === "en" ? "ar" : "en"));
  }, []);

  const value = useMemo(
    () => ({
      language,
      dir,
      dictionary,
      t,
      toggleLanguage,
      setLanguage,
    }),
    [language, dir, dictionary, t, toggleLanguage]
  );

  return (
    <LanguageContext.Provider value={value}>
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
