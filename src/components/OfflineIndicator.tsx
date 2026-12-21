import React from 'react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-6 left-4 z-50 flex items-center gap-2.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-on-primary shadow-solar-md border border-primary-container"
    >
      <span className="h-2 w-2 rounded-full bg-solar-amber animate-pulse" aria-hidden="true" />
      <span>Offline Mode Active · Using cached Harare USD catalog & sizing tool</span>
    </div>
  );
};
