import React, { useState } from 'react';
import { CLIENT_REVIEWS, RECENT_PROJECTS, SHOWROOM_CONTACT } from '../../data/solarData';
import { ProjectVisual } from '../ProjectVisual';

interface ProjectsScreenProps {
  onOpenQuoteModal: (context?: string) => void;
}

export const ProjectsScreen: React.FC<ProjectsScreenProps> = ({ onOpenQuoteModal }) => {
  const [activeTab, setActiveTab] = useState<'reviews' | 'projects' | 'trust'>('projects');
  const [projectFilter, setProjectFilter] = useState<'all' | 'residential' | 'commercial' | 'borehole'>('all');

  const filteredProjects = RECENT_PROJECTS.filter((proj) => {
    if (projectFilter === 'all') return true;
    return proj.category === projectFilter;
  });

  return (
    <div className="flex flex-col w-full px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-16 max-w-7xl mx-auto space-y-8 bg-surface text-on-surface">
      {/* Sub-tab view switcher */}
      <div className="flex items-center gap-1 p-1 bg-surface-container-low rounded-xl border border-outline-variant/30 max-w-lg overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab('projects')}
          className={`flex-1 py-2 px-3 text-xs font-bold rounded-lg transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
            activeTab === 'projects'
              ? 'bg-primary text-on-primary shadow-solar-sm'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          Harare Case Studies ({RECENT_PROJECTS.length})
        </button>
        <button
          onClick={() => setActiveTab('reviews')}
          className={`flex-1 py-2 px-3 text-xs font-bold rounded-lg transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
            activeTab === 'reviews'
              ? 'bg-primary text-on-primary shadow-solar-sm'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          Google Reviews ({SHOWROOM_CONTACT.reviewCount})
        </button>
        <button
          onClick={() => setActiveTab('trust')}
          className={`flex-1 py-2 px-3 text-xs font-bold rounded-lg transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
            activeTab === 'trust'
              ? 'bg-primary text-on-primary shadow-solar-sm'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          Trust & ZERA Standards
        </button>
      </div>

      {/* HARARE PROJECTS TAB VIEW: Editorial Case-Study Ledger (Zero Card Overuse) */}
      {activeTab === 'projects' && (
        <div className="space-y-8">
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-subtle pb-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-secondary">
                <span>Documented Field Deployments</span>
                <span className="text-outline-variant" aria-hidden="true">·</span>
                <span className="text-primary font-bold">Harare & Surroundings</span>
              </div>
              <h1 className="font-headline-lg text-on-surface text-balance">
                Documented Harare Installations & Schematics
              </h1>
              <p className="font-body-md text-text-muted max-w-[65ch] text-pretty">
                Inspect commissioned installations across Eastlea, Borrowdale, Highlands, and Ruwa with single-line electrical architectures and measured fuel offsets.
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-1 p-1 bg-surface-container rounded-xl border border-outline-variant/30 text-xs shrink-0 overflow-x-auto no-scrollbar">
              {(
                [
                  { id: 'all', label: 'All Sites' },
                  { id: 'residential', label: 'Residential' },
                  { id: 'commercial', label: '3-Phase' },
                  { id: 'borehole', label: 'Borehole' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  onClick={() => setProjectFilter(item.id)}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all whitespace-nowrap ${
                    projectFilter === item.id
                      ? 'bg-surface-white text-primary shadow-solar-sm'
                      : 'text-text-muted hover:text-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </header>

          {/* Editorial Case-Study Ledger */}
          <div className="border-t border-b border-outline-variant/30 divide-y divide-outline-variant/30">
            {filteredProjects.map((proj) => (
              <article
                key={proj.id}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                {/* Left 5 Cols: Site Photo / Single-Line Engineering Schematic */}
                <div className="lg:col-span-5">
                  <ProjectVisual project={proj} />
                </div>

                {/* Right 7 Cols: Case Study Specifications & Measured Outcome */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center flex-wrap gap-2 text-xs">
                      <span className="font-mono font-bold text-secondary tabular-nums">
                        {proj.index}.
                      </span>
                      <span className="font-bold text-primary">
                        {proj.suburb}
                      </span>
                      <span className="text-outline-variant">·</span>
                      <span className="text-text-muted font-mono tabular-nums">
                        Commissioned {proj.commissionedDate}
                      </span>
                    </div>

                    <h2 className="font-headline-md text-on-surface text-balance">
                      {proj.title}
                    </h2>

                    <p className="font-body-sm text-text-muted leading-relaxed text-pretty max-w-[65ch]">
                      {proj.description}
                    </p>
                  </div>

                  {/* Measured Telemetry Strip (Unboxed, Hairline Divided) */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-outline-variant/30 border-y border-outline-variant/30 py-3 text-xs">
                    <div className="py-1 sm:py-0 sm:pr-3">
                      <span className="text-text-muted block">Measured Fuel / Cost Impact</span>
                      <span className="font-bold text-primary font-mono tabular-nums">
                        {proj.beforeAfterMetric}
                      </span>
                    </div>
                    <div className="py-1 sm:py-0 sm:px-3">
                      <span className="text-text-muted block">Daily Harvest / Output</span>
                      <span className="font-bold text-on-surface font-mono tabular-nums">
                        {proj.dailyYieldKwh}
                      </span>
                    </div>
                    <div className="py-1 sm:py-0 sm:pl-3">
                      <span className="text-text-muted block">Switchover Protection</span>
                      <span className="font-bold text-secondary font-mono tabular-nums">
                        {proj.transferLatency}
                      </span>
                    </div>
                  </div>

                  {/* Hardware Scope & Direct Action Row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-on-surface-variant">
                      {proj.specs.map((sp, i) => (
                        <span key={i} className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px] text-primary" aria-hidden="true">
                            check
                          </span>
                          <span className="tabular-nums">{sp}</span>
                        </span>
                      ))}
                    </div>

                    <a
                      href={`https://wa.me/${SHOWROOM_CONTACT.econetClean}?text=${encodeURIComponent(
                        `Hi Felicity Solar Zimbabwe, I inspected Case Study ${proj.index} in ${proj.suburb} (${proj.capacity}) and would like a quote for a similar installation.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] py-2.5 px-4 bg-whatsapp-green hover:opacity-95 active:scale-[0.99] text-surface-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-solar-sm transition-all shrink-0 whitespace-nowrap"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">chat</span>
                      <span>Request Similar System</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* REVIEWS TAB VIEW: Pure Editorial Ledger */}
      {activeTab === 'reviews' && (
        <div className="space-y-8">
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-subtle pb-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-secondary">
                <span>Verified Social Proof</span>
                <span className="text-outline-variant" aria-hidden="true">·</span>
                <span className="text-text-muted">Google Maps Verification</span>
              </div>
              <h1 className="font-headline-lg text-on-surface text-balance">
                Authentic Client Reviews & Outcomes
              </h1>
              <p className="font-body-md text-text-muted max-w-[65ch] text-pretty">
                Unfiltered feedback directly from Harare homeowners, medical clinics, and diaspora buyers relying on Felicity Solar systems daily.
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
                className="ml-2 px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-bold text-xs flex items-center gap-1 transition-colors border border-outline-variant/30 whitespace-nowrap"
              >
                <span>View Google Maps</span>
                <span className="material-symbols-outlined text-[14px]">open_in_new</span>
              </a>
            </div>
          </header>

          {/* Editorial Reviews List */}
          <div className="border-t border-b border-outline-variant/30 divide-y divide-outline-variant/30">
            {CLIENT_REVIEWS.map((rev) => (
              <article key={rev.id} className="py-6 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-4 space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-surface-container text-primary font-bold text-xs flex items-center justify-center shrink-0">
                      {rev.initials}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-headline-sm text-on-surface">{rev.name}</span>
                        <span className="material-symbols-outlined text-[15px] text-whatsapp-green" aria-hidden="true">
                          verified
                        </span>
                      </div>
                      <p className="text-xs font-medium text-on-surface-variant">{rev.roleOrContext}</p>
                    </div>
                  </div>
                  <div className="text-xs text-text-muted flex items-center gap-1.5 flex-wrap pt-1">
                    <span>{rev.location}</span>
                    <span className="text-outline-variant">·</span>
                    <span className="text-secondary font-medium">{rev.system}</span>
                  </div>
                  <div className="text-xs flex items-center gap-2 pt-0.5">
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
        </div>
      )}

      {/* TRUST & STANDARDS TAB VIEW: Architectural Specification Ledger */}
      {activeTab === 'trust' && (
        <div className="space-y-8">
          <header className="border-b border-border-subtle pb-6 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-secondary">
              <span>Engineering Rigor</span>
              <span className="text-outline-variant" aria-hidden="true">·</span>
              <span className="text-primary font-bold">Zimbabwe Energy Regulatory Standards</span>
            </div>
            <h1 className="font-headline-lg text-primary text-balance">
              Trust, Local Spares & Engineering Accountability
            </h1>
            <p className="font-body-md text-text-muted max-w-[65ch] text-pretty">
              Reliable power systems engineered for Zimbabwe's grid realities, backed by documented local accountability and in-house diagnostic bench testing at 45 Glenara Ave S, Eastlea.
            </p>
          </header>

          {/* Editorial Standards Ledger (Replaces Card Clones) */}
          <div className="border-t border-b border-outline-variant/30 divide-y divide-outline-variant/30">
            <div className="py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-4 space-y-1">
                <span className="text-xs font-mono font-bold text-secondary">01. Local Spares & Bench</span>
                <h2 className="font-headline-sm text-on-surface">
                  Eastlea Diagnostic Test Bench & Local Spares Depot
                </h2>
              </div>
              <div className="lg:col-span-8 space-y-3 text-sm text-on-surface-variant">
                <p className="leading-relaxed text-pretty">
                  Unlike briefcase installers who vanish when an inverter faults, our Eastlea facility maintains a full diagnostic test bench, replacement IGBT power boards, BMS modules, and warranty replacement LiFePO4 packs right here in Harare.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs border-t border-outline-variant/20">
                  <div>
                    <span className="font-bold text-on-surface block">Pre-Deployment Stress Test</span>
                    <span className="text-text-muted">Every inverter bench-tested prior to roof dispatch</span>
                  </div>
                  <div>
                    <span className="font-bold text-on-surface block">48-Hour Local RMA</span>
                    <span className="text-text-muted">In-country warranty swap without overseas delays</span>
                  </div>
                  <div>
                    <span className="font-bold text-on-surface block">Showroom Walk-Ins</span>
                    <span className="text-text-muted">Inspect live running systems at 45 Glenara Ave S</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-4 space-y-1">
                <span className="text-xs font-mono font-bold text-secondary">02. Surge & DB Separation</span>
                <h2 className="font-headline-sm text-on-surface">
                  Switchboard Separation & Surge Protection Protocol
                </h2>
              </div>
              <div className="lg:col-span-8 space-y-3 text-sm text-on-surface-variant">
                <p className="leading-relaxed text-pretty">
                  ZESA power return surges are a leading cause of damaged electronics in Harare. Every turnkey installation includes full AC/DC Type-2 surge arresters, dedicated earth-spike bonding, and clean distribution board separation between heavy non-essential loads (geysers/stoves) and essential backup circuits.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs border-t border-outline-variant/20">
                  <div>
                    <span className="font-bold text-on-surface block">Grade-A Prismatic LiFePO4</span>
                    <span className="text-text-muted">6,000+ cycles @ 80% DoD with active CAN/RS485 BMS</span>
                  </div>
                  <div>
                    <span className="font-bold text-on-surface block">High-Voltage Surge Guard</span>
                    <span className="text-text-muted">Adjustable AC voltage cutoff & automatic reconnect</span>
                  </div>
                  <div>
                    <span className="font-bold text-on-surface block">Itemized USD Quotations</span>
                    <span className="text-text-muted">Duty-inclusive fixed pricing with zero hidden extras</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Conversion Actions */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4 max-w-xl mx-auto">
        <a
          className="flex-1 min-h-[48px] bg-whatsapp-green hover:opacity-95 text-surface-white rounded-xl px-5 py-3 flex items-center justify-center gap-2 font-bold text-sm shadow-solar-sm active:scale-[0.99] transition-all text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp-green whitespace-nowrap"
          href={`https://wa.me/${SHOWROOM_CONTACT.econetClean}?text=${encodeURIComponent('Hi Felicity Solar Zimbabwe, I saw your documented Harare projects and would like to speak with an engineer')}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">chat</span>
          <span>Chat With Verified Engineer on WhatsApp</span>
        </a>

        <button
          onClick={() => onOpenQuoteModal('Verify Showroom Location & Credentials')}
          className="min-h-[48px] bg-surface-white text-primary border border-outline-variant/40 rounded-xl px-5 py-3 flex items-center justify-center gap-2 font-bold text-sm shadow-solar-sm hover:bg-surface-container-low transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">verified</span>
          <span>Book Site Survey</span>
        </button>
      </div>
    </div>
  );
};
