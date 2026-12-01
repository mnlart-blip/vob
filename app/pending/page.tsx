'use client';

import Navbar from '@/components/Navbar';
import { Clock, ShieldCheck, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function PendingPage() {
  return (
    <main className="min-h-screen bg-[#090807] text-amber-50/90 flex flex-col items-center justify-center p-6 pt-32 selection:bg-amber-500 selection:text-black">
      <Navbar />

      <div className="w-full max-w-lg bg-neutral-900/40 border border-amber-500/20 rounded-2xl p-8 backdrop-blur-md shadow-2xl text-center relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto mb-6">
          <Clock className="w-8 h-8" />
        </div>

        <h1 className="text-3xl font-extralight tracking-tighter text-white">
          Application Under Review<span className="text-amber-500">.</span>
        </h1>

        <p className="text-xs text-neutral-300 font-light mt-4 leading-relaxed max-w-md mx-auto">
          Thank you for joining VOB. Your profile and portfolio details have been submitted to our Curation Board for verification.
        </p>

        <div className="my-6 p-4 rounded-xl border border-amber-500/15 bg-neutral-950/60 flex items-center gap-3 text-left">
          <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
          <p className="text-[11px] text-neutral-400">
            We maintain high standards to protect both Algerian creators and corporate partners. Verification usually takes 24–48 hours.
          </p>
        </div>

        <Link
          href="/discover"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-amber-400 hover:text-amber-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Public Discover Gallery</span>
        </Link>
      </div>
    </main>
  );
}