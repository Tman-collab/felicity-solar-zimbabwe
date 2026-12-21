import React from 'react';
import { SolarPackage } from '../types/solar';
import { SHOWROOM_CONTACT } from '../data/solarData';

interface SpecSheetModalProps {
  pkg: SolarPackage | null;
  onClose: () => void;
}

export const SpecSheetModal: React.FC<SpecSheetModalProps> = ({ pkg, onClose }) => {
  if (!pkg) return null;

  const refCode = `FSZ-${pkg.id.toUpperCase()}-2026`;
  const todayStr = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const handlePrint = () => {
    window.print();
  };

  const whatsappProformaUrl = `https://wa.me/${SHOWROOM_CONTACT.econetClean}?text=${encodeURIComponent(
    `Hi Felicity Solar Zimbabwe (Eastlea Hub), please send an official stamped Proforma Invoice for ${pkg.name} (Ref: ${refCode}) priced at $${pkg.priceUsd} USD.`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spec-sheet-title"
    >
      <div className="w-full max-w-3xl bg-surface-white rounded-t-2xl sm:rounded-2xl shadow-solar-md p-5 sm:p-8 max-h-[92vh] overflow-y-auto no-scrollbar flex flex-col gap-6 border border-border-subtle">
        {/* Top Document Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-secondary">
              <span>Technical Datasheet & Proforma BoQ</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">Ref: {refCode}</span>
            </div>
            <h2 id="spec-sheet-title" className="font-headline-md text-on-surface text-balance">
              {pkg.name} ({pkg.capacity})
            </h2>
            <p className="text-xs text-text-muted">
              Issued by {SHOWROOM_CONTACT.name} · {SHOWROOM_CONTACT.address} · Date: {todayStr}
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close specification sheet"
            className="w-9 h-9 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center justify-center text-sm font-bold shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            ✕
          </button>
        </div>

        {/* Summary Key Parameters Strip (Unboxed Hairline Band — Zero Nested Box) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-3 border-y border-outline-variant/30 text-xs">
          <div>
            <span className="text-text-muted block">Turnkey USD Price</span>
            <span className="text-lg font-extrabold text-primary font-mono tabular-nums">
              ${pkg.priceUsd.toLocaleString()} USD
            </span>
          </div>
          <div>
            <span className="text-text-muted block">MPPT Window</span>
            <span className="font-semibold text-on-surface font-mono tabular-nums">{pkg.mpptVoltageRange}</span>
          </div>
          <div>
            <span className="text-text-muted block">LiFePO4 Rating</span>
            <span className="font-semibold text-on-surface tabular-nums">{pkg.batteryCycleLife}</span>
          </div>
          <div>
            <span className="text-text-muted block">Outage Autonomy</span>
            <span className="font-bold text-primary tabular-nums">{pkg.loadSheddingHours}</span>
          </div>
        </div>

        {/* Bill of Quantities (BoQ) Table */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-on-surface">
            Itemized Bill of Quantities (Turnkey Supply & Rigging)
          </h3>
          <div className="border-t border-b border-outline-variant/40 divide-y divide-outline-variant/25 text-xs">
            <div className="hidden sm:grid py-2.5 grid-cols-12 gap-3 font-semibold text-text-muted">
              <div className="col-span-2">Part Code</div>
              <div className="col-span-3">Component</div>
              <div className="col-span-5">Engineering Specification</div>
              <div className="col-span-2 text-right">Qty</div>
            </div>
            {pkg.boqItems.map((row) => (
              <div
                key={row.itemCode}
                className="py-3 flex flex-col sm:grid sm:grid-cols-12 gap-1.5 sm:gap-3 sm:items-baseline"
              >
                <div className="flex items-center justify-between sm:block sm:col-span-2">
                  <span className="font-mono font-semibold text-secondary tabular-nums">
                    {row.itemCode}
                  </span>
                  <span className="sm:hidden font-mono font-bold text-primary tabular-nums">
                    Qty: {row.qty}
                  </span>
                </div>
                <div className="sm:col-span-3 font-semibold text-on-surface">
                  {row.component}
                </div>
                <div className="sm:col-span-5 text-on-surface-variant leading-relaxed">
                  {row.specification}
                </div>
                <div className="hidden sm:block sm:col-span-2 text-right font-mono font-bold text-primary tabular-nums">
                  {row.qty}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Switchgear, Compliance & Diaspora Handover Notes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs border-t border-outline-variant/25 pt-4">
          <div className="space-y-1">
            <span className="font-bold text-on-surface block">
              Protection & Switchgear Included
            </span>
            <p className="text-text-muted leading-relaxed">{pkg.switchgearIncluded}</p>
          </div>
          <div className="space-y-1">
            <span className="font-bold text-on-surface block">
              Local Harare Warranty & Compliance
            </span>
            <p className="text-text-muted leading-relaxed">
              {pkg.warrantySummary}. Backed by in-house diagnostic bench & spares depot at 45 Glenara Ave S, Eastlea.
            </p>
          </div>
        </div>

        <p className="text-[11px] text-text-muted leading-relaxed border-t border-outline-variant/20 pt-3">
          <strong>Regulatory &amp; Pricing Notice:</strong> Figures above are indicative turnkey estimates subject to a physical or video site survey, exact cabling distance, and applicable ZIMRA VAT. Final binding pricing and full warranty schedules are issued on our official stamped Proforma Invoice. Nothing herein limits statutory rights under Zimbabwe’s Consumer Protection Act [Chapter 14:44].
        </p>

        {/* Action Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-border-subtle">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handlePrint}
              className="flex-1 sm:flex-initial min-h-[44px] px-4 py-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary font-bold text-xs flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                print
              </span>
              <span>Print / Save PDF Spec Sheet</span>
            </button>
          </div>

          <a
            href={whatsappProformaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-whatsapp-green hover:opacity-95 text-surface-white font-bold text-xs flex items-center justify-center gap-2 shadow-solar-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp-green"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              chat
            </span>
            <span>Request Official Stamped Proforma on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};
