'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { supabase } from '@/components/supabase';
import Navbar from '@/components/Navbar';
import Link from 'next/link';

export default function AuctionEventPage() {
  const params = useParams();
  const auctionId = params?.id as string;

  const [auction, setAuction] = useState<any>(null);
  const [lots, setLots] = useState<any[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Reservation state
  const [resType, setResType] = useState<'bidder_pass' | 'private_preview' | 'lot_inquiry'>('bidder_pass');
  const [resNotes, setResNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    async function loadAuctionDetails() {
      if (!auctionId) return;

      const { data: { user } } = await supabase.auth.getUser();
      if (user) setUserId(user.id);

      // 1. Fetch Auction Event & Hosting Institution
      const { data: eventData } = await supabase
        .from('auction_events')
        .select('*, profiles:auction_house_id(institution_name, city, country, website_url)')
        .eq('id', auctionId)
        .single();

      if (eventData) setAuction(eventData);

      // 2. Fetch Verified Lots assigned to this Auction Event
      const { data: lotData } = await supabase
        .from('artworks')
        .select('*')
        .eq('auction_event_id', auctionId)
        .eq('verification_status', 'verified')
        .order('lot_number', { ascending: true });

      if (lotData) setLots(lotData);

      setLoading(false);
    }

    loadAuctionDetails();
  }, [auctionId]);

  async function handleReservation(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);

    if (!userId) {
      window.location.href = '/login';
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.from('auction_reservations').insert({
      auction_event_id: auctionId,
      user_id: userId,
      reservation_type: resType,
      notes: resNotes || null,
      status: 'requested',
    });

    setSubmitting(false);

    if (error) {
      setFeedback({
        type: 'error',
        text: error.code === '23505'
          ? 'You have already submitted this reservation type for this auction.'
          : error.message,
      });
    } else {
      setFeedback({
        type: 'success',
        text: 'Reservation request sent to the hosting auction house. You will be notified upon confirmation.',
      });
      setResNotes('');
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#090807] text-neutral-400 flex items-center justify-center font-mono text-xs">
        Loading Auction Catalog...
      </div>
    );
  }

  if (!auction) {
    return (
      <div className="min-h-screen bg-[#090807] text-amber-50/90">
        <Navbar />
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
          <h1 className="text-2xl font-serif text-white">Auction Event Not Found</h1>
          <Link href="/institutions" className="inline-block mt-4 text-xs font-mono text-amber-400 hover:underline">
            ← Back to Institutions
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090807] text-amber-50/90">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-12">
        <Link href="/institutions" className="text-xs font-mono text-neutral-400 hover:text-amber-400 transition-colors">
          ← Back to Institutions & Auctions
        </Link>

        {/* Auction Header */}
        <div className="border-b border-amber-950/40 pb-8 mt-4 mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center space-x-3 text-xs font-mono uppercase tracking-widest text-amber-400 mb-2">
              <span>{auction.auction_type} Auction</span>
              <span>•</span>
              <span>{new Date(auction.auction_date).toLocaleString()}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-serif text-white tracking-tight">{auction.title}</h1>
            <p className="text-sm text-neutral-400 mt-2">
              Hosted by <span className="text-white font-medium">{auction.profiles?.institution_name}</span> • Venue: <span className="text-amber-200">{auction.venue_location}</span>
            </p>
            {auction.description && (
              <p className="text-sm text-neutral-300 mt-4 max-w-3xl leading-relaxed">{auction.description}</p>
            )}
          </div>

          <div className="bg-neutral-900/70 border border-neutral-800 px-5 py-4 rounded text-xs font-mono space-y-1 shrink-0">
            <div className="text-neutral-400">Cataloged Lots: <span className="text-white font-semibold">{lots.length}</span></div>
            <div className="text-neutral-400">Settlement Rule: <span className="text-amber-400">9% vob. Opportunity Fee</span></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* LEFT 2 COLUMNS: CATALOGED LOTS */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-serif text-white">Cataloged Auction Lots</h2>

            {lots.length === 0 ? (
              <div className="border border-neutral-800 bg-neutral-900/40 p-8 rounded text-center text-neutral-400 text-sm">
                The hosting auction house is currently finalizing the cataloged lots for this sale.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {lots.map((lot) => (
                  <div key={lot.id} className="border border-neutral-800 bg-neutral-900/50 rounded overflow-hidden flex flex-col justify-between">
                    <div>
                      {lot.image_url ? (
                        <img src={lot.image_url} alt={lot.title} className="w-full h-56 object-cover bg-neutral-950" />
                      ) : (
                        <div className="w-full h-56 bg-neutral-950 flex items-center justify-center text-xs font-mono text-neutral-600">
                          Preview Image Pending
                        </div>
                      )}

                      <div className="p-5">
                        <div className="flex items-center justify-between text-[11px] font-mono text-amber-400 mb-1">
                          <span>{lot.lot_number || 'LOT'}</span>
                          <span className="uppercase">{lot.category}</span>
                        </div>
                        <h3 className="text-lg font-serif text-white">{lot.title}</h3>
                        <p className="text-xs text-neutral-400 mt-0.5">{lot.artist_name} {lot.year_created ? `(${lot.year_created})` : ''}</p>
                        <p className="text-xs text-neutral-500 mt-2">{lot.medium_materials} • {lot.dimensions}</p>
                        {lot.provenance_notes && (
                          <p className="text-[11px] text-neutral-400 mt-3 border-t border-neutral-800/80 pt-2 line-clamp-2">
                            Provenance: {lot.provenance_notes}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="px-5 py-3.5 bg-neutral-950/70 border-t border-neutral-800 flex items-center justify-between text-xs font-mono">
                      <span className="text-neutral-400">Starting Estimate</span>
                      <span className="text-amber-300 font-semibold">
                        {Number(lot.price).toLocaleString()} {lot.currency}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: RESERVATION & BIDDER REGISTRATION */}
          <div>
            <div className="border border-amber-900/40 bg-neutral-900/60 p-6 rounded sticky top-6">
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400">
                Collector & Institutional Access
              </span>
              <h3 className="text-xl font-serif text-white mt-1">Reserve Access / Bidder Pass</h3>
              <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
                Register directly with the hosting auction house to reserve a bidder paddle, request condition reports, or book a private viewing appointment.
              </p>

              {feedback && (
                <div
                  className={`mt-4 p-3 rounded text-xs border ${
                    feedback.type === 'success'
                      ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300'
                      : 'bg-red-950/40 border-red-800 text-red-300'
                  }`}
                >
                  {feedback.text}
                </div>
              )}

              <form onSubmit={handleReservation} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-mono text-neutral-400 mb-1.5">Reservation Type</label>
                  <select
                    value={resType}
                    onChange={(e) => setResType(e.target.value as any)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded px-3 py-2.5 text-xs text-white focus:border-amber-400 outline-none"
                  >
                    <option value="bidder_pass">Official Bidder Pass</option>
                    <option value="private_preview">Private Saleroom Preview</option>
                    <option value="lot_inquiry">Specific Lot Condition Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono text-neutral-400 mb-1.5">Notes / Lot Numbers of Interest</label>
                  <textarea
                    rows={3}
                    value={resNotes}
                    onChange={(e) => setResNotes(e.target.value)}
                    placeholder="Mention specific lot numbers, preferred preview time, or institutional representation..."
                    className="w-full bg-neutral-950 border border-neutral-800 rounded px-3 py-2.5 text-xs text-white focus:border-amber-400 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-amber-400 hover:bg-amber-300 text-neutral-950 font-semibold text-xs uppercase tracking-wider py-3 rounded transition-colors disabled:opacity-50"
                >
                  {submitting ? 'Sending Request...' : userId ? 'Request Reservation' : 'Sign In to Reserve'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}