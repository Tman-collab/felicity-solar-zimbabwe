/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { TabType } from './types/solar';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppFab } from './components/WhatsAppFab';
import { QuoteModal } from './components/QuoteModal';
import { LegalModal, LegalDocTab } from './components/LegalModal';
import { PrivacyNoticeBanner } from './components/PrivacyNoticeBanner';
import { SystemsScreen } from './components/screens/SystemsScreen';
import { CalculatorScreen } from './components/screens/CalculatorScreen';
import { PackagesScreen } from './components/screens/PackagesScreen';
import { ProjectsScreen } from './components/screens/ProjectsScreen';
import { EastleaScreen } from './components/screens/EastleaScreen';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('systems');
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteContext, setQuoteContext] = useState<string>('General Consultation');
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocTab | null>(null);
  const [selectedTierIndex, setSelectedTierIndex] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('fsz_selected_tier');
      if (saved !== null) return Number(saved);
    } catch {
      // fallback
    }
    return 1;
  });

  useEffect(() => {
    try {
      localStorage.setItem('fsz_selected_tier', String(selectedTierIndex));
    } catch {
      // ignore storage errors
    }
  }, [selectedTierIndex]);

  // Handle hash changes to sync with website navigation links (e.g. #projects, #calculator, #privacy)
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (hash === 'privacy' || hash === 'privacy-policy') {
        setActiveLegalDoc('privacy');
      } else if (hash === 'terms' || hash === 'terms-and-conditions') {
        setActiveLegalDoc('terms');
      } else if (hash === 'cookies' || hash === 'storage') {
        setActiveLegalDoc('cookies');
      } else if (hash === 'projects' || hash === 'projects-harare' || hash === 'reviews') {
        setActiveTab('projects');
      } else if (hash === 'calculator' || hash === 'load-calculator') {
        setActiveTab('calculator');
      } else if (hash === 'packages' || hash === 'packages-catalog') {
        setActiveTab('packages');
      } else if (hash === 'eastlea' || hash === 'contact-eastlea') {
        setActiveTab('eastlea');
      } else if (hash === 'systems' || hash === 'home') {
        setActiveTab('systems');
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleOpenQuoteModal = (context: string = 'General Consultation') => {
    setQuoteContext(context);
    setIsQuoteModalOpen(true);
  };

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    window.location.hash = tab;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col font-sans antialiased selection:bg-primary-fixed selection:text-on-primary-fixed">
      {/* Website Top Header & Emergency Harare Banner */}
      <Header
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onOpenQuoteModal={handleOpenQuoteModal}
      />

      {/* Website Main Content Area */}
      <main className="flex-1 w-full pt-[100px] pb-8">
        {activeTab === 'systems' && (
          <SystemsScreen
            setActiveTab={handleTabChange}
            onOpenQuoteModal={handleOpenQuoteModal}
            selectedTierIdx={selectedTierIndex}
            setSelectedTierIdx={setSelectedTierIndex}
          />
        )}
        {activeTab === 'calculator' && (
          <CalculatorScreen
            selectedTierIndex={selectedTierIndex}
            setSelectedTierIndex={setSelectedTierIndex}
          />
        )}
        {activeTab === 'packages' && (
          <PackagesScreen onOpenQuoteModal={handleOpenQuoteModal} />
        )}
        {activeTab === 'projects' && (
          <ProjectsScreen onOpenQuoteModal={handleOpenQuoteModal} />
        )}
        {activeTab === 'eastlea' && <EastleaScreen />}
      </main>

      {/* Global Corporate Website Footer */}
      <Footer
        setActiveTab={handleTabChange}
        onOpenQuoteModal={handleOpenQuoteModal}
        onOpenLegalDoc={setActiveLegalDoc}
      />

      {/* Non-intrusive Zimbabwe Privacy & Local Storage Notice */}
      <PrivacyNoticeBanner onOpenLegalDoc={setActiveLegalDoc} />

      {/* Sticky Bottom Floating WhatsApp Action Button */}
      <WhatsAppFab
        customMessage={`Hi Felicity Solar Zimbabwe, I have an inquiry about your solar systems`}
      />

      {/* Interactive Quotation Modal */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        initialContext={quoteContext}
        onOpenLegalDoc={(doc) => {
          setIsQuoteModalOpen(false);
          setActiveLegalDoc(doc);
        }}
      />

      {/* Zimbabwe Legal & Compliance Modal (Privacy, Terms, Cookies/Storage) */}
      <LegalModal
        activeDoc={activeLegalDoc}
        onSelectDoc={setActiveLegalDoc}
        onClose={() => setActiveLegalDoc(null)}
      />
    </div>
  );
}
