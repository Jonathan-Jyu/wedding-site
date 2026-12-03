"use client";

import { createContext, useContext, useLayoutEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { defaultLocale, dictionaries, languageStorageKey, readLocale, saveLocale, type Dictionary, type Locale } from "@/data/i18n";

const LanguageContext = createContext<{ locale: Locale; dictionary: Dictionary; setLocale: (locale: Locale) => void } | null>(null);

const subscribe = () => () => {};
const serverSnapshot = () => null;
const browserSnapshot = () => readLocale(window.location.search, () => window.localStorage.getItem(languageStorageKey));

export function LanguageProvider({ children }: { children: ReactNode }) {
  const initial = useSyncExternalStore(subscribe, browserSnapshot, serverSnapshot);
  const [selected, setSelected] = useState<Locale | null>(null);
  const locale = selected ?? initial ?? defaultLocale;

  useLayoutEffect(() => {
    if (initial === null) return;
    document.documentElement.lang = locale;
    document.documentElement.removeAttribute("data-language-pending");
  }, [initial, locale]);

  function setLocale(next: Locale) {
    setSelected(next);
    saveLocale(next, window);
  }

  return <LanguageContext.Provider value={{ locale, dictionary: dictionaries[locale], setLocale }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("LanguageProvider is missing");
  return context;
}
