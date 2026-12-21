import React from 'react';
import { SHOWROOM_CONTACT } from '../data/solarData';

interface WhatsAppFabProps {
  customMessage?: string;
}

export const WhatsAppFab: React.FC<WhatsAppFabProps> = ({ customMessage }) => {
  const message = customMessage || 'Hi Felicity Solar Zimbabwe, I have an inquiry about your solar systems.';
  const whatsappUrl = `https://wa.me/${SHOWROOM_CONTACT.econetClean}?text=${encodeURIComponent(message)}`;

  return (
    <a
      aria-label="Direct WhatsApp Consultation"
      className="fixed bottom-6 right-5 sm:right-6 z-40 w-14 h-14 bg-whatsapp-green hover:opacity-95 active:scale-95 rounded-full flex items-center justify-center text-surface-white whatsapp-pulse shadow-solar-md transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp-green"
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      title="Chat with Felicity Solar Engineer on WhatsApp"
    >
      <span className="material-symbols-outlined text-[30px]" aria-hidden="true">chat</span>
    </a>
  );
};
