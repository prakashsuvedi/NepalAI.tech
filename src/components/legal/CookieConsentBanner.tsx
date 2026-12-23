import React, { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { Language, ThemeMode } from '../../types';
import { loadAdSenseScriptIfConfigured } from '../../utils/adsenseConfig';

interface CookieConsentBannerProps {
  theme: ThemeMode;
  language: Language;
  onOpenPrivacy: () => void;
}

const STORAGE_KEY = 'nepalai_cookie_consent_v1';

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  theme,
  language,
  onOpenPrivacy,
}) => {
  const [visible, setVisible] = useState(false);
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'accepted') {
        loadAdSenseScriptIfConfigured();
        return;
      }
      if (!saved) {
        const t = window.setTimeout(() => setVisible(true), 4500);
        return () => window.clearTimeout(t);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const choose = (choice: 'accepted' | 'essential') => {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // ignore
    }
    if (choice === 'accepted') {
      loadAdSenseScriptIfConfigured();
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label={isNe ? 'कुकी तथा गोपनीयता सूचना' : 'Cookie and privacy notice'}
      className={`hidden sm:flex fixed left-4 bottom-4 z-40 max-w-sm flex-col gap-2.5 rounded-2xl border p-4 shadow-xl backdrop-blur-md ${
        isDark ? 'border-white/15 bg-[#0B1933]/95 text-slate-100' : 'border-[#CFE1F9] bg-white/95 text-[#0A254E]'
      }`}
    >
      <div className="flex items-start gap-2.5 text-xs leading-relaxed">
        <ShieldCheck className="h-4 w-4 text-[#0E63E5] dark:text-[#60A5FA] shrink-0 mt-0.5" />
        <p>
          {isNe
            ? 'हामी राम्रो अनुभव र गोपनीयता अनुकूल विज्ञापनका लागि कुकी प्रयोग गर्छौं। '
            : 'We use essential storage and optional cookies for analytics/ads. '}
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-[#0E63E5] dark:text-[#60A5FA] font-semibold underline cursor-pointer"
          >
            {isNe ? 'गोपनीयता नीति' : 'Privacy Policy'}
          </button>
        </p>
      </div>
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => choose('essential')}
          className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
            isDark ? 'border-white/15 text-slate-200 hover:bg-white/10' : 'border-[#CFE1F9] text-[#2B4770] hover:bg-[#F3F8FE]'
          }`}
        >
          {isNe ? 'आवश्यक मात्र' : 'Essential Only'}
        </button>
        <button
          type="button"
          onClick={() => choose('accepted')}
          className="px-3 py-1.5 rounded-lg bg-[#0E63E5] hover:bg-[#0B52BD] text-white text-xs font-bold cursor-pointer"
        >
          {isNe ? 'स्वीकार गर्नुहोस्' : 'Accept'}
        </button>
      </div>
    </div>
  );
};
