'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();

  const labels = {
    en: { institutions: 'Institutions', studio: 'Studio' },
    fr: { institutions: 'Institutions', studio: 'Atelier' },
    ar: { institutions: 'المؤسسات', studio: 'الاستوديو' },
  };

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-amber-500/10 bg-[#090807]/85 backdrop-blur-md px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* 1. Brand Logo */}
        <div className="flex items-center space-x-3">
          <Link href="/" className="text-2xl font-serif font-bold tracking-tight text-white">
            vob<span className="text-amber-400">.</span>
          </Link>
          <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-[0.25em] text-neutral-500 border-l border-neutral-800 pl-3">
            Value of Brush
          </span>
        </div>

        {/* 2. Centered Navigation Links */}
        <div className="hidden md:flex items-center justify-center space-x-8">
          <Link
            href="/market"
            className="text-xs font-medium tracking-widest text-neutral-300 hover:text-amber-300 transition-colors uppercase"
          >
            {t('market')}
          </Link>
          <Link
            href="/institutions"
            className="text-xs font-medium tracking-widest text-neutral-300 hover:text-amber-300 transition-colors uppercase"
          >
            {labels[lang].institutions}
          </Link>
          <Link
            href="/opportunities"
            className="text-xs font-medium tracking-widest text-neutral-300 hover:text-amber-300 transition-colors uppercase"
          >
            {t('opportunities')}
          </Link>
          <Link
            href="/studio"
            className="text-xs font-medium tracking-widest text-amber-400/90 hover:text-amber-300 transition-colors uppercase"
          >
            {labels[lang].studio}
          </Link>
        </div>

        {/* 3. Language Switcher with Globe Icon & Auth Action */}
        <div className="flex items-center justify-end space-x-3">
          <div className="flex items-center space-x-1.5 text-[11px] font-mono tracking-widest uppercase border border-amber-500/25 bg-neutral-900/90 px-3 py-1.5 rounded-full shadow-inner">
            {/* Minimalist Globe SVG */}
            <svg
              className="w-3.5 h-3.5 text-amber-400 mr-1"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 0 0 0 18M12 3a14.5 14.5 0 0 1 0 18" />
            </svg>

            <button
              onClick={() => setLang('en')}
              className={`${lang === 'en' ? 'text-amber-400 font-bold' : 'text-neutral-400 hover:text-white'} transition-colors`}
            >
              EN
            </button>
            <span className="text-neutral-700">/</span>
            <button
              onClick={() => setLang('fr')}
              className={`${lang === 'fr' ? 'text-amber-400 font-bold' : 'text-neutral-400 hover:text-white'} transition-colors`}
            >
              FR
            </button>
            <span className="text-neutral-700">/</span>
            <button
              onClick={() => setLang('ar')}
              className={`${lang === 'ar' ? 'text-amber-400 font-bold' : 'text-neutral-400 hover:text-white'} transition-colors`}
            >
              AR
            </button>
          </div>

          <Link
            href="/login"
            className="text-xs font-semibold tracking-wider bg-amber-400 hover:bg-amber-300 text-neutral-950 px-4 py-2 rounded uppercase transition-colors"
          >
            {t('login')}
          </Link>
        </div>
      </div>
    </nav>
  );
}