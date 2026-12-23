import React, { useEffect, useState } from 'react';
import {
  Download,
  Share2,
  PlusSquare,
  X,
  Check,
  Smartphone,
  MoreVertical,
  Copy,
  ExternalLink,
  WifiOff,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { usePWAInstall } from '../../hooks/usePWAInstall';
import { Language, ThemeMode } from '../../types';

interface PWAInstallButtonProps {
  className?: string;
  variant?: 'header' | 'card' | 'inline';
  language?: Language;
  theme?: ThemeMode;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  className = '',
  variant = 'header',
  language = 'ne',
  theme = 'light',
}) => {
  const { isInstallable, isInstalled, isIOS, isAndroid, isInAppBrowser, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [justInstalled, setJustInstalled] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const isNe = language === 'ne';
  const isDark = theme === 'dark';

  if (isInstalled) {
    return null;
  }

  const handleInstallClick = async () => {
    if (isInstallable) {
      const success = await install();
      if (success) {
        setJustInstalled(true);
        setTimeout(() => setJustInstalled(false), 3000);
      }
    } else {
      setShowGuide(true);
    }
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // Ignore clipboard permission failures
    }
  };

  return (
    <>
      {variant === 'header' && (
        <button
          type="button"
          onClick={handleInstallClick}
          aria-label={isNe ? 'नेपालएआई मोबाइल एप डाउनलोड गर्नुहोस्' : 'Download NepalAI Mobile App'}
          title={isNe ? 'एप इन्स्टल गर्नुहोस्' : 'Install NepalAI App'}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#E8F1FD] hover:bg-[#D8E8FC] text-[#0A3572] border border-[#BFD7F7] dark:bg-sky-500/15 dark:hover:bg-sky-500/25 dark:text-sky-200 dark:border-sky-400/35 transition-colors cursor-pointer min-h-[40px] whitespace-nowrap shrink-0 ${className}`}
        >
          {justInstalled ? (
            <>
              <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{isNe ? 'इन्स्टल भयो' : 'Installed'}</span>
            </>
          ) : (
            <>
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{isNe ? 'एप डाउनलोड' : 'Get App'}</span>
            </>
          )}
        </button>
      )}

      {variant === 'inline' && (
        <button
          type="button"
          onClick={handleInstallClick}
          className={`inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA] hover:underline cursor-pointer min-h-[44px] px-1 whitespace-nowrap ${className}`}
        >
          <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            {justInstalled
              ? isNe ? 'एप इन्स्टल भयो' : 'App installed'
              : isInstallable
                ? isNe ? '१-ट्यापमा फोनमा डाउनलोड गर्नुहोस्' : 'Download app in 1 tap'
                : isNe ? 'मोबाइल होम स्क्रिनमा राख्नुहोस्' : 'Install app on your phone'}
          </span>
        </button>
      )}

      {variant === 'card' && (
        <button
          type="button"
          onClick={handleInstallClick}
          className={`w-full flex items-center justify-between gap-3 p-3.5 rounded-2xl border text-left transition-colors cursor-pointer min-h-[60px] active:scale-[0.99] ${
            isDark
              ? 'border-sky-400/30 bg-sky-500/10 hover:bg-sky-500/15 text-white'
              : 'border-[#BFD7F7] bg-[#EEF5FF] hover:bg-[#E1EEFF] text-[#0A254E]'
          } ${className}`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/pwa-192x192.png"
              alt="NepalAI App Icon"
              className="h-10 w-10 rounded-xl border border-black/10 dark:border-white/10 shrink-0"
            />
            <div className="min-w-0">
              <div className="text-sm font-bold leading-tight truncate">
                {justInstalled
                  ? isNe ? 'एप इन्स्टल भयो!' : 'App Installed!'
                  : isNe ? 'नेपालएआई मोबाइल एप डाउनलोड' : 'Download NepalAI App'}
              </div>
              <div className={`text-xs mt-0.5 truncate ${isDark ? 'text-blue-200/80' : 'text-[#335580]'}`}>
                {isInstallable
                  ? isNe ? '१-ट्याप इन्स्टल · छिटो र अफलाइन चल्छ' : '1-tap install · Fast & works offline'
                  : isIOS
                    ? isNe ? 'iPhone / iPad होम स्क्रिनमा थप्नुहोस्' : 'Add to iPhone / iPad Home Screen'
                    : isNe ? 'छिटो, हल्का र अफलाइन क्याल्कुलेटर' : 'Lightweight app · Works on slow data'}
              </div>
            </div>
          </div>
          <span className="shrink-0 h-9 px-3 rounded-xl bg-[#0E63E5] text-white text-xs font-bold inline-flex items-center gap-1.5">
            {justInstalled ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <>
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isNe ? 'राख्नुहोस्' : 'Install'}</span>
              </>
            )}
          </span>
        </button>
      )}

      {/* Guided Platform-Aware Install Sheet */}
      <AnimatePresence>
        {showGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setShowGuide(false)}
            className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/60 p-0 sm:p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={isNe ? 'नेपालएआई एप इन्स्टल गाइड' : 'Install NepalAI App Guide'}
              className={`w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl border p-5 sm:p-6 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] shadow-2xl space-y-4 ${
                isDark
                  ? 'bg-[#0B1933] border-blue-300/20 text-slate-100'
                  : 'bg-white border-[#D6E4F7] text-[#0A254E]'
              }`}
            >
              {/* Mobile drag handle */}
              <div className="sm:hidden w-10 h-1 rounded-full bg-slate-400/40 mx-auto -mt-1 mb-1" aria-hidden="true" />

              <div className={`flex items-center justify-between border-b pb-3.5 ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src="/pwa-192x192.png"
                    alt="NepalAI Icon"
                    className="h-10 w-10 rounded-xl border border-black/10 dark:border-white/15 shrink-0"
                  />
                  <div className="min-w-0">
                    <h3 className="text-base font-bold leading-tight truncate">
                      {isNe ? 'फोनमा NepalAI एप राख्नुहोस्' : 'Install NepalAI on Your Phone'}
                    </h3>
                    <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {isNe ? 'Play Store / App Store बिना नै तुरुन्तै' : 'Free · No app store download needed'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  className={`h-10 w-10 rounded-xl inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                    isDark ? 'text-slate-300 hover:bg-white/10' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                  aria-label={isNe ? 'बन्द गर्नुहोस्' : 'Close installation guide'}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {isInAppBrowser && (
                <div className={`p-3.5 rounded-2xl border text-xs space-y-2 ${
                  isDark ? 'border-amber-400/35 bg-amber-500/10 text-amber-100' : 'border-amber-300 bg-amber-50 text-amber-950'
                }`}>
                  <div className="flex items-center gap-2 font-bold">
                    <ExternalLink className="h-4 w-4 shrink-0" />
                    <span>
                      {isNe ? 'पहिले Chrome वा Safari मा खोल्नुहोस्' : 'Open in Chrome or Safari first'}
                    </span>
                  </div>
                  <p className="leading-relaxed">
                    {isNe
                      ? 'तपाईं Facebook/Messenger/Instagram भित्र हुनुहुन्छ। माथिको ३ थोप्ला मेनुबाट "Open in Browser" थिच्नुहोस् वा तलको लिङ्क कपी गर्नुहोस्।'
                      : 'You are inside an in-app browser. Tap the menu and choose "Open in Browser", or copy this link into Chrome or Safari.'}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyUrl}
                    className={`w-full min-h-[42px] rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                      isDark ? 'border-amber-300/40 bg-amber-400/15 text-amber-100' : 'border-amber-400 bg-white text-amber-900'
                    }`}
                  >
                    {copiedUrl ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    <span>{copiedUrl ? (isNe ? 'लिङ्क कपी भयो' : 'Link copied') : (isNe ? 'लिङ्क कपी गर्नुहोस्' : 'Copy link')}</span>
                  </button>
                </div>
              )}

              <div className="space-y-2.5 text-sm leading-relaxed">
                {isIOS ? (
                  <>
                    <div className={`flex items-start gap-3 p-3.5 rounded-2xl border ${
                      isDark ? 'bg-white/[0.04] border-white/10' : 'bg-[#F5F9FF] border-[#DCE8F9]'
                    }`}>
                      <span className="h-9 w-9 rounded-xl bg-[#0E63E5]/15 text-[#0E63E5] dark:text-[#60A5FA] inline-flex items-center justify-center shrink-0">
                        <Share2 className="h-4 w-4" />
                      </span>
                      <div>
                        <strong className="block text-sm font-bold">
                          {isNe ? '१. Share बटन थिच्नुहोस्' : '1. Tap the Share button'}
                        </strong>
                        <span className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                          {isNe
                            ? 'Safari को तल रहेको Share आइकनमा थिच्नुहोस्।'
                            : 'Tap the Share icon at the bottom of Safari.'}
                        </span>
                      </div>
                    </div>
                    <div className={`flex items-start gap-3 p-3.5 rounded-2xl border ${
                      isDark ? 'bg-white/[0.04] border-white/10' : 'bg-[#F5F9FF] border-[#DCE8F9]'
                    }`}>
                      <span className="h-9 w-9 rounded-xl bg-[#0E63E5]/15 text-[#0E63E5] dark:text-[#60A5FA] inline-flex items-center justify-center shrink-0">
                        <PlusSquare className="h-4 w-4" />
                      </span>
                      <div>
                        <strong className="block text-sm font-bold">
                          {isNe ? '२. "Add to Home Screen" छान्नुहोस्' : '2. Tap "Add to Home Screen"'}
                        </strong>
                        <span className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                          {isNe
                            ? 'तल स्क्रोल गरी Add to Home Screen थिचेर "Add" गर्नुहोस्।'
                            : 'Scroll down, tap Add to Home Screen, then tap Add.'}
                        </span>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className={`flex items-start gap-3 p-3.5 rounded-2xl border ${
                      isDark ? 'bg-white/[0.04] border-white/10' : 'bg-[#F5F9FF] border-[#DCE8F9]'
                    }`}>
                      <span className="h-9 w-9 rounded-xl bg-[#0E63E5]/15 text-[#0E63E5] dark:text-[#60A5FA] inline-flex items-center justify-center shrink-0">
                        <MoreVertical className="h-4 w-4" />
                      </span>
                      <div>
                        <strong className="block text-sm font-bold">
                          {isNe ? '१. ब्राउजर मेनु (⋮) खोल्नुहोस्' : '1. Open Browser Menu (⋮)'}
                        </strong>
                        <span className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                          {isAndroid
                            ? isNe
                              ? 'Chrome को माथि दायाँपट्टि रहेको तीन थोप्ला (⋮) थिच्नुहोस्।'
                              : 'Tap the three dots (⋮) in the top-right corner of Chrome.'
                            : isNe
                              ? 'Chrome वा Edge को माथि दायाँ मेनु वा एड्रेस बारको Install आइकन थिच्नुहोस्।'
                              : 'Click the install icon in the address bar or open the browser menu (⋮).'}
                        </span>
                      </div>
                    </div>
                    <div className={`flex items-start gap-3 p-3.5 rounded-2xl border ${
                      isDark ? 'bg-white/[0.04] border-white/10' : 'bg-[#F5F9FF] border-[#DCE8F9]'
                    }`}>
                      <span className="h-9 w-9 rounded-xl bg-[#0E63E5]/15 text-[#0E63E5] dark:text-[#60A5FA] inline-flex items-center justify-center shrink-0">
                        <Smartphone className="h-4 w-4" />
                      </span>
                      <div>
                        <strong className="block text-sm font-bold">
                          {isNe ? '२. "Install app" / "Add to Home screen" थिच्नुहोस्' : '2. Tap "Install app" or "Add to Home screen"'}
                        </strong>
                        <span className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                          {isNe
                            ? 'पुष्टि गर्नुहोस् — NepalAI तुरुन्तै तपाईंको फोनको होम स्क्रिनमा एप जस्तै खुल्छ।'
                            : 'Confirm to launch NepalAI full-screen directly from your home screen.'}
                        </span>
                      </div>
                    </div>
                  </>
                )}

                <div className={`flex items-center justify-between gap-3 pt-1 px-1 text-xs ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  <span className="inline-flex items-center gap-1.5">
                    <WifiOff className="h-3.5 w-3.5 text-[#0E63E5] dark:text-[#60A5FA]" />
                    <span>{isNe ? 'अफलाइन सपोर्ट' : 'Offline calculators'}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Zap className="h-3.5 w-3.5 text-[#0E63E5] dark:text-[#60A5FA]" />
                    <span>{isNe ? 'हल्का र छिटो' : 'Fast on mobile data'}</span>
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="w-full min-h-[46px] rounded-xl bg-[#0E63E5] hover:bg-[#0B52BD] text-white font-bold text-sm transition-colors cursor-pointer"
              >
                {isNe ? 'बुझें (बन्द गर्नुहोस्)' : 'Got it'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

interface PWAInstallBannerProps {
  language: Language;
  theme: ThemeMode;
}

export const PWAInstallBanner: React.FC<PWAInstallBannerProps> = ({ language, theme }) => {
  const { isInstallable, isInstalled, isIOS, isDismissed, dismissBanner } = usePWAInstall();
  const [dwelledEnough, setDwelledEnough] = useState(false);

  // Respect UX best practice: never pop an install bar on immediate page load
  useEffect(() => {
    const timer = window.setTimeout(() => setDwelledEnough(true), 12000);
    return () => window.clearTimeout(timer);
  }, []);

  if (isInstalled || isDismissed || !dwelledEnough) return null;
  if (!isInstallable && !isIOS) return null;

  const isDark = theme === 'dark';

  return (
    <div className="lg:hidden fixed inset-x-3 bottom-[calc(7.6rem+env(safe-area-inset-bottom,0px))] z-30 pointer-events-none">
      <div
        className={`pointer-events-auto relative rounded-2xl border p-2 pr-9 shadow-xl backdrop-blur-md ${
          isDark
            ? 'border-blue-300/20 bg-[#0B1933]/95 text-white'
            : 'border-[#CFE1F9] bg-white/95 text-[#0A254E]'
        }`}
      >
        <PWAInstallButton variant="card" language={language} theme={theme} className="border-0 bg-transparent p-1.5 min-h-[48px] hover:bg-transparent" />
        <button
          type="button"
          onClick={dismissBanner}
          aria-label={language === 'ne' ? 'बन्द गर्नुहोस्' : 'Dismiss app install prompt'}
          className={`absolute top-2 right-2 h-8 w-8 rounded-lg inline-flex items-center justify-center cursor-pointer ${
            isDark ? 'text-slate-300 hover:bg-white/10' : 'text-slate-500 hover:bg-slate-100'
          }`}
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
