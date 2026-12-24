import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { NEPAL_AI_TOOLS } from '../data/nepalTools';
import { ToolCategory, ThemeMode, Language, NepalAITool } from '../types';
import { Search, CheckCircle, AlertTriangle, ExternalLink, Plus, Check, Layers, Info, Sparkles, Zap, ShieldCheck, X, TrendingUp, Award, ShieldAlert, Lock, AlertCircle, RefreshCw } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import { BentoGridSkeleton } from './BentoGridSkeleton';
import { AppleTooltip } from './AppleTooltip';
import { Breadcrumbs } from './ui/Breadcrumbs';
import { CollapsibleSection } from './ui/CollapsibleSection';
import { HorizontalScrollStrip } from './ui/HorizontalScrollStrip';

interface NepalToolsDirectoryProps {
  theme?: ThemeMode;
  language?: Language;
  selectedStack: string[];
  onToggleStack: (toolId: string) => void;
  onOpenStackCalculator: () => void;
  onNavigateHome?: () => void;
  isHydrating?: boolean;
}

const CATEGORIES: ToolCategory[] = [
  'All',
  'Nepal Sovereign AI',
  'Coding',
  'LLM & Writing',
  'Design & Video',
  'Audio & Voice',
  'Automation'
];

export const NepalToolsDirectory: React.FC<NepalToolsDirectoryProps> = ({
  theme = 'dark',
  language = 'ne',
  selectedStack,
  onToggleStack,
  onOpenStackCalculator,
  onNavigateHome,
  isHydrating = false,
}) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<ToolCategory>('All');
  const [filterType, setFilterType] = useState<'all' | 'esewa' | 'dollar' | 'free'>('all');
  const [hoveredTool, setHoveredTool] = useState<NepalAITool | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ top: number; left: number; alignRight?: boolean } | null>(null);
  const [pinnedToolId, setPinnedToolId] = useState<string | null>(null);
  const [isFetchingData, setIsFetchingData] = useState<boolean>(true);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Content-aware initial hydration state
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsFetchingData(false);
    }, 700);
    return () => clearTimeout(timer);
  }, []);

  const handleRefreshDirectory = () => {
    setIsFetchingData(true);
    setTimeout(() => {
      setIsFetchingData(false);
    }, 600);
  };

  const isDark = theme === 'dark';
  const t = TRANSLATIONS[language];

  const exchangeRate = 135; // 1 USD = 135 NPR

  const handleMouseEnterTool = (tool: NepalAITool, e: React.MouseEvent<HTMLElement>) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    const rect = e.currentTarget.getBoundingClientRect();
    const isRightSide = rect.left > window.innerWidth / 2;
    setTooltipPos({
      top: rect.bottom + window.scrollY + 8,
      left: isRightSide ? rect.right + window.scrollX : rect.left + window.scrollX,
      alignRight: isRightSide,
    });
    setHoveredTool(tool);
  };

  const handleMouseLeaveTool = () => {
    if (pinnedToolId) return;
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredTool(null);
    }, 150);
  };

  const handleTogglePinTooltip = (tool: NepalAITool) => {
    if (pinnedToolId === tool.id) {
      setPinnedToolId(null);
      setHoveredTool(null);
    } else {
      setPinnedToolId(tool.id);
      setHoveredTool(tool);
    }
  };

  const filteredTools = NEPAL_AI_TOOLS.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase()) ||
      item.keyCapability.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = category === 'All' || item.category === category;

    const matchesFilter =
      filterType === 'all'
        ? true
        : filterType === 'esewa'
        ? (item.nepalPaymentStatus === 'esewa-khalti' || Boolean(item.supportsQuickPay))
        : filterType === 'free'
        ? item.freeTierAvailable
        : item.nepalPaymentStatus === 'dollar-card-only';

    return matchesSearch && matchesCategory && matchesFilter;
  });

  return (
    <section
      id="tools-directory"
      className={`py-16 md:py-24 relative border-t transition-colors duration-300 ${
        isDark ? 'border-white/[0.08] bg-[#070A12]' : 'border-[#E4E2DC] bg-[#FAF9F6]'
      }`}
      aria-labelledby="tools-directory-heading"
    >
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-10 xl:px-14">
        
        {/* Breadcrumb Navigation */}
        <div className="mb-4">
          <Breadcrumbs
            items={[
              { label: language === 'ne' ? 'गृहपृष्ठ' : 'Home', onClick: onNavigateHome },
              { label: language === 'ne' ? 'टुल्स डाइरेक्टरी' : 'Tools Directory', isCurrent: true },
            ]}
          />
        </div>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E4E2DC] dark:border-white/[0.08]">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs text-sky-700 dark:text-sky-400 mb-2 font-semibold">
              <span className="font-['Noto_Sans_Devanagari']">
                {language === 'ne' ? 'स्थानीय पहुँच तथा भुक्तानी' : 'Verified Nepal Ecosystem'}
              </span>
              <span className={isDark ? 'text-slate-600' : 'text-slate-300'} aria-hidden="true">•</span>
              <span className={`font-mono uppercase tracking-wider text-[11px] ${
                isDark ? 'text-sky-400' : 'text-sky-700'
              }`}>
                {t.tools.badge}
              </span>
            </div>
            <h2
              id="tools-directory-heading"
              className={`text-xl sm:text-2xl font-bold tracking-tight font-display ${
                isDark ? 'text-white' : 'text-slate-950'
              }`}
            >
              {language === 'ne' ? 'प्रमाणित एआई टुल्स र भुक्तानी गाइड' : 'Verified AI Tools & Payment Directory'}
            </h2>
            <p className={`mt-2 text-xs sm:text-sm leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-slate-700'
            }`}>
              {t.tools.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenStackCalculator}
              aria-label={`Open AI Stack Calculator with ${selectedStack.length} tools selected`}
              className={`min-h-[44px] px-4 py-2.5 rounded-xl border text-xs font-semibold transition-all flex items-center justify-center gap-2 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer whitespace-nowrap ${
                isDark
                  ? 'bg-[#0E1420] border-white/15 text-sky-300 hover:text-white hover:border-white/30'
                  : 'bg-white border-[#E4E2DC] text-slate-900 hover:border-stone-400 shadow-2xs'
              }`}
            >
              <Layers className="h-4 w-4 text-sky-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
              <span className={language === 'ne' ? "font-['Noto_Sans_Devanagari']" : ''}>
                {t.nav.stackCalculator} ({selectedStack.length})
              </span>
            </button>
          </div>
        </div>

        <MotionConfig reducedMotion="user">
          {/* Controls */}
          <div className="mt-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            
            {/* Search */}
            <div className="relative md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" aria-hidden="true" />
              <input
                id="tools-search-input"
                type="text"
                aria-label={t.tools.searchPlaceholder}
                placeholder={t.tools.searchPlaceholder}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={`w-full min-h-[44px] rounded-xl border pl-10 pr-3.5 py-2.5 text-xs focus:outline-hidden focus-visible:ring-2 focus-visible:ring-sky-500 transition-colors ${
                  isDark
                    ? 'border-white/15 bg-[#0E1420] text-white placeholder-slate-400 focus:border-sky-400'
                    : 'border-[#E4E2DC] bg-white text-slate-900 placeholder-slate-400 focus:border-sky-700 shadow-2xs'
                }`}
              />
            </div>

            {/* Quick Payment Filter with 44px touch targets */}
            <div
              className="flex flex-wrap items-center gap-2 text-xs"
              role="group"
              aria-label="Payment method filter"
            >
              <span className={`text-xs mr-1 font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                {t.tools.paymentFilterLabel}:
              </span>
              {[
                { id: 'all', label: t.tools.allPayments },
                { id: 'esewa', label: 'eSewa / Khalti' },
                { id: 'dollar', label: '$500 Dollar Card' },
                { id: 'free', label: 'Free Tier' },
              ].map((f) => {
                const isSelected = filterType === f.id;
                return (
                  <motion.button
                    key={f.id}
                    type="button"
                    aria-pressed={isSelected}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setFilterType(f.id as any)}
                    className={`relative min-h-[44px] px-3.5 py-2 rounded-xl transition-colors text-xs font-semibold flex items-center justify-center focus:outline-hidden focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer whitespace-nowrap border ${
                      isSelected
                        ? isDark
                          ? 'text-slate-950 font-bold border-sky-400'
                          : 'text-white font-bold border-slate-950'
                        : isDark
                        ? 'bg-[#0E1420] border-white/[0.1] text-slate-200 hover:text-white hover:border-white/25'
                        : 'bg-white border-[#E4E2DC] text-slate-800 hover:text-slate-950 hover:border-stone-400 shadow-2xs'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="tools-payment-filter-active"
                        transition={{ type: 'spring', stiffness: 460, damping: 32, mass: 0.75 }}
                        className={`absolute inset-0 rounded-[11px] ${isDark ? 'bg-sky-400' : 'bg-slate-950'}`}
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                  </motion.button>
                );
              })}
            </div>

          </div>

          {/* Categories */}
          <HorizontalScrollStrip
            className="mt-4 pb-2"
            contentClassName="gap-2 text-xs"
            role="tablist"
            ariaLabel="Tool categories filter"
            tone={isDark ? 'dark' : 'light'}
          >
            {CATEGORIES.map((c) => {
              const isSelected = category === c;
              return (
                <motion.button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setCategory(c)}
                  className={`relative min-h-[44px] min-w-[44px] px-4 py-2.5 rounded-xl whitespace-nowrap transition-colors flex items-center justify-center focus:outline-hidden focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer font-semibold border ${
                    isSelected
                      ? isDark
                        ? 'text-slate-950 border-sky-400 font-bold'
                        : 'text-white border-slate-950 font-bold'
                      : isDark
                      ? 'bg-[#0E1420] border-white/[0.09] text-slate-200 hover:text-white hover:border-white/25'
                      : 'bg-white text-slate-800 border-[#E4E2DC] hover:text-slate-950 hover:border-stone-400'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="tools-directory-category-active"
                      transition={{ type: 'spring', stiffness: 420, damping: 30, mass: 0.8 }}
                      className={`absolute inset-0 rounded-[11px] ${isDark ? 'bg-sky-400' : 'bg-slate-950'}`}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">
                    {c === 'All' ? t.tools.allCategories : c === 'Nepal Sovereign AI' ? (language === 'ne' ? 'स्वदेशी एआई (Nepal Sovereign)' : 'Nepal Sovereign AI') : c}
                  </span>
                </motion.button>
              );
            })}
          </HorizontalScrollStrip>
        </MotionConfig>

        {/* Nepal Police Cyber Bureau (CIB) Safety Advisory (Collapsible) */}
        <div className="mt-5" role="region" aria-label="Nepal AI Cyber Security and CIB Warning Advisory">
          <CollapsibleSection
            title={
              language === 'ne'
                ? 'साइबर सुरक्षा सतर्कता: आधिकारिक पोर्टल मात्र प्रयोग गर्नुहोस्'
                : 'Cyber Hygiene Advisory: Official Links Only (No Unverified APKs)'
            }
            meta="CIB Guidelines"
            icon={<ShieldAlert className="h-4 w-4 text-amber-500" aria-hidden="true" />}
            defaultOpen={false}
            isDark={isDark}
            tone="amber"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <p className={`text-xs leading-relaxed max-w-4xl ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                {language === 'ne'
                  ? 'nepalai.tech ले केवल आधिकारिक वेबसाइटहरूमा मात्र लिङ्क गर्दछ। अनधिकृत APK, क्र्याक फाइल वा शंकास्पद "एआई ट्रेडिङ/नेप्से क्लोन" बाट सावधान रहनुहोस् र कसैलाई AnyDesk/OTP नदिनुहोस्।'
                  : 'All links on nepalai.tech point strictly to official portals. Never install unverified third-party APKs, fake trading/NEPSE clones flagged by Nepal Police CIB, or grant remote access (AnyDesk/TeamViewer).'}
              </p>
              <div className="flex items-center gap-3 shrink-0 text-[11px] font-mono">
                <span className="inline-flex items-center gap-1 text-sky-700 dark:text-sky-300 font-semibold">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  100% Official URLs
                </span>
                <span className={`inline-flex items-center gap-1 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  <Lock className="h-3 w-3 text-amber-500" aria-hidden="true" />
                  Zero APKs
                </span>
              </div>
            </div>
          </CollapsibleSection>
        </div>

        {/* Tooltip Overlay Indicator & Live Sync Trigger */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-sky-700 dark:text-sky-400" aria-hidden="true" />
            <span className={`font-medium ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
              {language === 'ne' 
                ? 'विस्तृत विवरण र भुक्तानी गाइड हेर्न कुनै पनि टुलमा क्लिक गर्नुहोस्' 
                : 'Click the info icon on any tool card for bilingual details'}
            </span>
          </span>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleRefreshDirectory}
              disabled={isFetchingData || isHydrating}
              aria-label={language === 'ne' ? 'टुल्स डाटा पुनः सिंक गर्नुहोस्' : 'Sync directory data'}
              className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl border text-xs font-mono font-semibold transition-colors cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-sky-500 ${
                isDark
                  ? 'border-white/15 bg-[#0E1420] text-slate-100 hover:border-white/30'
                  : 'border-[#E4E2DC] bg-white text-slate-800 hover:border-stone-400'
              }`}
              title={language === 'ne' ? 'टुल्स डाटा पुनः लोड गर्नुहोस्' : 'Refresh tools directory'}
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-sky-700 dark:text-sky-400 shrink-0 ${
                  isFetchingData || isHydrating ? 'animate-spin' : ''
                }`}
                aria-hidden="true"
              />
              <span>
                {isFetchingData || isHydrating
                  ? language === 'ne'
                    ? 'अपडेट हुँदैछ...'
                    : 'Updating...'
                  : language === 'ne'
                  ? 'रिफ्रेस'
                  : 'Refresh'}
              </span>
            </button>

            <span className={`hidden sm:inline font-semibold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
              {filteredTools.length} {t.tools.toolsFound}
            </span>
          </div>
        </div>

        {/* Content-Aware Skeleton State during Data Fetch & Hydration */}
        <AnimatePresence mode="wait">
          {isFetchingData || isHydrating ? (
            <div key="directory-skeleton" className="mt-4">
              <BentoGridSkeleton theme={theme} type="tools" count={6} />
            </div>
          ) : (
            /* Modular Responsive Grid: Clean 1-col on mobile, 2-col on sm/tablet, 3-col on lg/desktop */
            <motion.div
              key={`directory-content-${category}-${filterType}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28, mass: 0.8 }}
              className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
            >
              {filteredTools.map((tool, idx) => {
                const isSelected = selectedStack.includes(tool.id);
                const npr = Math.round(tool.monthlyPriceUsd * exchangeRate);
                const isTooltipActive = hoveredTool?.id === tool.id || pinnedToolId === tool.id;
                const supportsQuickPay = Boolean(
                  tool.supportsQuickPay ||
                  tool.nepalPaymentStatus === 'esewa-khalti' ||
                  tool.paymentDetails.toLowerCase().includes('esewa') ||
                  tool.paymentDetails.toLowerCase().includes('khalti')
                );

                const adoption = tool.localAdoptionPercent || 85;

                return (
                  <motion.article
                    key={tool.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: (idx % 6) * 0.04 }}
                onMouseEnter={(e) => handleMouseEnterTool(tool, e)}
                onMouseLeave={handleMouseLeaveTool}
                className={`group relative flex flex-col justify-between rounded-2xl border p-5 transition-colors duration-200 focus-within:ring-2 focus-within:ring-sky-500 cursor-default ${
                  isSelected
                    ? isDark
                      ? 'border-sky-400 bg-[#0E1420] ring-1 ring-sky-400/40'
                      : 'border-sky-700 bg-sky-50/40 shadow-xs'
                    : isDark
                    ? 'border-white/[0.09] bg-[#0E1420] hover:border-white/25'
                    : 'border-[#E4E2DC] bg-white hover:border-stone-400 shadow-2xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-2.5 gap-2">
                    <span className={`font-semibold px-2.5 py-0.5 rounded-md text-xs ${
                      isDark ? 'bg-white/[0.08] text-slate-200' : 'bg-[#FAF9F6] border border-[#E4E2DC] text-slate-800'
                    }`}>
                      {tool.category}
                    </span>

                    <div className="flex items-center gap-2">
                      {tool.worksInNepal === 'direct' ? (
                        <span className="flex items-center gap-1 text-sky-700 dark:text-sky-300 font-semibold text-xs">
                          <CheckCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{t.tools.worksDirectly}</span>
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400 font-semibold text-xs">
                          <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{t.tools.needsVpn}</span>
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleTogglePinTooltip(tool);
                        }}
                        aria-label={`View bilingual description and specs for ${tool.name}`}
                        title="Click to toggle specs tooltip"
                        className={`min-w-[38px] min-h-[38px] flex items-center justify-center -mr-1 rounded-xl transition-colors cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-sky-500 ${
                          isTooltipActive
                            ? 'bg-sky-700 text-white'
                            : isDark
                            ? 'text-slate-300 hover:text-white hover:bg-white/[0.08]'
                            : 'text-slate-600 hover:text-slate-950 hover:bg-stone-100'
                        }`}
                      >
                        <Info className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-2">
                    <h3 className={`text-base font-bold leading-snug group-hover:text-sky-700 dark:group-hover:text-sky-300 transition-colors ${isDark ? 'text-white' : 'text-slate-950'}`}>
                      {tool.name}
                    </h3>
                    {supportsQuickPay && (
                      <span
                        id={`quick-pay-badge-${tool.id}`}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold border shrink-0 ${
                          isDark
                            ? 'bg-sky-500/15 border-sky-500/35 text-sky-300'
                            : 'bg-sky-50 border-sky-200 text-sky-800'
                        }`}
                      >
                        {tool.quickPayProvider || 'eSewa / Khalti'}
                      </span>
                    )}
                  </div>

                  <p className={`text-sm mt-1.5 line-clamp-2 leading-relaxed ${
                    isDark ? 'text-slate-200' : 'text-slate-700'
                  }`}>
                    {language === 'ne' && tool.descriptionNe ? tool.descriptionNe : tool.description}
                  </p>

                  {/* Standout Capability Line */}
                  <div className={`mt-2.5 flex items-center gap-1.5 text-xs font-semibold ${
                    isDark ? 'text-sky-300' : 'text-sky-800'
                  }`}>
                    <Zap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{tool.keyCapability}</span>
                  </div>

                  {/* Clean Compact Cost & Adoption Summary */}
                  <div className={`mt-3.5 pt-3 border-t space-y-1.5 text-xs ${
                    isDark ? 'border-white/[0.08]' : 'border-[#E4E2DC]'
                  }`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`font-bold tabular-nums font-mono ${isDark ? 'text-sky-300' : 'text-sky-800'}`}>
                        {tool.monthlyPriceUsd > 0 ? `$${tool.monthlyPriceUsd}/mo (~रू ${npr.toLocaleString()})` : 'Free Tier'}
                      </span>
                      <span className="flex items-center gap-1 font-mono font-semibold text-sky-700 dark:text-sky-300 shrink-0">
                        <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                        {adoption}% NP
                      </span>
                    </div>
                    <p className={`text-xs line-clamp-1 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {tool.paymentDetails}
                    </p>
                  </div>
                </div>

                {/* Bottom Card Actions with clear touch targets */}
                <div className="mt-4 pt-3 border-t border-[#E4E2DC] dark:border-white/[0.08] flex items-center justify-between gap-2">
                  <a
                    href={tool.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit official website for ${tool.name} (opens in new tab)`}
                    className={`min-h-[44px] px-3 py-2 text-xs font-semibold flex items-center justify-center gap-1.5 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-sky-500 rounded-xl transition-colors cursor-pointer ${
                      isDark ? 'text-slate-200 hover:text-white' : 'text-slate-800 hover:text-slate-950'
                    }`}
                  >
                    <span>{t.tools.visitOfficial}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onToggleStack(tool.id)}
                    aria-label={isSelected ? `Remove ${tool.name} from stack` : `Add ${tool.name} to stack`}
                    aria-pressed={isSelected}
                    className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? isDark
                          ? 'bg-sky-400 text-slate-950 font-bold border border-sky-400'
                          : 'bg-slate-950 text-white font-bold border border-slate-950'
                        : isDark
                        ? 'bg-white/[0.08] text-slate-100 hover:bg-white/[0.14] border border-white/15'
                        : 'bg-[#FAF9F6] text-slate-900 hover:bg-stone-100 border border-[#E4E2DC]'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className={language === 'ne' ? "font-['Noto_Sans_Devanagari']" : ''}>
                          {t.tools.inStack}
                        </span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className={language === 'ne' ? "font-['Noto_Sans_Devanagari']" : ''}>
                          {t.tools.addToStack}
                        </span>
                      </>
                    )}
                  </button>
                </div>

                {/* Minimalist Apple-Style Hover Tooltip Component */}
                <AppleTooltip
                  isVisible={isTooltipActive}
                  theme={theme}
                  language={language}
                  toolName={tool.name}
                  category={tool.category}
                  descriptionEn={tool.description}
                  descriptionNe={tool.descriptionNe}
                  supportsQuickPay={supportsQuickPay}
                  quickPayProvider={tool.quickPayProvider || 'eSewa & Khalti'}
                  worksInNepal={tool.worksInNepal}
                  priceLabel={tool.monthlyPriceUsd > 0 ? `$${tool.monthlyPriceUsd}/mo (~NPR ${npr.toLocaleString()})` : 'Free Tier'}
                  isPinned={pinnedToolId === tool.id}
                  onClose={() => {
                    setPinnedToolId(null);
                    setHoveredTool(null);
                  }}
                />
              </motion.article>
            );
          })}
        </motion.div>
      )}
    </AnimatePresence>

      </div>
    </section>
  );
};
