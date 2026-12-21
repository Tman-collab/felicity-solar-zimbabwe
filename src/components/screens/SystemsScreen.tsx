import React from 'react';
import { TabType } from '../../types/solar';
import { SHOWROOM_CONTACT, CLIENT_REVIEWS, CALCULATOR_TIERS } from '../../data/solarData';

interface SystemsScreenProps {
  setActiveTab: (tab: TabType) => void;
  onOpenQuoteModal: (context?: string) => void;
  selectedTierIdx: number;
  setSelectedTierIdx: (idx: number) => void;
}

export const SystemsScreen: React.FC<SystemsScreenProps> = ({
  setActiveTab,
  onOpenQuoteModal,
  selectedTierIdx,
  setSelectedTierIdx,
}) => {
  const currentTier = CALCULATOR_TIERS[selectedTierIdx] || CALCULATOR_TIERS[1];

  const CORE_SERVICES = [
    {
      index: '01',
      title: 'Residential Solar Backup Systems',
      category: 'Home Electrification',
      tagline: '18+ Hour Load-Shedding Immunity',
      description:
        'Keep your household operating smoothly through extended grid outages. Powers high-priority circuits including refrigeration, borehole pump, Wi-Fi, entertainment, and perimeter security without delay or generator noise.',
      specs: [
        { label: 'Hybrid Inverter', value: '5kVA 48V Pure Sine Wave' },
        { label: 'Lithium Storage', value: '5.12kWh Felicity LiFePO4 (6,000+ Cycles)' },
        { label: 'Solar PV Array', value: '6× 550W Monocrystalline Half-Cell' },
      ],
      whatsappTopic: 'Residential Solar Backup Systems',
      secondaryAction: 'packages' as TabType,
      secondaryLabel: 'View Packages',
    },
    {
      index: '02',
      title: 'Commercial & Industrial Three-Phase',
      category: 'Enterprise Continuity',
      tagline: 'Diesel Disruption Replacement',
      description:
        'Eliminate exorbitant diesel generator operating costs and safeguard sensitive business equipment. Three-phase scalable architectures with smart grid-tie, heavy motor starting capabilities, and remote cloud telemetry.',
      specs: [
        { label: 'Inverter Capacity', value: '10kVA - 50kVA High-Voltage Three-Phase' },
        { label: 'Storage Bank', value: 'Scalable Rack-Mounted LiFePO4 Modules' },
        { label: 'Rooftop Array', value: 'Commercial Ballasted or Sheet-Metal PV' },
      ],
      whatsappTopic: 'Commercial & Industrial Solar Solutions',
      secondaryAction: 'quote',
      secondaryLabel: 'Request Audit',
    },
    {
      index: '03',
      title: 'LiFePO4 Lithium Battery Upgrades',
      category: 'Storage Modernization',
      tagline: 'Lead-Acid & Gel Replacements',
      description:
        'Replace failing, swollen, or short-lived lead-acid and gel batteries with genuine Felicity Lithium Iron Phosphate technology. Delivers 90% usable depth of discharge and intelligent BMS communications.',
      specs: [
        { label: 'Form Factor', value: 'Wall-Mount LPBA or Floor-Standing LPBF' },
        { label: 'Cycle Durability', value: '6,000 Cycles @ 80% DOD (10+ Yr Life)' },
        { label: 'Compatibility', value: 'Felicity, Sunsynk, Deye, Growatt, Victron' },
      ],
      whatsappTopic: 'Lithium Battery Storage Upgrades',
      secondaryAction: 'packages' as TabType,
      secondaryLabel: 'Compare Batteries',
    },
    {
      index: '04',
      title: 'Solar Borehole Pumping & Irrigation',
      category: 'Water Security',
      tagline: 'Direct-Drive Submersible Systems',
      description:
        'Guaranteed water delivery for Harare suburban homes, gated clusters, and peri-urban agricultural operations. Directly powers submersible borehole pumps from daylight without drawing on battery reserves.',
      specs: [
        { label: 'Motor Range', value: '1.0HP to 7.5HP Single & Three-Phase' },
        { label: 'Pump Controller', value: 'MPPT Solar Variable Frequency Drive (VFD)' },
        { label: 'Operation Mode', value: 'Automatic Day-Run with Dry-Run Protection' },
      ],
      whatsappTopic: 'Solar Borehole Pumping Solutions',
      secondaryAction: 'quote',
      secondaryLabel: 'Borehole Sizing',
    },
  ];

  return (
    <div className="flex flex-col w-full bg-surface text-on-surface">
      {/* ──────────────────────────────────────────────────────────
          SECTION 1: HERO SECTION (Balanced 2-Column Split + Full-Width Architectural Trust Band)
          ────────────────────────────────────────────────────────── */}
      <section className="w-full px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8 pb-8 max-w-7xl mx-auto space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Benefit-driven copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center gap-5">
            {/* Showroom Hub Indicator: Clean editorial title-case kicker without decorative dot */}
            <div className="flex items-center gap-2 text-xs font-semibold text-secondary">
              <span>Eastlea Showroom & Technical Hub</span>
              <span className="text-outline-variant" aria-hidden="true">·</span>
              <span className="text-primary font-bold">45 Glenara Ave S, Harare</span>
            </div>

            {/* Bold Benefit-Driven H1 & 2-sentence value subhead */}
            <div className="flex flex-col gap-3.5">
              <h1 className="font-display-hero text-on-surface text-balance">
                Reliable Solar Power for Your Home & Business — Beat the Cuts for Good.
              </h1>
              <p className="font-body-lg text-text-muted leading-relaxed max-w-[62ch] text-pretty">
                Tired of unexpected load shedding and soaring generator fuel bills? Felicity Solar Zimbabwe delivers premium hybrid inverters, Tier-1 lithium storage, and professional turnkey installations backed by comprehensive local warranties and genuine technical support in Eastlea.
              </p>
            </div>

            {/* Primary 1-tap WhatsApp Quote button & Secondary link to recent projects */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                aria-label="Request WhatsApp Quote"
                className="min-h-[48px] px-6 py-3 bg-whatsapp-green hover:opacity-95 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp-green text-surface-white font-bold text-[15px] rounded-xl flex items-center justify-center gap-2 shadow-solar-sm transition-all whitespace-nowrap"
                href={`https://wa.me/${SHOWROOM_CONTACT.econetClean}?text=${encodeURIComponent('Hi Felicity Solar Zimbabwe, I would like a quote for my property')}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="material-symbols-outlined text-[22px] select-none" aria-hidden="true">
                  chat
                </span>
                <span>Request WhatsApp Quote</span>
              </a>

              <button
                onClick={() => setActiveTab('projects')}
                className="min-h-[48px] px-6 py-3 bg-surface-container-low hover:bg-surface-container active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary text-primary-container font-bold text-[15px] rounded-xl flex items-center justify-center gap-2 transition-colors border border-outline-variant/40 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[20px] select-none" aria-hidden="true">
                  solar_power
                </span>
                <span>View Harare Installations</span>
              </button>
            </div>
          </div>

          {/* Right Column: Verified Harare Eastlea Installation Showcase Visual */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full min-h-[300px] sm:min-h-[340px] lg:min-h-full rounded-2xl overflow-hidden bg-surface-container-high shadow-solar-md border border-border-subtle">
              <img
                alt="Felicity Solar Zimbabwe field technician installing monocrystalline solar panels on a tiled Harare roof"
                className="w-full h-full object-cover object-center block"
                src={SHOWROOM_CONTACT.heroImageUrl}
                loading="eager"
                decoding="async"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 flex items-center justify-between gap-2.5 text-surface-white">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="material-symbols-outlined text-solar-amber text-[20px] shrink-0"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    verified
                  </span>
                  <span className="text-xs sm:text-sm truncate font-medium tabular-nums">
                    Felicity Solar Zimbabwe Crew · Harare Rooftop PV Commissioning
                  </span>
                </div>
                <span className="text-[11px] font-mono font-bold text-primary-fixed shrink-0">
                  Eastlea Team
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ──────────────────────────────────────────────────────────
            TRUST & SOCIAL PROOF STRIP (Full-Width Architectural Band)
            ────────────────────────────────────────────────────────── */}
        <div className="border-y border-outline-variant/30 py-4 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-outline-variant/30">
          <button
            onClick={() => setActiveTab('projects')}
            className="flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary py-2 sm:py-1 sm:pr-6 hover:bg-surface-container-low/60 transition-colors"
          >
            <span
              className="material-symbols-outlined text-solar-amber text-[24px] shrink-0"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              star
            </span>
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-bold text-on-surface leading-tight tabular-nums">
                4.8 / 5.0 Google Rating
              </span>
              <span className="text-xs text-text-muted truncate">17 Verified Harare & Diaspora Reviews</span>
            </div>
          </button>

          <button
            onClick={() => setActiveTab('packages')}
            className="flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary py-2 sm:py-1 sm:px-6 hover:bg-surface-container-low/60 transition-colors"
          >
            <span
              className="material-symbols-outlined text-primary-container text-[24px] shrink-0"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              shield
            </span>
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-bold text-on-surface leading-tight tabular-nums">
                6,000+ Deep Cycles
              </span>
              <span className="text-xs text-text-muted truncate">5-Year Prismatic LiFePO4 Cell Warranty</span>
            </div>
          </button>

          <button
            onClick={() => setActiveTab('eastlea')}
            className="flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary py-2 sm:py-1 sm:pl-6 hover:bg-surface-container-low/60 transition-colors"
          >
            <span
              className="material-symbols-outlined text-primary-container text-[24px] shrink-0"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              engineering
            </span>
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-bold text-on-surface leading-tight">
                Eastlea Diagnostic Test Bench
              </span>
              <span className="text-xs text-text-muted truncate">Local Harare Spares Depot & Field Crew</span>
            </div>
          </button>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          SECTION 2: EDITORIAL SERVICES LEDGER
          ────────────────────────────────────────────────────────── */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto space-y-8 border-t border-border-subtle">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-secondary">
              <span>Turnkey Engineering Architectures</span>
              <span className="text-outline-variant" aria-hidden="true">·</span>
              <span className="text-text-muted">Greater Harare & Regional Zimbabwe</span>
            </div>
            <h2 className="font-headline-lg text-on-surface text-balance">
              Core Solar & Energy Storage Solutions
            </h2>
            <p className="font-body-md text-text-muted max-w-[62ch] text-pretty">
              Bespoke configurations engineered for Zimbabwean grid realities, high daytime ambient temperatures, and daily deep battery cycling.
            </p>
          </div>

          <div className="text-xs text-text-muted flex items-center gap-2 shrink-0">
            <span className="font-semibold text-primary">All Hardware In-Stock</span>
            <span className="text-outline-variant">·</span>
            <span>Eastlea Technical Hub</span>
          </div>
        </div>

        {/* Architectural Service Ledger */}
        <div className="border-t border-b border-outline-variant/30 divide-y divide-outline-variant/30">
          {CORE_SERVICES.map((srv) => (
            <article
              key={srv.index}
              className="py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start hover:bg-surface-container-low/40 transition-colors px-2 sm:px-4"
            >
              {/* Col 1: Index, Title, and Category */}
              <div className="lg:col-span-5 space-y-2">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="text-xs font-mono font-bold text-secondary tabular-nums">
                    {srv.index}.
                  </span>
                  <span className="text-xs font-semibold text-text-muted">
                    {srv.category}
                  </span>
                  <span className="text-outline-variant" aria-hidden="true">·</span>
                  <span className="text-xs font-bold text-primary">
                    {srv.tagline}
                  </span>
                </div>
                <h3 className="font-headline-sm text-on-surface text-balance">
                  {srv.title}
                </h3>
                <p className="font-body-sm text-text-muted leading-relaxed text-pretty">
                  {srv.description}
                </p>
              </div>

              {/* Col 2: Unboxed Technical Scope Matrix */}
              <div className="lg:col-span-4 space-y-2">
                <span className="text-xs font-semibold text-on-surface block">
                  Hardware Scope Architecture
                </span>
                <div className="divide-y divide-outline-variant/15 text-xs text-on-surface border-t border-b border-outline-variant/15">
                  {srv.specs.map((item, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-2 py-1.5 items-baseline">
                      <span className="col-span-5 text-text-muted font-medium">{item.label}</span>
                      <span className="col-span-7 font-semibold text-on-surface text-right tabular-nums">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Col 3: Direct Action Handlers */}
              <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col gap-2.5 pt-1 lg:pt-5">
                <a
                  className="min-h-[44px] py-2.5 px-4 bg-whatsapp-green hover:opacity-95 active:scale-[0.99] text-surface-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-solar-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp-green whitespace-nowrap"
                  href={`https://wa.me/${SHOWROOM_CONTACT.econetClean}?text=${encodeURIComponent(`Hi Felicity Solar Zimbabwe, I would like pricing for ${srv.whatsappTopic}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">chat</span>
                  <span>Get WhatsApp Quote</span>
                </a>

                {srv.secondaryAction === 'packages' ? (
                  <button
                    onClick={() => setActiveTab('packages')}
                    className="min-h-[44px] px-4 py-2.5 bg-surface-container-low hover:bg-surface-container text-primary font-semibold text-xs rounded-xl transition-colors border border-outline-variant/30 flex items-center justify-center gap-1 whitespace-nowrap"
                  >
                    <span>{srv.secondaryLabel}</span>
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </button>
                ) : (
                  <button
                    onClick={() => onOpenQuoteModal(srv.title)}
                    className="min-h-[44px] px-4 py-2.5 bg-surface-container-low hover:bg-surface-container text-primary font-semibold text-xs rounded-xl transition-colors border border-outline-variant/30 flex items-center justify-center gap-1 whitespace-nowrap"
                  >
                    <span>{srv.secondaryLabel}</span>
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          SECTION 3: VERIFIED CUSTOMER TESTIMONIALS (Editorial Ledger)
          ────────────────────────────────────────────────────────── */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto space-y-8 border-t border-border-subtle">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-secondary">
              <span>Verified Google Reviews</span>
              <span className="text-outline-variant" aria-hidden="true">·</span>
              <span className="text-text-muted">Harare & Diaspora Clients</span>
            </div>
            <h2 className="font-headline-lg text-on-surface text-balance">
              Documented Client Outcomes
            </h2>
            <p className="font-body-md text-text-muted max-w-[62ch] text-pretty">
              Measurable fuel savings and outage resilience from Harare homeowners, medical clinics, and diaspora property owners.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-4xl font-extrabold text-on-surface font-mono tabular-nums">4.8</span>
            <div className="flex flex-col">
              <div aria-label="5 stars rating" className="flex items-center text-solar-amber text-sm">
                ★★★★★
              </div>
              <span className="text-xs text-text-muted tabular-nums">17 Google Reviews</span>
            </div>
            <a
              href={SHOWROOM_CONTACT.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-3.5 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary font-bold text-xs flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <span>View Maps</span>
              <span className="material-symbols-outlined text-[15px]">open_in_new</span>
            </a>
          </div>
        </div>

        {/* Editorial Quotation Ledger (Zero Thick Left Accent Border) */}
        <div className="border-t border-b border-outline-variant/30 divide-y divide-outline-variant/30">
          {CLIENT_REVIEWS.slice(0, 3).map((rev) => (
            <article key={rev.id} className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-4 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-headline-sm text-on-surface">{rev.name}</span>
                  <span className="material-symbols-outlined text-[16px] text-whatsapp-green" aria-hidden="true">
                    verified
                  </span>
                </div>
                <p className="text-xs font-medium text-on-surface-variant">{rev.roleOrContext}</p>
                <div className="text-xs text-text-muted flex items-center gap-1.5 flex-wrap">
                  <span>{rev.location}</span>
                  <span className="text-outline-variant">·</span>
                  <span className="text-secondary font-medium">{rev.system}</span>
                </div>
                <div className="pt-1 flex items-center gap-2 text-xs">
                  <span className="text-solar-amber">{'★'.repeat(rev.rating)}</span>
                  <span className="text-outline-variant">·</span>
                  <span className="font-mono font-bold text-primary tabular-nums">{rev.outcomeMetric}</span>
                </div>
              </div>

              <div className="md:col-span-8">
                <blockquote className="font-body-md text-on-surface leading-relaxed text-pretty max-w-[65ch]">
                  “{rev.comment}”
                </blockquote>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          SECTION 4: INTERACTIVE ESTIMATE & SCOPE WORKBENCH (Single Unified Container — Zero Card-in-Card Nesting)
          ────────────────────────────────────────────────────────── */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto space-y-8 border-t border-border-subtle">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-secondary">
              <span>Interactive Capacity Sizing Tool</span>
              <span className="text-outline-variant" aria-hidden="true">·</span>
              <span className="text-text-muted">Synchronized with Full Load Simulator</span>
            </div>
            <h2 className="font-headline-lg text-on-surface text-balance">
              Quick Solar System Sizing Estimator
            </h2>
            <p className="font-body-md text-text-muted max-w-[62ch] text-pretty">
              Toggle power tiers below to inspect recommended hybrid inverter and Tier-1 LiFePO4 battery configurations, or launch the full appliance & generator fuel payback simulator.
            </p>
          </div>

          <button
            onClick={() => setActiveTab('calculator')}
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary font-bold text-xs flex items-center gap-1.5 transition-colors shrink-0 self-start md:self-auto whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]">calculate</span>
            <span>Customize Appliances & Fuel ROI →</span>
          </button>
        </div>

        {/* Single Unified Architectural Surface Split by 1px Hairline (Zero Nested Card Box) */}
        <div className="bg-surface-white rounded-2xl border border-border-subtle shadow-solar-sm grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-outline-variant/30 overflow-hidden">
          {/* Left Column: Interactive Scope Selection */}
          <div className="lg:col-span-6 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-on-surface">Select Power Scope</span>
              <span className="text-xs font-bold text-primary font-mono tabular-nums">
                {currentTier.tierName} ({currentTier.powerRating})
              </span>
            </div>

            {/* Segmented Button Controls */}
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-surface-container-low rounded-xl border border-outline-variant/30">
              {CALCULATOR_TIERS.map((tier, idx) => {
                const isSelected = selectedTierIdx === idx;
                return (
                  <button
                    key={tier.id}
                    onClick={() => setSelectedTierIdx(idx)}
                    className={`flex flex-col items-center justify-center py-2.5 px-2 rounded-lg text-center transition-all whitespace-nowrap ${
                      isSelected
                        ? 'bg-surface-white text-on-surface shadow-solar-sm font-bold'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <span className="text-[11px] font-semibold opacity-80">
                      {tier.tierName}
                    </span>
                    <span className="text-base font-extrabold font-mono tabular-nums">{tier.powerRating}</span>
                    <span className="text-[11px] truncate max-w-full text-text-muted">
                      {tier.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Slider */}
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs font-semibold text-text-muted">
                <span>Essential Backup</span>
                <span className="text-secondary font-bold">Slide to Adjust</span>
                <span>Commercial</span>
              </div>
              <input
                type="range"
                min="0"
                max="2"
                step="1"
                value={selectedTierIdx}
                onChange={(e) => setSelectedTierIdx(parseInt(e.target.value, 10))}
                aria-label="Power tier selection slider"
                className="w-full h-2.5 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-xs text-on-surface-variant font-mono font-bold tabular-nums">
                <span>3kVA</span>
                <span>5kVA</span>
                <span>10kVA+</span>
              </div>
            </div>

            {/* Circuits list: Unboxed text metadata */}
            <div className="border-t border-outline-variant/20 pt-4 space-y-2">
              <span className="text-xs font-semibold text-on-surface block">
                Typical Supported Appliances
              </span>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-text-muted">
                {currentTier.typicalAppliances.map((app, i) => (
                  <span key={i} className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[14px] text-primary" aria-hidden="true">check</span>
                    <span>{app}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Output Matrix (Divided by Hairline, Not Boxed Inside Another Card) */}
          <div className="lg:col-span-6 p-6 sm:p-8 space-y-5 bg-surface-container-low/30">
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-bold text-secondary">
                  {currentTier.tierName} · {currentTier.label}
                </span>
                <span className="text-primary font-semibold">
                  Eastlea Showroom Stock
                </span>
              </div>
              <h3 className="font-headline-sm text-on-surface text-balance">
                {currentTier.headline}
              </h3>
              <p className="font-body-sm text-text-muted mt-1 leading-relaxed text-pretty">
                {currentTier.description}
              </p>
              <div className="mt-3 flex items-baseline justify-between pt-2 border-t border-outline-variant/20">
                <span className="text-xs text-text-muted font-semibold">Turnkey Estimate</span>
                <span className="text-2xl font-black text-primary font-mono tabular-nums">{currentTier.estimatedCost}</span>
              </div>
            </div>

            {/* Hardware breakdown: Clean 12-column tabular rows */}
            <div className="border-t border-outline-variant/20 pt-3 divide-y divide-outline-variant/15 text-xs">
              <div className="py-2 grid grid-cols-12 gap-3 items-baseline">
                <span className="col-span-5 font-medium text-text-muted">Hybrid Inverter</span>
                <span className="col-span-7 font-semibold text-on-surface text-right tabular-nums">{currentTier.recommendedInverter}</span>
              </div>
              <div className="py-2 grid grid-cols-12 gap-3 items-baseline">
                <span className="col-span-5 font-medium text-text-muted">Lithium Storage (LiFePO4)</span>
                <span className="col-span-7 font-semibold text-on-surface text-right tabular-nums">{currentTier.recommendedBattery}</span>
              </div>
              <div className="py-2 grid grid-cols-12 gap-3 items-baseline">
                <span className="col-span-5 font-medium text-text-muted">Solar PV Array</span>
                <span className="col-span-7 font-semibold text-on-surface text-right tabular-nums">{currentTier.recommendedPanels}</span>
              </div>
              <div className="py-2 grid grid-cols-12 gap-3 items-baseline">
                <span className="col-span-5 font-medium text-text-muted">ZESA Outage Coverage</span>
                <span className="col-span-7 font-bold text-primary text-right tabular-nums">{currentTier.coverage}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                className="flex-1 min-h-[48px] py-3 px-4 bg-whatsapp-green hover:opacity-95 active:scale-[0.99] text-surface-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-solar-sm transition-all text-center text-xs sm:text-sm whitespace-nowrap"
                href={`https://wa.me/${SHOWROOM_CONTACT.econetClean}?text=${encodeURIComponent(`Hi Felicity Solar Zimbabwe, I am inquiring about the ${currentTier.headline} (${currentTier.powerRating}) configuration.`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">chat</span>
                <span>Inquire for {currentTier.powerRating} on WhatsApp</span>
              </a>

              <button
                onClick={() => setActiveTab('calculator')}
                className="min-h-[48px] px-4 py-3 bg-surface-white hover:bg-surface-container text-primary font-bold text-xs rounded-xl border border-outline-variant/40 transition-colors whitespace-nowrap"
              >
                Simulate Appliances
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
