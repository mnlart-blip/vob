'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { supabase } from '@/components/supabase';
import { Search, Filter, Sparkles, Heart } from 'lucide-react';

interface Artwork {
  id: string;
  title: string;
  artist: string;
  category: string;
  price: string;
  image_url: string;
}

export default function DiscoverPage() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchArtworks() {
      const { data, error } = await supabase
        .from('artworks')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching artworks:', error);
      } else if (data) {
        setArtworks(data);
      }
      setLoading(false);
    }

    fetchArtworks();
  }, []);

  return (
    <main className="min-h-screen bg-[#090807] text-amber-50/90 flex flex-col items-center p-6 md:p-24 pt-32 selection:bg-amber-500 selection:text-black">

      {/* Hero Header */}
      <div className="w-full max-w-7xl flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/20 bg-amber-500/5 text-amber-400 text-xs tracking-widest uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Collection</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extralight tracking-tighter text-white">
            Discover Artworks<span className="text-amber-500">.</span>
          </h1>
          <p className="text-neutral-400 font-light mt-2 max-w-xl">
            Explore exceptional visual artworks created by premier Algerian talent.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="w-full md:w-auto flex items-center gap-3">
          <div className="relative flex-1 md:w-80">
            <Search className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search artists, style, or medium..."
              className="w-full pl-11 pr-4 py-3 bg-neutral-900/60 border border-amber-500/15 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-amber-500/50 transition-colors"
            />
          </div>
          <button className="p-3 border border-amber-500/15 bg-neutral-900/60 rounded-xl text-neutral-300 hover:text-amber-400 hover:border-amber-500/40 transition-all">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="text-amber-500/70 text-sm tracking-widest uppercase pt-12">
          Loading curated gallery...
        </div>
      ) : (
        /* Dynamic Artworks Grid */
        <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-8">
          {artworks.map((art) => (
            <div
              key={art.id}
              className="group border border-amber-500/15 bg-neutral-900/40 rounded-2xl overflow-hidden hover:border-amber-500/40 transition-all duration-300"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={art.image_url}
                  alt={art.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 backdrop-blur-md text-amber-50/80 hover:text-amber-400 transition-colors">
                  <Heart className="w-4 h-4" />
                </button>
                <span className="absolute bottom-4 left-4 px-3 py-1 bg-black/70 backdrop-blur-md rounded-full text-[10px] font-medium text-amber-300 tracking-wider uppercase border border-amber-500/20">
                  {art.category}
                </span>
              </div>
              <div className="p-6 flex justify-between items-end">
                <div>
                  <h3 className="text-lg font-light text-white tracking-wide">{art.title}</h3>
                  <p className="text-xs text-neutral-400 font-light mt-1">by {art.artist}</p>
                </div>
                <p className="text-xs font-medium text-amber-400 tracking-wider">{art.price}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}