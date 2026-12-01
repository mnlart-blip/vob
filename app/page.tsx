'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { useLanguage } from '@/context/LanguageContext';

export default function HomePage() {
  const { lang } = useLanguage();

  const content = {
    en: {
      badge: 'ROOTED IN ALGIERS • GLOBAL ART ECOSYSTEM',
      subtitle:
        'Where visual artists meet collectors, cultural institutions, and elite galleries.',
      primaryCta: 'EXPLORE MARKETPLACE →',
      secondaryCta: 'GALLERIES & AUCTIONS',
      pillarsLabel: 'CURATED MEDIUMS ONLY — ZERO PRINTS, PHOTOGRAPHY, OR AI',
      pillars: [
        {
          num: '01',
          title: 'Fine Painting',
          desc: 'Original oil, acrylic, tempera, and mixed-media works on canvas and panel with documented studio provenance.',
        },
        {
          num: '02',
          title: 'Calligraphy',
          desc: 'Classical Maghrebi, Kufic, Thuluth, and contemporary calligraphic compositions hand-inked on archival supports.',
        },
        {
          num: '03',
          title: 'Ornamentation',
          desc: 'Traditional Algerian illumination, geometric zellij-inspired motifs, and handcrafted decorative heritage works.',
        },
      ],
      ecosystemTitle: 'Built for Institutions, Collectors & Patrons',
      ecosystemDesc:
        'Verified galleries publish exhibitions autonomously, accredited auction houses schedule signature sales, and corporate patrons commission authentic works under a transparent 9% framework.',
      enterStudio: 'ENTER PARTNER STUDIO',
    },
    fr: {
      badge: 'ANCRÉ À ALGER • ÉCOSYSTÈME D’ART MONDIAL',
      subtitle:
        'Là où les artistes visuels rencontrent les collectionneurs, les institutions culturelles et les galeries d’élite.',
      primaryCta: 'EXPLORER LE MARCHÉ →',
      secondaryCta: 'GALERIES & ENCHÈRES',
      pillarsLabel: 'MÉDIUMS CURATÉS UNIQUEMENT — SANS IMPRESSIONS, PHOTOGRAPHIE NI IA',
      pillars: [
        {
          num: '01',
          title: 'Peinture Fine',
          desc: 'Œuvres originales à l’huile, acrylique et techniques mixtes sur toile avec provenance d’atelier documentée.',
        },
        {
          num: '02',
          title: 'Calligraphie',
          desc: 'Compositions calligraphiques maghrébines, koufiques, thuluth et contemporaines exécutées à la main.',
        },
        {
          num: '03',
          title: 'Ornementation',
          desc: 'Enluminure traditionnelle algérienne, motifs géométriques et œuvres patrimoniales façonnées à la main.',
        },
      ],
      ecosystemTitle: 'Conçu pour les Institutions, Collectionneurs & Mécènes',
      ecosystemDesc:
        'Les galeries vérifiées publient leurs expositions librement, les maisons de ventes annoncent leurs dates et les entreprises commandent des œuvres authentiques sous une règle transparente de 9 %.',
      enterStudio: 'ACCÉDER À L’ATELIER',
    },
    ar: {
      badge: 'من الجزائر • منظومة فنية عالمية',
      subtitle:
        'حيث يلتقي الفنانون التشكيليون مع المقتنين والمؤسسات الثقافية وأرقى صالات العرض.',
      primaryCta: 'استكشف السوق الفني ←',
      secondaryCta: 'صالات العرض والمزادات',
      pillarsLabel: 'أعمال يدوية أصيلة فقط — يُمنع النسخ المطبوع والتصوير الفوتوغرافي والذكاء الاصطناعي',
      pillars: [
        {
          num: '01',
          title: 'الرسم التشكيلي',
          desc: 'لوحات زيتية وأكريليك أصيلة على القماش والخشب مع توثيق كامل لمصدر العمل.',
        },
        {
          num: '02',
          title: 'الخط العربي',
          desc: 'تكوينات خطية مغاربية وكوفية وثلث ومعاصرة منفذة يدوياً على أجود الخامات.',
        },
        {
          num: '03',
          title: 'الزخرفة والتذهيب',
          desc: 'زخارف جزائرية أصيلة وهندسة تراثية منفذة يدوياً بدقة عالية.',
        },
      ],
      ecosystemTitle: 'منظومة متكاملة للمؤسسات والمقتنين',
      ecosystemDesc:
        'تنشر صالات العرض المعتمدة معارضها بحرية، وتعلن دور المزادات عن مواعيدها، وتقتني المؤسسات أعمالاً أصيلة ضمن إطار شفاف بنسبة 9٪.',
      enterStudio: 'دخول استوديو الشركاء',
    },
  };

  const t = content[lang];

  return (
    <div className="min-h-screen bg-[#090807] text-amber-50/90 relative overflow-hidden">
      <Navbar />

      {/* Subtle Ambient Gold Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-amber-500/10 blur-[140px]"
      />

      {/* HERO SECTION */}
      <section className="relative max-w-6xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-flex items-center space-x-2.5 border border-amber-500/30 bg-amber-950/20 px-4 py-1.5 rounded-full mb-8">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-[11px] font-mono tracking-[0.2em] text-amber-200/90 uppercase">
            {t.badge}
          </span>
        </div>

        <h1 className="text-7xl md:text-8xl font-serif font-bold tracking-tight text-white">
          vob<span className="text-amber-400">.</span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-neutral-300 max-w-2xl mx-auto leading-relaxed font-light">
          {t.subtitle}
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/market"
            className="w-full sm:w-auto bg-amber-400 hover:bg-amber-300 text-neutral-950 font-semibold text-xs tracking-widest uppercase px-7 py-3.5 rounded transition-all shadow-lg shadow-amber-500/10"
          >
            {t.primaryCta}
          </Link>
          <Link
            href="/institutions"
            className="w-full sm:w-auto border border-neutral-700 hover:border-amber-400/60 bg-neutral-900/60 text-white font-medium text-xs tracking-widest uppercase px-7 py-3.5 rounded transition-colors"
          >
            {t.secondaryCta}
          </Link>
        </div>
      </section>

      {/* THREE CURATED PILLARS */}
      <section className="relative max-w-6xl mx-auto px-6 py-16 border-t border-neutral-900">
        <div className="text-center mb-12">
          <span className="text-[11px] font-mono tracking-[0.2em] text-amber-400/80 uppercase">
            {t.pillarsLabel}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.pillars.map((pillar) => (
            <div
              key={pillar.num}
              className="group border border-neutral-800/90 bg-neutral-900/40 hover:bg-neutral-900/75 hover:border-amber-500/40 p-8 rounded-lg transition-all"
            >
              <span className="text-xs font-mono text-amber-400/80">{pillar.num}</span>
              <h2 className="text-2xl font-serif text-white mt-3 group-hover:text-amber-200 transition-colors">
                {pillar.title}
              </h2>
              <p className="text-sm text-neutral-400 mt-3 leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* INSTITUTIONAL & AUCTION CALLOUT BANNER */}
      <section className="relative max-w-6xl mx-auto px-6 pb-24">
        <div className="border border-amber-500/20 bg-gradient-to-br from-neutral-900/90 via-neutral-950 to-amber-950/20 p-8 md:p-12 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-amber-400">
              vob. Institutional Infrastructure
            </span>
            <h3 className="text-2xl md:text-3xl font-serif text-white mt-2">
              {t.ecosystemTitle}
            </h3>
            <p className="text-sm text-neutral-300 mt-3 leading-relaxed">
              {t.ecosystemDesc}
            </p>
          </div>

          <Link
            href="/studio"
            className="shrink-0 border border-amber-400/70 text-amber-300 hover:bg-amber-400 hover:text-neutral-950 font-semibold text-xs tracking-widest uppercase px-6 py-3.5 rounded transition-colors"
          >
            {t.enterStudio}
          </Link>
        </div>
      </section>
    </div>
  );
}