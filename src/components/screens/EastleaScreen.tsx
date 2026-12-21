import React, { useState, useEffect } from 'react';
import { SHOWROOM_CONTACT } from '../../data/solarData';
import { getHarareShowroomStatus } from '../../utils/harareTime';

export const EastleaScreen: React.FC = () => {
  const [showroomStatus, setShowroomStatus] = useState(() => getHarareShowroomStatus());

  useEffect(() => {
    const timer = setInterval(() => {
      setShowroomStatus(getHarareShowroomStatus());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col w-full px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-16 max-w-7xl mx-auto space-y-8 bg-surface text-on-surface">
      {/* Header: Clean editorial layout with real-time CAT status (No pulsing/colored dots) */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-subtle pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-secondary">
            <span>Official Showroom & Technical Hub</span>
            <span className="text-outline-variant" aria-hidden="true">·</span>
            <span className="text-primary font-bold">45 Glenara Ave S, Eastlea</span>
          </div>
          <h1 className="font-headline-lg text-on-surface text-balance">
            Visit Our Harare Showroom
          </h1>
          <p className="font-body-md text-text-muted max-w-[65ch] text-pretty">
            Inspect tier-1 hybrid inverters, test lithium battery setups on our live diagnostic bench, and speak directly with certified solar engineers in Eastlea.
          </p>
        </div>

        {/* Live Harare CAT Clock & Walk-In Status Readout (Unboxed Typographic Alignment) */}
        <div className="text-xs shrink-0 space-y-0.5 md:text-right">
          <div className="font-mono font-bold text-primary tabular-nums">
            {showroomStatus.statusLabel}
          </div>
          <p className="text-text-muted tabular-nums">{showroomStatus.subLabel}</p>
        </div>
      </header>

      {/* Authentic Eastlea Showroom & Harare Field Showcase Photos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <figure className="relative rounded-2xl overflow-hidden bg-surface-container-high border border-border-subtle shadow-solar-sm aspect-[4/3]">
          <img
            src={SHOWROOM_CONTACT.showroomReceptionUrl}
            alt="Felicity Solar Zimbabwe Eastlea showroom reception desk and walk-in consultation team in Harare"
            className="w-full h-full object-cover object-center block"
            loading="lazy"
            decoding="async"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 text-xs text-surface-white flex items-center justify-between gap-2">
            <span className="font-semibold truncate">Eastlea Reception &amp; Walk-In Consultation Desk</span>
            <span className="font-mono text-primary-fixed shrink-0">45 Glenara Ave S</span>
          </figcaption>
        </figure>

        <figure className="relative rounded-2xl overflow-hidden bg-surface-container-high border border-border-subtle shadow-solar-sm aspect-[4/3]">
          <img
            src={SHOWROOM_CONTACT.showroomExpoUrl}
            alt="Felicity Solar Zimbabwe outdoor product exhibition showcasing solar panels, hybrid inverters, lithium batteries, and submersible borehole pumps"
            className="w-full h-full object-cover object-center block"
            loading="lazy"
            decoding="async"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 text-xs text-surface-white flex items-center justify-between gap-2">
            <span className="font-semibold truncate">Harare Hardware Showcase · Inverters, LiFePO4 &amp; Pumps</span>
            <span className="font-mono text-primary-fixed shrink-0">Official Hub</span>
          </figcaption>
        </figure>
      </div>

      {/* Main 2-column layout on desktop: Two coherent panels without card-in-card nesting */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Physical Location, Roadmap & Opening Hours */}
        <div className="lg:col-span-6 bg-surface-white rounded-2xl p-6 sm:p-7 shadow-solar-sm border border-border-subtle space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-secondary">
                Physical Showroom & Warehouse
              </span>
              <span className="text-xs font-mono font-bold text-primary tabular-nums">
                Harare Time: {showroomStatus.harareTimeFormatted}
              </span>
            </div>
            <h2 className="font-headline-sm text-on-surface">Felicity Solar Zimbabwe HQ</h2>
            <address className="not-italic text-sm text-text-muted flex items-start gap-2 pt-1">
              <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5" aria-hidden="true">
                location_on
              </span>
              <span>{SHOWROOM_CONTACT.address}</span>
            </address>
          </div>

          {/* Vector Schematic Map (Borderless Tonal Well — No Card-in-Card Border) */}
          <div className="w-full rounded-xl bg-surface-container-low relative overflow-hidden py-3 px-3">
            <svg
              aria-label="Harare Eastlea schematic roadmap"
              className="w-full h-32"
              fill="none"
              viewBox="0 0 340 110"
              xmlns="http://www.w3.org/2000/svg"
            >
              <line stroke="#c1c9be" strokeLinecap="round" strokeWidth="7" x1="10" x2="330" y1="20" y2="20" />
              <line stroke="#a0d3a6" strokeLinecap="round" strokeWidth="8" x1="170" x2="170" y1="10" y2="105" />
              <line stroke="#c1c9be" strokeLinecap="round" strokeWidth="6" x1="20" x2="320" y1="90" y2="90" />
              <line stroke="#c1c9be" strokeDasharray="4 4" strokeWidth="3" x1="60" x2="60" y1="20" y2="90" />
              <line stroke="#c1c9be" strokeDasharray="4 4" strokeWidth="3" x1="280" x2="280" y1="20" y2="90" />

              <text fill="#414941" fontSize="8" fontWeight="700" letterSpacing="0.5" x="18" y="14">
                SAMORA MACHEL AVE (CORRIDOR)
              </text>
              <text fill="#414941" fontSize="8" fontWeight="700" letterSpacing="0.5" x="18" y="103">
                ROBERT MUGABE RD / ENTERPRISE
              </text>
              <text
                fill="#023616"
                fontSize="8.5"
                fontWeight="800"
                transform="rotate(90 178 58)"
                x="178"
                y="58"
              >
                GLENARA AVE SOUTH
              </text>

              <circle cx="170" cy="55" fill="#023616" fillOpacity="0.18" r="14" />
              <circle cx="170" cy="55" fill="#F59E0B" r="8" />
              <circle cx="170" cy="55" fill="#ffffff" r="3" />

              <rect fill="#023616" height="34" rx="4" width="138" x="188" y="38" />
              <text fill="#ffffff" fontSize="8" fontWeight="700" x="195" y="51">
                FELICITY SOLAR HQ
              </text>
              <text fill="#bbefc1" fontSize="7.5" fontWeight="500" x="195" y="64">
                45 Glenara Ave S, Eastlea
              </text>
            </svg>

            <div className="mt-1 flex items-center justify-between text-xs">
              <span className="text-text-muted flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px] text-primary">navigation</span>
                Direct access off Samora Machel Ave
              </span>
              <span className="font-bold text-primary">Harare East</span>
            </div>
          </div>

          {/* Operating Hours Table with Hairline Dividers */}
          <div className="border-t border-outline-variant/20 pt-4 space-y-3">
            <span className="text-xs font-semibold text-on-surface block">
              Showroom Walk-In & Dispatch Hours (CAT)
            </span>
            <div className="divide-y divide-outline-variant/15 text-xs text-on-surface-variant">
              <div className="py-2 flex items-center justify-between">
                <span>Monday – Friday (Full Consultations)</span>
                <span className="font-mono font-bold text-on-surface tabular-nums">08:00 – 17:00</span>
              </div>
              <div className="py-2 flex items-center justify-between">
                <span>Saturday (Inspections & Sales)</span>
                <span className="font-mono font-bold text-on-surface tabular-nums">08:30 – 13:00</span>
              </div>
              <div className="py-2 flex items-center justify-between">
                <span>Sunday & Public Holidays</span>
                <span className="text-secondary font-semibold">WhatsApp 24/7 Emergency Desk</span>
              </div>
            </div>
          </div>

          {/* Directions Button */}
          <a
            className="min-h-[46px] w-full flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-container text-on-primary text-sm font-bold shadow-solar-sm transition-transform active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            href={SHOWROOM_CONTACT.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="material-symbols-outlined text-[18px]">directions</span>
            <span>Get Directions via Google Maps</span>
          </a>
        </div>

        {/* Right Column: Telephony Directory & Delivery Coverage */}
        <div className="lg:col-span-6 bg-surface-white rounded-2xl p-6 sm:p-7 shadow-solar-sm border border-border-subtle space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-bold text-primary">
              Direct Contact & Dispatch
            </span>
            <h2 className="font-headline-sm text-on-surface">Harare Engineering Hotlines</h2>
            <p className="font-body-sm text-text-muted">Speak directly with certified solar engineers:</p>
          </div>

          {/* Clean Flat Telephony Directory */}
          <div className="divide-y divide-outline-variant/20 border-y border-outline-variant/20 text-sm">
            <a
              href={`tel:${SHOWROOM_CONTACT.econetClean}`}
              className="py-3 flex items-center justify-between hover:bg-surface-container-low/50 px-1 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px] text-primary">phone_in_talk</span>
                <div>
                  <span className="text-xs text-text-muted font-semibold block">Econet Sales & Engineering</span>
                  <span className="font-mono font-bold text-on-surface tabular-nums">{SHOWROOM_CONTACT.econet}</span>
                </div>
              </div>
              <span className="text-xs font-bold text-primary underline">Call Direct</span>
            </a>

            <a
              href={`tel:${SHOWROOM_CONTACT.netoneClean}`}
              className="py-3 flex items-center justify-between hover:bg-surface-container-low/50 px-1 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px] text-primary">phone_in_talk</span>
                <div>
                  <span className="text-xs text-text-muted font-semibold block">NetOne Support Desk</span>
                  <span className="font-mono font-bold text-on-surface tabular-nums">{SHOWROOM_CONTACT.netone}</span>
                </div>
              </div>
              <span className="text-xs font-bold text-primary underline">Call Direct</span>
            </a>

            <a
              href={`tel:${SHOWROOM_CONTACT.landlineClean}`}
              className="py-3 flex items-center justify-between hover:bg-surface-container-low/50 px-1 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px] text-outline">call</span>
                <div>
                  <span className="text-xs text-text-muted font-semibold block">Harare Showroom Landline</span>
                  <span className="font-mono font-bold text-on-surface tabular-nums">{SHOWROOM_CONTACT.landline}</span>
                </div>
              </div>
              <span className="text-xs font-bold text-primary underline">Call Direct</span>
            </a>
          </div>

          {/* Primary Action */}
          <a
            className="min-h-[46px] w-full flex items-center justify-center gap-2.5 rounded-xl bg-whatsapp-green hover:opacity-95 text-surface-white font-bold text-sm shadow-solar-sm transition-transform active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp-green"
            href={`https://wa.me/${SHOWROOM_CONTACT.econetClean}?text=${encodeURIComponent('Hi Felicity Solar Zimbabwe, I have an inquiry about visiting your Eastlea showroom.')}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="material-symbols-outlined text-[22px]">chat</span>
            <span>Chat on WhatsApp Technical Desk</span>
          </a>

          {/* Coverage & Guarantees */}
          <div className="space-y-3 pt-2 text-xs text-on-surface-variant">
            <div className="space-y-1">
              <span className="font-semibold text-on-surface block">Installation & Delivery Coverage</span>
              <p className="leading-relaxed text-text-muted">
                Greater Harare, Chitungwiza, Ruwa, Norton (Suburbs: Eastlea, Highlands, Borrowdale, Avondale, Greendale, Waterfalls, Workington, Mount Pleasant) with nationwide insured freight across Zimbabwe.
              </p>
            </div>

            <div className="border-t border-outline-variant/20 pt-3 flex items-center gap-4 text-[11px] text-text-muted flex-wrap">
              <span className="flex items-center gap-1 font-semibold text-primary">
                <span className="material-symbols-outlined text-[16px] text-solar-amber">verified</span>
                ZERA Partner Standards
              </span>
              <span>·</span>
              <span className="flex items-center gap-1 font-semibold text-primary">
                <span className="material-symbols-outlined text-[16px] text-primary">published_with_changes</span>
                Eastlea Spares & RMA Depot
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
