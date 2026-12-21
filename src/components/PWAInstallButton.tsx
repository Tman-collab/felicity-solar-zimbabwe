import React, { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleTrigger = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowGuideModal(true);
    }
  };

  return (
    <>
      <button
        onClick={handleTrigger}
        aria-label="Save Offline Catalog App"
        title="Save app for offline access during load-shedding"
        className={
          compact
            ? 'h-10 px-3 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary font-semibold text-xs flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0'
            : 'min-h-[44px] px-4 py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-primary font-semibold text-xs flex items-center justify-center gap-2 border border-outline-variant/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap'
        }
      >
        <span className="material-symbols-outlined text-[18px] select-none" aria-hidden="true">
          download_for_offline
        </span>
        <span>{compact ? 'Offline App' : 'Install Offline Catalog (3G/4G Ready)'}</span>
      </button>

      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
        >
          <div className="w-full max-w-sm rounded-2xl bg-surface-white p-6 shadow-solar-md border border-border-subtle space-y-4">
            <div className="flex items-center justify-between border-b border-border-subtle pb-3">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[22px]" aria-hidden="true">
                  offline_pin
                </span>
                <h3 id="pwa-guide-title" className="font-headline-sm text-on-surface">
                  Save for Offline Access
                </h3>
              </div>
              <button
                onClick={() => setShowGuideModal(false)}
                aria-label="Close offline guide"
                className="w-8 h-8 rounded-full bg-surface-container text-on-surface flex items-center justify-center text-xs font-bold"
              >
                ✕
              </button>
            </div>

            {isIOS ? (
              <div className="space-y-2.5 text-xs text-on-surface-variant leading-relaxed">
                <p className="font-medium text-on-surface">
                  Install the Felicity Solar Zimbabwe catalog on your iPhone or iPad for zero-data browsing during load-shedding:
                </p>
                <ol className="list-decimal pl-4 space-y-1.5">
                  <li>Tap the <strong>Share</strong> icon in your Safari toolbar.</li>
                  <li>Scroll down and select <strong>Add to Home Screen</strong>.</li>
                  <li>Tap <strong>Add</strong> in the top-right corner.</li>
                </ol>
              </div>
            ) : (
              <div className="space-y-2.5 text-xs text-on-surface-variant leading-relaxed">
                <p className="font-medium text-on-surface">
                  All Harare USD package prices, sizing calculators, and Eastlea contact numbers are cached automatically for offline use.
                </p>
                <p>
                  To add a shortcut to your home screen or desktop, open your browser menu (<strong>⋮</strong>) and select <strong>Install App</strong> or <strong>Add to Home Screen</strong>.
                </p>
              </div>
            )}

            <button
              onClick={() => setShowGuideModal(false)}
              className="w-full min-h-[44px] rounded-xl bg-primary text-on-primary text-xs font-bold hover:bg-primary-container transition-colors"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
};
