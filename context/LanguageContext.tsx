'use client';
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import en from '@/locales/en.json';

// To add a language later: add it here, add a loader below, add locales/<code>.json
export const LANGUAGES = [
  { code: 'en', name: 'English', dir: 'ltr' },
  { code: 'fr', name: 'Français', dir: 'ltr' },
  { code: 'ar', name: 'العربية', dir: 'rtl' },
] as const;

export type Language = (typeof LANGUAGES)[number]['code'];
type Dict = Record<string, string>;

const loaders: Record<Language, () => Promise<{ default: Dict }>> = {
  en: () => import('@/locales/en.json'),
  fr: () => import('@/locales/fr.json'),
  ar: () => import('@/locales/ar.json'),
};

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>('en');
  const [dict, setDict] = useState<Dict>(en as Dict);

  const apply = useCallback(async (code: Language) => {
    const mod = await loaders[code]();
    setDict(mod.default);
    setLangState(code);
    const meta = LANGUAGES.find((l) => l.code === code);
    document.documentElement.lang = code;
    document.documentElement.dir = meta?.dir ?? 'ltr';
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('vob_lang');
    if (saved && saved in loaders) apply(saved as Language);
  }, [apply]);

  const setLang = (code: Language) => {
    localStorage.setItem('vob_lang', code);
    apply(code);
  };

  // Falls back to English, then to the key itself, so nothing ever shows blank
  const t = (key: string) => dict[key] ?? (en as Dict)[key] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
}