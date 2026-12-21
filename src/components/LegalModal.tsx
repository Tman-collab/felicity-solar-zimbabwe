import React, { useEffect, useState } from 'react';
import { SHOWROOM_CONTACT } from '../data/solarData';

export type LegalDocTab = 'privacy' | 'terms' | 'cookies';

interface LegalModalProps {
  activeDoc: LegalDocTab | null;
  onSelectDoc: (doc: LegalDocTab) => void;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  activeDoc,
  onSelectDoc,
  onClose,
}) => {
  const [clearedLocalData, setClearedLocalData] = useState(false);

  useEffect(() => {
    if (!activeDoc) return;
    setClearedLocalData(false);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const handleClearLocalStorage = () => {
    try {
      localStorage.removeItem('fsz_selected_tier');
      localStorage.removeItem('fsz_selected_appliances');
      localStorage.removeItem('fsz_fuel_litres');
      localStorage.removeItem('fsz_privacy_notice_ack');
      setClearedLocalData(true);
    } catch {
      // Ignore storage access errors in private browsing modes
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl bg-surface-white rounded-t-2xl sm:rounded-2xl shadow-solar-md max-h-[90vh] flex flex-col border border-border-subtle overflow-hidden">
        {/* Header */}
        <div className="px-5 sm:px-7 pt-5 pb-4 border-b border-border-subtle flex items-start justify-between gap-4 shrink-0">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-secondary">
              <span>Zimbabwe Legal & Data Compliance</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-text-muted">Updated Dec 2026</span>
            </div>
            <h2 id="legal-modal-title" className="font-headline-md text-on-surface text-balance">
              {activeDoc === 'privacy' && 'Privacy Policy (Zimbabwe Data Protection)'}
              {activeDoc === 'terms' && 'Terms & Conditions of Service'}
              {activeDoc === 'cookies' && 'Cookies & Local Storage Notice'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal document"
            className="w-9 h-9 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center justify-center text-sm font-bold shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            ✕
          </button>
        </div>

        {/* Document Switcher Tabs */}
        <div className="px-5 sm:px-7 py-3 bg-surface-container-low/60 border-b border-border-subtle shrink-0">
          <div
            role="tablist"
            aria-label="Legal policies"
            className="inline-flex items-center gap-1 p-1 bg-surface-white rounded-xl border border-outline-variant/30 overflow-x-auto no-scrollbar max-w-full"
          >
            {(
              [
                { id: 'privacy', label: 'Privacy Policy' },
                { id: 'terms', label: 'Terms & Conditions' },
                { id: 'cookies', label: 'Cookies & Storage' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeDoc === tab.id}
                onClick={() => onSelectDoc(tab.id)}
                className={`inline-flex items-center justify-center shrink-0 min-h-[36px] px-3.5 py-1.5 text-xs font-bold leading-none rounded-lg transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  activeDoc === tab.id
                    ? 'bg-primary text-on-primary shadow-solar-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Legal Body */}
        <div className="px-5 sm:px-7 py-6 overflow-y-auto space-y-6 text-xs sm:text-[13px] leading-relaxed text-on-surface-variant">
          {activeDoc === 'privacy' && (
            <>
              <section className="space-y-2">
                <h3 className="text-sm font-bold text-on-surface">
                  1. Data Controller & Applicable Zimbabwean Law
                </h3>
                <p>
                  This Privacy Policy explains how <strong>{SHOWROOM_CONTACT.name}</strong> (operating from{' '}
                  <strong>{SHOWROOM_CONTACT.address}</strong>) handles personal information in accordance with Zimbabwe’s{' '}
                  <strong>Cyber and Data Protection Act [Chapter 12:07]</strong> and{' '}
                  <strong>Statutory Instrument 155 of 2024</strong> (regulated by the Postal and Telecommunications Regulatory Authority of Zimbabwe — <strong>POTRAZ</strong>).
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-bold text-on-surface">
                  2. What Information We Collect (and What We Do Not)
                </h3>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong>No Website Database or Account Storage:</strong> This website does not require registration, does not run user accounts, and does not process online bank card payments.
                  </li>
                  <li>
                    <strong>Quotation & Site Survey Inquiries:</strong> When you complete our Quotation Modal or contact us directly via WhatsApp, phone, or email, you voluntarily provide details such as your name (optional), phone/WhatsApp number, Harare installation suburb, property type, diaspora country (if applicable), and power requirements. The Quote Modal composes a WhatsApp message directly on your device; your details are only transmitted to our team once you choose to send the message inside WhatsApp.
                  </li>
                  <li>
                    <strong>Third-Party Technical Metadata:</strong> Loading web fonts (Google Fonts), viewing showroom directions (Google Maps), or opening WhatsApp (`wa.me`) initiates standard network requests to Google LLC or Meta Platforms, which receive basic connection metadata (such as your IP address and browser type) under their respective privacy policies.
                  </li>
                </ul>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-bold text-on-surface">
                  3. Purpose & Lawful Basis of Processing
                </h3>
                <p>
                  We process personal details received via WhatsApp, telephone, email, or showroom walk-ins strictly to: (a) prepare itemized solar Bills of Quantities and proforma invoices; (b) schedule physical or video site surveys and turnkey installations; (c) administer equipment warranties and after-sales technical support; and (d) meet statutory fiscal and regulatory obligations in Zimbabwe. We do <strong>not</strong> sell or rent customer personal data to third parties.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-bold text-on-surface">
                  4. Cross-Border Transfers & Retention
                </h3>
                <p>
                  Because WhatsApp messaging infrastructure operates internationally and many clients inquire from the Zimbabwean diaspora (UK, South Africa, USA, Australia), communications initiated via WhatsApp involve cross-border transmission under your explicit consent. Quotation and warranty records are retained only for as long as necessary to service your installation, honor hardware warranty periods, and satisfy Zimbabwean statutory record-keeping rules.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-bold text-on-surface">
                  5. Your Data Protection Rights
                </h3>
                <p>Under the Cyber and Data Protection Act [Chapter 12:07], you have the right to:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Request access to personal information we hold about you.</li>
                  <li>Request correction of inaccurate or incomplete records.</li>
                  <li>Request deletion of your contact details where no statutory or active warranty obligation requires retention.</li>
                  <li>Object to or opt out of direct marketing messages at any time.</li>
                  <li>Lodge a complaint with <strong>POTRAZ</strong> (Data Protection Authority of Zimbabwe) if you believe your data rights have been infringed.</li>
                </ul>
              </section>

              <section className="space-y-1.5 pt-3 border-t border-outline-variant/30">
                <h3 className="text-sm font-bold text-on-surface">6. Privacy & Data Protection Contact</h3>
                <p>
                  To exercise any data subject right or raise a privacy inquiry, contact our Eastlea desk at{' '}
                  <a href={`mailto:${SHOWROOM_CONTACT.email}`} className="font-semibold text-primary underline">
                    {SHOWROOM_CONTACT.email}
                  </a>{' '}
                  or call{' '}
                  <a href={`tel:${SHOWROOM_CONTACT.econetClean}`} className="font-semibold text-primary underline tabular-nums">
                    {SHOWROOM_CONTACT.econet}
                  </a>
                  .
                </p>
              </section>
            </>
          )}

          {activeDoc === 'terms' && (
            <>
              <section className="space-y-2">
                <h3 className="text-sm font-bold text-on-surface">
                  1. Scope & Indicative USD Pricing (Consumer Protection Act [Chapter 14:44])
                </h3>
                <p>
                  All USD package prices, Bills of Quantities (BoQ), and component specifications displayed on this website are{' '}
                  <strong>indicative turnkey estimates</strong> provided for general comparison and budgeting. Final binding pricing—including exact cable run lengths, roof mounting type, distribution board condition, earthing upgrades, applicable <strong>ZIMRA VAT</strong>, and delivery outside Greater Harare—is confirmed only on an official stamped Proforma Invoice issued after a physical or verified video site survey.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-bold text-on-surface">
                  2. Calculator, Autonomy & Fuel Payback Disclaimers
                </h3>
                <p>
                  The interactive Load & Generator Fuel ROI Calculator produces illustrative engineering estimates based on standard Harare solar irradiance and reference fuel costs. Actual backup autonomy and fuel savings depend on real household load profiles, seasonal weather, roof azimuth/shading, and generator usage. Calculator results do not constitute a binding energy-yield guarantee.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-bold text-on-surface">
                  3. Statutory Consumer Rights, Warranties & Returns
                </h3>
                <p>
                  Nothing in these Terms limits or excludes your statutory rights under Zimbabwe’s{' '}
                  <strong>Consumer Protection Act [Chapter 14:44]</strong>, including the implied warranty of quality, safety, and fitness for purpose, or statutory remedies for defective goods or workmanship.
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    <strong>Component Warranties:</strong> Hardware warranties (e.g., 5-Year LiFePO4 battery, 2-Year hybrid inverter, 25-Year linear solar PV performance) are governed by the written warranty schedule on your invoice and serial-number registration.
                  </li>
                  <li>
                    <strong>Fair Warranty Conditions:</strong> Warranties require original proof of purchase and commissioning by qualified technicians. Damage caused by unauthorized tampering, unapproved third-party rewiring, overloading beyond rated capacity, or direct lightning strikes lacking surge/earthing protection may be excluded from manufacturer coverage.
                  </li>
                </ul>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-bold text-on-surface">
                  4. ZERA Solar Installation & Technical Standards
                </h3>
                <p>
                  Turnkey installations are executed in line with applicable Zimbabwe Energy Regulatory Authority (<strong>ZERA</strong>) solar safety regulations, IEC electrical standards, and CBCA product quality requirements. Upon completion of an installation, clients receive handover commissioning tests and completion documentation.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-bold text-on-surface">
                  5. Trademarks & Governing Law
                </h3>
                <p>
                  Product brand names and trademarks displayed on this site remain the property of their respective owners; this website is operated as a Zimbabwean solar engineering and distribution hub based at {SHOWROOM_CONTACT.address}. These Terms are governed by the laws of the <strong>Republic of Zimbabwe</strong>, and disputes are subject to the jurisdiction of the courts of Zimbabwe (without limiting consumer recourse to the Consumer Protection Commission or ZERA).
                </p>
              </section>
            </>
          )}

          {activeDoc === 'cookies' && (
            <>
              <section className="space-y-2">
                <h3 className="text-sm font-bold text-on-surface">
                  1. Zero Tracking or Advertising Cookies
                </h3>
                <p>
                  This website sets <strong>zero HTTP cookies</strong>. We do not deploy Google Analytics, Meta/Facebook Pixel, cross-site behavioral trackers, or third-party advertising cookies.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-bold text-on-surface">
                  2. Strictly Functional Browser Storage Used on Your Device
                </h3>
                <p>
                  To make the site fast and usable on Econet and NetOne mobile networks, we use minimal browser storage that stays strictly on your device and is never sent to any server:
                </p>
                <div className="border-t border-b border-outline-variant/35 divide-y divide-outline-variant/25 mt-2">
                  <div className="py-2.5 grid grid-cols-12 gap-3">
                    <span className="col-span-4 font-mono font-semibold text-on-surface">localStorage</span>
                    <span className="col-span-8">
                      Remembers your selected solar tier, ticked appliances, daily generator fuel input, and dismissal of the privacy notice bar so your sizing session isn’t lost on refresh.
                    </span>
                  </div>
                  <div className="py-2.5 grid grid-cols-12 gap-3">
                    <span className="col-span-4 font-mono font-semibold text-on-surface">PWA Offline Cache</span>
                    <span className="col-span-8">
                      Caches site layout files, fonts, and reference visuals via a browser Service Worker so repeat visits load rapidly over 3G/4G or unstable connections.
                    </span>
                  </div>
                  <div className="py-2.5 grid grid-cols-12 gap-3">
                    <span className="col-span-4 font-mono font-semibold text-on-surface">External Services</span>
                    <span className="col-span-8">
                      Clicking WhatsApp (`wa.me`) or Google Maps (`maps.google.com`) opens external platforms governed by Meta’s and Google’s own cookie and privacy policies.
                    </span>
                  </div>
                </div>
              </section>

              <section className="space-y-3 pt-2">
                <h3 className="text-sm font-bold text-on-surface">
                  3. Manage or Clear Your Local Browser Data
                </h3>
                <p>
                  You can clear all calculator preferences saved by this site in one click below, or clear site data at any time through your browser settings.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleClearLocalStorage}
                    className="min-h-[40px] px-4 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary font-bold text-xs border border-outline-variant/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    Clear Saved Calculator Preferences
                  </button>
                  {clearedLocalData && (
                    <span className="text-xs font-semibold text-primary">
                      Saved browser preferences cleared.
                    </span>
                  )}
                </div>
              </section>
            </>
          )}
        </div>

        {/* Footer Action Bar */}
        <div className="px-5 sm:px-7 py-3.5 border-t border-border-subtle bg-surface-container-low/40 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <p className="text-[11px] text-text-muted">
            {SHOWROOM_CONTACT.name} · 45 Glenara Ave S, Eastlea, Harare, Zimbabwe
          </p>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-5 py-2 rounded-xl bg-primary text-on-primary font-bold text-xs hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
