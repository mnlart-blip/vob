import Link from 'next/link';
import { notFound } from 'next/navigation';
import { supabase } from '@/components/supabase';

interface ArtworkPageProps {
  params: Promise<{ id: string }>;
}

export default async function ArtworkDetailPage({ params }: ArtworkPageProps) {
  const { id } = await params;

  const { data: artwork, error } = await supabase
    .from('artworks')
    .select(`
      *,
      profiles:artist (
        full_name,
        bio,
        location
      )
    `)
    .eq('id', id)
    .eq('is_published', true)
    .single();

  if (error || !artwork) {
    notFound();
  }

  const formattedPrice = artwork.price_dzd
    ? new Intl.NumberFormat('fr-DZ').format(artwork.price_dzd) + ' DZD'
    : 'Price Upon Request';

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 px-6 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Back Navigation */}
        <Link
          href="/market"
          className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-neutral-400 hover:text-white transition-colors mb-10"
        >
          &larr; Back to Market
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: High-Contrast Artwork Showcase (7 cols) */}
          <div className="lg:col-span-7 bg-neutral-900/60 border border-neutral-800 rounded-lg p-6 md:p-10 flex items-center justify-center">
            {artwork.image_url ? (
              <img
                src={artwork.image_url}
                alt={artwork.title || 'Artwork'}
                className="max-h-[75vh] w-auto object-contain rounded shadow-2xl"
              />
            ) : (
              <div className="w-full h-96 flex items-center justify-center text-neutral-600 text-xs tracking-widest uppercase">
                No Preview Available
              </div>
            )}
          </div>

          {/* Right Column: Provenance & Acquisition Details (5 cols) */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            {/* Status Pill */}
            <div>
              <span className="inline-block px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-[11px] font-medium tracking-widest uppercase">
                Verified Original
              </span>
            </div>

            {/* Title & Artist */}
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">
                {artwork.title}
              </h1>
              <p className="text-sm text-neutral-400 tracking-wide">
                By{' '}
                <span className="text-neutral-200 font-medium">
                  {artwork.profiles?.full_name || 'Independent Artist'}
                </span>
              </p>
            </div>

            {/* Price */}
            <div className="pt-4 border-t border-neutral-800">
              <p className="text-xs uppercase tracking-widest text-neutral-500 mb-1">
                Acquisition Value
              </p>
              <p className="text-2xl font-semibold text-amber-400 tracking-tight">
                {formattedPrice}
              </p>
            </div>

            {/* Technical Specifications */}
            <div className="grid grid-cols-2 gap-4 py-5 border-y border-neutral-800 text-sm">
              {artwork.medium && (
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-neutral-500">
                    Medium
                  </p>
                  <p className="text-neutral-200 mt-1">{artwork.medium}</p>
                </div>
              )}
              {artwork.dimensions && (
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-neutral-500">
                    Dimensions
                  </p>
                  <p className="text-neutral-200 mt-1">{artwork.dimensions}</p>
                </div>
              )}
              {artwork.year && (
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-neutral-500">
                    Year
                  </p>
                  <p className="text-neutral-200 mt-1">{artwork.year}</p>
                </div>
              )}
              {artwork.profiles?.location && (
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-neutral-500">
                    Origin
                  </p>
                  <p className="text-neutral-200 mt-1">
                    {artwork.profiles.location}
                  </p>
                </div>
              )}
            </div>

            {/* Artwork Description / Artist Note */}
            {artwork.description && (
              <div>
                <p className="text-[11px] uppercase tracking-widest text-neutral-500 mb-2">
                  Curatorial Note
                </p>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  {artwork.description}
                </p>
              </div>
            )}

            {/* Primary Call to Action */}
            <div className="pt-4 flex flex-col gap-3">
              <Link
                href={`/login?inquire=${artwork.id}`}
                className="w-full text-center bg-amber-400 hover:bg-amber-300 text-neutral-950 font-semibold py-3.5 px-6 rounded text-xs tracking-widest uppercase transition-colors"
              >
                Inquire to Acquire
              </Link>
              <p className="text-[11px] text-center text-neutral-500">
                Includes Digital Certificate of Authenticity &amp; Direct Artist Handoff
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}