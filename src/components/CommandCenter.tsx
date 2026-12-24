import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Search, 
  ArrowRight, 
  ArrowUpRight, 
  Pin, 
  Sparkles, 
  Clock, 
  TrendingUp, 
  ShieldCheck, 
  Layers, 
  FileEdit, 
  Calculator, 
  ArrowRightLeft, 
  Scan, 
  Mic, 
  Compass, 
  Grid, 
  Briefcase, 
  Bot, 
  ExternalLink, 
  Check, 
  XCircle, 
  Bookmark, 
  Trash2, 
  SlidersHorizontal, 
  RotateCcw,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { ThemeMode, Language, AppPage } from '../types';
import { UTILITY_REGISTRY, UtilityItem, UtilityCategory } from '../data/utilityRegistry';
import { calculateNepalIncomeTax } from '../utils/nepalTaxCalculator';
import { convertFromRopaniSystem, convertFromSqFeet } from '../utils/nepalUnitsConverter';
import { getCurrentBikramSambatDate } from '../utils/nepaliTextConverter';
import { HorizontalScrollStrip } from './ui/HorizontalScrollStrip';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { Breadcrumbs } from './ui/Breadcrumbs';
import { EmptyState } from './ui/EmptyState';
import { Alert } from './ui/Alert';
import { apiFetch } from '../utils/apiClient';
import { fetchSharedJson } from '../utils/officialFeedsClient';

interface CommandCenterProps {
  theme: ThemeMode;
  language: Language;
  onNavigatePage: (page: AppPage, tab?: string) => void;
  onOpenConsultation: (serviceTitle?: string) => void;
  onOpenStackCalculator: () => void;
  onOpenHamroAI: () => void;
}

interface SavedCalculation {
  id: string;
  type: 'tax' | 'forex' | 'land';
  title: string;
  summary: string;
  timestamp: string;
}

export const CommandCenter: React.FC<CommandCenterProps> = ({
  theme,
  language,
  onNavigatePage,
  onOpenConsultation,
  onOpenStackCalculator,
  onOpenHamroAI,
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';
  const { showToast } = useToast();
  const { user, getIdToken } = useAuth();

  // Search & Command State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<UtilityCategory>('all');
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // User Pinned Tools (persisted in localStorage)
  const [pinnedToolIds, setPinnedToolIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('nepalai_pinned_tools');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return ['nrb-forex', 'income-tax-tds', 'ward-nibedan-studio', 'devanagari-ocr'];
  });

  // Recently Launched Tools (persisted in localStorage)
  const [recentToolIds, setRecentToolIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('nepalai_recent_tools');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return [];
  });

  // Saved Calculations (persisted in localStorage)
  const [savedCalculations, setSavedCalculations] = useState<SavedCalculation[]>(() => {
    try {
      const saved = localStorage.getItem('nepalai_saved_calculations');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return [];
  });

  // Active Workspace Tab
  const [workspaceTab, setWorkspaceTab] = useState<'pinned' | 'recent' | 'saved' | 'preferences'>('pinned');

  // Hydrate pinned/recent tools and saved calculations from Cloud SQL when signed in
  useEffect(() => {
    if (!user) return;
    let active = true;
    (async () => {
      try {
        const token = await getIdToken();
        if (!token || !active) return;
        const res = await apiFetch('/api/workspace/state', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok || !active) return;
        const data = await res.json();
        if (data?.preferences?.pinnedTools && Array.isArray(data.preferences.pinnedTools)) {
          setPinnedToolIds(data.preferences.pinnedTools);
        }
        if (data?.preferences?.recentTools && Array.isArray(data.preferences.recentTools)) {
          setRecentToolIds(data.preferences.recentTools);
        }
        if (Array.isArray(data?.savedCalculations)) {
          setSavedCalculations(data.savedCalculations);
        }
      } catch {
        // Keep local fallback seamlessly
      }
    })();
    return () => {
      active = false;
    };
  }, [user, getIdToken]);

  // Mini-Widget 1: Live NRB Forex Data
  const [nrbForexData, setNrbForexData] = useState<{
    publishedAt: string;
    usdBuy: number;
    usdSell: number;
    eurBuy: number;
    gbpBuy: number;
    inrBuy: number;
    isLive: boolean;
  }>({
    publishedAt: new Date().toISOString().split('T')[0],
    usdBuy: 135.30,
    usdSell: 135.90,
    eurBuy: 144.15,
    gbpBuy: 172.80,
    inrBuy: 160.00,
    isLive: false,
  });

  useEffect(() => {
    const fetchNrbRates = async () => {
      try {
        const data = await fetchSharedJson<any>('/api/forex/nrb');
        if (data?.rates?.USD) {
          setNrbForexData({
            publishedAt: data.publishedAt || new Date().toISOString().split('T')[0],
            usdBuy: data.rates.USD.buy || 135.30,
            usdSell: data.rates.USD.sell || 135.90,
            eurBuy: data.rates.EUR?.buy || 144.15,
            gbpBuy: data.rates.GBP?.buy || 172.80,
            inrBuy: data.rates.INR?.buy || 160.00,
            isLive: Boolean(data.live || data.isLive),
          });
        }
      } catch {
        // Keeps benchmark fallback
      }
    };
    fetchNrbRates();
  }, []);

  // Mini-Widget 2: Fast Tax Estimator State
  const [miniSalaryNpr, setMiniSalaryNpr] = useState<number>(75000);
  const [miniTaxMarital, setMiniTaxMarital] = useState<'single' | 'married'>('single');
  const [miniTaxSsf, setMiniTaxSsf] = useState<boolean>(true);
  const [miniIsItExport, setMiniIsItExport] = useState<boolean>(false);

  // Mini-Widget 3: Fast Land Converter State
  const [miniRopani, setMiniRopani] = useState<number>(1);
  const [miniAana, setMiniAana] = useState<number>(0);

  // Time-aware greeting
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return isNe ? 'शुभ प्रभात' : 'Good morning';
    if (hour >= 12 && hour < 17) return isNe ? 'शुभ दिन' : 'Good afternoon';
    if (hour >= 17 && hour < 21) return isNe ? 'शुभ साँझ' : 'Good evening';
    return isNe ? 'शुभ रात्रि' : 'Good evening';
  }, [isNe]);

  // Track tool launch
  const handleLaunchUtility = (tool: UtilityItem) => {
    // Record in recent tools
    setRecentToolIds((prev) => {
      const filtered = prev.filter((id) => id !== tool.id);
      const updated = [tool.id, ...filtered].slice(0, 8);
      try {
        localStorage.setItem('nepalai_recent_tools', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      if (user) {
        getIdToken().then((token) => {
          if (!token) return;
          apiFetch('/api/workspace/preferences', {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ recentTools: updated }),
          }).catch(() => {});
        });
      }
      return updated;
    });

    // Check modal triggers
    if (tool.modalTrigger === 'stack_calculator') {
      onOpenStackCalculator();
      return;
    }
    if (tool.modalTrigger === 'hamro_ai') {
      onOpenHamroAI();
      return;
    }
    if (tool.modalTrigger === 'consultation') {
      onOpenConsultation(tool.nameEn);
      return;
    }

    // Navigate to page + tab
    onNavigatePage(tool.targetPage, tool.targetTab);
  };

  // Toggle Pin Tool
  const handleTogglePin = (toolId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setPinnedToolIds((prev) => {
      const isPinned = prev.includes(toolId);
      const updated = isPinned ? prev.filter((id) => id !== toolId) : [...prev, toolId];
      try {
        localStorage.setItem('nepalai_pinned_tools', JSON.stringify(updated));
      } catch (err) {
        console.error(err);
      }
      if (user) {
        getIdToken().then((token) => {
          if (!token) return;
          apiFetch('/api/workspace/preferences', {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ pinnedTools: updated }),
          }).catch(() => {});
        });
      }
      showToast(
        isPinned ? 'Unpinned' : 'Pinned to Dashboard',
        isPinned
          ? isNe ? 'उपयोगिता हटाइयो' : 'Removed from pinned shortcuts'
          : isNe ? 'कमान्ड सेन्टरमा पिन गरियो' : 'Saved to pinned shortcuts',
        'info',
        2000
      );
      return updated;
    });
  };

  // Filtered Registry for Global Search
  const filteredTools = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return UTILITY_REGISTRY.filter((tool) => {
      const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
      if (!q) return matchesCategory;

      const matchesQuery =
        tool.nameEn.toLowerCase().includes(q) ||
        tool.nameNe.toLowerCase().includes(q) ||
        tool.descEn.toLowerCase().includes(q) ||
        tool.descNe.toLowerCase().includes(q) ||
        tool.keywords.toLowerCase().includes(q);

      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  // Keyboard Navigation inside search results
  useEffect(() => {
    setSelectedIndex(0);
  }, [searchQuery, selectedCategory]);

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filteredTools.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredTools.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredTools.length) % filteredTools.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = filteredTools[selectedIndex];
      if (chosen) {
        handleLaunchUtility(chosen);
      }
    } else if (e.key === 'Escape') {
      setSearchQuery('');
    }
  };

  // Global Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  // Quick Tax Estimation
  const miniTaxResult = useMemo(() => {
    return calculateNepalIncomeTax({
      status: miniTaxMarital,
      monthlyGrossSalary: miniSalaryNpr,
      includeDashainBonus: false,
      isItExportFreelancer: miniIsItExport,
      isItExportCompany: false,
      isSsfEnrolled: miniTaxSsf,
      isFemaleSingle: false,
      epfMonthly: 0,
      citMonthly: 0,
      annualLifeInsurance: 0,
      annualHealthInsurance: 0,
    });
  }, [miniSalaryNpr, miniTaxMarital, miniTaxSsf, miniIsItExport]);

  // Quick Land Estimation
  const miniLandResult = useMemo(() => {
    return convertFromRopaniSystem(miniRopani, miniAana, 0, 0);
  }, [miniRopani, miniAana]);

  // Save Current Tax Calculation
  const handleSaveTaxCalc = () => {
    const newCalc: SavedCalculation = {
      id: `calc-tax-${Date.now()}`,
      type: 'tax',
      title: `${isNe ? 'तलब आयकर' : 'Salary Tax'} (NPR ${miniSalaryNpr.toLocaleString()}/mo)`,
      summary: `${miniTaxMarital === 'married' ? 'Married' : 'Single'} • Monthly TDS: NPR ${Math.round(miniTaxResult.monthlyTaxTds).toLocaleString()} • Net: NPR ${Math.round(miniTaxResult.monthlyNetTakeHome).toLocaleString()}`,
      timestamp: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };
    const updated = [newCalc, ...savedCalculations];
    setSavedCalculations(updated);
    try {
      localStorage.setItem('nepalai_saved_calculations', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
    if (user) {
      getIdToken().then((token) => {
        if (!token) return;
        apiFetch('/api/workspace/calculations', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(newCalc),
        }).catch(() => {});
      });
    }
    showToast('Saved', isNe ? 'आयकर हिसाब सुरक्षित गरियो' : 'Calculation saved to Workspace', 'success', 2000);
  };

  // Delete Saved Calculation
  const handleDeleteSavedCalc = (id: string) => {
    const updated = savedCalculations.filter((c) => c.id !== id);
    setSavedCalculations(updated);
    try {
      localStorage.setItem('nepalai_saved_calculations', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
    if (user) {
      getIdToken().then((token) => {
        if (!token) return;
        apiFetch(`/api/workspace/calculations/${encodeURIComponent(id)}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` },
        }).catch(() => {});
      });
    }
  };

  // Resolved list of pinned tools
  const pinnedTools = useMemo(() => {
    return UTILITY_REGISTRY.filter((t) => pinnedToolIds.includes(t.id));
  }, [pinnedToolIds]);

  // Resolved list of recent tools
  const recentTools = useMemo(() => {
    return recentToolIds
      .map((id) => UTILITY_REGISTRY.find((t) => t.id === id))
      .filter((t): t is UtilityItem => Boolean(t));
  }, [recentToolIds]);

  // Icon Resolver
  const renderIcon = (iconName: string, className = 'h-4 w-4') => {
    switch (iconName) {
      case 'ArrowRightLeft': return <ArrowRightLeft className={className} />;
      case 'Calculator': return <Calculator className={className} />;
      case 'FileEdit': return <FileEdit className={className} />;
      case 'Scan': return <Scan className={className} />;
      case 'Mic': return <Mic className={className} />;
      case 'TrendingUp': return <TrendingUp className={className} />;
      case 'Compass': return <Compass className={className} />;
      case 'Grid': return <Grid className={className} />;
      case 'Layers': return <Layers className={className} />;
      case 'Sparkles': return <Sparkles className={className} />;
      case 'Briefcase': return <Briefcase className={className} />;
      case 'ShieldCheck': return <ShieldCheck className={className} />;
      case 'Bot': return <Bot className={className} />;
      default: return <Sparkles className={className} />;
    }
  };

  return (
    <div className={`min-h-screen pb-20 transition-colors duration-300 ${
      isDark ? 'bg-[#070A12] text-slate-100' : 'bg-[#FAF9F6] text-slate-900'
    }`}>
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-10 xl:px-14 pt-6 sm:pt-8">
        
        {/* Breadcrumb Navigation */}
        <div className="mb-4">
          <Breadcrumbs
            items={[
              { label: isNe ? 'गृहपृष्ठ' : 'Home', onClick: () => onNavigatePage('home') },
              { label: isNe ? 'कमान्ड सेन्टर' : 'Command Center', isCurrent: true },
            ]}
          />
        </div>

        {/* =========================================================================
            SECTION A: COMPACT WELCOME & GLOBAL COMMAND SEARCH
           ========================================================================= */}
        <div className={`rounded-2xl border p-5 sm:p-7 mb-8 transition-all relative overflow-hidden ${
          isDark
            ? 'border-white/[0.09] bg-[#0E1420]'
            : 'border-[#E4E2DC] bg-white shadow-xs'
        }`}>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#E4E2DC] dark:border-white/[0.09] relative z-10">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400 mb-1">
                <span>{isNe ? 'कमान्ड सेन्टर' : 'Command Center'}</span>
                <span className="text-slate-400 dark:text-slate-500">·</span>
                <span>{getCurrentBikramSambatDate().formattedBs}</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold font-display tracking-tight text-slate-950 dark:text-white">
                {greeting},{' '}
                <span className="text-sky-700 dark:text-sky-400">
                  {isNe ? 'तपाईंको कार्यस्थलमा स्वागत छ' : 'Welcome to NepalAI'}
                </span>
              </h1>
              <p className="text-sm text-slate-700 dark:text-slate-200 mt-1 max-w-xl leading-relaxed">
                {isNe 
                  ? 'दैनिक विनिमय दर, आयकर हिसाब, जग्गा नाप र पिन गरिएका उपकरण — एउटै छिटो डेस्कमा।' 
                  : 'Real-time exchange rates, income tax, and daily tools in one clean view.'}
              </p>
            </div>

            {/* Quick Live Indicators */}
            <div className="flex items-center gap-2 flex-wrap text-xs">
              <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-sky-200 dark:border-sky-500/35 bg-sky-50 dark:bg-sky-500/10 text-sky-800 dark:text-sky-200 font-mono text-xs font-bold">
                <span>
                  {isNe
                    ? `राष्ट्र बैंक USD: रू ${nrbForexData.usdBuy.toFixed(2)}`
                    : `NRB USD: रू ${nrbForexData.usdBuy.toFixed(2)}`}
                </span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4E2DC] dark:border-white/15 bg-[#FAF9F6] dark:bg-white/[0.06] text-slate-900 dark:text-slate-100 font-mono text-xs font-semibold">
                <span>{isNe ? 'आ.व. २०८१/८२ कर' : 'FY 2081/82 IRD'}</span>
              </div>
            </div>
          </div>

          {/* Prominent Global Command Search Bar */}
          <div className="mt-5 relative z-10">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-sky-700 dark:text-sky-400 shrink-0 pointer-events-none" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                placeholder={isNe ? 'खोज्नुहोस्: डलर दर, आयकर, वडा निवेदन, ओसीआर, कालिमाटी...' : 'Search NRB Forex, Income Tax, Ward Nibedan, OCR, Kalimati, Ropani...'}
                className="w-full pl-12 pr-28 py-3.5 rounded-xl border border-[#E4E2DC] dark:border-white/15 bg-[#FAF9F6] dark:bg-[#070A12] text-slate-950 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 text-sm sm:text-base focus:outline-hidden focus:ring-2 focus:ring-sky-500/40 focus:border-sky-700 dark:focus:border-sky-400 transition-colors"
                aria-label="Global utility search"
              />
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="p-1 rounded-md text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white cursor-pointer"
                    aria-label="Clear search"
                  >
                    <XCircle className="h-4 w-4" />
                  </button>
                ) : (
                  <span className="hidden sm:inline-flex items-center gap-1 text-xs font-mono px-2 py-1 rounded-md bg-white dark:bg-white/10 text-slate-700 dark:text-slate-200 border border-[#E4E2DC] dark:border-white/15 select-none">
                    <span>Ctrl</span>
                    <span>+</span>
                    <span>K</span>
                  </span>
                )}
              </div>
            </div>

            {/* Category Filter Badges */}
            <div className="mt-3 min-w-0">
              <HorizontalScrollStrip
                className="py-1"
                contentClassName="gap-1.5"
                ariaLabel={isNe ? 'श्रेणी छान्नुहोस्' : 'Filter categories'}
                tone={isDark ? 'dark' : 'light'}
                leading={
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 mr-2 whitespace-nowrap">
                    {isNe ? 'श्रेणी:' : 'Filter:'}
                  </span>
                }
              >
                {[
                  { id: 'all', labelEn: `All (${UTILITY_REGISTRY.length})`, labelNe: `सबै (${UTILITY_REGISTRY.length})` },
                  { id: 'financial', labelEn: 'Financial', labelNe: 'वित्तीय' },
                  { id: 'legal', labelEn: 'Legal & Ward', labelNe: 'वडा तथा कानुनी' },
                  { id: 'linguistic', labelEn: 'Language & Voice', labelNe: 'भाषा तथा आवाज' },
                  { id: 'agri', labelEn: 'Agri & Land', labelNe: 'कृषि तथा जग्गा' },
                  { id: 'directory', labelEn: 'Tools Directory', labelNe: 'डाइरेक्टरी' },
                  { id: 'enterprise', labelEn: 'Enterprise', labelNe: 'संस्थागत' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id as UtilityCategory)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer select-none whitespace-nowrap min-h-[34px] ${
                      selectedCategory === cat.id
                        ? 'bg-slate-950 text-white dark:bg-sky-400 dark:text-slate-950 font-bold'
                        : isDark
                          ? 'bg-white/[0.05] text-slate-200 hover:text-white border border-white/10'
                          : 'bg-[#FAF9F6] text-slate-800 hover:text-slate-950 border border-[#E4E2DC]'
                    }`}
                  >
                    {isNe ? cat.labelNe : cat.labelEn}
                  </button>
                ))}
              </HorizontalScrollStrip>
            </div>

            {/* Interactive Search Results Dropdown/Flyout (when query is entered) */}
            {searchQuery.trim().length > 0 && (
              <div className="mt-3 rounded-xl border border-[#E4E2DC] dark:border-white/15 bg-white dark:bg-[#070A12] p-2 shadow-xl max-h-80 overflow-y-auto">
                {filteredTools.length === 0 ? (
                  <div className="p-4 text-center text-xs text-slate-500">
                    {isNe ? `"${searchQuery}" सँग मेल खाने कुनै सेवा फेला परेन।` : `No utilities matching "${searchQuery}". Try 'tax', 'nrb', 'ward', or 'ocr'.`}
                  </div>
                ) : (
                  <div className="space-y-1">
                    {filteredTools.map((tool, idx) => {
                      const isHighlighted = idx === selectedIndex;
                      return (
                        <div
                          key={tool.id}
                          onClick={() => handleLaunchUtility(tool)}
                          onMouseEnter={() => setSelectedIndex(idx)}
                          className={`flex items-center justify-between p-2.5 rounded-lg transition-colors cursor-pointer ${
                            isHighlighted
                              ? 'bg-cyan-500/15 border border-cyan-500/30 text-cyan-950 dark:text-cyan-100'
                              : 'hover:bg-slate-100 dark:hover:bg-white/[0.04] text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="p-2 rounded-md bg-cyan-500/10 text-cyan-500 shrink-0">
                              {renderIcon(tool.icon, 'h-4 w-4')}
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-xs sm:text-sm truncate">
                                  {isNe ? tool.nameNe : tool.nameEn}
                                </span>
                                {tool.badgeEn && (
                                  <Badge variant="unboxed" size="sm" className="hidden sm:inline">
                                    {isNe ? tool.badgeNe : tool.badgeEn}
                                  </Badge>
                                )}
                              </div>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-lg">
                                {isNe ? tool.descNe : tool.descEn}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0 ml-3">
                            <button
                              type="button"
                              onClick={(e) => handleTogglePin(tool.id, e)}
                              className="p-1.5 rounded-md hover:bg-slate-200 dark:hover:bg-white/10 text-slate-400 hover:text-amber-500 transition-colors"
                              title={pinnedToolIds.includes(tool.id) ? 'Unpin' : 'Pin'}
                              aria-label={pinnedToolIds.includes(tool.id) ? 'Unpin tool' : 'Pin tool'}
                            >
                              <Pin className={`h-3.5 w-3.5 ${pinnedToolIds.includes(tool.id) ? 'fill-amber-500 text-amber-500' : ''}`} />
                            </button>
                            <ArrowRight className="h-4 w-4 text-cyan-500" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Quick Action Chips Row */}
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5 flex items-center gap-1.5 flex-wrap">
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mr-1">
                {isNe ? 'द्रुत सर्टकट:' : 'Quick Actions:'}
              </span>
              {[
                { label: isNe ? 'आयकर क्याल्कुलेटर' : 'Income Tax Slabs', id: 'income-tax-tds' },
                { label: isNe ? 'राष्ट्र बैंक विदेशी मुद्रा' : 'NRB Forex Rates', id: 'nrb-forex' },
                { label: isNe ? 'वडा निवेदन' : 'Ward Nibedan', id: 'ward-nibedan-studio' },
                { label: isNe ? 'देवनागरी ओसीआर' : 'Devanagari OCR', id: 'devanagari-ocr' },
                { label: isNe ? 'न्युरल आवाज' : 'Neural Voice TTS', id: 'neural-voice-tts' },
                { label: isNe ? 'कालिमाटी तरकारी' : 'Kalimati Produce', id: 'kalimati-market-rates' },
                { label: isNe ? 'जग्गा रूपान्तरक' : 'Land Converter', id: 'nepal-land-converter' },
              ].map((action, idx) => {
                const target = UTILITY_REGISTRY.find((t) => t.id === action.id);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => target && handleLaunchUtility(target)}
                    className="text-xs px-2.5 py-1 rounded-md border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-600 dark:hover:text-cyan-400 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer select-none"
                  >
                    {action.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* =========================================================================
            SECTION B: REAL FINANCIAL & REGULATORY WIDGETS (3-COLUMN RESPONSIVE)
           ========================================================================= */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg sm:text-xl font-bold font-display text-slate-950 dark:text-white">
                {isNe ? 'प्रत्यक्ष वित्तीय तथा नियामक विजेटहरू' : 'Quick Calculators & Live Rates'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                {isNe ? 'आधिकारिक स्रोतहरूबाट सिधै हिसाब र विनिमय' : 'Check rates, tax, and land conversions right here'}
              </p>
            </div>
            <Badge variant="info" size="sm">
              {isNe ? 'अद्यावधिक' : 'Verified'}
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Widget 1: NRB Foreign Exchange Benchmark */}
            <Card hoverable className="flex flex-col justify-between">
              <div>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-md bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
                        <ArrowRightLeft className="h-4 w-4" />
                      </div>
                      <CardTitle className="text-sm sm:text-base">
                        {isNe ? 'राष्ट्र बैंक विनिमय दर' : 'NRB Forex Rates'}
                      </CardTitle>
                    </div>
                    <span className="text-xs font-mono text-cyan-700 dark:text-cyan-300 font-bold">
                      {nrbForexData.isLive ? (isNe ? 'प्रत्यक्ष' : 'Live') : (isNe ? 'आधार दर' : 'Benchmark')}
                    </span>
                  </div>
                  <CardDescription className="text-xs">
                    {isNe ? 'नेपाल राष्ट्र बैंक दैनिक विनिमय' : 'Nepal Rastra Bank daily peg'}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-3 pb-3 space-y-2.5">
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10">
                      <span className="text-[11px] text-slate-700 dark:text-slate-200 block font-mono">
                        {isNe ? 'USD खरिद / बिक्री' : 'USD Buy / Sell'}
                      </span>
                      <span className="font-bold font-mono text-slate-950 dark:text-white">
                        रू {nrbForexData.usdBuy.toFixed(2)} / {nrbForexData.usdSell.toFixed(2)}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10">
                      <span className="text-[11px] text-slate-700 dark:text-slate-200 block font-mono">
                        {isNe ? 'EUR खरिद' : 'EUR Buy'}
                      </span>
                      <span className="font-bold font-mono text-slate-950 dark:text-white">
                        रू {nrbForexData.eurBuy.toFixed(2)}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-xs text-slate-800 dark:text-slate-100">
                    <span className="font-semibold">{isNe ? '$५०० डलर कार्ड कोटा' : '$500 Card Quota'}</span>
                    <span className="font-mono text-cyan-800 dark:text-cyan-300 font-bold">
                      {isNe ? '३% स्प्रेड + २% DST' : '3% Spread + 2% DST'}
                    </span>
                  </div>
                </CardContent>
              </div>
              <CardFooter className="pt-2.5 pb-2.5">
                <span className="text-xs text-slate-700 dark:text-slate-200 font-mono">
                  {nrbForexData.publishedAt}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigatePage('daily', 'fx')}
                  className="text-xs text-cyan-700 dark:text-cyan-300 hover:underline font-bold flex items-center gap-1 cursor-pointer"
                >
                  <span>{isNe ? 'रूपान्तरण' : 'Convert'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </CardFooter>
            </Card>

            {/* Widget 2: Income Tax Slabs (Finance Act 2081/82) */}
            <Card hoverable className="flex flex-col justify-between">
              <div>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-md bg-sky-500/15 text-sky-700 dark:text-sky-300">
                        <Calculator className="h-4 w-4" />
                      </div>
                      <CardTitle className="text-sm sm:text-base">
                        {isNe ? 'आयकर र टीडीएस' : 'Income Tax & TDS'}
                      </CardTitle>
                    </div>
                    <Badge variant="unboxed" size="sm">
                      {isNe ? 'आ.व. २०८१/८२' : 'FY 2081/82'}
                    </Badge>
                  </div>
                  <CardDescription className="text-xs">
                    {isNe ? 'आन्तरिक राजस्व कर स्ल्याब' : 'IRD Nepal tax brackets'}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-3 pb-3 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                      {isNe ? 'मासिक तलब (रू):' : 'Monthly Salary:'}
                    </span>
                    <input
                      type="number"
                      step={5000}
                      value={miniSalaryNpr}
                      onChange={(e) => setMiniSalaryNpr(Math.max(0, Number(e.target.value)))}
                      className="w-24 px-2 py-1 rounded border border-slate-300 dark:border-white/20 bg-slate-50 dark:bg-white/[0.06] text-right font-mono text-xs font-bold text-slate-950 dark:text-white focus:outline-hidden"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-1 p-1 rounded-lg bg-slate-100 dark:bg-white/[0.06] text-xs">
                    <button
                      type="button"
                      onClick={() => setMiniTaxMarital('single')}
                      className={`flex-1 py-1 rounded-md font-semibold text-center cursor-pointer ${
                        miniTaxMarital === 'single' ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs font-bold' : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {isNe ? 'अविवाहित' : 'Single'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setMiniTaxMarital('married')}
                      className={`flex-1 py-1 rounded-md font-semibold text-center cursor-pointer ${
                        miniTaxMarital === 'married' ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs font-bold' : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {isNe ? 'विवाहित' : 'Married'}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                    <div className="p-2 rounded bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10">
                      <span className="text-[11px] text-slate-700 dark:text-slate-200 block font-mono">
                        {isNe ? 'मासिक कर (TDS)' : 'Monthly TDS'}
                      </span>
                      <span className="font-bold font-mono text-cyan-700 dark:text-cyan-300">
                        रू {Math.round(miniTaxResult.monthlyTaxTds).toLocaleString()}
                      </span>
                    </div>
                    <div className="p-2 rounded bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10">
                      <span className="text-[11px] text-slate-700 dark:text-slate-200 block font-mono">
                        {isNe ? 'हातमा आउने तलब' : 'Take Home'}
                      </span>
                      <span className="font-bold font-mono text-slate-950 dark:text-white">
                        रू {Math.round(miniTaxResult.monthlyNetTakeHome).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </div>
              <CardFooter className="pt-2.5 pb-2.5">
                <button
                  type="button"
                  onClick={handleSaveTaxCalc}
                  className="text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
                >
                  <Bookmark className="h-3.5 w-3.5" />
                  <span>{isNe ? 'सुरक्षित' : 'Save'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigatePage('daily', 'tax')}
                  className="text-xs text-cyan-700 dark:text-cyan-300 hover:underline font-bold flex items-center gap-1 cursor-pointer"
                >
                  <span>{isNe ? 'पूरा तलब विवरण' : 'Full Tax Slip'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </CardFooter>
            </Card>

            {/* Widget 3: Kalimati Produce Rates */}
            <Card hoverable className="flex flex-col justify-between">
              <div>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-300">
                        <TrendingUp className="h-4 w-4" />
                      </div>
                      <CardTitle className="text-sm sm:text-base">
                        {isNe ? 'कालिमाटी तरकारी दर' : 'Kalimati Produce'}
                      </CardTitle>
                    </div>
                    <span className="text-xs font-mono text-amber-700 dark:text-amber-300 font-bold">
                      {isNe ? '२० वस्तु' : '20 Items'}
                    </span>
                  </div>
                  <CardDescription className="text-xs">
                    {isNe ? 'कालिमाटी दैनिक भाउ (रू/केजी)' : 'Kalimati daily rates (रू/kg)'}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-2 pb-2">
                  <div className="divide-y divide-slate-200 dark:divide-white/10 text-xs">
                    {[
                      { nameEn: 'Tomato Big', nameNe: 'गोलभेँडा ठूलो', price: 75, wholesale: 60 },
                      { nameEn: 'Potato Red', nameNe: 'रातो आलु', price: 58, wholesale: 48 },
                      { nameEn: 'Dry Onion', nameNe: 'सुकेको प्याज', price: 95, wholesale: 80 },
                      { nameEn: 'Mushroom', nameNe: 'च्याउ', price: 220, wholesale: 180 },
                    ].map((item, idx) => (
                      <div key={idx} className="py-1.5 flex items-center justify-between">
                        <span className="truncate max-w-[130px] text-slate-800 dark:text-slate-100 text-xs font-medium">
                          {isNe ? item.nameNe : item.nameEn}
                        </span>
                        <div className="flex items-center gap-2 font-mono text-xs">
                          <span className="font-bold text-slate-950 dark:text-white">रू {item.price}</span>
                          <span className="text-[11px] text-slate-600 dark:text-slate-300">
                            ({isNe ? `थोक: ${item.wholesale}` : `W: ${item.wholesale}`})
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </div>
              <CardFooter className="pt-2.5 pb-2.5">
                <span className="text-xs text-slate-700 dark:text-slate-200 font-mono">
                  {isNe ? 'कालिमाटी बजार' : 'Kalimati Board'}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigatePage('daily', 'market')}
                  className="text-xs text-amber-700 dark:text-amber-300 hover:underline font-bold flex items-center gap-1 cursor-pointer"
                >
                  <span>{isNe ? 'सबै दर हेर्नुहोस्' : 'Full Rates'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </CardFooter>
            </Card>

            {/* Widget 4: Traditional Land Converter Gauge */}
            <Card hoverable className="flex flex-col justify-between">
              <div>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-md bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
                        <Compass className="h-4 w-4" />
                      </div>
                      <CardTitle className="text-sm sm:text-base">
                        {isNe ? 'जग्गा नाप रूपान्तरक' : 'Land Converter'}
                      </CardTitle>
                    </div>
                    <Badge variant="unboxed" size="sm">
                      {isNe ? 'पहाड ↔ तराई' : 'Hills ↔ Terai'}
                    </Badge>
                  </div>
                  <CardDescription className="text-xs">
                    {isNe ? 'रोपनी-आना र बिघा-कट्ठा हिसाब' : 'Ropani-Aana to Bigha-Kattha'}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-3 pb-3 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs">
                    <div className="flex-1">
                      <label className="text-xs text-slate-700 dark:text-slate-200 block font-mono mb-0.5">
                        {isNe ? 'रोपनी' : 'Ropani'}
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={miniRopani}
                        onChange={(e) => setMiniRopani(Math.max(0, Number(e.target.value)))}
                        className="w-full px-2.5 py-1 rounded border border-slate-300 dark:border-white/20 bg-slate-50 dark:bg-white/[0.06] font-mono text-xs font-bold text-slate-950 dark:text-white focus:outline-hidden"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="text-xs text-slate-700 dark:text-slate-200 block font-mono mb-0.5">
                        {isNe ? 'आना' : 'Aana'}
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={15}
                        value={miniAana}
                        onChange={(e) => setMiniAana(Math.max(0, Math.min(15, Number(e.target.value))))}
                        className="w-full px-2.5 py-1 rounded border border-slate-300 dark:border-white/20 bg-slate-50 dark:bg-white/[0.06] font-mono text-xs font-bold text-slate-950 dark:text-white focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 space-y-1 text-xs font-mono">
                    <div className="flex justify-between">
                      <span className="text-slate-700 dark:text-slate-200 text-xs">
                        {isNe ? 'वर्ग फिट:' : 'Sq. Feet:'}
                      </span>
                      <span className="font-bold text-slate-950 dark:text-white">
                        {miniLandResult.sqFeet.toLocaleString()} {isNe ? 'वर्ग फिट' : 'sq ft'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-700 dark:text-slate-200 text-xs">
                        {isNe ? 'तराई नाप:' : 'Terai:'}
                      </span>
                      <span className="font-bold text-cyan-700 dark:text-cyan-300">
                        {miniLandResult.bigha} {isNe ? 'बिघा' : 'Bigha'} {miniLandResult.kattha} {isNe ? 'कट्ठा' : 'Kattha'}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </div>
              <CardFooter className="pt-2.5 pb-2.5">
                <span className="text-xs text-slate-700 dark:text-slate-200 font-mono">
                  {isNe ? '१ रोपनी = ५,४७६ वर्ग फिट' : '1 Ropani = 5,476 sq ft'}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigatePage('daily', 'market')}
                  className="text-xs text-cyan-700 dark:text-cyan-300 hover:underline font-bold flex items-center gap-1 cursor-pointer"
                >
                  <span>{isNe ? 'पूरा एकाइ' : 'Full Units'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </CardFooter>
            </Card>

          </div>
        </div>

        {/* =========================================================================
            SECTION C: WORKSPACE (PINNED TOOLS, RECENT ACTIVITY, SAVED CALCULATIONS)
           ========================================================================= */}
        <div>
          {/* Workspace Tabs Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-[#E4E2DC] dark:border-white/[0.09]">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setWorkspaceTab('pinned')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer min-h-[38px] ${
                  workspaceTab === 'pinned'
                    ? 'bg-slate-950 text-white dark:bg-sky-400 dark:text-slate-950 font-bold'
                    : 'text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                <Pin className="h-3.5 w-3.5" />
                <span>{isNe ? 'पिन गरिएका' : 'Pinned'} ({pinnedTools.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setWorkspaceTab('recent')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer min-h-[38px] ${
                  workspaceTab === 'recent'
                    ? 'bg-slate-950 text-white dark:bg-sky-400 dark:text-slate-950 font-bold'
                    : 'text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                <Clock className="h-3.5 w-3.5" />
                <span>{isNe ? 'हालै चलाइएका' : 'Recent'} ({recentTools.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setWorkspaceTab('saved')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer min-h-[38px] ${
                  workspaceTab === 'saved'
                    ? 'bg-slate-950 text-white dark:bg-sky-400 dark:text-slate-950 font-bold'
                    : 'text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" />
                <span>{isNe ? 'सुरक्षित हिसाब' : 'Saved'} ({savedCalculations.length})</span>
              </button>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigatePage('directory')}
              rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
            >
              {isNe ? 'सबै टुल्स हेर्नुहोस्' : 'Browse All Tools'}
            </Button>
          </div>

          {/* Tab 1: Pinned Shortcuts Grid */}
          {workspaceTab === 'pinned' && (
            <div>
              {pinnedTools.length === 0 ? (
                <EmptyState
                  icon={<Pin className="h-6 w-6 text-slate-400" />}
                  title={isNe ? 'कुनै पनि उपयोगिता पिन गरिएको छैन' : 'No Pinned Shortcuts Yet'}
                  description={isNe 
                    ? 'कुनै पनि उपयोगिताको माथिल्लो दायाँ भागमा रहेको पिन आइकन थिचेर यहाँ राख्नुहोस्।' 
                    : 'Click the pin icon on any tool card to keep your favorite Nepal utilities here.'}
                  actionLabel={isNe ? 'डाइरेक्टरी हेर्नुहोस्' : 'Explore Directory'}
                  onAction={() => onNavigatePage('directory')}
                />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {pinnedTools.map((tool) => (
                    <Card
                      key={tool.id}
                      hoverable
                      onClick={() => handleLaunchUtility(tool)}
                      className="cursor-pointer group relative flex flex-col justify-between"
                    >
                      <CardHeader className="pb-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="p-2 rounded-lg bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 shrink-0">
                            {renderIcon(tool.icon, 'h-5 w-5')}
                          </div>
                          <button
                            type="button"
                            onClick={(e) => handleTogglePin(tool.id, e)}
                            className="p-1.5 rounded text-amber-500 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                            title="Unpin"
                            aria-label="Unpin tool"
                          >
                            <Pin className="h-3.5 w-3.5 fill-amber-500" />
                          </button>
                        </div>
                        <CardTitle className="mt-2 text-base">
                          {isNe ? tool.nameNe : tool.nameEn}
                        </CardTitle>
                        <CardDescription className="text-xs sm:text-sm line-clamp-2">
                          {isNe ? tool.descNe : tool.descEn}
                        </CardDescription>
                      </CardHeader>
                      <CardFooter className="pt-2.5 pb-2.5">
                        <span className="text-xs text-slate-700 dark:text-slate-200 font-mono">
                          {isNe ? (tool.badgeNe || 'सक्रिय') : (tool.badgeEn || 'Active')}
                        </span>
                        <span className="text-xs text-cyan-700 dark:text-cyan-300 font-bold flex items-center gap-1">
                          <span>{isNe ? 'खोल्नुहोस्' : 'Open'}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Recently Used Tools */}
          {workspaceTab === 'recent' && (
            <div>
              {recentTools.length === 0 ? (
                <EmptyState
                  icon={<Clock className="h-6 w-6 text-slate-400" />}
                  title={isNe ? 'हालै कुनै गतिविधि छैन' : 'No Recent Activity Yet'}
                  description={isNe 
                    ? 'तपाईंले प्रयोग गरेका सेवाहरू यहाँ देखा पर्नेछन्।' 
                    : 'Tools you open from search or shortcuts will appear here.'}
                  actionLabel={isNe ? 'दैनिक सेवा खोल्नुहोस्' : 'Open Daily Utilities'}
                  onAction={() => onNavigatePage('daily')}
                />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {recentTools.map((tool) => (
                    <Card
                      key={tool.id}
                      hoverable
                      onClick={() => handleLaunchUtility(tool)}
                      className="cursor-pointer group flex flex-col justify-between"
                    >
                      <CardHeader className="pb-2">
                        <div className="flex items-center gap-2.5">
                          <div className="p-2 rounded-lg bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 shrink-0">
                            {renderIcon(tool.icon, 'h-4 w-4')}
                          </div>
                          <div>
                            <CardTitle className="text-sm sm:text-base">
                              {isNe ? tool.nameNe : tool.nameEn}
                            </CardTitle>
                            <span className="text-xs text-slate-600 dark:text-slate-300 block font-mono">
                              {isNe ? (tool.badgeNe || tool.category) : tool.category}
                            </span>
                          </div>
                        </div>
                      </CardHeader>
                      <CardFooter className="pt-2.5 pb-2.5">
                        <span className="text-xs text-slate-700 dark:text-slate-200">
                          {tool.sourceMetadata.verifiedYear}
                        </span>
                        <span className="text-xs text-cyan-700 dark:text-cyan-300 font-bold flex items-center gap-1">
                          <span>{isNe ? 'खोल्नुहोस्' : 'Open'}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab 3: Saved Records & Calculations */}
          {workspaceTab === 'saved' && (
            <div>
              {savedCalculations.length === 0 ? (
                <EmptyState
                  icon={<Bookmark className="h-6 w-6 text-slate-400" />}
                  title={isNe ? 'कुनै सुरक्षित हिसाब छैन' : 'No Saved Records Yet'}
                  description={isNe
                    ? 'आयकर क्याल्कुलेटर वा मुद्रा रूपान्तरकमा हिसाब गरी "Save" थिच्नुभएपछि तपाईंका हिसाबहरू यहाँ देखिनेछन्।'
                    : 'Calculations saved from the Income Tax, Forex, or Land tools are retained in your local workspace and can be reviewed here.'}
                  actionLabel={isNe ? 'आयकर क्याल्कुलेटरमा जानुहोस्' : 'Open Income Tax Tool'}
                  onAction={() => onNavigatePage('daily', 'tax')}
                />
              ) : (
                <div className="space-y-2">
                  {savedCalculations.map((calc) => (
                    <div
                      key={calc.id}
                      className="flex items-center justify-between p-3.5 rounded-xl border border-[#E4E2DC] dark:border-white/[0.09] bg-white dark:bg-[#0E1420]"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-900 dark:text-white">
                            {calc.title}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400">
                            {calc.timestamp}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate max-w-xl">
                          {calc.summary}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 ml-3">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onNavigatePage('daily', calc.type === 'tax' ? 'tax' : calc.type === 'forex' ? 'fx' : 'market')}
                        >
                          {isNe ? 'हेर्नुहोस्' : 'View'}
                        </Button>
                        <button
                          type="button"
                          onClick={() => handleDeleteSavedCalc(calc.id)}
                          className="p-1.5 rounded-md text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
                          title="Delete calculation"
                          aria-label="Delete calculation"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
