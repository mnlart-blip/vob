'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/components/supabase';
import Navbar from '@/components/Navbar';

export default function PartnerStudio() {
  const [userProfile, setUserProfile] = useState<any>(null);
  const [collections, setCollections] = useState<any[]>([]);
  const [auctionEvents, setAuctionEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState<'artworks' | 'collections' | 'auctions'>('artworks');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Artwork Form State
  const [artTitle, setArtTitle] = useState('');
  const [artistName, setArtistName] = useState('');
  const [category, setCategory] = useState<'Painting' | 'Calligraphy' | 'Ornamentation'>('Painting');
  const [price, setPrice] = useState('');
  const [currency, setCurrency] = useState('DZD');
  const [dimensions, setDimensions] = useState('');
  const [mediumMaterials, setMediumMaterials] = useState('');
  const [yearCreated, setYearCreated] = useState('2026');
  const [imageUrl, setImageUrl] = useState('');
  const [provenanceNotes, setProvenanceNotes] = useState('');
  const [selectedCollectionId, setSelectedCollectionId] = useState('');
  const [selectedAuctionId, setSelectedAuctionId] = useState('');
  const [lotNumber, setLotNumber] = useState('');
  const [isOriginalDeclared, setIsOriginalDeclared] = useState(false);

  // Gallery Collection Form State
  const [colTitle, setColTitle] = useState('');
  const [colStatement, setColStatement] = useState('');
  const [colStart, setColStart] = useState('');
  const [colEnd, setColEnd] = useState('');

  // Auction Event Form State
  const [aucTitle, setAucTitle] = useState('');
  const [aucType, setAucType] = useState<'open' | 'signature'>('signature');
  const [aucDate, setAucDate] = useState('');
  const [aucVenue, setAucVenue] = useState('');
  const [aucDesc, setAucDesc] = useState('');

  useEffect(() => {
    async function loadStudioData() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        window.location.href = '/login';
        return;
      }

      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      setUserProfile(profile);

      if (profile?.account_role === 'gallery') {
        const { data: cols } = await supabase
          .from('collections')
          .select('*')
          .eq('gallery_id', user.id)
          .order('created_at', { ascending: false });
        if (cols) setCollections(cols);
      }

      if (profile?.account_role === 'auction_house') {
        const { data: aucs } = await supabase
          .from('auction_events')
          .select('*')
          .eq('auction_house_id', user.id)
          .order('auction_date', { ascending: true });
        if (aucs) setAuctionEvents(aucs);
      }

      setLoading(false);
    }
    loadStudioData();
  }, []);

  async function handlePublishArtwork(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);

    if (!isOriginalDeclared) {
      setFeedback({
        type: 'error',
        text: 'You must confirm that this work is an original hand-executed artwork (no prints, photography, AI, or stolen works).',
      });
      return;
    }

    setSubmitting(true);
    const isInstitution =
      (userProfile?.account_role === 'gallery' || userProfile?.account_role === 'auction_house') &&
      userProfile?.is_verified_institution;

    const trustBadge =
      userProfile?.account_role === 'gallery'
        ? 'gallery_backed'
        : userProfile?.account_role === 'auction_house'
        ? 'auction_house_lot'
        : 'vob_verified';

    const { error } = await supabase.from('artworks').insert({
      owner_id: userProfile.id,
      title: artTitle,
      artist_name: artistName || userProfile.full_name,
      category,
      price: Number(price),
      currency,
      dimensions,
      medium_materials: mediumMaterials,
      year_created: Number(yearCreated) || null,
      image_url: imageUrl || null,
      provenance_notes: provenanceNotes || null,
      collection_id: selectedCollectionId || null,
      auction_event_id: selectedAuctionId || null,
      lot_number: lotNumber || null,
      verification_status: isInstitution ? 'verified' : 'pending_review',
      trust_badge: trustBadge,
      is_original_declaration: true,
      status: selectedAuctionId ? 'in_auction' : 'available',
    });

    setSubmitting(false);

    if (error) {
      setFeedback({ type: 'error', text: error.message });
    } else {
      setFeedback({
        type: 'success',
        text: isInstitution
          ? 'Artwork published immediately under your verified institutional seal.'
          : 'Artwork submitted to the vob. curatorial review queue.',
      });
      setArtTitle('');
      setPrice('');
      setDimensions('');
      setMediumMaterials('');
      setImageUrl('');
      setProvenanceNotes('');
      setLotNumber('');
      setIsOriginalDeclared(false);
    }
  }

  async function handleCreateCollection(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);
    setSubmitting(true);

    const { data, error } = await supabase
      .from('collections')
      .insert({
        gallery_id: userProfile.id,
        title: colTitle,
        curatorial_statement: colStatement,
        start_date: colStart || null,
        end_date: colEnd || null,
        is_published: true,
      })
      .select()
      .single();

    setSubmitting(false);

    if (error) {
      setFeedback({ type: 'error', text: error.message });
    } else {
      setCollections([data, ...collections]);
      setColTitle('');
      setColStatement('');
      setColStart('');
      setColEnd('');
      setFeedback({ type: 'success', text: 'Gallery collection published to vob. Institutions.' });
    }
  }

  async function handleCreateAuctionEvent(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);
    setSubmitting(true);

    const { data, error } = await supabase
      .from('auction_events')
      .insert({
        auction_house_id: userProfile.id,
        title: aucTitle,
        auction_type: aucType,
        auction_date: new Date(aucDate).toISOString(),
        venue_location: aucVenue,
        description: aucDesc,
        status: 'upcoming',
      })
      .select()
      .single();

    setSubmitting(false);

    if (error) {
      setFeedback({ type: 'error', text: error.message });
    } else {
      setAuctionEvents([...auctionEvents, data]);
      setAucTitle('');
      setAucDate('');
      setAucVenue('');
      setAucDesc('');
      setFeedback({ type: 'success', text: 'Auction event date published to vob. Institutions.' });
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#090807] text-neutral-400 flex items-center justify-center font-mono text-xs">
        Loading Partner Studio...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090807] text-amber-50/90">
      <Navbar />

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="border-b border-amber-950/40 pb-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-amber-500">
              {userProfile?.account_role} Studio Dashboard
            </span>
            <h1 className="text-3xl font-serif text-white tracking-tight mt-1">
              {userProfile?.institution_name || userProfile?.full_name}
            </h1>
          </div>

          <div className="flex items-center space-x-3 text-xs font-mono">
            <span
              className={`px-3 py-1 rounded ${
                userProfile?.is_verified_institution
                  ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                  : 'bg-amber-950 text-amber-400 border border-amber-800'
              }`}
            >
              {userProfile?.is_verified_institution ? 'Verified Institution' : 'Standard / Pending Verification'}
            </span>
            <span className="bg-neutral-900 border border-neutral-800 text-neutral-300 px-3 py-1 rounded">
              9% Fee Framework
            </span>
          </div>
        </div>

        {/* Feedback Banner */}
        {feedback && (
          <div
            className={`p-4 rounded mb-6 text-xs border ${
              feedback.type === 'success'
                ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300'
                : 'bg-red-950/40 border-red-800 text-red-300'
            }`}
          >
            {feedback.text}
          </div>
        )}

        {/* Studio Navigation Tabs */}
        <div className="flex border-b border-neutral-800 mb-8 space-x-8 text-xs font-mono uppercase tracking-wider">
          <button
            onClick={() => setActiveTab('artworks')}
            className={`pb-3 border-b-2 transition-colors ${
              activeTab === 'artworks'
                ? 'border-amber-400 text-amber-400 font-semibold'
                : 'border-transparent text-neutral-400 hover:text-white'
            }`}
          >
            Publish Artwork / Lot
          </button>
          {userProfile?.account_role === 'gallery' && (
            <button
              onClick={() => setActiveTab('collections')}
              className={`pb-3 border-b-2 transition-colors ${
                activeTab === 'collections'
                  ? 'border-amber-400 text-amber-400 font-semibold'
                  : 'border-transparent text-neutral-400 hover:text-white'
              }`}
            >
              Gallery Collections ({collections.length})
            </button>
          )}
          {userProfile?.account_role === 'auction_house' && (
            <button
              onClick={() => setActiveTab('auctions')}
              className={`pb-3 border-b-2 transition-colors ${
                activeTab === 'auctions'
                  ? 'border-amber-400 text-amber-400 font-semibold'
                  : 'border-transparent text-neutral-400 hover:text-white'
              }`}
            >
              Auction Dates & Events ({auctionEvents.length})
            </button>
          )}
        </div>

        {/* TAB 1: PUBLISH ARTWORK */}
        {activeTab === 'artworks' && (
          <form onSubmit={handlePublishArtwork} className="border border-neutral-800 bg-neutral-900/40 p-6 md:p-8 rounded space-y-6">
            <div>
              <h2 className="text-xl font-serif text-white">Catalog Original Artwork</h2>
              <p className="text-xs text-neutral-400 mt-1">
                Strictly restricted to <strong className="text-amber-300">Painting, Calligraphy, and Ornamentation</strong>. Prints, photography, AI, and stolen works are prohibited.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-mono text-neutral-400 mb-1.5">Artwork Title *</label>
                <input
                  required
                  value={artTitle}
                  onChange={(e) => setArtTitle(e.target.value)}
                  placeholder="e.g. Casbah Shadows in Ochre"
                  className="w-full bg-neutral-950 border border-neutral-800 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-400 mb-1.5">Artist Full Name *</label>
                <input
                  required
                  value={artistName}
                  onChange={(e) => setArtistName(e.target.value)}
                  placeholder="Artist Name"
                  className="w-full bg-neutral-950 border border-neutral-800 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-400 mb-1.5">Medium Category *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
                >
                  <option value="Painting">Painting</option>
                  <option value="Calligraphy">Calligraphy</option>
                  <option value="Ornamentation">Ornamentation</option>
                </select>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <label className="block text-xs font-mono text-neutral-400 mb-1.5">Price / Starting Estimate *</label>
                  <input
                    required
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="150000"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-neutral-400 mb-1.5">Currency</label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded px-3 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
                  >
                    <option value="DZD">DZD</option>
                    <option value="EUR">EUR</option>
                    <option value="USD">USD</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-400 mb-1.5">Dimensions *</label>
                <input
                  required
                  value={dimensions}
                  onChange={(e) => setDimensions(e.target.value)}
                  placeholder="e.g. 50 x 50 cm"
                  className="w-full bg-neutral-950 border border-neutral-800 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-400 mb-1.5">Materials & Support *</label>
                <input
                  required
                  value={mediumMaterials}
                  onChange={(e) => setMediumMaterials(e.target.value)}
                  placeholder="e.g. Acrylic on linen canvas"
                  className="w-full bg-neutral-950 border border-neutral-800 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-400 mb-1.5">Year Created</label>
                <input
                  type="number"
                  value={yearCreated}
                  onChange={(e) => setYearCreated(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-400 mb-1.5">Artwork Image URL</label>
                <input
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full bg-neutral-950 border border-neutral-800 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
                />
              </div>

              {userProfile?.account_role === 'gallery' && collections.length > 0 && (
                <div className="md:col-span-2">
                  <label className="block text-xs font-mono text-neutral-400 mb-1.5">Assign to Gallery Collection (Optional)</label>
                  <select
                    value={selectedCollectionId}
                    onChange={(e) => setSelectedCollectionId(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
                  >
                    <option value="">-- Standalone Gallery Listing --</option>
                    {collections.map((c) => (
                      <option key={c.id} value={c.id}>{c.title}</option>
                    ))}
                  </select>
                </div>
              )}

              {userProfile?.account_role === 'auction_house' && auctionEvents.length > 0 && (
                <>
                  <div>
                    <label className="block text-xs font-mono text-neutral-400 mb-1.5">Assign to Auction Event</label>
                    <select
                      value={selectedAuctionId}
                      onChange={(e) => setSelectedAuctionId(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
                    >
                      <option value="">-- Select Auction Event --</option>
                      {auctionEvents.map((a) => (
                        <option key={a.id} value={a.id}>{a.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-neutral-400 mb-1.5">Lot Number</label>
                    <input
                      value={lotNumber}
                      onChange={(e) => setLotNumber(e.target.value)}
                      placeholder="e.g. LOT 04"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
                    />
                  </div>
                </>
              )}

              <div className="md:col-span-2">
                <label className="block text-xs font-mono text-neutral-400 mb-1.5">Provenance & Authenticity Notes</label>
                <textarea
                  rows={3}
                  value={provenanceNotes}
                  onChange={(e) => setProvenanceNotes(e.target.value)}
                  placeholder="Document studio origin, exhibition history, signature placement, or COA details..."
                  className="w-full bg-neutral-950 border border-neutral-800 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
                />
              </div>
            </div>

            <label className="flex items-start space-x-3 text-xs text-neutral-300 bg-neutral-950/70 p-4 rounded border border-neutral-800 cursor-pointer">
              <input
                type="checkbox"
                checked={isOriginalDeclared}
                onChange={(e) => setIsOriginalDeclared(e.target.checked)}
                className="mt-0.5 accent-amber-400"
              />
              <span>
                I certify under vob. Terms of Service that this piece is an authentic, hand-executed work of Painting, Calligraphy, or Ornamentation—not a print, photograph, AI generation, or plagiarized work—and I accept the <strong>9% platform opportunity fee</strong> on resulting transactions.
              </span>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="bg-amber-400 hover:bg-amber-300 text-neutral-950 font-semibold text-xs uppercase tracking-wider px-6 py-3 rounded transition-colors disabled:opacity-50"
            >
              {submitting ? 'Publishing...' : 'Publish Work to vob.'}
            </button>
          </form>
        )}

        {/* TAB 2: GALLERY COLLECTIONS */}
        {activeTab === 'collections' && userProfile?.account_role === 'gallery' && (
          <form onSubmit={handleCreateCollection} className="border border-neutral-800 bg-neutral-900/40 p-6 md:p-8 rounded space-y-5">
            <h2 className="text-xl font-serif text-white">Create Gallery Exhibition / Collection</h2>
            <div>
              <label className="block text-xs font-mono text-neutral-400 mb-1.5">Collection Title *</label>
              <input
                required
                value={colTitle}
                onChange={(e) => setColTitle(e.target.value)}
                placeholder="e.g. Echoes of the Maghreb — Winter Salon"
                className="w-full bg-neutral-950 border border-neutral-800 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-neutral-400 mb-1.5">Curatorial Statement</label>
              <textarea
                rows={3}
                value={colStatement}
                onChange={(e) => setColStatement(e.target.value)}
                placeholder="Describe the theme, artists, and cultural context..."
                className="w-full bg-neutral-950 border border-neutral-800 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-neutral-400 mb-1.5">Opening Date</label>
                <input
                  type="date"
                  value={colStart}
                  onChange={(e) => setColStart(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-neutral-400 mb-1.5">Closing Date</label>
                <input
                  type="date"
                  value={colEnd}
                  onChange={(e) => setColEnd(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="bg-amber-400 hover:bg-amber-300 text-neutral-950 font-semibold text-xs uppercase tracking-wider px-6 py-3 rounded transition-colors"
            >
              {submitting ? 'Saving...' : 'Publish Collection'}
            </button>
          </form>
        )}

        {/* TAB 3: AUCTION HOUSE EVENTS */}
        {activeTab === 'auctions' && userProfile?.account_role === 'auction_house' && (
          <form onSubmit={handleCreateAuctionEvent} className="border border-neutral-800 bg-neutral-900/40 p-6 md:p-8 rounded space-y-5">
            <h2 className="text-xl font-serif text-white">Schedule Auction Sale Date</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-neutral-400 mb-1.5">Auction Event Title *</label>
                <input
                  required
                  value={aucTitle}
                  onChange={(e) => setAucTitle(e.target.value)}
                  placeholder="e.g. Modern & Heritage Masters Evening Sale"
                  className="w-full bg-neutral-950 border border-neutral-800 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-neutral-400 mb-1.5">Auction Tier *</label>
                <select
                  value={aucType}
                  onChange={(e) => setAucType(e.target.value as any)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
                >
                  <option value="signature">Signature Curated Auction</option>
                  <option value="open">Open Fine Art Auction</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-mono text-neutral-400 mb-1.5">Sale Date & Time *</label>
                <input
                  required
                  type="datetime-local"
                  value={aucDate}
                  onChange={(e) => setAucDate(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-neutral-400 mb-1.5">Venue / Saleroom Location *</label>
                <input
                  required
                  value={aucVenue}
                  onChange={(e) => setAucVenue(e.target.value)}
                  placeholder="e.g. Palais de la Culture, Algiers / Hybrid Online"
                  className="w-full bg-neutral-950 border border-neutral-800 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-mono text-neutral-400 mb-1.5">Sale Overview & Preview Hours</label>
              <textarea
                rows={3}
                value={aucDesc}
                onChange={(e) => setAucDesc(e.target.value)}
                placeholder="Include public viewing dates, bidder deposit requirements, and curatorial highlights..."
                className="w-full bg-neutral-950 border border-neutral-800 rounded px-3.5 py-2.5 text-sm text-white focus:border-amber-400 outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="bg-amber-400 hover:bg-amber-300 text-neutral-950 font-semibold text-xs uppercase tracking-wider px-6 py-3 rounded transition-colors"
            >
              {submitting ? 'Scheduling...' : 'Publish Auction Date'}
            </button>
          </form>
        )}
      </main>
    </div>
  );
}