import React, { useEffect, useState } from 'react';
import { LegalDocTab } from './LegalModal';

interface PrivacyNoticeBannerProps {
  onOpenLegalDoc: (doc: LegalDocTab) => void;
}

const STORAGE_KEY = 'fsz_privacy_notice_ack';

export const PrivacyNoticeBanner: React.FC<PrivacyNoticeBannerProps> = ({
  onOpenLegalDoc,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const acknowledged = localStorage.getItem(STORAGE_KEY);
      if (acknowledged !== 'true') {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const handleAcknowledge = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    setVisible(false);
  };

  return (
    <aside
      aria-label="Privacy and browser storage notice"
      className="fixed bottom-4 left-4 right-20 sm:right-auto sm:max-w-md z-40 bg-surface-white/95 backdrop-blur-md border border-border-subtle shadow-solar-md rounded-2xl p-3.5 sm:p-4 text-xs text-on-surface-variant"
    >
      <div className="flex flex-col gap-2.5">
        <p className="leading-relaxed text-pretty">
          <strong className="text-on-surface font-semibold">Zero tracking cookies.</strong>{' '}
          We only use local browser storage to save your solar calculator inputs, and quote inquiries hand off directly to WhatsApp under Zimbabwe’s Cyber &amp; Data Protection Act.
        </p>
        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <div className="flex items-center gap-3 text-[11px] font-semibold text-primary">
            <button
              type="button"
              onClick={() => onOpenLegalDoc('privacy')}
              className="underline hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalDoc('cookies')}
              className="underline hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              Storage Notice
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalDoc('terms')}
              className="underline hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              Terms
            </button>
          </div>
          <button
            type="button"
            onClick={handleAcknowledge}
            className="min-h-[34px] px-3.5 py-1.5 rounded-lg bg-primary text-on-primary font-bold text-[11px] hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
          >
            Got it
          </button>
        </div>
      </div>
    </aside>
  );
};
