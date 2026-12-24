/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, Suspense } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { lazyWithRetry, prefetchModule } from './utils/lazyWithRetry';
import { RouteErrorBoundary } from './components/ui/RouteErrorBoundary';
import { Navbar } from './components/Navbar';
import { Hero, HeroCapabilityWorkbench } from './components/Hero';
import { HomeJourneyHub } from './components/home/HomeJourneyHub';
import { AboutSection } from './components/AboutSection';
import { BackToTop } from './components/BackToTop';
import { Footer } from './components/Footer';
import { BentoPortalHub } from './components/BentoPortalHub';
import { PageFlowNavigator } from './components/PageFlowNavigator';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { ConsultingOffering, HeroConfig, ThemeMode, Language, AppPage } from './types';
import { GrowthHubTab } from './utils/learnerGrowthStore';
import { CONSULTING_OFFERINGS } from './data/consultingOfferings';
import { DEFAULT_HERO_CONFIG } from './data/defaultHeroConfig';
import { ArrowUpRight, X } from 'lucide-react';
import { HamroAIAvatar } from './components/HamroAIAvatar';
import { MobileBottomNav } from './components/pwa/MobileBottomNav';
import { OfflineIndicator } from './components/pwa/OfflineIndicator';
import { PWAInstallBanner } from './components/pwa/PWAInstallButton';
import { CookieConsentBanner } from './components/legal/CookieConsentBanner';
import { getTrustPageByPath, resolveGuideRouteFromPath } from './utils/trustSeo';
import {
  resolveToolFromUrl,
  getToolSeoByTab,
  applyClientToolSeo,
  ToolTabId,
} from './utils/toolSeo';
import {
  applyClientPageSeo,
  getPageSeoConfig,
  resolvePageFromPath,
} from './utils/pageSeo';
import { TrendingHomepageStrip } from './components/trends/TrendingHomepageStrip';
import { TodayInNepalBanner } from './components/daily/TodayInNepalBanner';
import { AiIntelligenceShowcase } from './components/ai/AiIntelligenceShowcase';
import { resolveTrendsRouteFromPath, TrendsRouteMatch } from './utils/trendsSeo';

// Lazy-loaded primary portals & tools (downloaded only when navigated to)
const CommandCenter = lazyWithRetry(() => import('./components/CommandCenter').then((m) => ({ default: m.CommandCenter })));
const NepalToolsDirectory = lazyWithRetry(() => import('./components/NepalToolsDirectory').then((m) => ({ default: m.NepalToolsDirectory })));
const DailyEssentialTools = lazyWithRetry(() => import('./components/DailyEssentialTools').then((m) => ({ default: m.DailyEssentialTools })));
const NepalTrendsPortal = lazyWithRetry(() => import('./components/trends/NepalTrendsPortal').then((m) => ({ default: m.NepalTrendsPortal })));
const FreeAIToolsSection = lazyWithRetry(() => import('./components/FreeAIToolsSection').then((m) => ({ default: m.FreeAIToolsSection })));
const ConsultingSection = lazyWithRetry(() => import('./components/ConsultingSection').then((m) => ({ default: m.ConsultingSection })));
const FAQSection = lazyWithRetry(() => import('./components/FAQSection').then((m) => ({ default: m.FAQSection })));
const ContactSection = lazyWithRetry(() => import('./components/ContactSection').then((m) => ({ default: m.ContactSection })));
const CommercePortal = lazyWithRetry(() => import('./components/commerce/CommercePortal').then((m) => ({ default: m.CommercePortal })));
const AiLearningAcademy = lazyWithRetry(() => import('./components/AiLearningAcademy').then((m) => ({ default: m.AiLearningAcademy })));
const GrowthHub = lazyWithRetry(() => import('./components/hub/GrowthHub').then((m) => ({ default: m.GrowthHub })));
const GuidesHub = lazyWithRetry(() => import('./components/guides/GuidesHub').then((m) => ({ default: m.GuidesHub })));
const TrustPages = lazyWithRetry(() => import('./components/legal/TrustPages').then((m) => ({ default: m.TrustPages })));

// Lazy-loaded heavy modals (downloaded only on user interaction)
const StackCalculatorModal = lazyWithRetry(() => import('./components/StackCalculatorModal').then((m) => ({ default: m.StackCalculatorModal })));
const ConsultationModal = lazyWithRetry(() => import('./components/ConsultationModal').then((m) => ({ default: m.ConsultationModal })));
const AdminConfigModal = lazyWithRetry(() => import('./components/AdminConfigModal').then((m) => ({ default: m.AdminConfigModal })));
const PrivacyPolicyModal = lazyWithRetry(() => import('./components/PrivacyPolicyModal').then((m) => ({ default: m.PrivacyPolicyModal })));
const GlobalSearchModal = lazyWithRetry(() => import('./components/GlobalSearchModal').then((m) => ({ default: m.GlobalSearchModal })));
const HamroAIChatModal = lazyWithRetry(() => import('./components/HamroAIChatModal').then((m) => ({ default: m.HamroAIChatModal })));
const AuthModal = lazyWithRetry(() => import('./components/auth/AuthModal').then((m) => ({ default: m.AuthModal })));

const PageLoadingFallback: React.FC<{ isDark: boolean }> = ({ isDark }) => (
  <div className="w-full" aria-busy="true">
    <div className="h-[2px] w-full overflow-hidden bg-transparent">
      <div className={`h-full w-1/3 animate-pulse ${isDark ? 'bg-[#60A5FA]' : 'bg-[#0E63E5]'}`} />
    </div>
    <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 py-10">
      <div className="space-y-3">
        <div className={`h-5 w-44 rounded-md ${isDark ? 'bg-white/[0.07]' : 'bg-slate-900/[0.07]'}`} />
        <div className={`h-3.5 w-72 max-w-full rounded-md ${isDark ? 'bg-white/[0.05]' : 'bg-slate-900/[0.05]'}`} />
      </div>
    </div>
  </div>
);

export default function App() {
  // Global Theme Mode: Dark-first default (Light available via user toggle)
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const migrated = localStorage.getItem('nepalai_theme_default_dark_v1');
      if (!migrated) {
        localStorage.setItem('nepalai_theme_default_dark_v1', '1');
        localStorage.setItem('nepalai_theme', 'dark');
        return 'dark';
      }
      const saved = localStorage.getItem('nepalai_theme');
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch (e) {
      console.error('Failed to read theme from localStorage', e);
    }
    return 'dark';
  });

  // Global Language: 'ne' (Nepali-first default) | 'en' (English on user choice)
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const urlLang = new URLSearchParams(window.location.search).get('lang');
      if (urlLang === 'en' || urlLang === 'ne') {
        localStorage.setItem('nepalai_language', urlLang);
        localStorage.setItem('nepalai_lang_migrated_v2', '1');
        return urlLang;
      }
      const migrated = localStorage.getItem('nepalai_lang_migrated_v2');
      if (!migrated) {
        localStorage.setItem('nepalai_lang_migrated_v2', '1');
        localStorage.setItem('nepalai_language', 'ne');
        return 'ne';
      }
      const saved = localStorage.getItem('nepalai_language');
      if (saved === 'en' || saved === 'ne') {
        return saved;
      }
    } catch (e) {
      console.error('Failed to read language from localStorage', e);
    }
    return 'ne';
  });

  // Global Search Modal State
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState<string>('');

  // Authentication Modal State
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalInitialMode, setAuthModalInitialMode] = useState<'signin' | 'signup' | 'forgot'>('signin');

  // Global keyboard shortcuts (Ctrl+K for search, Ctrl+Shift+A for Admin)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Command + Shift + A or Ctrl + Shift + A opens Admin Panel
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && (e.key === 'a' || e.key === 'A')) {
        e.preventDefault();
        setIsAdminPanelOpen((prev) => !prev);
        return;
      }

      // Command + K or Ctrl + K opens/toggles the global search command palette
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
        return;
      }

      if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen]);

  // Update HTML lang attribute on language change
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Sync Tailwind v4 `.dark` class, native color-scheme, and browser theme-color
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'dark' ? '#071225' : '#F3F8FE');
    }
  }, [theme]);

  // Quietly prefetch primary lazy routes during browser idle time for instant navigation
  useEffect(() => {
    const prefetch = () => {
      prefetchModule(() => import('./components/AiLearningAcademy'));
      prefetchModule(() => import('./components/DailyEssentialTools'));
      prefetchModule(() => import('./components/FreeAIToolsSection'));
      prefetchModule(() => import('./components/NepalToolsDirectory'));
      prefetchModule(() => import('./components/trends/NepalTrendsPortal'));
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(prefetch, { timeout: 2500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(prefetch, 1800);
    return () => window.clearTimeout(timer);
  }, []);

  // Hero Configuration with Admin Panel customization
  const [heroConfig, setHeroConfig] = useState<HeroConfig>(() => {
    try {
      const saved = localStorage.getItem('nepalai_hero_config');
      if (saved) {
        return { ...DEFAULT_HERO_CONFIG, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.error('Failed to parse saved hero config', e);
    }
    return DEFAULT_HERO_CONFIG;
  });

  // Selected tools in AI Stack
  const [selectedStack, setSelectedStack] = useState<string[]>([
    'claude-pro',
    'cursor-ai',
    'v0-vercel',
  ]);

  // Consulting Offerings with Admin Panel persistence
  const [consultingOfferings, setConsultingOfferings] = useState<ConsultingOffering[]>(() => {
    try {
      const saved = localStorage.getItem('nepalai_consulting_offerings');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to parse saved consulting offerings', e);
    }
    return CONSULTING_OFFERINGS;
  });

  // Modals state
  const [isStackCalculatorOpen, setIsStackCalculatorOpen] = useState<boolean>(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState<boolean>(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState<boolean>(false);
  const [isPrivacyPolicyOpen, setIsPrivacyPolicyOpen] = useState<boolean>(false);
  const [isHamroAIOpen, setIsHamroAIOpen] = useState<boolean>(false);
  const [hamroInitialPrompt, setHamroInitialPrompt] = useState<{ id: number; text: string } | null>(null);
  const [prefilledService, setPrefilledService] = useState<string>('');

  const handleRunInHamroAI = (promptText: string) => {
    setHamroInitialPrompt({ id: Date.now(), text: promptText });
    setIsHamroAIOpen(true);
  };

  const handleToggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('nepalai_theme', next);
      } catch (e) {
        console.error('Failed to save theme to localStorage', e);
      }
      return next;
    });
  };

  const handleToggleLanguage = () => {
    setLanguage((prev) => {
      const next = prev === 'en' ? 'ne' : 'en';
      try {
        localStorage.setItem('nepalai_language', next);
      } catch (e) {
        console.error('Failed to save language to localStorage', e);
      }
      return next;
    });
  };

  const handleSelectLanguage = (lang: Language) => {
    setLanguage(lang);
    try {
      localStorage.setItem('nepalai_language', lang);
    } catch (e) {
      console.error('Failed to save language to localStorage', e);
    }
  };

  const handleToggleStack = (toolId: string) => {
    setSelectedStack((prev) =>
      prev.includes(toolId) ? prev.filter((id) => id !== toolId) : [...prev, toolId]
    );
  };

  const handleClearStack = () => {
    setSelectedStack([]);
  };

  const handleOpenConsultation = (serviceTitle?: string) => {
    setPrefilledService(serviceTitle || '');
    setIsConsultationOpen(true);
  };

  // Modular Page View State - Eliminates long vertical scrolling
  const validPages: AppPage[] = ['home', 'command-center', 'dashboard', 'directory', 'daily', 'trends', 'free', 'consulting', 'compliance', 'commerce', 'learn', 'hub'];

  const HUB_TAB_PATHS: Record<GrowthHubTab, string> = {
    roadmap: '/roadmap',
    practice: '/practice',
    projects: '/projects',
    career: '/career',
    language: '/language',
    productivity: '/productivity',
    cyber: '/cybersecurity',
    community: '/community',
  };

  const resolveHubTabFromPath = (pathname: string): GrowthHubTab | null => {
    const clean = (pathname || '/').replace(/\/+$/, '');
    const entry = (Object.entries(HUB_TAB_PATHS) as [GrowthHubTab, string][]).find(([, p]) => p === clean);
    return entry ? entry[0] : clean === '/hub' ? 'roadmap' : null;
  };

  const parseHashRoute = (rawHash: string): { page: AppPage; storeSlug?: string } => {
    const clean = rawHash.replace(/^#/, '').trim();
    if (clean.startsWith('store/')) {
      const slug = decodeURIComponent(clean.slice('store/'.length)).trim();
      if (slug) {
        return { page: 'commerce', storeSlug: slug };
      }
    }
    if (validPages.includes(clean as AppPage)) {
      return { page: clean === 'dashboard' ? 'command-center' : (clean as AppPage) };
    }
    return { page: 'home' };
  };

  const [storeSlug, setStoreSlug] = useState<string | undefined>(() => {
    try {
      return parseHashRoute(window.location.hash).storeSlug;
    } catch {
      return undefined;
    }
  });

  const [trendsRoute, setTrendsRoute] = useState<TrendsRouteMatch>(() => {
    try {
      return resolveTrendsRouteFromPath(window.location.pathname) || { view: 'nepal' };
    } catch {
      return { view: 'nepal' };
    }
  });

  const [dailyInitialTab, setDailyInitialTab] = useState<ToolTabId | undefined>(() => {
    try {
      const matched = resolveToolFromUrl(window.location.pathname, window.location.search);
      return matched?.tab;
    } catch {
      return undefined;
    }
  });
  const [academyInitialChapterId, setAcademyInitialChapterId] = useState<string | undefined>(undefined);
  const [academyInitialView, setAcademyInitialView] = useState<'dashboard' | 'projects' | undefined>(undefined);
  const [hubInitialTab, setHubInitialTab] = useState<GrowthHubTab>(() => {
    try {
      return resolveHubTabFromPath(window.location.pathname) || 'roadmap';
    } catch {
      return 'roadmap';
    }
  });
  const [specialPath, setSpecialPath] = useState<string | null>(() => {
    try {
      const p = window.location.pathname.replace(/\/+$/, '') || '/';
      if (resolveGuideRouteFromPath(p) || getTrustPageByPath(p)) return p;
    } catch {
      // ignore
    }
    return null;
  });

  const [currentPage, setCurrentPage] = useState<AppPage>(() => {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('cert')) {
        return 'learn';
      }
      const trendsFromPath = resolveTrendsRouteFromPath(window.location.pathname);
      if (trendsFromPath) {
        return 'trends';
      }
      const toolFromPath = resolveToolFromUrl(window.location.pathname, window.location.search);
      if (toolFromPath) {
        return 'daily';
      }
      const pageFromPath = resolvePageFromPath(window.location.pathname);
      if (pageFromPath && pageFromPath !== 'home') {
        return pageFromPath;
      }
      if (window.location.hash) {
        const parsed = parseHashRoute(window.location.hash);
        if (parsed.storeSlug || validPages.includes(window.location.hash.replace('#', '') as AppPage)) {
          return parsed.page;
        }
      }
    } catch (e) {
      console.error('Failed to resolve initial page from URL', e);
    }
    return 'home';
  });

  const handleOpenTrendsRoute = (path: string) => {
    const matched = resolveTrendsRouteFromPath(path) || { view: 'nepal' as const };
    setStoreSlug(undefined);
    setTrendsRoute(matched);
    setCurrentPage('trends');
    try {
      localStorage.setItem('nepalai_current_page', 'trends');
      window.history.pushState({}, '', path);
    } catch {
      // ignore history errors
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigatePath = (rawPath: string) => {
    const clean = rawPath.replace(/\/+$/, '') || '/';
    if (resolveGuideRouteFromPath(clean) || getTrustPageByPath(clean)) {
      setSpecialPath(clean);
      try {
        window.history.pushState({}, '', clean);
      } catch {
        // ignore
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const tool = resolveToolFromUrl(clean, '');
    if (tool) {
      setSpecialPath(null);
      handleNavigateWithTab('daily', tool.tab);
      return;
    }
    const trend = resolveTrendsRouteFromPath(clean);
    if (trend) {
      setSpecialPath(null);
      handleOpenTrendsRoute(clean);
      return;
    }
    const hubTab = resolveHubTabFromPath(clean);
    if (hubTab) {
      setSpecialPath(null);
      handleOpenHubTab(hubTab);
      return;
    }
    const page = resolvePageFromPath(clean);
    setSpecialPath(null);
    handleSelectPage(page || 'home');
  };

  const handleOpenHubTab = (tab: GrowthHubTab) => {
    setSpecialPath(null);
    setStoreSlug(undefined);
    setHubInitialTab(tab);
    setCurrentPage('hub');
    try {
      const targetPath = HUB_TAB_PATHS[tab] || '/hub';
      localStorage.setItem('nepalai_current_page', 'hub');
      if (window.location.pathname !== targetPath || window.location.hash) {
        window.history.pushState({}, '', targetPath);
      }
      applyClientPageSeo('hub', language);
    } catch {
      // ignore history errors
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPage = (page: AppPage, options?: { keepToolPath?: boolean }) => {
    const resolvedPage = page === 'dashboard' ? 'command-center' : page;
    setSpecialPath(null);
    setStoreSlug(undefined);
    setCurrentPage(resolvedPage);
    try {
      localStorage.setItem('nepalai_current_page', resolvedPage);
      if (resolvedPage === 'trends') {
        setTrendsRoute({ view: 'nepal' });
        window.history.pushState({}, '', '/trending/nepal');
      } else if (resolvedPage === 'daily') {
        if (!options?.keepToolPath) {
          const targetPath = getPageSeoConfig('daily').path;
          if (window.location.pathname !== targetPath || window.location.hash) {
            window.history.pushState({}, '', targetPath);
          }
          applyClientPageSeo('daily', language);
        }
      } else {
        const targetPath = getPageSeoConfig(resolvedPage).path;
        if (window.location.pathname !== targetPath || window.location.hash) {
          window.history.pushState({}, '', targetPath);
        }
        applyClientPageSeo(resolvedPage, language);
      }
    } catch (e) {
      console.error(e);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateWithTab = (page: AppPage, tab?: string) => {
    if (page === 'daily' && tab) {
      const typedTab = tab as ToolTabId;
      setDailyInitialTab(typedTab);
      const seo = getToolSeoByTab(typedTab);
      if (seo) {
        try {
          window.history.pushState({}, '', `/tools/${seo.slug}`);
          applyClientToolSeo(seo);
        } catch {
          // ignore history failure
        }
        handleSelectPage(page, { keepToolPath: true });
        return;
      }
    }
    handleSelectPage(page);
  };

  // Sync SEO meta tags when route or active language changes
  useEffect(() => {
    if (specialPath) {
      const gm = resolveGuideRouteFromPath(specialPath);
      if (gm) {
        document.title =
          gm.view === 'article' && gm.guide
            ? gm.guide.seoTitleEn
            : 'Free LLM, AI Chat & Learning Guides (EN/NE) | NepalAI';
        return;
      }
      const tm = getTrustPageByPath(specialPath);
      if (tm) {
        document.title = tm.title;
        return;
      }
    }
    if (currentPage === 'trends') return;
    const toolMatched =
      currentPage === 'daily'
        ? resolveToolFromUrl(window.location.pathname, window.location.search)
        : null;
    if (toolMatched) {
      applyClientToolSeo(toolMatched);
      return;
    }
    applyClientPageSeo(currentPage, language);
  }, [currentPage, language, specialPath]);

  // Listen to browser hashchange & popstate across clean paths, /tools/:slug, and /trending/*
  useEffect(() => {
    const syncFromUrl = () => {
      const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
      if (resolveGuideRouteFromPath(cleanPath) || getTrustPageByPath(cleanPath)) {
        setSpecialPath(cleanPath);
        return;
      }
      setSpecialPath(null);
      const trendsMatched = resolveTrendsRouteFromPath(window.location.pathname);
      if (trendsMatched) {
        setTrendsRoute(trendsMatched);
        setCurrentPage('trends');
        return;
      }
      const toolMatched = resolveToolFromUrl(window.location.pathname, window.location.search);
      if (toolMatched) {
        setDailyInitialTab(toolMatched.tab);
        setCurrentPage('daily');
        applyClientToolSeo(toolMatched);
        return;
      }
      const clean = window.location.hash.replace(/^#/, '').trim();
      if (clean) {
        const parsed = parseHashRoute(window.location.hash);
        if (parsed.storeSlug) {
          setStoreSlug(parsed.storeSlug);
          setCurrentPage('commerce');
          applyClientPageSeo('commerce', language);
          return;
        }
        if (validPages.includes(clean as AppPage)) {
          setStoreSlug(undefined);
          setCurrentPage(parsed.page);
          applyClientPageSeo(parsed.page, language);
          return;
        }
      }
      const hubTab = resolveHubTabFromPath(window.location.pathname);
      if (hubTab) {
        setStoreSlug(undefined);
        setHubInitialTab(hubTab);
        setCurrentPage('hub');
        applyClientPageSeo('hub', language);
        return;
      }
      const pathPage = resolvePageFromPath(window.location.pathname);
      if (pathPage) {
        setStoreSlug(undefined);
        setCurrentPage(pathPage);
        applyClientPageSeo(pathPage, language);
      }
    };

    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, [language]);

  // Hero config updates
  const handleSaveHeroConfig = (updated: HeroConfig) => {
    setHeroConfig(updated);
    try {
      localStorage.setItem('nepalai_hero_config', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save hero config', e);
    }
  };

  const handleResetHeroConfig = () => {
    setHeroConfig(DEFAULT_HERO_CONFIG);
    try {
      localStorage.removeItem('nepalai_hero_config');
    } catch (e) {
      console.error('Failed to reset hero config', e);
    }
  };

  // Consulting offerings updates
  const handleSaveOfferings = (updated: ConsultingOffering[]) => {
    setConsultingOfferings(updated);
    try {
      localStorage.setItem('nepalai_consulting_offerings', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save consulting offerings to localStorage', e);
    }
  };

  const handleResetOfferings = () => {
    setConsultingOfferings(CONSULTING_OFFERINGS);
    try {
      localStorage.removeItem('nepalai_consulting_offerings');
    } catch (e) {
      console.error('Failed to reset consulting offerings', e);
    }
  };

  const isDark = theme === 'dark';

  return (
    <AuthProvider>
      <ToastProvider>
        <div
          className={`min-h-screen flex flex-col transition-colors duration-200 relative ${
            isDark
              ? 'bg-[#071225] text-slate-50 selection:bg-sky-500/25 selection:text-sky-100'
              : 'bg-[#F3F8FE] text-slate-950 selection:bg-sky-500/15 selection:text-slate-950'
          }`}
        >
          {/* Navigation Bar */}
          <Navbar
            theme={theme}
            language={language}
            currentPage={currentPage}
            onSelectPage={handleSelectPage}
            onNavigatePath={handleNavigatePath}
            onOpenDailyTab={(tab) => handleNavigateWithTab('daily', tab)}
            onOpenHubTab={handleOpenHubTab}
            onToggleTheme={handleToggleTheme}
            onToggleLanguage={handleToggleLanguage}
            onSelectLanguage={handleSelectLanguage}
            onOpenConsultation={handleOpenConsultation}
            onOpenStackCalculator={() => setIsStackCalculatorOpen(true)}
            onOpenAdminPanel={() => setIsAdminPanelOpen(true)}
            onOpenSearch={() => {
              setSearchInitialQuery('');
              setIsSearchOpen(true);
            }}
            onOpenHamroAI={() => setIsHamroAIOpen(true)}
            onOpenAuth={(mode) => {
              setAuthModalInitialMode(mode || 'signin');
              setIsAuthModalOpen(true);
            }}
            selectedStackCount={selectedStack.length}
          />

        {/* Main Content Area */}
        <main className="flex-1 overflow-x-hidden" id="main-content">
          <RouteErrorBoundary
            resetKey={currentPage}
            theme={theme}
            language={language}
            onNavigateHome={() => handleSelectPage('home')}
          >
          <Suspense fallback={<PageLoadingFallback isDark={isDark} />}>
          <>
            {!specialPath && currentPage === 'home' && (
              <motion.div
                key="page-home"
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14 }}
                className="space-y-0"
              >
                {/* 1. Himalayan Visual-Reference Hero */}
                <Hero
                  config={heroConfig}
                  theme={theme}
                  language={language}
                  onOpenConsultation={() => handleOpenConsultation('General Enterprise AI Advisory')}
                  onExploreConsulting={() => handleSelectPage('consulting')}
                  onOpenAdminPanel={() => setIsAdminPanelOpen(true)}
                  onOpenSearch={(q) => {
                    setSearchInitialQuery(q || '');
                    setIsSearchOpen(true);
                  }}
                  onSelectPage={handleSelectPage}
                  onOpenDailyTab={(tab) => handleNavigateWithTab('daily', tab)}
                  onOpenHubTab={handleOpenHubTab}
                  onOpenTrendDetail={(slug) => handleOpenTrendsRoute(`/trending/nepal/${slug}`)}
                />

                {/* 1a. Quick Actions, Personalized Journey, Explore NepalAI & Live Stats */}
                <HomeJourneyHub
                  theme={theme}
                  language={language}
                  onSelectPage={handleSelectPage}
                  onOpenHubTab={handleOpenHubTab}
                  onOpenHamroAI={() => setIsHamroAIOpen(true)}
                  onOpenAuth={(mode) => {
                    setAuthModalInitialMode(mode || 'signin');
                    setIsAuthModalOpen(true);
                  }}
                />

                {/* 1b. Preserved Interactive OCR / Prompt / $0 AI Router Preview */}
                <HeroCapabilityWorkbench
                  theme={theme}
                  language={language}
                  onSelectPage={handleSelectPage}
                  onOpenDailyTab={(tab) => handleNavigateWithTab('daily', tab)}
                />

                {/* 1c. Today in Nepal Daily Morning Brief */}
                <TodayInNepalBanner
                  theme={theme}
                  language={language}
                  onOpenDailyTab={(tab) => handleNavigateWithTab('daily', tab)}
                />

                {/* 2. Practical AI Blueprints, Live News & Instant Tools */}
                <AiIntelligenceShowcase
                  theme={theme}
                  language={language}
                  onSelectPage={handleSelectPage}
                  onOpenDailyTab={(tab) => handleNavigateWithTab('daily', tab)}
                  onRunInHamroAI={handleRunInHamroAI}
                />

                {/* 3. Masterclass Academy Spotlight & Essential Nepal Utilities Dock */}
                <BentoPortalHub
                  onSelectPage={handleSelectPage}
                  onSelectAcademyChapter={(chapterId) => {
                    setAcademyInitialChapterId(chapterId);
                    handleSelectPage('learn');
                  }}
                  onOpenDailyTab={(tab) => handleNavigateWithTab('daily', tab)}
                  onOpenTrendsRoute={handleOpenTrendsRoute}
                  onNavigatePath={handleNavigatePath}
                  theme={theme}
                  language={language}
                />

                {/* 4. Trends Pulse & Card-Free AI Models Radar */}
                <TrendingHomepageStrip
                  theme={theme}
                  language={language}
                  onOpenTrendDetail={(slug) => handleOpenTrendsRoute(`/trending/nepal/${slug}`)}
                  onOpenTrendsRoute={handleOpenTrendsRoute}
                  onOpenDailyTab={(tab) => handleNavigateWithTab('daily', tab)}
                  onSelectPage={handleSelectPage}
                />

                {/* 5. Architecture Proof & Enterprise Consultation */}
                <AboutSection
                  theme={theme}
                  language={language}
                  onOpenConsultation={handleOpenConsultation}
                />
              </motion.div>
            )}

            {!specialPath && (currentPage === 'command-center' || currentPage === 'dashboard') && (
              <motion.div
                key="page-command-center"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <CommandCenter
                  theme={theme}
                  language={language}
                  onNavigatePage={handleNavigateWithTab}
                  onOpenConsultation={handleOpenConsultation}
                  onOpenStackCalculator={() => setIsStackCalculatorOpen(true)}
                  onOpenHamroAI={() => setIsHamroAIOpen(true)}
                />
              </motion.div>
            )}

            {!specialPath && currentPage === 'directory' && (
              <motion.div
                key="page-directory"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <NepalToolsDirectory
                  theme={theme}
                  language={language}
                  selectedStack={selectedStack}
                  onToggleStack={handleToggleStack}
                  onOpenStackCalculator={() => setIsStackCalculatorOpen(true)}
                  onNavigateHome={() => handleSelectPage('home')}
                />
              </motion.div>
            )}

            {!specialPath && currentPage === 'daily' && (
              <motion.div
                key="page-daily"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <DailyEssentialTools
                  theme={theme}
                  language={language}
                  onOpenConsultation={handleOpenConsultation}
                  onNavigateHome={() => handleSelectPage('home')}
                  onOpenHamroAI={() => setIsHamroAIOpen(true)}
                  onActiveToolChange={(tab) => {
                    setDailyInitialTab(tab);
                    const seo = getToolSeoByTab(tab);
                    if (seo) {
                      try {
                        window.history.replaceState({}, '', `/tools/${seo.slug}`);
                        applyClientToolSeo(seo);
                      } catch {
                        // ignore
                      }
                    }
                  }}
                  initialTab={dailyInitialTab}
                />
              </motion.div>
            )}

            {!specialPath && currentPage === 'trends' && (
              <motion.div
                key="page-trends"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <NepalTrendsPortal
                  theme={theme}
                  language={language}
                  route={trendsRoute}
                  onChangeRoute={handleOpenTrendsRoute}
                  onNavigateToolTab={(tab) => handleNavigateWithTab('daily', tab)}
                  onNavigateHome={() => handleSelectPage('home')}
                />
              </motion.div>
            )}

            {!specialPath && currentPage === 'free' && (
              <motion.div
                key="page-free"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <FreeAIToolsSection
                  theme={theme}
                  language={language}
                  onOpenConsultation={handleOpenConsultation}
                  onNavigateHome={() => handleSelectPage('home')}
                  onRunInHamroAI={handleRunInHamroAI}
                />
              </motion.div>
            )}

            {!specialPath && currentPage === 'consulting' && (
              <motion.div
                key="page-consulting"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-0"
              >
                <ConsultingSection
                  theme={theme}
                  language={language}
                  offerings={consultingOfferings}
                  onOpenConsultation={handleOpenConsultation}
                  onOpenAdminPricing={() => setIsAdminPanelOpen(true)}
                  onNavigateHome={() => handleSelectPage('home')}
                />
              </motion.div>
            )}

            {!specialPath && currentPage === 'compliance' && (
              <motion.div
                key="page-compliance"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-0"
              >
                <FAQSection
                  theme={theme}
                  language={language}
                  onOpenConsultation={handleOpenConsultation}
                  onNavigateHome={() => handleSelectPage('home')}
                  onScrollToContact={() => {
                    const el = document.getElementById('contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                />

                <ContactSection
                  theme={theme}
                  language={language}
                />
              </motion.div>
            )}

            {!specialPath && currentPage === 'commerce' && (
              <motion.div
                key="page-commerce"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-0"
              >
                <CommercePortal
                  theme={theme}
                  language={language}
                  initialTab={storeSlug ? 'storefront' : undefined}
                  storeSlug={storeSlug}
                  onNavigateHome={() => handleSelectPage('home')}
                  onOpenConsultation={handleOpenConsultation}
                />
              </motion.div>
            )}

            {specialPath ? (() => {
              const guideMatch = resolveGuideRouteFromPath(specialPath);
              if (guideMatch) {
                return (
                  <motion.div
                    key={`guide-${guideMatch.slug || 'hub'}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <GuidesHub
                      theme={theme}
                      language={language}
                      activeSlug={guideMatch.slug}
                      onSelectGuide={(slug) => handleNavigatePath(slug ? `/guides/${slug}` : '/guides')}
                      onNavigatePath={handleNavigatePath}
                    />
                  </motion.div>
                );
              }
              const trustMatch = getTrustPageByPath(specialPath);
              if (trustMatch) {
                return (
                  <motion.div
                    key={`trust-${trustMatch.id}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <TrustPages
                      page={trustMatch.id}
                      theme={theme}
                      language={language}
                      onNavigatePath={handleNavigatePath}
                    />
                  </motion.div>
                );
              }
              return null;
            })() : null}

            {!specialPath && currentPage === 'learn' && (
              <motion.div
                key="page-learn"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-0"
              >
                <AiLearningAcademy
                  theme={theme}
                  language={language}
                  initialChapterId={academyInitialChapterId}
                  initialView={academyInitialView}
                  onSelectLanguage={handleSelectLanguage}
                  onNavigateHome={() => handleSelectPage('home')}
                  onNavigatePage={(page) => handleSelectPage(page as AppPage)}
                  onOpenAuth={() => {
                    setAuthModalInitialMode('signin');
                    setIsAuthModalOpen(true);
                  }}
                />
              </motion.div>
            )}

            {!specialPath && currentPage === 'hub' && (
              <motion.div
                key={`page-hub-${hubInitialTab}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-0"
              >
                <GrowthHub
                  theme={theme}
                  language={language}
                  initialTab={hubInitialTab}
                  onTabChange={(tab) => {
                    setHubInitialTab(tab);
                    const targetPath = HUB_TAB_PATHS[tab] || '/hub';
                    try {
                      window.history.replaceState({}, '', targetPath);
                    } catch {
                      // ignore
                    }
                  }}
                  onNavigateHome={() => handleSelectPage('home')}
                  onNavigatePage={handleSelectPage}
                  onNavigateAcademyChapter={(chapterId) => {
                    setAcademyInitialView(undefined);
                    setAcademyInitialChapterId(chapterId);
                    handleSelectPage('learn');
                  }}
                  onOpenAcademyProjects={() => {
                    setAcademyInitialChapterId(undefined);
                    setAcademyInitialView('projects');
                    handleSelectPage('learn');
                  }}
                  onNavigateDailyTab={(tab) => handleNavigateWithTab('daily', tab)}
                  onNavigatePath={handleNavigatePath}
                  onOpenHamroAI={(promptText) =>
                    promptText ? handleRunInHamroAI(promptText) : setIsHamroAIOpen(true)
                  }
                />
              </motion.div>
            )}
          </>
          </Suspense>
          </RouteErrorBoundary>

          {/* Bottom Page Navigation (Shown on inner tool/directory pages, hidden on Home and focused LMS) */}
          {!specialPath && currentPage !== 'home' && currentPage !== 'learn' && (
            <PageFlowNavigator
              currentPage={currentPage}
              onSelectPage={handleSelectPage}
              theme={theme}
              language={language}
            />
          )}
        </main>

        {/* Site Footer */}
        <Footer 
          theme={theme} 
          language={language} 
          onSelectPage={handleSelectPage}
          onOpenConsultation={() => handleOpenConsultation()}
          onOpenPrivacyPolicy={() => setIsPrivacyPolicyOpen(true)}
          onOpenAdminPanel={() => setIsAdminPanelOpen(true)}
          onNavigatePath={handleNavigatePath}
        />

        {/* Floating Quick Action Dock (HamroAI Gunyo Choli Avatar + studio.nepalai.tech link) & Back to Top */}
        <div className="fixed bottom-[calc(4.15rem+env(safe-area-inset-bottom,0px))] lg:bottom-4 right-3 lg:right-4 z-30 flex flex-col items-end gap-2 pointer-events-none">
          <div className="pointer-events-auto flex flex-col items-end gap-2">
            <div
              className={`flex items-center rounded-xl border overflow-hidden transition-colors shadow-popover ${
                isHamroAIOpen
                  ? 'bg-slate-900 text-white border-white/15'
                  : 'bg-slate-900 text-white border-slate-800 dark:bg-[#181D27] dark:border-white/[0.12]'
              }`}
            >
              <motion.button
                type="button"
                onClick={() => setIsHamroAIOpen((prev) => !prev)}
                initial={{ opacity: 0, scale: 0.94, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 26 }}
                className="flex items-center gap-2 pl-2 pr-3 py-1.5 font-semibold text-xs hover:bg-white/10 transition-colors cursor-pointer min-h-[44px] whitespace-nowrap"
                aria-expanded={isHamroAIOpen}
                aria-label={
                  isHamroAIOpen
                    ? language === 'ne' ? 'हाम्रो AI च्याट बन्द गर्नुहोस्' : 'Close Hamro AI Chat'
                    : language === 'ne' ? 'हाम्रो AI च्याट खोल्नुहोस्' : 'Open Hamro AI Chat'
                }
                title={language === 'ne' ? 'हाम्रो AI च्याट' : 'Hamro AI Chat'}
              >
                {isHamroAIOpen ? (
                  <span className="h-7 w-7 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <X className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </span>
                ) : (
                  <HamroAIAvatar size="sm" />
                )}
                <span className="hidden sm:inline">
                  {isHamroAIOpen
                    ? language === 'ne' ? 'च्याट बन्द' : 'Close Chat'
                    : language === 'ne' ? 'हाम्रो AI च्याट' : 'HamroAI Chat'}
                </span>
                <span className="sm:hidden">
                  {isHamroAIOpen
                    ? language === 'ne' ? 'बन्द' : 'Close'
                    : language === 'ne' ? 'AI च्याट' : 'AI Chat'}
                </span>
              </motion.button>

              <span className="hidden sm:inline-block h-5 w-px bg-white/15 shrink-0" aria-hidden="true" />

              <a
                href="https://studio.nepalai.tech"
                target="_blank"
                rel="noopener noreferrer"
                title="Open NepalAI Studio (studio.nepalai.tech)"
                aria-label="Open NepalAI Studio at studio.nepalai.tech"
                className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 min-h-[44px] text-[11px] font-mono font-semibold text-sky-300 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Studio</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
            <BackToTop theme={theme} language={language} className="static" />
          </div>
        </div>

        {/* Thumb-friendly Fixed Mobile Bottom Navigation Bar & Quick Sheet */}
        <MobileBottomNav
          currentPage={currentPage}
          theme={theme}
          language={language}
          onSelectPage={handleSelectPage}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenHamroAI={() => setIsHamroAIOpen(true)}
          onOpenAuth={() => {
            setAuthModalInitialMode('signin');
            setIsAuthModalOpen(true);
          }}
          onToggleTheme={handleToggleTheme}
          onSelectLanguage={handleSelectLanguage}
        />

        {/* Subtle dwell-gated Mobile App Install Banner (auto-hides when installed or dismissed) */}
        <PWAInstallBanner language={language} theme={theme} />

        {/* Live Offline Status Indicator */}
        <OfflineIndicator language={language} />

        {/* Non-intrusive Cookie & AdSense Privacy Notice */}
        <CookieConsentBanner
          theme={theme}
          language={language}
          onOpenPrivacy={() => handleNavigatePath('/privacy-policy')}
        />

        {/* Modals (lazy loaded only when triggered) */}
        <Suspense fallback={null}>
          {isStackCalculatorOpen && (
            <StackCalculatorModal
              selectedStack={selectedStack}
              onToggleStack={handleToggleStack}
              onClearStack={handleClearStack}
              onClose={() => setIsStackCalculatorOpen(false)}
              onOpenConsultation={handleOpenConsultation}
              theme={theme}
              language={language}
            />
          )}

          {isConsultationOpen && (
            <ConsultationModal
              isOpen={isConsultationOpen}
              onClose={() => setIsConsultationOpen(false)}
              theme={theme}
              language={language}
              prefilledService={prefilledService}
            />
          )}

          {isAdminPanelOpen && (
            <AdminConfigModal
              isOpen={isAdminPanelOpen}
              onClose={() => setIsAdminPanelOpen(false)}
              heroConfig={heroConfig}
              onSaveHeroConfig={handleSaveHeroConfig}
              onResetHeroConfig={handleResetHeroConfig}
              offerings={consultingOfferings}
              onSaveOfferings={handleSaveOfferings}
              onResetOfferings={handleResetOfferings}
            />
          )}

          {isPrivacyPolicyOpen && (
            <PrivacyPolicyModal
              isOpen={isPrivacyPolicyOpen}
              onClose={() => setIsPrivacyPolicyOpen(false)}
              theme={theme}
              language={language}
            />
          )}

          {isSearchOpen && (
            <GlobalSearchModal
              isOpen={isSearchOpen}
              onClose={() => setIsSearchOpen(false)}
              initialQuery={searchInitialQuery}
              theme={theme}
              language={language}
              onSelectPage={handleSelectPage}
              onNavigateSection={(targetId) => {
                if (targetId.startsWith('daily:')) {
                  handleNavigateWithTab('daily', targetId.slice('daily:'.length));
                  return;
                }
                if (targetId.startsWith('academy:')) {
                  setAcademyInitialChapterId(targetId.slice('academy:'.length));
                  handleSelectPage('learn');
                  return;
                }
                const sectionMap: Record<string, AppPage> = {
                  hero: 'home',
                  about: 'home',
                  'studio-bento': 'command-center',
                  consulting: 'consulting',
                  'tools-directory': 'directory',
                  'free-ai-tools': 'free',
                  automation: 'free',
                  'daily-tools': 'daily',
                  'case-studies': 'consulting',
                  faq: 'compliance',
                  contact: 'compliance',
                  learn: 'learn',
                  commerce: 'commerce',
                };
                const mapped = sectionMap[targetId];
                if (mapped) {
                  handleSelectPage(mapped);
                }
              }}
              onOpenTrendsRoute={handleOpenTrendsRoute}
              onOpenConsultation={handleOpenConsultation}
              onOpenStackCalculator={() => setIsStackCalculatorOpen(true)}
              onOpenHamroAI={() => setIsHamroAIOpen(true)}
              onOpenAdminPanel={() => setIsAdminPanelOpen(true)}
              onSelectLanguage={handleSelectLanguage}
            />
          )}

          <AnimatePresence>
            {isHamroAIOpen && (
              <HamroAIChatModal
                key="hamro-ai-popup"
                isOpen={isHamroAIOpen}
                onClose={() => setIsHamroAIOpen(false)}
                theme={theme}
                language={language}
                onOpenConsultation={handleOpenConsultation}
                onOpenStackCalculator={() => setIsStackCalculatorOpen(true)}
                initialPrompt={hamroInitialPrompt}
              />
            )}
          </AnimatePresence>

          {/* Authentication & Identity Modal */}
          {isAuthModalOpen && (
            <AuthModal
              isOpen={isAuthModalOpen}
              onClose={() => setIsAuthModalOpen(false)}
              theme={theme}
              language={language}
              initialMode={authModalInitialMode}
            />
          )}
        </Suspense>

      </div>
    </ToastProvider>
  </AuthProvider>
  );
}
