import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { Language } from '../../types';

interface OfflineIndicatorProps {
  language?: Language;
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({ language = 'ne' }) => {
  const isOnline = useOnlineStatus();
  const isNe = language === 'ne';

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed left-3 right-3 sm:right-auto sm:left-4 bottom-[calc(7.6rem+env(safe-area-inset-bottom,0px))] lg:bottom-4 z-50 flex items-center gap-2.5 rounded-2xl bg-[#0B1933] border border-amber-400/45 px-3.5 py-2.5 text-xs font-medium text-amber-50 shadow-2xl backdrop-blur-md"
    >
      <WifiOff className="h-4 w-4 text-amber-300 shrink-0" aria-hidden="true" />
      <div className="min-w-0">
        <span className="font-bold text-white block leading-tight">
          {isNe ? 'अफलाइन मोड सक्रिय' : 'Offline Mode Active'}
        </span>
        <span className="text-[11px] text-slate-200 block leading-tight mt-0.5">
          {isNe
            ? 'सबै क्याल्कुलेटर र सेभ गरिएका पाठहरू चल्छन्।'
            : 'All calculators & saved packs stay available offline.'}
        </span>
      </div>
    </div>
  );
};
