'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { User } from '@supabase/supabase-js';
import { useLanguage, LANGUAGES, type Language } from '@/context/LanguageContext';
import { supabase } from '@/components/supabase'; // <- check this path, see note below

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  const linkClass =
    'text-xs font-medium tracking-widest text-neutral-300 hover:text-amber-300 transition-colors uppercase';

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-amber-500/10 bg-[#090807]/85 backdrop-blur-md px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Link href="/" className="text-2xl font-serif font-bold tracking-tight text-white">
            vob<span className="text-amber-400">.</span>
          </Link>
          <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-[0.25em] text-neutral-500 border-l border-neutral-800 pl-3">
            Value of Brush
          </span>
        </div>

        <div className="hidden md:flex items-center justify-center space-x-8">
          <Link href="/market" className={linkClass}>{t('market')}</Link>
          <Link href="/institutions" className={linkClass}>{t('institutions')}</Link>
          <Link href="/opportunities" className={linkClass}>{t('opportunities')}</Link>
          <Link
            href="/studio"
            className="text-xs font-medium tracking-widest text-amber-400/90 hover:text-amber-300 transition-colors uppercase"
          >
            {t('studio')}
          </Link>
        </div>

        <div className="flex items-center justify-end space-x-3">
          <div className="flex items-center space-x-2 border border-amber-500/25 bg-neutral-900/90 px-3 py-1.5 rounded-full">
            <svg className="w-3.5 h-3.5 text-amber-400" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="9" />
              <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 0 0 0 18M12 3a14.5 14.5 0 0 1 0 18" />
            </svg>
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as Language)}
              aria-label={t('language')}
              className="bg-transparent text-[11px] font-mono tracking-widest text-amber-400 outline-none cursor-pointer"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code} className="bg-neutral-900 text-white">
                  {l.name}
                </option>
              ))}
            </select>
          </div>

          {user ? (
            <div className="flex items-center space-x-3">
              <span className="hidden lg:inline text-xs text-neutral-400 max-w-[140px] truncate">
                {user.email}
              </span>
              <button
                onClick={signOut}
                className="text-xs font-semibold tracking-wider border border-amber-400/60 hover:bg-amber-400 hover:text-neutral-950 text-amber-300 px-4 py-2 rounded uppercase transition-colors"
              >
                {t('signout')}
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="text-xs font-semibold tracking-wider bg-amber-400 hover:bg-amber-300 text-neutral-950 px-4 py-2 rounded uppercase transition-colors"
            >
              {t('login')}
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}