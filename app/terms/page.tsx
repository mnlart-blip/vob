export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#090807] text-amber-50/90 px-6 py-20 selection:bg-amber-500 selection:text-neutral-950">
      <div className="mx-auto max-w-3xl space-y-12">
        {/* Header */}
        <div className="border-b border-white/10 pb-8 text-center space-y-3">
          <h1 className="text-3xl sm:text-4xl font-light tracking-[0.2em] uppercase text-amber-100">
            vob.
          </h1>
          <p className="text-xs tracking-[0.15em] uppercase text-amber-400/80 font-medium">
            Value of Brush — Terms of Service & Policies
          </p>
          <div className="pt-2 text-xs text-neutral-400">
            Effective Date: November 21, 2026 • Jurisdiction: People's Democratic Republic of Algeria
          </div>
        </div>

        {/* Content Section */}
        <div className="space-y-8 text-sm sm:text-base leading-relaxed text-neutral-300">
          <section className="space-y-3">
            <h2 className="text-lg font-medium text-amber-100 border-l-2 border-amber-500 pl-3">
              1. Acceptance of Terms
            </h2>
            <p className="text-justify">
              By accessing or using <strong className="text-white">vob.</strong> (Value of Brush), you agree to be bound by these Terms of Service. If you do not agree to these terms, please refrain from using the platform. vob. operates as a curated fine arts marketplace and professional opportunity hub based in Algiers, Algeria.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-amber-100 border-l-2 border-amber-500 pl-3">
              2. Curated Art Categories & Artistic Integrity
            </h2>
            <p className="text-justify">
              To preserve the highest standards of fine art and cultural heritage, vob. strictly curates and permits listings across three designated disciplines:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-neutral-300">
              <li><strong className="text-amber-100">Painting:</strong> Original canvas works, portraits, and fine art compositions.</li>
              <li><strong className="text-amber-100">Calligraphy:</strong> Classical and contemporary script works rooted in Maghrebi, Thuluth, Diwani, and traditional Arabic calligraphic artistry.</li>
              <li><strong className="text-amber-100">Ornamentation:</strong> Traditional Algerian geometric illumination, Andalusian motifs, zellij-inspired patterns, and intricate architectural ornamentation.</li>
            </ul>
            <p className="text-justify pt-1">
              Photography, mass-produced digital prints, and unrelated commercial media are strictly excluded from marketplace listings. Submissions failing to meet these curation criteria will be declined or removed.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-amber-100 border-l-2 border-amber-500 pl-3">
              3. Artist Listings & Authenticity
            </h2>
            <p className="text-justify">
              Artists and contributors warrant that all published works are original creations. Misrepresentation of medium, technique, authorship, or condition is strictly prohibited. Base pricing is maintained in Algerian Dinars (DZD).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-amber-100 border-l-2 border-amber-500 pl-3">
              4. Currency Selection & Display
            </h2>
            <p className="text-justify">
              Collectors and buyers may select their preferred display currency for marketplace browsing, while base financial records and frameworks remain anchored in Algerian Dinars (DZD) alongside supported international conversions.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-amber-100 border-l-2 border-amber-500 pl-3">
              5. Platform Fees (Opportunities & Sales)
            </h2>
            <p className="text-justify">
              All sales, commissions, and professional opportunities facilitated through vob. are subject to a standard <strong className="text-amber-100">9% platform opportunity and service fee</strong> to sustain marketplace infrastructure, AI advisory curation, and creator visibility.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-amber-100 border-l-2 border-amber-500 pl-3">
              6. Payment Methods & Cash on Delivery / Direct Handover
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-neutral-300">
              <li><strong className="text-amber-100">Digital Settlement:</strong> Secure payments via valid credit or debit cards through integrated digital channels.</li>
              <li><strong className="text-amber-100">Cash on Delivery / Direct Handover:</strong> Direct cash settlement on the day of sale, payable directly to the artist or seller upon physical inspection and handover of the artwork. Both parties must confirm fulfillment via their platform dashboard.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-amber-100 border-l-2 border-amber-500 pl-3">
              7. Non-Circumvention & Fee Protection
            </h2>
            <blockquote className="border-l-2 border-amber-500 bg-neutral-900/60 p-4 italic text-amber-200/90">
              &ldquo;To protect the economic vitality of our artist community and platform operations, users and artists who connect through vob. agree not to bypass the platform to complete private off-platform transactions solely to evade the 9% platform fee.&rdquo;
            </blockquote>
            <p className="text-justify">
              Circumvention undermines the infrastructure supporting Algerian fine arts. Accounts engaging in systematic fee avoidance are subject to immediate suspension and loss of verified status.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-amber-100 border-l-2 border-amber-500 pl-3">
              8. Intellectual Property
            </h2>
            <p className="text-justify">
              All platform architecture, source code, visual branding, layout designs, and editorial curation remain the exclusive intellectual property of vob. (Value of Brush). Artworks displayed remain the copyright of their respective creators.
            </p>
          </section>
        </div>

        {/* Footer */}
        <div className="border-t border-white/10 pt-8 text-center text-xs text-neutral-500 tracking-wider">
          &copy; 2026 vob. Value of Brush. All rights reserved.
        </div>
      </div>
    </main>
  );
}