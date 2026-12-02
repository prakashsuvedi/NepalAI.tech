import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Search,
  Sparkles,
  ScanText,
  Workflow,
  GraduationCap,
} from 'lucide-react';
import { HeroConfig, ThemeMode, Language, AppPage } from '../types';
import { Button } from './ui/Button';
import { fetchLiveNepalTrendsWithOpenFallback } from '../utils/openTrendsApi';
import heroStudioImg from '../assets/images/hero_himalayan_studio_1796201031703.jpg';

interface HeroProps {
  config: HeroConfig;
  theme: ThemeMode;
  language: Language;
  onOpenConsultation: () => void;
  onExploreConsulting: () => void;
  onOpenAdminPanel: () => void;
  onOpenSearch?: () => void;
  onSelectPage?: (page: AppPage) => void;
  onOpenDailyTab?: (tab: string) => void;
  onOpenTrendDetail?: (slug: string) => void;
}

interface HeroAiPulseState {
  topTrendKeyword: string | null;
  topTrendSlug: string | null;
}

export const Hero: React.FC<HeroProps> = ({
  theme,
  language,
  onOpenSearch,
  onSelectPage,
  onOpenDailyTab,
  onOpenTrendDetail,
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const [activePreview, setActivePreview] = useState<'prompt' | 'ocr' | 'agent'>('prompt');
  const [pulse, setPulse] = useState<HeroAiPulseState>({
    topTrendKeyword: null,
    topTrendSlug: null,
  });

  useEffect(() => {
    let active = true;
    fetchLiveNepalTrendsWithOpenFallback({ category: 'technology-ai', limit: 1 })
      .then((trendsRes) => {
        if (!active) return;
        const firstTrend = trendsRes.trends[0] || null;
        setPulse({
          topTrendKeyword: firstTrend?.keyword ?? null,
          topTrendSlug: firstTrend?.slug ?? null,
        });
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const openDailyUtility = (tab: string) => {
    if (onOpenDailyTab) {
      onOpenDailyTab(tab);
    } else {
      onSelectPage?.('daily');
    }
  };

  const workflowContent = {
    prompt: {
      title: isNe ? 'कम टोकनमा सटीक नेपाली प्रम्प्ट' : 'Low-Token Nepali & English Prompts',
      desc: isNe
        ? 'भूमिका, सन्दर्भ र ढाँचा प्रयोग गरी ४०% सम्म टोकन खर्च घटाउनुहोस्।'
        : 'Use Role + Context + Format patterns to cut token usage by up to 40%.',
      cta: isNe ? 'प्रम्प्ट पाठ खोल्नुहोस्' : 'Open Lesson',
      onClick: () => onSelectPage?.('learn'),
    },
    ocr: {
      title: isNe ? 'हस्तलिखित खाता र कागजात OCR' : 'Devanagari Ledger & Document OCR',
      desc: isNe
        ? 'उधारो खाता, भ्याट बिल र नागरिकता फोटोबाट तुरुन्त डिजिटल डेटा बनाउनुहोस्।'
        : 'Convert handwritten Nepali ledgers, VAT receipts, and ID scans into structured text.',
      cta: isNe ? 'OCR स्क्यानर खोल्नुहोस्' : 'Open Scanner',
      onClick: () => openDailyUtility('khata'),
    },
    agent: {
      title: isNe ? 'एआई एजेन्ट र अटोमेसन प्रवाह' : 'AI Agents & Workflow Automation',
      desc: isNe
        ? 'इमेल, ह्वाट्सएप, Google Sheets र अफलाइन Ollama मोडल जोडेर काम सहज बनाउनुहोस्।'
        : 'Connect Gemini, OpenRouter, Sheets, and offline Ollama into reliable pipelines.',
      cta: isNe ? 'निःशुल्क एआई हब हेर्नुहोस्' : 'Explore AI Hub',
      onClick: () => onSelectPage?.('free'),
    },
  }[activePreview];

  return (
    <section
      className={`relative py-12 sm:py-16 lg:py-20 transition-colors duration-200 ${
        isDark ? 'bg-[#080A0F] text-white' : 'bg-[#FAF9F6] text-slate-950'
      }`}
      aria-label="NepalAI Platform Introduction"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Architectural Editorial Typography & Controls */}
          <div className="lg:col-span-6 flex flex-col justify-center text-center lg:text-left">
            <div className="text-xs font-medium tracking-wide text-slate-500 dark:text-slate-400 mb-3">
              {isNe ? 'नेपालएआई · सिकाइ, एपीआई र देवनागरी उपकरण' : 'NEPALAI · BILINGUAL AI PLATFORM'}
            </div>

            <h1
              className={`text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] font-display leading-[1.16] max-w-xl mx-auto lg:mx-0 ${
                isDark ? 'text-white' : 'text-slate-950'
              }`}
            >
              {isNe ? (
                <>
                  नेपालका लागि सरल र{' '}
                  <span className="text-sky-700 dark:text-sky-400">व्यावहारिक एआई</span> मञ्च।
                </>
              ) : (
                <>
                  Practical{' '}
                  <span className="text-sky-700 dark:text-sky-400">AI intelligence</span>,
                  engineered for Nepal.
                </>
              )}
            </h1>

            <p
              className={`mt-4 text-base sm:text-[17px] leading-relaxed max-w-lg mx-auto lg:mx-0 ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {isNe
                ? 'नेपाली भाषामा क्रमिक एआई सिकाइ, डलर कार्ड बिना चल्ने मोडल, देवनागरी कागजात OCR र दैनिक कार्यप्रणाली एउटै सफा मञ्चमा।'
                : 'Step-by-step AI learning in Nepali, card-free model routing, Devanagari document OCR, and focused daily workflows.'}
            </p>

            {/* Clean Command Search Bar */}
            <div className="mt-7 w-full max-w-md mx-auto lg:mx-0">
              <div
                onClick={onOpenSearch}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenSearch?.();
                  }
                }}
                className={`flex items-center justify-between px-4 py-3 rounded-xl border transition-colors cursor-pointer min-h-[46px] ${
                  isDark
                    ? 'border-white/12 bg-[#10141D] hover:border-white/25 text-slate-200'
                    : 'border-stone-300/90 bg-white hover:border-slate-900 text-slate-800 shadow-2xs'
                }`}
                aria-label="Open search command palette"
              >
                <div className="flex items-center gap-3 text-sm min-w-0">
                  <Search className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                  <span className="truncate text-slate-500 dark:text-slate-400">
                    {isNe
                      ? 'एआई पाठ्यक्रम, प्रम्प्ट, OCR वा टुल्स खोज्नुहोस्...'
                      : 'Search AI courses, prompts, OCR, or models...'}
                  </span>
                </div>
                <kbd className="hidden sm:inline-flex text-[11px] font-mono px-2 py-0.5 rounded bg-stone-100 dark:bg-white/10 text-slate-500 dark:text-slate-300 shrink-0">
                  ⌘K
                </kbd>
              </div>
            </div>

            {/* Single Dominant Primary CTA + Quiet Secondary CTA */}
            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <Button
                variant="primary"
                size="lg"
                onClick={() => onSelectPage?.('learn')}
                leftIcon={<GraduationCap className="h-4 w-4" aria-hidden="true" />}
              >
                {isNe ? 'एआई एकेडेमी सुरु गर्नुहोस्' : 'Enter AI Academy'}
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => onSelectPage?.('free')}
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                {isNe ? 'निःशुल्क एआई र समाचार' : 'Free AI & News'}
              </Button>
            </div>

            {/* Quiet Editorial Index Footer */}
            <div
              className={`mt-8 pt-5 border-t flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1.5 text-xs ${
                isDark ? 'border-white/[0.08] text-slate-400' : 'border-stone-200 text-slate-500'
              }`}
            >
              <span>{isNe ? '१२ अध्याय पाठ्यक्रम' : '12-Module Curriculum'}</span>
              <span aria-hidden="true">·</span>
              <span>{isNe ? 'डलर कार्ड बिनाका एपीआई' : 'Card-Free APIs'}</span>
              <span aria-hidden="true">·</span>
              <span>{isNe ? 'देवनागरी OCR' : 'Devanagari OCR'}</span>
              {pulse.topTrendKeyword && (
                <>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() =>
                      pulse.topTrendSlug
                        ? onOpenTrendDetail?.(pulse.topTrendSlug)
                        : onSelectPage?.('trends')
                    }
                    className="text-sky-700 dark:text-sky-400 hover:underline cursor-pointer truncate max-w-[180px]"
                  >
                    {pulse.topTrendKeyword}
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Right Column: Dominant Authentic Editorial Studio Visual + Interactive Workflow Dock */}
          <div className="lg:col-span-6 flex">
            <div
              className={`relative w-full rounded-2xl border overflow-hidden flex flex-col justify-end min-h-[380px] sm:min-h-[440px] lg:min-h-[490px] ${
                isDark
                  ? 'border-white/10 bg-[#10141D] shadow-2xl shadow-black/60'
                  : 'border-stone-200 bg-stone-200 shadow-xl shadow-stone-900/[0.08]'
              }`}
            >
              <img
                src={heroStudioImg}
                alt={
                  isNe
                    ? 'काठमाडौंस्थित आधुनिक हिमाली एआई स्टुडियो र कार्यस्थल'
                    : 'Minimalist Kathmandu AI studio overlooking Himalayan mountains'
                }
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Measured Editorial Scrim (>= 4.5:1 Contrast) */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/45 to-black/10 pointer-events-none"
                aria-hidden="true"
              />

              {/* Tactile Interactive Workflow Dock Anchored Over Scrim */}
              <div className="relative z-10 p-5 sm:p-6 space-y-4">
                <div
                  className="inline-flex items-center gap-1 p-1 rounded-xl bg-black/55 backdrop-blur-md border border-white/15"
                  role="tablist"
                  aria-label="NepalAI Workflow Previews"
                >
                  {[
                    { id: 'prompt' as const, label: isNe ? 'एआई प्रम्प्ट' : 'Prompts', icon: Sparkles },
                    { id: 'ocr' as const, label: isNe ? 'कागजात OCR' : 'OCR', icon: ScanText },
                    { id: 'agent' as const, label: isNe ? 'अटोमेसन' : 'Automation', icon: Workflow },
                  ].map((item) => {
                    const Icon = item.icon;
                    const isActive = activePreview === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActivePreview(item.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'bg-white text-slate-950'
                            : 'text-slate-200 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-1 max-w-md">
                    <h2 className="text-base sm:text-lg font-bold text-white font-display">
                      {workflowContent.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {workflowContent.desc}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={workflowContent.onClick}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-slate-950 hover:bg-slate-100 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>{workflowContent.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
