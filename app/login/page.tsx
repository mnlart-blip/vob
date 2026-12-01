'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { supabase } from '@/components/supabase';
import { 
  Lock, Mail, ArrowRight, AlertCircle, Palette, Gem, Building2, 
  CheckSquare, Square 
} from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1: Auth
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // Step 2: Role
  const [role, setRole] = useState<'artist' | 'company' | 'collector'>('artist');

  // Step 3: Profile Details
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [wilaya, setWilaya] = useState('');

  // Artist Specifics
  const [artisticName, setArtisticName] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [artistIntents, setArtistIntents] = useState<string[]>([]);

  // Company Specifics
  const [companyName, setCompanyName] = useState('');
  const [companyType, setCompanyType] = useState('Hotel / Hospitality');
  const [workAddress, setWorkAddress] = useState('');
  const [repTitle, setRepTitle] = useState('');
  const [companyIntents, setCompanyIntents] = useState<string[]>([]);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Handle Step 1 (Auth)
  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    if (isSignUp) {
      if (!agreedToTerms) {
        setErrorMsg('You must accept the vob. Terms of Service to create an account.');
        setLoading(false);
        return;
      }

      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setErrorMsg(error.message);
      } else if (data.user) {
        setStep(2);
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setErrorMsg(error.message);
      } else {
        router.push('/market');
      }
    }
    setLoading(false);
  };

  // Checkbox toggles
  const toggleArtistIntent = (val: string) => {
    setArtistIntents(prev => 
      prev.includes(val) ? prev.filter(i => i !== val) : [...prev, val]
    );
  };

  const toggleCompanyIntent = (val: string) => {
    setCompanyIntents(prev => 
      prev.includes(val) ? prev.filter(i => i !== val) : [...prev, val]
    );
  };

  // Submit Final Profile Data (Step 3)
  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      setErrorMsg('Session expired or user not authenticated. Please try signing in again.');
      setLoading(false);
      return;
    }

    const isPending = role === 'artist' || role === 'company';
    const finalStatus = isPending ? 'pending_verification' : 'active';

    const profileData = {
      id: user.id,
      email: user.email || email,
      role,
      status: finalStatus,
      full_name: fullName,
      phone,
      wilaya,
      ...(role === 'artist' && {
        artistic_name: artisticName || fullName,
        portfolio_url: portfolioUrl,
        artist_intents: artistIntents,
      }),
      ...(role === 'company' && {
        company_name: companyName,
        company_type: companyType,
        work_address: workAddress,
        rep_title: repTitle,
        company_intents: companyIntents,
      })
    };

    const { error } = await supabase.from('profiles').upsert(profileData);

    if (error) {
      setErrorMsg(error.message);
      setLoading(false);
    } else {
      router.push('/market');
    }
  };

  return (
    <main className="min-h-screen bg-[#090807] text-amber-50/90 flex flex-col items-center justify-center p-6">
      <Navbar />

      <div className="w-full max-w-xl bg-neutral-900/40 border border-amber-500/15 rounded-2xl p-8 backdrop-blur-md shadow-2xl relative overflow-hidden mt-16">
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header Indicator */}
        <div className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-6">
          <span className="text-xs uppercase tracking-widest text-amber-400 font-medium">
            {isSignUp ? `Step ${step} of 3` : 'Account Access'}
          </span>
          <span className="text-2xl font-extralight text-white">vob<span className="text-amber-500">.</span></span>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 rounded-xl border border-red-500/30 bg-red-950/30 flex items-center gap-3 text-red-200 text-sm">
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
            <p>{errorMsg}</p>
          </div>
        )}

        {/* STEP 1: AUTHENTICATION */}
        {step === 1 && (
          <form onSubmit={handleAuth} className="space-y-5">
            <div className="text-center mb-6">
              <h1 className="text-3xl font-extralight tracking-tight text-white">
                {isSignUp ? 'Create Account' : 'Welcome Back'}
              </h1>
              <p className="text-xs text-neutral-400 font-light mt-1">
                {isSignUp ? 'Begin your verification and onboarding on VOB.' : 'Sign in to access your dashboard'}
              </p>
            </div>

            <div>
              <label className="block text-[11px] font-medium uppercase tracking-widest text-amber-400/80 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="contact@domain.dz"
                  className="w-full pl-11 pr-4 py-3 bg-neutral-900/80 border border-amber-500/15 rounded-xl text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500 transition-colors text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-medium uppercase tracking-widest text-amber-400/80 mb-2">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-11 pr-4 py-3 bg-neutral-900/80 border border-amber-500/15 rounded-xl text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500 transition-colors text-sm"
                />
              </div>
            </div>

            {/* Terms Checkbox for Sign Up */}
            {isSignUp && (
              <div className="flex items-start space-x-3 pt-2">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-white/20 bg-neutral-900 text-amber-500 focus:ring-amber-500 focus:ring-offset-neutral-950 cursor-pointer"
                />
                <label htmlFor="terms" className="text-xs text-neutral-300 leading-relaxed select-none cursor-pointer">
                  I agree to the{' '}
                  <a href="/terms" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline hover:text-amber-300">
                    vob. Terms of Service
                  </a>
                  , including the 9% platform opportunity fee, strict curation rules (Painting, Calligraphy, & Ornamentation), and non-circumvention policies.
                </label>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-6 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-medium text-xs tracking-widest uppercase transition-all duration-200 shadow-lg shadow-amber-500/10 flex items-center justify-center space-x-2 mt-6"
            >
              <span>{loading ? 'Processing...' : (isSignUp ? 'Continue to Role Selection' : 'Sign In')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-center pt-4">
              <button
                type="button"
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-xs text-neutral-400 hover:text-amber-400 transition-colors"
              >
                {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
              </button>
            </div>
          </form>
        )}

        {/* STEP 2: ROLE SELECTION */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-extralight tracking-tight text-white">Select Your Role</h2>
              <p className="text-xs text-neutral-400 mt-1">Choose how you will participate in the VOB. ecosystem</p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <button
                onClick={() => setRole('artist')}
                className={`p-5 rounded-xl border text-left transition-all flex items-start space-x-4 ${role === 'artist' ? 'border-amber-500 bg-amber-500/10' : 'border-neutral-800 bg-neutral-900/40 hover:border-neutral-700'}`}
              >
                <div className="p-3 rounded-lg bg-amber-500/20 text-amber-400"><Palette className="w-6 h-6" /></div>
                <div>
                  <h3 className="text-sm font-medium text-white">Fine Artist / Creator</h3>
                  <p className="text-xs text-neutral-400 mt-1">List original paintings, calligraphy, and ornamentation works.</p>
                </div>
              </button>

              <button
                onClick={() => setRole('company')}
                className={`p-5 rounded-xl border text-left transition-all flex items-start space-x-4 ${role === 'company' ? 'border-amber-500 bg-amber-500/10' : 'border-neutral-800 bg-neutral-900/40 hover:border-neutral-700'}`}
              >
                <div className="p-3 rounded-lg bg-amber-500/20 text-amber-400"><Building2 className="w-6 h-6" /></div>
                <div>
                  <h3 className="text-sm font-medium text-white">Company / Institution / Hotel</h3>
                  <p className="text-xs text-neutral-400 mt-1">Commission artwork, hotel decor curation, or institutional exhibitions.</p>
                </div>
              </button>

              <button
                onClick={() => setRole('collector')}
                className={`p-5 rounded-xl border text-left transition-all flex items-start space-x-4 ${role === 'collector' ? 'border-amber-500 bg-amber-500/10' : 'border-neutral-800 bg-neutral-900/40 hover:border-neutral-700'}`}
              >
                <div className="p-3 rounded-lg bg-amber-500/20 text-amber-400"><Gem className="w-6 h-6" /></div>
                <div>
                  <h3 className="text-sm font-medium text-white">Art Collector</h3>
                  <p className="text-xs text-neutral-400 mt-1">Browse, acquire, and collect authenticated Algerian fine art pieces.</p>
                </div>
              </button>
            </div>

            <button
              onClick={() => setStep(3)}
              className="w-full py-3.5 px-6 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-medium text-xs tracking-widest uppercase transition-all duration-200 flex items-center justify-center space-x-2 mt-6"
            >
              <span>Next: Profile Details</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* STEP 3: PROFILE DETAILS */}
        {step === 3 && (
          <form onSubmit={handleFinalSubmit} className="space-y-4 max-h-[65vh] overflow-y-auto pr-2">
            <div className="text-center mb-4">
              <h2 className="text-2xl font-extralight tracking-tight text-white">Complete Your Profile</h2>
              <p className="text-xs text-neutral-400 mt-1">Provide your credentials for verification</p>
            </div>

            <div>
              <label className="block text-[11px] font-medium uppercase tracking-widest text-amber-400/80 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Manal Henanou"
                className="w-full px-4 py-2.5 bg-neutral-900/80 border border-amber-500/15 rounded-xl text-white text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium uppercase tracking-widest text-amber-400/80 mb-1">Phone Number</label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+213 791 629 604"
                  className="w-full px-4 py-2.5 bg-neutral-900/80 border border-amber-500/15 rounded-xl text-white text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium uppercase tracking-widest text-amber-400/80 mb-1">Wilaya / City</label>
                <input
                  type="text"
                  required
                  value={wilaya}
                  onChange={(e) => setWilaya(e.target.value)}
                  placeholder="Algiers (Brar Kiffan)"
                  className="w-full px-4 py-2.5 bg-neutral-900/80 border border-amber-500/15 rounded-xl text-white text-sm"
                />
              </div>
            </div>

            {/* ARTIST SPECIFICS */}
            {role === 'artist' && (
              <div className="space-y-3 pt-3 border-t border-neutral-800">
                <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest">Artist Credentials</span>
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-widest text-amber-400/80 mb-1">Artist Brand / Signature Name</label>
                  <input
                    type="text"
                    value={artisticName}
                    onChange={(e) => setArtisticName(e.target.value)}
                    placeholder="M.N.L ART"
                    className="w-full px-4 py-2.5 bg-neutral-900/80 border border-amber-500/15 rounded-xl text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-widest text-amber-400/80 mb-1">Instagram / Portfolio URL</label>
                  <input
                    type="text"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    placeholder="https://instagram.com/m.n.l.art"
                    className="w-full px-4 py-2.5 bg-neutral-900/80 border border-amber-500/15 rounded-xl text-white text-sm"
                  />
                </div>
              </div>
            )}

            {/* COMPANY SPECIFICS */}
            {role === 'company' && (
              <div className="space-y-3 pt-3 border-t border-neutral-800">
                <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest">Company / Institution Details</span>
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-widest text-amber-400/80 mb-1">Company / Institution Name</label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Luxury Hotel Algiers"
                    className="w-full px-4 py-2.5 bg-neutral-900/80 border border-amber-500/15 rounded-xl text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-widest text-amber-400/80 mb-1">Work / Business Address</label>
                  <input
                    type="text"
                    value={workAddress}
                    onChange={(e) => setWorkAddress(e.target.value)}
                    placeholder="Algiers, Algeria"
                    className="w-full px-4 py-2.5 bg-neutral-900/80 border border-amber-500/15 rounded-xl text-white text-sm"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-6 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-medium text-xs tracking-widest uppercase transition-all duration-200 flex items-center justify-center space-x-2 mt-6"
            >
              <span>{loading ? 'Saving Profile...' : 'Submit Profile for Verification'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </main>
  );
}