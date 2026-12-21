import React, { useState, useEffect } from 'react';
import { TabType } from '../types/solar';
import { SHOWROOM_CONTACT } from '../data/solarData';
import { getHarareShowroomStatus } from '../utils/harareTime';

interface HeaderProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  onOpenQuoteModal: (context?: string) => void;
}

const NAV_ITEMS: { id: TabType; label: string }[] = [
  { id: 'systems', label: 'Solar Systems' },
  { id: 'packages', label: 'Turnkey Packages' },
  { id: 'calculator', label: 'Sizing & ROI' },
  { id: 'projects', label: 'Harare Projects' },
  { id: 'eastlea', label: 'Eastlea Showroom' },
];

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, onOpenQuoteModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showroomStatus, setShowroomStatus] = useState(() => getHarareShowroomStatus());

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setShowroomStatus(getHarareShowroomStatus());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const handleNavSelect = (tab: TabType) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 bg-surface-white/95 backdrop-blur-xl shadow-solar-sm border-b border-border-subtle transition-transform duration-200 ${
        isScrolled && !mobileMenuOpen ? '-translate-y-9' : 'translate-y-0'
      }`}
    >
      {/* Top Utility & Showroom Status Bar (36px) */}
      <aside className="h-9 px-4 sm:px-6 lg:px-8 bg-primary text-on-primary text-xs">
        <div className="max-w-7xl mx-auto h-full flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-medium min-w-0 truncate">
            <span className="truncate">45 Glenara Ave S, Eastlea, Harare</span>
            <span className="hidden md:inline text-on-primary-container shrink-0" aria-hidden="true">·</span>
            <span className="hidden md:inline font-mono text-[11px] text-primary-fixed tabular-nums shrink-0">
              {showroomStatus.statusLabel} ({showroomStatus.harareTimeFormatted})
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <a
              href={`tel:${SHOWROOM_CONTACT.econetClean}`}
              className="hidden sm:inline-flex items-center gap-1 text-on-primary hover:text-solar-amber font-mono font-semibold tabular-nums transition-colors"
            >
              <span>Sales: {SHOWROOM_CONTACT.econet}</span>
            </a>
            <a
              className="text-solar-amber font-semibold underline underline-offset-2 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar-amber rounded transition-colors whitespace-nowrap"
              href={`https://wa.me/${SHOWROOM_CONTACT.econetClean}?text=Hi%20Felicity%20Solar%20Zimbabwe%2C%20I%20need%20a%20solar%20consultation`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Desk →
            </a>
          </div>
        </div>
      </aside>

      {/* Main Website Navigation Bar (64px) — Strict 3-Zone Top Bar Contract */}
      <div className="h-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          onClick={() => handleNavSelect('systems')}
          className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg py-1 transition-colors text-[18px] sm:text-[20px] font-extrabold text-primary tracking-tight whitespace-nowrap shrink-0"
        >
          Felicity Solar Zimbabwe
        </button>

        {/* Zone 2: Desktop Website Links */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Main Website Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-2 text-sm font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isActive
                    ? 'border-primary text-primary'
                    : 'border-transparent text-on-surface-variant hover:text-on-surface hover:border-outline-variant'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action Button & Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => onOpenQuoteModal('Website Header Quote')}
            aria-label="Request a Solar Quote"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-whatsapp-green hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp-green active:scale-95 text-surface-white font-bold text-xs transition-all shadow-solar-sm whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[18px] select-none" aria-hidden="true">
              chat
            </span>
            <span>Request Quote</span>
          </button>

          {/* Responsive Website Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle website navigation menu"
            className="lg:hidden w-10 h-10 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Website Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Website Navigation"
          className="lg:hidden bg-surface-white border-t border-border-subtle px-4 pt-3 pb-5 shadow-solar-md space-y-3"
        >
          <div className="flex flex-col divide-y divide-outline-variant/20">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavSelect(item.id)}
                  className={`py-3 text-left text-sm font-semibold flex items-center justify-between ${
                    isActive ? 'text-primary font-bold' : 'text-on-surface'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="material-symbols-outlined text-[18px] text-text-muted" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-2 border-t border-border-subtle text-xs">
            <a
              href={`tel:${SHOWROOM_CONTACT.econetClean}`}
              className="flex-1 min-h-[44px] rounded-xl bg-surface-container-low text-primary font-bold flex items-center justify-center gap-2 border border-outline-variant/30 tabular-nums"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">call</span>
              <span>Call {SHOWROOM_CONTACT.econet}</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuoteModal('Mobile Menu Quote Request');
              }}
              className="flex-1 min-h-[44px] rounded-xl bg-primary text-on-primary font-bold flex items-center justify-center gap-2"
            >
              <span>Book Site Survey</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
