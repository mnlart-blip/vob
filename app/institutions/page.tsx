'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/components/supabase';
import Navbar from '@/components/Navbar';
import Link from 'next/link';

export default function InstitutionsHub() {
  const [galleries, setGalleries] = useState<any[]>([]);
  const [auctionHouses, setAuctionHouses] = useState<any[]>([]);
  const [upcomingAuctions, setUpcomingAuctions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchInstitutionalData() {
      try {
        // Fetch verified galleries
        const { data: galleryData } = await supabase
          .from('profiles')
          .select('*')
          .eq('account_role', 'gallery')
          .eq('is_verified_institution', true);

        // Fetch verified auction houses
        const { data: houseData } = await supabase
          .from('profiles')
          .select('*')
          .eq('account_role', 'auction_house')
          .eq('is_verified_institution', true);

        // Fetch upcoming auction events
        const { data: auctionData } = await supabase
          .from('auction_events')
          .select('*, profiles:auction_house_id(institution_name, city, country)')
          .eq('status', 'upcoming')
          .order('auction_date', { ascending: true });

        if (galleryData) setGalleries(galleryData);
        if (houseData) setAuctionHouses(houseData);
        if (auctionData) setUpcomingAuctions(auctionData);
      } catch (err) {
        console.error('Error loading institutional data:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchInstitutionalData();
  }, []);

  return (
    <div className="min-h-screen bg-[#090807] text-amber-50/90">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="border-b border-amber-950/40 pb-8 mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-500/80">
            vob. Institutional Network
          </span>
          <h1 className="text-4xl font-serif text-white tracking-tight mt-2">
            Galleries & Auction Houses
          </h1>
          <p className="text-sm text-neutral-400 mt-2 max-w-2xl">
            Explore verified partner galleries publishing curated collections and accredited auction houses managing signature sale dates under the vob. 9% opportunity framework.
          </p>
        </div>

        {loading ? (
          <div className="text-neutral-500 text-sm font-mono py-12">Loading institutional partners...</div>
        ) : (
          <div className="space-y-16">
            {/* UPCOMING AUCTION EVENTS */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-serif text-white tracking-wide">Upcoming Auction Events & Dates</h2>
                <span className="text-xs font-mono text-amber-400/80 uppercase">{upcomingAuctions.length} Active Events</span>
              </div>

              {upcomingAuctions.length === 0 ? (
                <div className="border border-neutral-800 bg-neutral-900/40 p-8 rounded text-center text-neutral-400 text-sm">
                  No upcoming auction events scheduled at the moment. Check back soon or view our open market.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {upcomingAuctions.map((auction) => (
                    <div key={auction.id} className="border border-neutral-800 bg-neutral-900/60 p-6 rounded flex flex-col justify-between hover:border-amber-500/40 transition-colors">
                      <div>
                        <div className="flex items-center justify-between text-xs font-mono text-amber-400 mb-2">
                          <span className="uppercase tracking-wider">{auction.auction_type} Auction</span>
                          <span>{new Date(auction.auction_date).toLocaleDateString()}</span>
                        </div>
                        <h3 className="text-lg font-serif text-white">{auction.title}</h3>
                        <p className="text-xs text-neutral-400 mt-1">
                          Hosted by <span className="text-white font-medium">{auction.profiles?.institution_name || 'Verified Auction House'}</span> ({auction.profiles?.city || 'Algiers'})
                        </p>
                        <p className="text-xs text-neutral-300 mt-4 line-clamp-2">{auction.description}</p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-neutral-800 flex items-center justify-between text-xs">
                        <span className="text-neutral-400 font-mono">Location: {auction.venue_location}</span>
                        <Link 
                          href={`/auctions/${auction.id}`}
                          className="bg-amber-400 hover:bg-amber-300 text-neutral-950 font-semibold px-3 py-1.5 rounded uppercase tracking-wider transition-colors"
                        >
                          View Lots
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* VERIFIED GALLERIES */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-serif text-white tracking-wide">Verified Galleries & Viewing Rooms</h2>
                <span className="text-xs font-mono text-amber-400/80 uppercase">{galleries.length} Partner Galleries</span>
              </div>

              {galleries.length === 0 ? (
                <div className="border border-neutral-800 bg-neutral-900/40 p-8 rounded text-center text-neutral-400 text-sm">
                  Partner galleries are currently onboarding their exhibitions.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {galleries.map((gallery) => (
                    <div key={gallery.id} className="border border-neutral-800 bg-neutral-900/60 p-6 rounded flex flex-col justify-between">
                      <div>
                        <div className="text-[10px] font-mono tracking-widest text-amber-500 uppercase mb-1">Gallery Partner</div>
                        <h3 className="text-lg font-serif text-white">{gallery.institution_name || gallery.full_name}</h3>
                        <p className="text-xs text-neutral-400">{gallery.city}, {gallery.country}</p>
                        <p className="text-xs text-neutral-300 mt-4 line-clamp-3">{gallery.bio || 'Verified fine arts gallery showcasing authentic painting, calligraphy, and ornamentation.'}</p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-neutral-800 flex items-center justify-between text-xs">
                        <a 
                          href={gallery.website_url || '#'} 
                          target="_blank" 
                          rel="noreferrer"
                          className="text-amber-400 hover:underline font-mono"
                        >
                          Visit Profile →
                        </a>
                        <span className="text-neutral-500 font-mono text-[10px]">9% Verified Agreement</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}