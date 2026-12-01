'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import {
  Building2,
  MapPin,
  Calendar,
  Briefcase,
  Search,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  Clock,
  Coins
} from 'lucide-react';

interface Opportunity {
  id: string;
  title: string;
  companyName: string;
  companyType: string;
  location: string;
  category: 'Exhibition' | 'Interior Decor' | 'Sponsorship' | 'Commission' | 'Residency';
  budgetDZD: string;
  deadline: string;
  description: string;
  requirements: string[];
  featured?: boolean;
}

// Sample initial curated opportunities
const INITIAL_OPPORTUNITIES: Opportunity[] = [
  {
    id: '1',
    title: 'Luxury Hotel Lobby Artwork Curation & Commission',
    companyName: 'Grand Hyatt Algiers',
    companyType: 'Hotel / Hospitality',
    location: 'Algiers, Algeria',
    category: 'Interior Decor',
    budgetDZD: '1,200,000 DZD',
    deadline: 'Dec 15, 2026',
    description: 'Seeking large-scale modern acrylic and chiaroscuro canvas artworks to complement our newly redesigned executive lounge and main entrance.',
    requirements: ['Minimum 3 canvas portfolio pieces', 'Large format canvas capability (100x120cm+)', 'Base in Algeria'],
    featured: true,
  },
  {
    id: '2',
    title: 'Contemporary Algerian Portraiture Solo Exhibition Call',
    companyName: 'Galerie El-Bahi',
    companyType: 'Art Gallery',
    location: 'Oran, Algeria',
    category: 'Exhibition',
    budgetDZD: 'Revenue Share + Honorarium',
    deadline: 'Jan 10, 2027',
    description: 'Open submission for emerging and established visual artists specializing in figurative, realism, and modern portraiture for a 3-week gallery showcase.',
    requirements: ['5-8 completed original artworks', 'High-res digital portfolio'],
    featured: true,
  },
  {
    id: '3',
    title: 'Visual Brand Storytelling & Creative Mural Collaboration',
    companyName: 'Nomad Coffee Roasters',
    companyType: 'Restaurant / Café',
    location: 'Constantine, Algeria',
    category: 'Commission',
    budgetDZD: '450,000 DZD',
    deadline: 'Dec 01, 2026',
    description: 'Looking for a visual artist to design an indoor ambient mural reflecting traditional craftsmanship blended with contemporary Algerian aesthetics.',
    requirements: ['Mural/wall art experience', 'Concept sketch presentation'],
    featured: false,
  },
  {
    id: '4',
    title: 'Annual Visual Arts Project Grant & Sponsorship 2027',
    companyName: 'Maghreb Tech Ventures',
    companyType: 'Corporate Sponsor',
    location: 'Remote / Algiers',
    category: 'Sponsorship',
    budgetDZD: '800,000 DZD',
    deadline: 'Jan 30, 2027',
    description: 'Sponsorship grant targeting independent artists working on long-term creative projects, series development, or solo catalog production.',
    requirements: ['Detailed project proposal', 'Cost estimate breakdown', 'Artist statement'],
    featured: false,
  },
];

export default function OpportunitiesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedOpportunity, setSelectedOpportunity] = useState<Opportunity | null>(null);

  const categories = ['All', 'Interior Decor', 'Exhibition', 'Commission', 'Sponsorship', 'Residency'];

  const filteredOpportunities = INITIAL_OPPORTUNITIES.filter((opp) => {
    const matchesSearch =
      opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      opp.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      opp.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || opp.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-[#090807] text-amber-50/90 p-6 pt-32 selection:bg-amber-500 selection:text-black">
      <Navbar />

      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header Banner */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-amber-500/15 pb-8 gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Network & Placement Hub</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extralight tracking-tight text-white">
              Corporate & Cultural Opportunities<span className="text-amber-500">.</span>
            </h1>
            <p className="text-xs md:text-sm text-neutral-400 font-light max-w-2xl">
              Connect directly with verified hotels, interior architecture studios, galleries, and corporate sponsors for high-value artwork placements and commissions.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-neutral-900/60 border border-amber-500/15 p-2 rounded-xl text-xs">
            <Briefcase className="w-4 h-4 text-amber-400 ml-2" />
            <span className="text-neutral-300 font-light">
              <strong className="text-white font-medium">{INITIAL_OPPORTUNITIES.length}</strong> Active Calls Open
            </span>
          </div>
        </div>

        {/* Filters & Search Bar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-light tracking-wide transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-amber-500 text-black font-medium shadow-lg shadow-amber-500/10'
                    : 'bg-neutral-900/40 border border-amber-500/15 text-neutral-400 hover:text-white hover:border-amber-500/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search commissions, hotels, galleries..."
              className="w-full pl-11 pr-4 py-2.5 bg-neutral-900/80 border border-amber-500/15 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500/50"
            />
          </div>
        </div>

        {/* Opportunities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredOpportunities.map((opp) => (
            <div
              key={opp.id}
              className={`group relative bg-neutral-900/40 border rounded-2xl p-6 backdrop-blur-md transition-all duration-300 hover:border-amber-500/40 flex flex-col justify-between space-y-6 ${
                opp.featured ? 'border-amber-500/30' : 'border-amber-500/15'
              }`}
            >
              {opp.featured && (
                <div className="absolute -top-3 right-6 bg-amber-500 text-black text-[10px] font-semibold uppercase tracking-widest px-3 py-0.5 rounded-full shadow-md">
                  Featured Call
                </div>
              )}

              <div className="space-y-4">
                {/* Entity Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-amber-400/90 font-medium">
                    <Building2 className="w-4 h-4 text-amber-400" />
                    <span>{opp.companyName}</span>
                    <span className="text-neutral-600">•</span>
                    <span className="text-neutral-400 font-light">{opp.companyType}</span>
                  </div>
                  <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-neutral-800 border border-neutral-700 text-neutral-300">
                    {opp.category}
                  </span>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-xl font-light text-white group-hover:text-amber-400 transition-colors">
                    {opp.title}
                  </h3>
                  <p className="text-xs text-neutral-400 font-light mt-2 line-clamp-2 leading-relaxed">
                    {opp.description}
                  </p>
                </div>

                {/* Key Metadata Grid */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-neutral-800 text-[11px] text-neutral-400">
                  <div className="flex items-center gap-1.5">
                    <Coins className="w-3.5 h-3.5 text-amber-400" />
                    <span className="truncate text-white font-medium">{opp.budgetDZD}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    <span className="truncate">{opp.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span className="truncate">{opp.deadline}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-neutral-800/80">
                <button
                  onClick={() => setSelectedOpportunity(opp)}
                  className="text-xs text-neutral-400 hover:text-white transition-colors underline underline-offset-4"
                >
                  View Details & Requirements
                </button>
                <button
                  onClick={() => setSelectedOpportunity(opp)}
                  className="py-2 px-4 rounded-xl bg-amber-500 text-black text-xs font-medium tracking-wider uppercase hover:bg-amber-400 transition-all flex items-center gap-1.5"
                >
                  <span>Apply Now</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredOpportunities.length === 0 && (
          <div className="text-center py-20 bg-neutral-900/20 border border-neutral-800 rounded-2xl">
            <p className="text-sm text-neutral-400 font-light">No open opportunities found matching your filters.</p>
          </div>
        )}
      </div>

      {/* Opportunity Detail Modal */}
      {selectedOpportunity && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-amber-500/20 rounded-2xl max-w-2xl w-full p-8 relative space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs text-amber-400 uppercase tracking-widest font-medium">
                  {selectedOpportunity.category} Opportunity
                </span>
                <h2 className="text-2xl font-light text-white mt-1">{selectedOpportunity.title}</h2>
                <p className="text-xs text-neutral-400 mt-1">Posted by {selectedOpportunity.companyName} • {selectedOpportunity.location}</p>
              </div>
              <button
                onClick={() => setSelectedOpportunity(null)}
                className="text-neutral-500 hover:text-white text-lg"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 border-t border-b border-neutral-800 py-4 text-xs text-neutral-300 leading-relaxed">
              <div>
                <h4 className="text-amber-400 uppercase text-[10px] tracking-widest mb-1 font-medium">Overview</h4>
                <p>{selectedOpportunity.description}</p>
              </div>

              <div>
                <h4 className="text-amber-400 uppercase text-[10px] tracking-widest mb-2 font-medium">Requirements & Qualifications</h4>
                <ul className="space-y-1.5">
                  {selectedOpportunity.requirements.map((req, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4 bg-neutral-950 p-4 rounded-xl border border-neutral-800">
                <div>
                  <span className="text-[10px] uppercase text-neutral-500 block">Est. Budget / Value</span>
                  <span className="text-sm font-medium text-amber-400">{selectedOpportunity.budgetDZD}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-neutral-500 block">Application Deadline</span>
                  <span className="text-sm font-medium text-white">{selectedOpportunity.deadline}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setSelectedOpportunity(null)}
                className="px-5 py-2.5 rounded-xl border border-neutral-700 text-xs text-neutral-400 hover:text-white"
              >
                Close
              </button>
              <button
                onClick={() => {
                  alert('Application submitted using your VOB verified profile!');
                  setSelectedOpportunity(null);
                }}
                className="px-6 py-2.5 rounded-xl bg-amber-500 text-black text-xs font-medium uppercase tracking-wider hover:bg-amber-400 transition-all flex items-center gap-2"
              >
                <span>Submit VOB Profile Application</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}