import React, { useState } from 'react';
import { Download, Share2, PlusSquare, X, Check } from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';
import { Language } from '../../types';

interface PWAInstallButtonProps {
  className?: string;
  variant?: 'header' | 'floating' | 'banner';
  language?: Language;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  className = '',
  variant = 'header',
  language = 'ne',
}) => {
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [justInstalled, setJustInstalled] = useState(false);
  const isNe = language === 'ne';

  // If already running in standalone mode, do not render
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
      setShowIOSGuide(true);
    }
  };

  return (
    <>
      {variant === 'header' && (
        <button
          type="button"
          onClick={handleInstallClick}
          aria-label={isNe ? 'नेपालएआई वेब एप इन्स्टल गर्नुहोस्' : 'Install NepalAI Web Application'}
          title={isNe ? 'नेपालएआई एप इन्स्टल' : 'Install NepalAI App'}
          className={`flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-50 hover:bg-cyan-100 text-cyan-900 border border-cyan-300 dark:bg-cyan-500/15 dark:hover:bg-cyan-500/25 dark:text-cyan-200 dark:border-cyan-500/40 transition-colors cursor-pointer shadow-xs min-h-[36px] whitespace-nowrap shrink-0 ${className}`}
        >
          {justInstalled ? (
            <>
              <Check className="h-3.5 w-3.5 text-cyan-700 dark:text-cyan-300 shrink-0" />
              <span>{isNe ? 'इन्स्टल भयो' : 'Installed'}</span>
            </>
          ) : (
            <>
              <Download className="h-3.5 w-3.5 text-cyan-700 dark:text-cyan-300 shrink-0" />
              {isNe ? (
                <span>
                  <span className="xl:hidden">एप</span>
                  <span className="hidden xl:inline">एप इन्स्टल</span>
                </span>
              ) : (
                <span>
                  Install<span className="hidden xl:inline"> App</span>
                </span>
              )}
            </>
          )}
        </button>
      )}

      {/* Guided iOS Safari Modal */}
      {showIOSGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-3xl bg-[#0d1527] border border-cyan-500/30 p-6 shadow-2xl space-y-4 text-white">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <Download className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold font-display">
                  {isNe ? 'फोन वा ट्याब्लेटमा एप राख्नुहोस्' : 'Install on iPhone / iPad'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white cursor-pointer"
                aria-label={isNe ? 'बन्द गर्नुहोस्' : 'Close installation guide'}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
              <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-900/80 border border-white/5">
                <div className="p-2 rounded-lg bg-white/5 text-cyan-400 shrink-0">
                  <Share2 className="h-4 w-4" />
                </div>
                <div>
                  <strong className="text-white block mb-0.5">
                    {isNe ? 'चरण १: Share आइकन थिच्नुहोस्' : 'Step 1: Tap Share'}
                  </strong>
                  {isNe
                    ? 'ब्राउजरको तल वा माथि रहेको Share आइकनमा थिच्नुहोस्।'
                    : 'Tap the Safari Share icon at the bottom of your screen.'}
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-900/80 border border-white/5">
                <div className="p-2 rounded-lg bg-white/5 text-cyan-400 shrink-0">
                  <PlusSquare className="h-4 w-4" />
                </div>
                <div>
                  <strong className="text-white block mb-0.5">
                    {isNe ? 'चरण २: Add to Home Screen छान्नुहोस्' : 'Step 2: Add to Home Screen'}
                  </strong>
                  {isNe
                    ? 'मेनु तल स्क्रोल गरी "Add to Home Screen" थिचेर सुरक्षित गर्नुहोस्।'
                    : 'Scroll down the share sheet and tap "Add to Home Screen".'}
                </div>
              </div>

              <p className="text-[11px] text-slate-400 pt-1">
                {isNe
                  ? 'यसबाट नेपाली एआई एकेडेमी, टुल्स र कर क्यालकुलेटर छिटो र अफलाइनमा पनि प्रयोग गर्न सकिन्छ।'
                  : 'Enjoy instant offline access to NepalAI Academy, daily utilities, and converters.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="w-full py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs transition-all cursor-pointer shadow-xs min-h-[44px]"
            >
              {isNe ? 'बुझें (बन्द गर्नुहोस्)' : 'Got it'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
