"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { en } from "@/i18n/dictionaries/en";
import { pt } from "@/i18n/dictionaries/pt";
import { es } from "@/i18n/dictionaries/es";
import { SUPPORTED_LOCALES, type Dictionary, type Locale } from "@/i18n/types";
import { detectLocaleFromBrowserLocation } from "@/i18n/geo-locale";

const STORAGE_KEY = "diogo-portfolio-locale";

const DICTIONARIES: Record<Locale, Dictionary> = {
  en,
  pt,
  es,
};

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: Dictionary;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  setLocale: () => {},
  t: en,
});

function isValidLocale(value: string | null | undefined): value is Locale {
  return SUPPORTED_LOCALES.includes(value as Locale);
}

let clientLocale: Locale | null = null;
const listeners = new Set<() => void>();

function resolveClientLocale(): Locale {
  if (clientLocale !== null) return clientLocale;
  let resolved: Locale = "en";
  try {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get("lang")?.toLowerCase();
    if (isValidLocale(queryLang)) {
      resolved = queryLang;
      window.localStorage.setItem(STORAGE_KEY, queryLang);
    } else {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (isValidLocale(stored)) {
        resolved = stored;
      } else {
        resolved = detectLocaleFromBrowserLocation();
      }
    }
  } catch {
    resolved = "en";
  }
  clientLocale = resolved;
  return resolved;
}

function subscribe(callback: () => void): () => void {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getSnapshot(): Locale {
  return resolveClientLocale();
}

function getServerSnapshot(): Locale {
  return "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    clientLocale = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage quota / privacy mode errors
    }
    listeners.forEach((listener) => listener());
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      t: DICTIONARIES[locale],
    }),
    [locale, setLocale]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
