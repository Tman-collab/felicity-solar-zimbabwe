import React from 'react';
import { TabType } from '../types/solar';
import { SHOWROOM_CONTACT } from '../data/solarData';
import { LegalDocTab } from './LegalModal';

interface FooterProps {
  setActiveTab: (tab: TabType) => void;
  onOpenQuoteModal: (context?: string) => void;
  onOpenLegalDoc: (doc: LegalDocTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onOpenQuoteModal, onOpenLegalDoc }) => {
  return (
    <footer className="w-full bg-surface-white border-t border-border-subtle px-4 sm:px-6 lg:px-8 pt-14 pb-24 sm:pb-16 mt-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
        {/* Col 1: Brand & Engineering Positioning (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          <button
            onClick={() => setActiveTab('systems')}
            className="text-left text-xl font-extrabold text-primary tracking-tight w-fit"
          >
            Felicity Solar Zimbabwe
          </button>
          <p className="font-body-sm text-text-muted leading-relaxed text-pretty max-w-sm">
            Official Harare technical showroom, wholesale importer, and turnkey solar engineering hub. Overcoming Zimbabwean load-shedding with Tier-1 LiFePO4 storage and hybrid inverter systems.
          </p>
          <div className="pt-1 flex items-center gap-2 font-bold text-xs text-primary">
            <span className="material-symbols-outlined text-[18px] text-solar-amber shrink-0" aria-hidden="true">
              verified
            </span>
            <span>Official Tier-1 Partner & Local Warranty Center</span>
          </div>
        </div>

        {/* Col 2: Website Navigation Sitemap (2 cols) */}
        <div className="lg:col-span-2 flex flex-col gap-2.5 text-sm">
          <span className="font-bold text-on-surface text-xs">
            Solutions & Tools
          </span>
          <ul className="space-y-2 text-xs font-medium text-on-surface-variant">
            <li>
              <button
                onClick={() => setActiveTab('systems')}
                className="hover:text-primary transition-colors text-left"
              >
                Solar Systems Overview
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab('packages')}
                className="hover:text-primary transition-colors text-left"
              >
                Turnkey USD Packages
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab('calculator')}
                className="hover:text-primary transition-colors text-left"
              >
                Load & Fuel ROI Calculator
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab('projects')}
                className="hover:text-primary transition-colors text-left"
              >
                Harare Case Studies & Reviews
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab('eastlea')}
                className="hover:text-primary transition-colors text-left"
              >
                Eastlea Showroom & Map
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Physical Showroom & Direct Lines (3 cols) */}
        <div className="lg:col-span-3 flex flex-col gap-2.5 text-sm text-on-surface-variant">
          <span className="font-bold text-on-surface text-xs">
            Eastlea Showroom & Hotlines
          </span>
          <div className="flex items-start gap-2 text-xs">
            <span className="material-symbols-outlined text-[16px] text-primary shrink-0 mt-0.5" aria-hidden="true">
              location_on
            </span>
            <span>{SHOWROOM_CONTACT.address}</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="material-symbols-outlined text-[16px] text-primary shrink-0" aria-hidden="true">
              schedule
            </span>
            <span className="tabular-nums">Mon–Fri: 08:00–17:00 · Sat: 08:30–13:00</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="material-symbols-outlined text-[16px] text-primary shrink-0" aria-hidden="true">
              call
            </span>
            <span className="tabular-nums">
              Econet:{' '}
              <a href={`tel:${SHOWROOM_CONTACT.econetClean}`} className="font-bold text-primary underline">
                {SHOWROOM_CONTACT.econet}
              </a>
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="material-symbols-outlined text-[16px] text-primary shrink-0" aria-hidden="true">
              call
            </span>
            <span className="tabular-nums">
              NetOne:{' '}
              <a href={`tel:${SHOWROOM_CONTACT.netoneClean}`} className="font-bold text-primary underline">
                {SHOWROOM_CONTACT.netone}
              </a>
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="material-symbols-outlined text-[16px] text-primary shrink-0" aria-hidden="true">
              mail
            </span>
            <a href={`mailto:${SHOWROOM_CONTACT.email}`} className="font-semibold hover:text-primary break-all">
              {SHOWROOM_CONTACT.email}
            </a>
          </div>
        </div>

        {/* Col 4: Regional Coverage & Direct Quote CTA (3 cols) */}
        <div className="lg:col-span-3 flex flex-col gap-3 text-sm text-on-surface-variant">
          <span className="font-bold text-on-surface text-xs">
            Service Coverage & Dispatch
          </span>
          <p className="text-xs text-text-muted leading-relaxed">
            Greater Harare, Chitungwiza, Ruwa, Norton (Eastlea, Highlands, Borrowdale, Avondale, Greendale, Waterfalls, Workington, Mount Pleasant) with insured nationwide delivery.
          </p>
          <div className="flex flex-col sm:flex-row lg:flex-col gap-2 pt-1">
            <a
              href={`https://wa.me/${SHOWROOM_CONTACT.econetClean}?text=Hi%20Felicity%20Solar%20Zimbabwe%2C%20I%20need%20a%20solar%20consultation`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-whatsapp-green text-surface-white font-bold text-xs shadow-solar-sm hover:opacity-95 transition-all whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                chat
              </span>
              <span>WhatsApp Engineering Desk</span>
            </a>
            <button
              onClick={() => onOpenQuoteModal('Footer Site Survey Request')}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-surface-container-low hover:bg-surface-container text-primary font-semibold text-xs border border-outline-variant/40 transition-colors whitespace-nowrap"
            >
              <span>Book Harare Site Survey</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 sm:pr-20 border-t border-border-subtle flex flex-col gap-3 text-xs text-text-muted">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p>© 2026 Felicity Solar Zimbabwe · 45 Glenara Ave S, Eastlea, Harare.</p>
          <nav aria-label="Legal and compliance" className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-semibold text-on-surface-variant">
            <button
              type="button"
              onClick={() => onOpenLegalDoc('privacy')}
              className="hover:text-primary underline underline-offset-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalDoc('terms')}
              className="hover:text-primary underline underline-offset-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalDoc('cookies')}
              className="hover:text-primary underline underline-offset-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              Cookies &amp; Storage
            </button>
          </nav>
        </div>
        <p className="text-[11px] leading-relaxed">
          Online USD prices and calculator projections are indicative estimates subject to physical site survey and applicable ZIMRA VAT. Operated in compliance with Zimbabwe’s Cyber &amp; Data Protection Act [Chapter 12:07] and Consumer Protection Act [Chapter 14:44].
        </p>
      </div>
    </footer>
  );
};
