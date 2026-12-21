import React, { useState } from 'react';
import { SolarPackage } from '../../types/solar';
import { SOLAR_PACKAGES, SHOWROOM_CONTACT } from '../../data/solarData';
import { SpecSheetModal } from '../SpecSheetModal';

interface PackagesScreenProps {
  onOpenQuoteModal: (context?: string) => void;
}

export const PackagesScreen: React.FC<PackagesScreenProps> = ({ onOpenQuoteModal }) => {
  const [filterCategory, setFilterCategory] = useState<'all' | 'residential' | 'commercial' | 'borehole'>('all');
  const [viewMode, setViewMode] = useState<'ledger' | 'grid'>('ledger');
  const [diasporaMode, setDiasporaMode] = useState(false);
  const [activeSpecPkg, setActiveSpecPkg] = useState<SolarPackage | null>(null);

  const filteredPackages = SOLAR_PACKAGES.filter((pkg) => {
    if (filterCategory === 'residential') return pkg.id.includes('3kva') || pkg.id.includes('5kva') || pkg.id.includes('8kva');
    if (filterCategory === 'commercial') return pkg.id.includes('10kva');
    if (filterCategory === 'borehole') return pkg.id.includes('borehole');
    return true;
  });

  return (
    <div className="flex flex-col w-full px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-16 max-w-7xl mx-auto space-y-8 bg-surface text-on-surface">
      {/* Header Scope */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-subtle pb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-secondary">
            <span>Turnkey Systems Catalog</span>
            <span className="text-outline-variant" aria-hidden="true">·</span>
            <span className="text-primary font-bold">Harare Delivery & Rigging Included</span>
          </div>
          <h1 className="font-headline-lg text-on-surface text-balance">
            Complete Solar Installation Packages
          </h1>
          <p className="font-body-md text-text-muted max-w-[65ch] text-pretty">
            Fixed USD pricing with hybrid inverters, Tier-1 LiFePO4 batteries, mounting hardware, DC protection, and certified Eastlea technician installation.
          </p>
        </div>

        {/* View Switcher & Diaspora Toggle */}
        <div className="flex items-center flex-wrap gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setDiasporaMode(!diasporaMode)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 whitespace-nowrap ${
              diasporaMode
                ? 'bg-primary text-on-primary border-primary shadow-solar-sm'
                : 'bg-surface-white text-on-surface border-outline-variant/40 hover:bg-surface-container-low'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              public
            </span>
            <span>{diasporaMode ? 'Diaspora Track Active' : 'Buying from Diaspora?'}</span>
          </button>

          <div className="flex items-center gap-1 p-1 bg-surface-container rounded-xl border border-outline-variant/30 text-xs">
            <button
              onClick={() => setViewMode('ledger')}
              className={`px-3 py-1.5 font-bold rounded-lg transition-all whitespace-nowrap ${
                viewMode === 'ledger'
                  ? 'bg-surface-white text-primary shadow-solar-sm'
                  : 'text-text-muted hover:text-on-surface'
              }`}
            >
              Ledger View
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 font-bold rounded-lg transition-all whitespace-nowrap ${
                viewMode === 'grid'
                  ? 'bg-surface-white text-primary shadow-solar-sm'
                  : 'text-text-muted hover:text-on-surface'
              }`}
            >
              Catalog Panels
            </button>
          </div>
        </div>
      </div>

      {/* Diaspora Remote Property Owner Protocol Banner (Collapsible) */}
      {diasporaMode && (
        <section className="rounded-2xl bg-surface-container-low border border-outline-variant/40 p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-outline-variant/25 pb-3">
            <div>
              <span className="text-xs font-semibold text-secondary">
                Diaspora Property Owner Protocol · UK / SA / AUS / USA
              </span>
              <h2 className="font-headline-sm text-on-surface">
                Power Your Family’s Home in Zimbabwe with Direct Engineer Accountability
              </h2>
            </div>
            <button
              onClick={() => onOpenQuoteModal('Diaspora Family Home Turnkey Package')}
              className="px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-bold whitespace-nowrap self-start sm:self-auto"
            >
              Book Remote Site Survey
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
            <div className="space-y-1">
              <span className="font-mono font-bold text-primary">01. Free Harare Site Audit</span>
              <p className="text-text-muted leading-relaxed">
                Our Eastlea engineers visit your parents’ or family’s property in Harare, inspect the roof & DB board, and share a live WhatsApp video walkthrough with you.
              </p>
            </div>
            <div className="space-y-1">
              <span className="font-mono font-bold text-primary">02. Itemized Proforma & Direct Settlement</span>
              <p className="text-text-muted leading-relaxed">
                Receive a stamped Bill of Quantities with zero hidden surcharges. Settle directly with our Harare showroom desk or arrange family in-person payment at 45 Glenara Ave S.
              </p>
            </div>
            <div className="space-y-1">
              <span className="font-mono font-bold text-primary">03. Video Commissioning & 5-Yr Warranty</span>
              <p className="text-text-muted leading-relaxed">
                Same-week turnkey installation with live load testing on video, Wi-Fi mobile app monitoring shared to your phone abroad, and full local Harare warranty support.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Segmented Filter Controls */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="inline-flex items-center gap-1 p-1.5 bg-surface-container-low rounded-xl border border-outline-variant/30 overflow-x-auto no-scrollbar w-full sm:w-auto max-w-full">
          <button
            type="button"
            onClick={() => setFilterCategory('all')}
            className={`inline-flex items-center justify-center text-center shrink-0 min-h-[38px] px-4 py-2 text-xs font-bold leading-none rounded-lg transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              filterCategory === 'all'
                ? 'bg-primary text-on-primary shadow-solar-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            All Packages ({SOLAR_PACKAGES.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterCategory('residential')}
            className={`inline-flex items-center justify-center text-center shrink-0 min-h-[38px] px-4 py-2 text-xs font-bold leading-none rounded-lg transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              filterCategory === 'residential'
                ? 'bg-primary text-on-primary shadow-solar-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Residential
          </button>
          <button
            type="button"
            onClick={() => setFilterCategory('commercial')}
            className={`inline-flex items-center justify-center text-center shrink-0 min-h-[38px] px-4 py-2 text-xs font-bold leading-none rounded-lg transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              filterCategory === 'commercial'
                ? 'bg-primary text-on-primary shadow-solar-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Commercial 3-Phase
          </button>
          <button
            type="button"
            onClick={() => setFilterCategory('borehole')}
            className={`inline-flex items-center justify-center text-center shrink-0 min-h-[38px] px-4 py-2 text-xs font-bold leading-none rounded-lg transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              filterCategory === 'borehole'
                ? 'bg-primary text-on-primary shadow-solar-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Borehole Direct
          </button>
        </div>

        <div className="text-xs text-text-muted flex flex-wrap items-center gap-2">
          <span className="font-semibold text-primary">Indicative USD Estimates (Subject to Site Survey &amp; ZIMRA VAT)</span>
          <span className="text-outline-variant">·</span>
          <span>Click “Tech BoQ” for Printable Datasheet</span>
        </div>
      </div>

      {/* VIEW 1: TECHNICAL LEDGER */}
      {viewMode === 'ledger' ? (
        <div className="border-t border-b border-outline-variant/30 divide-y divide-outline-variant/30">
          {filteredPackages.map((pkg, idx) => {
            const pkgMessage = diasporaMode
              ? `Hi Felicity Solar Zimbabwe, I am inquiring from the Diaspora regarding the ${pkg.name} ($${pkg.priceUsd} USD) for a family home in Harare. Please share your remote site survey & handover schedule.`
              : `Hi Felicity Solar Zimbabwe, I am interested in the ${pkg.name} priced at $${pkg.priceUsd} USD. Please advise on installation scheduling.`;
            return (
              <article
                key={pkg.id}
                className="py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start hover:bg-surface-container-low/30 transition-colors px-2 sm:px-4"
              >
                {/* Col 1: Title, Capacity & Scope */}
                <div className="lg:col-span-4 space-y-1.5">
                  <div className="flex items-center flex-wrap gap-2 text-xs">
                    <span className="font-mono font-bold text-secondary tabular-nums">
                      {(idx + 1).toString().padStart(2, '0')}.
                    </span>
                    <span className="font-mono font-bold text-primary tabular-nums">{pkg.capacity}</span>
                    {pkg.popular && (
                      <>
                        <span className="text-outline-variant">·</span>
                        <span className="font-bold text-secondary">Harare Family Benchmark</span>
                      </>
                    )}
                  </div>
                  <h2 className="font-headline-sm text-on-surface text-balance">{pkg.name}</h2>
                  <p className="font-body-sm text-text-muted">{pkg.subtitle}</p>
                  <div className="pt-1 text-xs text-primary font-semibold">
                    Outage autonomy: <span className="font-mono tabular-nums">{pkg.loadSheddingHours}</span>
                  </div>
                  <div className="text-[11px] text-text-muted font-mono">
                    {pkg.warrantySummary}
                  </div>
                </div>

                {/* Col 2: Unboxed Hardware Matrix */}
                <div className="lg:col-span-5 space-y-2 text-xs">
                  <span className="text-xs font-semibold text-on-surface block">
                    Specified Hardware Architecture
                  </span>
                  <div className="divide-y divide-outline-variant/15 border-t border-b border-outline-variant/15 text-on-surface">
                    <div className="grid grid-cols-12 gap-3 py-1.5 items-baseline">
                      <span className="col-span-4 text-text-muted font-medium">Inverter</span>
                      <span className="col-span-8 font-semibold text-right tabular-nums">{pkg.inverterSpec}</span>
                    </div>
                    <div className="grid grid-cols-12 gap-3 py-1.5 items-baseline">
                      <span className="col-span-4 text-text-muted font-medium">Storage</span>
                      <span className="col-span-8 font-semibold text-right tabular-nums">{pkg.batterySpec}</span>
                    </div>
                    <div className="grid grid-cols-12 gap-3 py-1.5 items-baseline">
                      <span className="col-span-4 text-text-muted font-medium">PV Array</span>
                      <span className="col-span-8 font-semibold text-right tabular-nums">{pkg.panelsSpec}</span>
                    </div>
                    <div className="grid grid-cols-12 gap-3 py-1.5 items-baseline">
                      <span className="col-span-4 text-text-muted font-medium">Switchgear</span>
                      <span className="col-span-8 font-medium text-right text-on-surface-variant">{pkg.switchgearIncluded}</span>
                    </div>
                  </div>
                  <div className="pt-1 text-text-muted leading-relaxed">
                    <span className="font-semibold text-on-surface">Supported: </span>
                    <span>{pkg.appliances.join(', ')}</span>
                  </div>
                </div>

                {/* Col 3: Price & Instant Actions */}
                <div className="lg:col-span-3 flex flex-col gap-2 pt-2 lg:pt-0 lg:text-right">
                  <div>
                    <span className="text-2xl lg:text-3xl font-extrabold text-primary font-mono tabular-nums">
                      ${pkg.priceUsd.toLocaleString()}
                    </span>
                    <span className="block text-[11px] text-text-muted font-medium">
                      USD Complete Turnkey
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col gap-2 pt-2">
                    <a
                      aria-label={`Order ${pkg.name} on WhatsApp`}
                      className="min-h-[44px] py-2.5 px-4 bg-whatsapp-green hover:opacity-95 active:scale-[0.99] text-surface-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-solar-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp-green whitespace-nowrap"
                      href={`https://wa.me/${SHOWROOM_CONTACT.econetClean}?text=${encodeURIComponent(pkgMessage)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">chat</span>
                      <span>{diasporaMode ? 'Diaspora WhatsApp Order' : 'Order via WhatsApp'}</span>
                    </a>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setActiveSpecPkg(pkg)}
                        className="min-h-[40px] px-2.5 py-2 bg-surface-container hover:bg-surface-container-high text-primary font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1 whitespace-nowrap"
                      >
                        <span className="material-symbols-outlined text-[15px]" aria-hidden="true">description</span>
                        <span>Tech BoQ</span>
                      </button>
                      <button
                        onClick={() => onOpenQuoteModal(`Package: ${pkg.name}`)}
                        className="min-h-[40px] px-2.5 py-2 bg-surface-container-low hover:bg-surface-container text-on-surface font-semibold text-xs rounded-xl transition-colors border border-outline-variant/30 whitespace-nowrap"
                      >
                        Customize
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        /* VIEW 2: REFINED PACKAGE PANELS (Single Elevation) */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPackages.map((pkg) => {
            const pkgMessage = `Hi Felicity Solar Zimbabwe, I am interested in the ${pkg.name} priced at $${pkg.priceUsd} USD. Please advise on installation scheduling.`;
            return (
              <article
                key={pkg.id}
                className="bg-surface-white rounded-2xl p-6 border border-border-subtle flex flex-col justify-between hover:border-primary transition-colors shadow-solar-sm space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-bold text-secondary">
                        <span className="font-mono tabular-nums">{pkg.capacity}</span>
                        {pkg.popular && (
                          <>
                            <span className="text-outline-variant">·</span>
                            <span className="text-primary font-semibold">Harare Choice</span>
                          </>
                        )}
                      </div>
                      <h2 className="font-headline-sm text-on-surface mt-1 leading-snug text-balance">
                        {pkg.name}
                      </h2>
                      <p className="text-xs text-text-muted mt-0.5">{pkg.subtitle}</p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-2xl font-extrabold text-primary font-mono tabular-nums">
                        ${pkg.priceUsd.toLocaleString()}
                      </span>
                      <span className="block text-[10px] text-text-muted font-medium">USD</span>
                    </div>
                  </div>

                  {/* Hardware specs in clean 12-col unboxed rows */}
                  <div className="pt-3 border-t border-outline-variant/20 divide-y divide-outline-variant/15 text-xs">
                    <div className="py-2 grid grid-cols-12 gap-2 items-baseline">
                      <span className="col-span-4 text-text-muted font-medium">Inverter</span>
                      <span className="col-span-8 font-semibold text-right text-on-surface tabular-nums">{pkg.inverterSpec}</span>
                    </div>
                    <div className="py-2 grid grid-cols-12 gap-2 items-baseline">
                      <span className="col-span-4 text-text-muted font-medium">Battery</span>
                      <span className="col-span-8 font-semibold text-right text-on-surface tabular-nums">{pkg.batterySpec}</span>
                    </div>
                    <div className="py-2 grid grid-cols-12 gap-2 items-baseline">
                      <span className="col-span-4 text-text-muted font-medium">Solar Array</span>
                      <span className="col-span-8 font-semibold text-right text-on-surface tabular-nums">{pkg.panelsSpec}</span>
                    </div>
                    <div className="py-2 grid grid-cols-12 gap-2 items-baseline">
                      <span className="col-span-4 text-text-muted font-medium">Autonomy</span>
                      <span className="col-span-8 font-bold text-primary text-right tabular-nums">{pkg.loadSheddingHours}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-outline-variant/15">
                    <span className="text-xs font-semibold text-on-surface block mb-1">
                      Supported Circuits
                    </span>
                    <p className="text-xs text-text-muted leading-relaxed">
                      {pkg.appliances.join(', ')}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-outline-variant/20 flex flex-col gap-2">
                  <a
                    aria-label={`Order ${pkg.name} on WhatsApp`}
                    className="w-full min-h-[44px] py-2.5 px-4 bg-whatsapp-green hover:opacity-95 active:scale-[0.99] text-surface-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-solar-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp-green whitespace-nowrap"
                    href={`https://wa.me/${SHOWROOM_CONTACT.econetClean}?text=${encodeURIComponent(pkgMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">chat</span>
                    <span>Order on WhatsApp</span>
                  </a>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setActiveSpecPkg(pkg)}
                      className="min-h-[40px] px-3 py-2 bg-surface-container hover:bg-surface-container-high text-primary font-bold text-xs rounded-xl transition-colors whitespace-nowrap"
                    >
                      Tech Spec / BoQ
                    </button>
                    <button
                      onClick={() => onOpenQuoteModal(`Package: ${pkg.name}`)}
                      className="min-h-[40px] px-3 py-2 bg-surface-container-low hover:bg-surface-container text-on-surface font-semibold text-xs rounded-xl transition-colors border border-outline-variant/30 whitespace-nowrap"
                    >
                      Customize
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Printable Spec Sheet Modal */}
      <SpecSheetModal pkg={activeSpecPkg} onClose={() => setActiveSpecPkg(null)} />
    </div>
  );
};
