'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'fr' | 'ar';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    market: 'Market',
    opportunities: 'Opportunities',
    curator: 'AI Curator',
    login: 'Sign In / Register',
    explore: 'Explore Fine Arts',
    heroSubtitle: 'Value of Brush — Curated Fine Arts Marketplace',
  },
  fr: {
    market: 'Marché',
    opportunities: 'Opportunités',
    curator: 'Curateur IA',
    login: 'Connexion / Inscription',
    explore: 'Explorer les Beaux-Arts',
    heroSubtitle: 'Value of Brush — Marché d’art contemporain et classique',
  },
  ar: {
    market: 'السوق',
    opportunities: 'الفرص',
    curator: 'المنسق الذكي',
    login: 'تسجيل الدخول / التسجيل',
    explore: 'استكشف الفنون الجميلة',
    heroSubtitle: 'قيمة الفرشاة — سوق الفنون الجميلة المختارة',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>('en');

  useEffect(() => {
    const savedLang = localStorage.getItem('vob_lang') as Language;
    if (savedLang && ['en', 'fr', 'ar'].includes(savedLang)) {
      setLangState(savedLang);
      document.documentElement.dir = savedLang === 'ar' ? 'rtl' : 'ltr';
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem('vob_lang', newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  };

  const t = (key: string) => {
    return translations[lang][key] || translations['en'][key] || key;
  };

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