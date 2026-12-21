import React, { useState } from 'react';
import { SHOWROOM_CONTACT, SUBURBS_COVERED } from '../data/solarData';
import { LegalDocTab } from './LegalModal';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialContext?: string;
  onOpenLegalDoc?: (doc: LegalDocTab) => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  initialContext = 'Residential Solar Consultation',
  onOpenLegalDoc,
}) => {
  const [suburb, setSuburb] = useState('Eastlea');
  const [propertyType, setPropertyType] = useState('Suburban Home');
  const [systemInterest, setSystemInterest] = useState('5kVA Standard (Most Popular)');
  const [hasBorehole, setHasBorehole] = useState(true);
  const [isDiasporaBuyer, setIsDiasporaBuyer] = useState(false);
  const [diasporaCountry, setDiasporaCountry] = useState('United Kingdom (UK)');
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(false);

  if (!isOpen) return null;

  const handleWhatsAppSend = (e: React.FormEvent) => {
    e.preventDefault();
    const query = [
      `Hi Felicity Solar Zimbabwe (Eastlea Hub),`,
      isDiasporaBuyer
        ? `I am inquiring from the DIASPORA (${diasporaCountry}) for a property in Zimbabwe:`
        : `I would like a fast quotation / site survey assessment:`,
      `• System of interest: ${systemInterest}`,
      `• Property type: ${propertyType}`,
      `• Installation Location: ${suburb}, Zimbabwe`,
      `• Has Borehole Pump: ${hasBorehole ? 'Yes' : 'No'}`,
      isDiasporaBuyer ? `• Handover Mode: Requesting WhatsApp Video Site Survey & Itemized USD Invoice` : '',
      fullName ? `• Name: ${fullName}` : '',
      phoneNumber ? `• Contact: ${phoneNumber}` : '',
      `• Inquired via: ${initialContext}`,
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/${SHOWROOM_CONTACT.econetClean}?text=${encodeURIComponent(query)}`;

    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
    >
      <div className="w-full max-w-lg bg-surface-white rounded-t-2xl sm:rounded-2xl shadow-solar-md p-5 sm:p-6 max-h-[92vh] overflow-y-auto no-scrollbar flex flex-col gap-4 border border-border-subtle">
        <div className="flex items-center justify-between border-b border-border-subtle pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-primary-fixed text-on-primary-fixed flex items-center justify-center font-bold shadow-solar-sm">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">bolt</span>
            </div>
            <div>
              <h3 id="quote-modal-title" className="text-base sm:text-lg font-bold text-primary leading-tight text-balance">
                Request Solar Quotation
              </h3>
              <p className="text-xs text-text-muted">Eastlea Harare Technical Hub · Direct Dispatch</p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="w-8 h-8 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center justify-center text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            ✕
          </button>
        </div>

        {/* Buyer Location Mode Toggle (Harare Local vs Diaspora Property Owner) */}
        <div className="grid grid-cols-2 gap-1.5 p-1 bg-surface-container-low rounded-xl border border-outline-variant/30 text-xs">
          <button
            type="button"
            onClick={() => setIsDiasporaBuyer(false)}
            className={`py-2 px-3 rounded-lg font-bold transition-all whitespace-nowrap ${
              !isDiasporaBuyer
                ? 'bg-primary text-on-primary shadow-solar-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Local Zimbabwe Buyer
          </button>
          <button
            type="button"
            onClick={() => setIsDiasporaBuyer(true)}
            className={`py-2 px-3 rounded-lg font-bold transition-all whitespace-nowrap ${
              isDiasporaBuyer
                ? 'bg-primary text-on-primary shadow-solar-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Diaspora Buyer (UK/SA/US)
          </button>
        </div>

        {isDiasporaBuyer && (
          <div className="py-2.5 border-y border-outline-variant/30 text-xs text-on-surface-variant space-y-1">
            <span className="font-bold text-primary block">
              Diaspora Remote Turnkey Protocol Active
            </span>
            <p className="leading-relaxed">
              Includes free Harare family home site survey, itemized USD proforma invoice, and live WhatsApp video handover upon commissioning.
            </p>
          </div>
        )}

        <form onSubmit={handleWhatsAppSend} className="flex flex-col gap-3.5 text-sm">
          <div>
            <label htmlFor="system-select" className="block text-xs font-semibold text-on-surface mb-1">
              Select Solar System / Power Tier
            </label>
            <select
              id="system-select"
              value={systemInterest}
              onChange={(e) => setSystemInterest(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-outline-variant bg-surface text-on-surface font-medium text-sm focus:ring-2 focus:ring-primary focus:outline-none focus:border-transparent transition-all"
            >
              <option value="5kVA Standard (Most Popular)">5kVA Hybrid + 5.12kWh LiFePO4 ($2,650 Turnkey)</option>
              <option value="3kVA Essential Backup">3kVA Hybrid + 2.56kWh Lithium ($1,450 Turnkey)</option>
              <option value="8kVA Heavy Duty Hybrid">8kVA Heavy Duty + 10.24kWh Lithium ($4,250 Turnkey)</option>
              <option value="10kVA - 15kVA Commercial">10kVA Three-Phase + 15.36kWh ($5,900 Turnkey)</option>
              <option value="Solar Borehole Direct Pumping Kit">Solar Borehole Direct Pumping Kit ($1,850 Turnkey)</option>
              <option value="Lithium Battery Upgrade Only">Lithium Battery Retrofit (Upgrade from Lead-Acid)</option>
              <option value="Custom Energy Audit & Site Survey">Custom Energy Audit & Site Survey</option>
            </select>
          </div>

          {isDiasporaBuyer && (
            <div>
              <label htmlFor="diaspora-country" className="block text-xs font-semibold text-on-surface mb-1">
                Your Current Location (Diaspora)
              </label>
              <select
                id="diaspora-country"
                value={diasporaCountry}
                onChange={(e) => setDiasporaCountry(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-outline-variant bg-surface text-on-surface font-medium text-sm focus:ring-2 focus:ring-primary focus:outline-none"
              >
                <option value="United Kingdom (UK)">United Kingdom (UK)</option>
                <option value="South Africa (SA)">South Africa (SA)</option>
                <option value="Australia / New Zealand">Australia / New Zealand</option>
                <option value="USA / Canada">USA / Canada</option>
                <option value="Other International">Other International Location</option>
              </select>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="suburb-select" className="block text-xs font-semibold text-on-surface mb-1">
                Harare Installation Suburb
              </label>
              <select
                id="suburb-select"
                value={suburb}
                onChange={(e) => setSuburb(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-outline-variant bg-surface text-on-surface font-medium text-sm focus:ring-2 focus:ring-primary focus:outline-none focus:border-transparent transition-all"
              >
                {SUBURBS_COVERED.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
                <option value="Other Area (Zimbabwe)">Other Area (Outside Harare)</option>
              </select>
            </div>

            <div>
              <label htmlFor="property-select" className="block text-xs font-semibold text-on-surface mb-1">
                Property Type
              </label>
              <select
                id="property-select"
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-outline-variant bg-surface text-on-surface font-medium text-sm focus:ring-2 focus:ring-primary focus:outline-none focus:border-transparent transition-all"
              >
                <option value="Suburban Home">Suburban Home</option>
                <option value="Townhouse / Apartment">Townhouse / Flat</option>
                <option value="Commercial / Office">Office / Commercial</option>
                <option value="Farm / Agricultural Plot">Farm / Plot</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2.5 py-2">
            <input
              type="checkbox"
              id="borehole-check"
              checked={hasBorehole}
              onChange={(e) => setHasBorehole(e.target.checked)}
              className="w-4 h-4 rounded text-primary focus:ring-primary cursor-pointer shrink-0"
            />
            <label htmlFor="borehole-check" className="text-xs text-on-surface font-medium cursor-pointer">
              System must support submersible borehole / booster pump
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="full-name" className="block text-xs font-semibold text-on-surface mb-1">
                Your Name (Optional)
              </label>
              <input
                id="full-name"
                type="text"
                maxLength={80}
                placeholder="e.g. Tendai M."
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-outline-variant bg-surface text-on-surface text-sm focus:ring-2 focus:ring-primary focus:outline-none focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label htmlFor="phone-number" className="block text-xs font-semibold text-on-surface mb-1">
                {isDiasporaBuyer ? 'WhatsApp (+44 / +27)' : 'Phone Number'}
              </label>
              <input
                id="phone-number"
                type="tel"
                maxLength={30}
                placeholder={isDiasporaBuyer ? '+44 7... / +27...' : '077... / 071...'}
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-outline-variant bg-surface text-on-surface text-sm focus:ring-2 focus:ring-primary focus:outline-none focus:border-transparent transition-all tabular-nums"
              />
            </div>
          </div>

          <div className="flex items-start gap-2.5 pt-1">
            <input
              type="checkbox"
              id="quote-privacy-consent"
              required
              checked={consentAccepted}
              onChange={(e) => setConsentAccepted(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded text-primary focus:ring-primary cursor-pointer shrink-0"
            />
            <label htmlFor="quote-privacy-consent" className="text-[11px] leading-relaxed text-text-muted cursor-pointer">
              I consent to sending these inquiry details via WhatsApp to Felicity Solar Zimbabwe for my quotation &amp; site survey (not stored on a website database), in line with the{' '}
              <button
                type="button"
                onClick={() => onOpenLegalDoc?.('privacy')}
                className="font-semibold text-primary underline hover:opacity-80"
              >
                Privacy Policy
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onOpenLegalDoc?.('terms')}
                className="font-semibold text-primary underline hover:opacity-80"
              >
                Terms &amp; Conditions
              </button>
              .
            </label>
          </div>

          <div className="flex flex-col gap-2 pt-1">
            <button
              type="submit"
              disabled={!consentAccepted}
              className="w-full min-h-[48px] py-3 px-4 bg-whatsapp-green hover:opacity-95 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed text-surface-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-solar-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp-green"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">chat</span>
              <span>
                {isDiasporaBuyer
                  ? 'Request Diaspora Survey & Quote on WhatsApp'
                  : 'Send Inquiry to WhatsApp Desk'}
              </span>
            </button>

            <a
              href={`tel:${SHOWROOM_CONTACT.econetClean}`}
              className="w-full min-h-[44px] py-2.5 px-4 bg-surface-container-low hover:bg-surface-container text-primary font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary border border-outline-variant/30"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">call</span>
              <span className="tabular-nums">Call Econet Direct: {SHOWROOM_CONTACT.econet}</span>
            </a>
          </div>

          <p className="text-[11px] text-center text-text-muted text-pretty">
            Indicative estimates only · Final pricing confirmed on official stamped Proforma Invoice after site survey.
          </p>
        </form>
      </div>
    </div>
  );
};
