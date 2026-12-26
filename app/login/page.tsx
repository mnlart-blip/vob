'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/components/supabase';
import {
  Lock, Mail, ArrowRight, AlertCircle, Palette, Gem, Building2, Landmark, Gavel,
} from 'lucide-react';

type AccountRole = 'artist' | 'collector' | 'gallery' | 'auction_house' | 'company';

const ROLES: { id: AccountRole; title: string; desc: string; icon: React.ElementType }[] = [
  { id: 'artist', title: 'Fine Artist / Creator', desc: 'List original paintings, calligraphy and ornamentation works.', icon: Palette },
  { id: 'gallery', title: 'Gallery', desc: 'Present collections and exhibitions of original works.', icon: Landmark },
  { id: 'auction_house', title: 'Auction House', desc: 'Schedule sales and catalogue lots.', icon: Gavel },
  { id: 'company', title: 'Company / Institution / Hotel', desc: 'Commission artwork or curate spaces and exhibitions.', icon: Building2 },
  { id: 'collector', title: 'Art Collector', desc: 'Browse, acquire and collect authenticated Algerian fine art.', icon: Gem },
];

const inputCls =
  'w-full px-4 py-2.5 bg-neutral-900/80 border border-amber-500/15 rounded-xl text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500 transition-colors text-sm';
const labelCls = 'block text-[11px] font-medium uppercase tracking-widest text-amber-400/80 mb-1';
const primaryBtn =
  'w-full py-3.5 px-6 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-medium text-xs tracking-widest uppercase transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50';
const linkBtn = 'text-xs text-neutral-400 hover:text-amber-400 transition-colors';

export default function LoginPage() {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [role, setRole] = useState<AccountRole>('artist');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [wilaya, setWilaya] = useState('');
  const [artisticName, setArtisticName] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [orgName, setOrgName] = useState('');
  const [orgType, setOrgType] = useState('Hotel / Hospitality');
  const [workAddress, setWorkAddress] = useState('');
  const [repTitle, setRepTitle] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const isOrg = role === 'gallery' || role === 'auction_house' || role === 'company';

  const switchMode = () => {
    setIsSignUp(!isSignUp);
    setStep(1);
    setErrorMsg(null);
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) setErrorMsg(error.message);
    else router.push('/market');
  };

  const handleDetails = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!agreed) {
      setErrorMsg('You must accept the vob. Terms of Service to create an account.');
      return;
    }
    setLoading(true);
    const companyType =
      role === 'company' ? orgType : role === 'gallery' ? 'Gallery' : role === 'auction_house' ? 'Auction House' : '';

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          account_role: role,
          full_name: fullName,
          phone,
          wilaya,
          artistic_name: artisticName,
          portfolio_url: portfolioUrl,
          company_name: orgName,
          company_type: companyType,
          work_address: workAddress,
          representative_title: repTitle,
          agreed_terms: true,
        },
      },
    });
    setLoading(false);

    if (error) {
      setErrorMsg(error.message);
    } else if (data.session) {
      router.push('/market');
    } else {
      setNotice('Your account was created. Open the confirmation link we emailed you, then sign in.');
    }
  };

  return (
    <main className="min-h-screen bg-[#090807] text-amber-50/90 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-xl bg-neutral-900/40 border border-amber-500/15 rounded-2xl p-8 backdrop-blur-md shadow-2xl relative overflow-hidden mt-16">
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-6">
          <span className="text-xs uppercase tracking-widest text-amber-400 font-medium">
            {isSignUp && !notice ? `Step ${step} of 3` : 'Account Access'}
          </span>
          <span className="text-2xl font-extralight text-white">
            vob<span className="text-amber-500">.</span>
          </span>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 rounded-xl border border-red-500/30 bg-red-950/30 flex items-center gap-3 text-red-200 text-sm">
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
            <p>{errorMsg}</p>
          </div>
        )}

        {notice ? (
          <div className="space-y-6 text-center">
            <h1 className="text-3xl font-extralight tracking-tight text-white">Check your email</h1>
            <p className="text-sm text-neutral-300">{notice}</p>
            <button
              onClick={() => {
                setNotice(null);
                setIsSignUp(false);
                setStep(1);
              }}
              className={primaryBtn}
            >
              Go to Sign In
            </button>
          </div>
        ) : !isSignUp ? (
          <form onSubmit={handleSignIn} className="space-y-5">
            <div className="text-center mb-6">
              <h1 className="text-3xl font-extralight tracking-tight text-white">Welcome Back</h1>
              <p className="text-xs text-neutral-400 font-light mt-1">Sign in to access your dashboard</p>
            </div>
            <div>
              <label className={labelCls}>Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2" />
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="contact@domain.dz" className={`${inputCls} pl-11`} />
              </div>
            </div>
            <div>
              <label className={labelCls}>Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2" />
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••" className={`${inputCls} pl-11`} />
              </div>
            </div>
            <button type="submit" disabled={loading} className={`${primaryBtn} mt-6`}>
              <span>{loading ? 'Processing...' : 'Sign In'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <div className="text-center pt-4">
              <button type="button" onClick={switchMode} className={linkBtn}>
                Don&apos;t have an account? Sign Up
              </button>
            </div>
          </form>
        ) : step === 1 ? (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-extralight tracking-tight text-white">Select Your Role</h2>
              <p className="text-xs text-neutral-400 mt-1">Choose how you will participate in the vob. ecosystem</p>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {ROLES.map((r) => {
                const Icon = r.icon;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRole(r.id)}
                    className={`p-4 rounded-xl border text-left transition-all flex items-start space-x-4 ${
                      role === r.id ? 'border-amber-500 bg-amber-500/10' : 'border-neutral-800 bg-neutral-900/40 hover:border-neutral-700'
                    }`}
                  >
                    <div className="p-3 rounded-lg bg-amber-500/20 text-amber-400"><Icon className="w-5 h-5" /></div>
                    <div>
                      <h3 className="text-sm font-medium text-white">{r.title}</h3>
                      <p className="text-xs text-neutral-400 mt-1">{r.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
            <button onClick={() => setStep(2)} className={`${primaryBtn} mt-4`}>
              <span>Next: Profile Details</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <div className="text-center">
              <button type="button" onClick={switchMode} className={linkBtn}>
                Already have an account? Sign In
              </button>
            </div>
          </div>
        ) : step === 2 ? (
          <form onSubmit={handleDetails} className="space-y-4 max-h-[65vh] overflow-y-auto pr-2">
            <div className="text-center mb-4">
              <h2 className="text-2xl font-extralight tracking-tight text-white">Your Details</h2>
              <p className="text-xs text-neutral-400 mt-1">Used for verification. Your phone and email stay private.</p>
            </div>

            <div>
              <label className={labelCls}>Full Name</label>
              <input required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your full name" className={inputCls} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Phone Number</label>
                <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+213 ..." className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Wilaya / City</label>
                <input required value={wilaya} onChange={(e) => setWilaya(e.target.value)} placeholder="Algiers" className={inputCls} />
              </div>
            </div>

            {role === 'artist' && (
              <div className="space-y-3 pt-3 border-t border-neutral-800">
                <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest">Artist Credentials</span>
                <div>
                  <label className={labelCls}>Artist Brand / Signature Name</label>
                  <input value={artisticName} onChange={(e) => setArtisticName(e.target.value)} placeholder="M.N.L ART" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Instagram / Portfolio URL</label>
                  <input value={portfolioUrl} onChange={(e) => setPortfolioUrl(e.target.value)} placeholder="https://instagram.com/..." className={inputCls} />
                </div>
              </div>
            )}

            {isOrg && (
              <div className="space-y-3 pt-3 border-t border-neutral-800">
                <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest">
                  {role === 'gallery' ? 'Gallery' : role === 'auction_house' ? 'Auction House' : 'Company / Institution'} Details
                </span>
                <div>
                  <label className={labelCls}>Organisation Name</label>
                  <input required value={orgName} onChange={(e) => setOrgName(e.target.value)} className={inputCls} />
                </div>
                {role === 'company' && (
                  <div>
                    <label className={labelCls}>Organisation Type</label>
                    <select value={orgType} onChange={(e) => setOrgType(e.target.value)} className={inputCls}>
                      <option>Hotel / Hospitality</option>
                      <option>Museum / Cultural Institution</option>
                      <option>Corporate Buyer</option>
                      <option>Other</option>
                    </select>
                  </div>
                )}
                <div>
                  <label className={labelCls}>Business Address</label>
                  <input value={workAddress} onChange={(e) => setWorkAddress(e.target.value)} placeholder="Algiers, Algeria" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Your Title</label>
                  <input value={repTitle} onChange={(e) => setRepTitle(e.target.value)} placeholder="Director" className={inputCls} />
                </div>
                {(role === 'gallery' || role === 'auction_house') && (
                  <p className="text-xs text-neutral-400">
                    Galleries and auction houses are verified by vob. before their work can publish instantly.
                  </p>
                )}
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setStep(1)} className="px-5 rounded-xl border border-neutral-700 text-xs uppercase tracking-widest text-neutral-300 hover:border-amber-500">
                Back
              </button>
              <button type="submit" className={primaryBtn}>
                <span>Next: Create Account</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSignUp} className="space-y-5">
            <div className="text-center mb-4">
              <h2 className="text-2xl font-extralight tracking-tight text-white">Create Account</h2>
              <p className="text-xs text-neutral-400 mt-1">Last step: your login details</p>
            </div>
            <div>
              <label className={labelCls}>Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2" />
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="contact@domain.dz" className={`${inputCls} pl-11`} />
              </div>
            </div>
            <div>
              <label className={labelCls}>Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2" />
                <input type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters" className={`${inputCls} pl-11`} />
              </div>
            </div>
            <div className="flex items-start space-x-3 pt-2">
              <input type="checkbox" id="terms" checked={agreed} onChange={(e) => setAgreed(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-white/20 bg-neutral-900 text-amber-500 cursor-pointer" />
              <label htmlFor="terms" className="text-xs text-neutral-300 leading-relaxed select-none cursor-pointer">
                I agree to the{' '}
                <a href="/terms" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline hover:text-amber-300">
                  vob. Terms of Service
                </a>
                , including the 9% platform opportunity fee, strict curation rules (Painting, Calligraphy, &amp; Ornamentation), and non-circumvention policies.
              </label>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setStep(2)} className="px-5 rounded-xl border border-neutral-700 text-xs uppercase tracking-widest text-neutral-300 hover:border-amber-500">
                Back
              </button>
              <button type="submit" disabled={loading} className={primaryBtn}>
                <span>{loading ? 'Creating...' : 'Create Account'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}