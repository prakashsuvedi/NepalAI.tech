import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  ArrowUpRight,
  Menu,
  X,
  Sun,
  Moon,
  Search,
  Layers,
  Grid,
  Wrench,
  Briefcase,
  ShieldCheck,
  LayoutDashboard,
  ChevronDown,
  User as UserIcon,
  LogOut,
  Building2,
  Check,
  ShoppingBag,
  TrendingUp,
  Bot,
  GraduationCap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ThemeMode, Language, AppPage } from '../types';
import { NepalAILogo } from './NepalAILogo';
import { TRANSLATIONS } from '../data/translations';
import { useAuth } from '../context/AuthContext';
import { PWAInstallButton } from './pwa/PWAInstallButton';

export interface NavbarProps {
  theme: ThemeMode;
  language: Language;
  currentPage: AppPage;
  onSelectPage: (page: AppPage) => void;
  onToggleTheme: () => void;
  onToggleLanguage: () => void;
  onSelectLanguage: (lang: Language) => void;
  onOpenConsultation: (serviceTitle?: string) => void;
  onOpenStackCalculator: () => void;
  onOpenAdminPanel: () => void;
  onOpenSearch?: () => void;
  onOpenHamroAI?: () => void;
  onOpenAuth?: (mode?: 'signin' | 'signup') => void;
  selectedStackCount: number;
  isZenMode?: boolean;
  onToggleZenMode?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  language,
  currentPage,
  onSelectPage,
  onToggleTheme,
  onSelectLanguage,
  onOpenConsultation,
  onOpenStackCalculator,
  onOpenSearch,
  onOpenHamroAI,
  onOpenAuth,
  selectedStackCount,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const moreRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const { user, profile, currentBusiness, businesses, setCurrentBusiness, signOut } = useAuth();

  const isDark = theme === 'dark';
  const t = TRANSLATIONS[language] || TRANSLATIONS.ne;
  const isNe = language === 'ne';

  const primaryPages: { id: AppPage; labelEn: string; labelNe: string; icon: React.ElementType }[] = [
    { id: 'learn', labelEn: 'Academy', labelNe: 'एकेडेमी', icon: GraduationCap },
    { id: 'free', labelEn: 'AI Hub', labelNe: 'एआई हब', icon: Sparkles },
    { id: 'daily', labelEn: 'Tools', labelNe: 'टुल्स', icon: Wrench },
    { id: 'directory', labelEn: 'Directory', labelNe: 'डाइरेक्टरी', icon: Grid },
    { id: 'consulting', labelEn: 'Consulting', labelNe: 'परामर्श', icon: Briefcase },
  ];

  const secondaryPages: { id: AppPage; labelEn: string; labelNe: string; icon: React.ElementType }[] = [
    { id: 'command-center', labelEn: 'Command Center', labelNe: 'कमान्ड सेन्टर', icon: LayoutDashboard },
    { id: 'trends', labelEn: 'Nepal Trends Hub', labelNe: 'नेपाल ट्रेन्ड्स', icon: TrendingUp },
    { id: 'commerce', labelEn: 'NepalAI Commerce', labelNe: 'नेपालएआई कमर्स', icon: ShoppingBag },
    { id: 'compliance', labelEn: 'Compliance & FAQ', labelNe: 'नियम तथा मद्दत', icon: ShieldCheck },
  ];

  const isSecondaryActive = secondaryPages.some((p) => p.id === currentPage);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  const handlePageSelect = (page: AppPage) => {
    onSelectPage(page);
    setMobileOpen(false);
    setMoreOpen(false);
    setUserMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-200 backdrop-blur-xl ${
        isDark
          ? 'border-white/[0.08] bg-[#080A0F]/88 text-slate-100'
          : 'border-stone-200/80 bg-[#FAF9F6]/88 text-slate-950'
      }`}
      role="banner"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 lg:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Clean Single-Line Brand Mark */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => handlePageSelect('home')}
            className="flex items-center rounded-lg cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-sky-500 whitespace-nowrap shrink-0"
            aria-label="NepalAI Home"
          >
            <NepalAILogo theme={theme} size="md" showDevanagariTag={false} />
          </button>
        </div>

        {/* Zone 2: Clean Editorial Text Links (Zero Pill Noise) */}
        <nav
          className="hidden lg:flex items-center gap-6 xl:gap-7 shrink min-w-0"
          role="navigation"
          aria-label="Main page navigation"
        >
          {primaryPages.map((page) => {
            const isActive = currentPage === page.id;
            const label = isNe ? page.labelNe : page.labelEn;
            return (
              <button
                key={page.id}
                type="button"
                onClick={() => handlePageSelect(page.id)}
                className={`relative py-2 text-[13.5px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center ${
                  isActive
                    ? isDark
                      ? 'text-white font-semibold'
                      : 'text-slate-950 font-semibold'
                    : isDark
                      ? 'text-slate-400 hover:text-white'
                      : 'text-slate-600 hover:text-slate-950'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <span>{label}</span>
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-[15px] h-[2px] bg-slate-950 dark:bg-white"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}

          {/* Subtle "More" Popover */}
          <div className="relative" ref={moreRef}>
            <button
              type="button"
              onClick={() => setMoreOpen(!moreOpen)}
              className={`relative py-2 text-[13.5px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1 ${
                isSecondaryActive
                  ? isDark
                    ? 'text-white font-semibold'
                    : 'text-slate-950 font-semibold'
                  : isDark
                    ? 'text-slate-400 hover:text-white'
                    : 'text-slate-600 hover:text-slate-950'
              }`}
              aria-expanded={moreOpen}
              aria-label={isNe ? 'थप मेनु' : 'More navigation options'}
            >
              <span>{isNe ? 'थप' : 'More'}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${moreOpen ? 'rotate-180' : ''}`}
              />
              {isSecondaryActive && (
                <span
                  className="absolute inset-x-0 -bottom-[15px] h-[2px] bg-slate-950 dark:bg-white"
                  aria-hidden="true"
                />
              )}
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.14 }}
                  className={`absolute left-0 mt-3 w-60 rounded-xl border p-1.5 shadow-xl backdrop-blur-xl z-50 ${
                    isDark
                      ? 'bg-[#0F131C]/98 border-white/10 text-slate-200 shadow-black/50'
                      : 'bg-white/98 border-stone-200 text-slate-800 shadow-stone-900/10'
                  }`}
                >
                  {secondaryPages.map((page) => {
                    const Icon = page.icon;
                    const isActive = currentPage === page.id;
                    return (
                      <button
                        key={page.id}
                        type="button"
                        onClick={() => handlePageSelect(page.id)}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left cursor-pointer ${
                          isActive
                            ? isDark
                              ? 'bg-white/10 text-white font-semibold'
                              : 'bg-stone-100 text-slate-950 font-semibold'
                            : isDark
                              ? 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                              : 'text-slate-700 hover:bg-stone-100/70 hover:text-slate-950'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
                        <span>{isNe ? page.labelNe : page.labelEn}</span>
                      </button>
                    );
                  })}

                  <div className="my-1.5 border-t border-stone-200 dark:border-white/10" />

                  {onOpenSearch && (
                    <button
                      type="button"
                      onClick={() => {
                        setMoreOpen(false);
                        onOpenSearch();
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left cursor-pointer ${
                        isDark
                          ? 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                          : 'text-slate-700 hover:bg-stone-100/70 hover:text-slate-950'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Search className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
                        <span>{isNe ? 'खोज्नुहोस्' : 'Search Platform'}</span>
                      </span>
                      <kbd className="text-[10px] font-mono text-slate-400">⌘K</kbd>
                    </button>
                  )}

                  {onOpenHamroAI && (
                    <button
                      type="button"
                      onClick={() => {
                        setMoreOpen(false);
                        onOpenHamroAI();
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left cursor-pointer ${
                        isDark
                          ? 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                          : 'text-slate-700 hover:bg-stone-100/70 hover:text-slate-950'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Bot className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                        <span>{isNe ? 'हाम्रो एआई च्याट' : 'HamroAI Chat'}</span>
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setMoreOpen(false);
                      onOpenStackCalculator();
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left cursor-pointer ${
                      isDark
                        ? 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                        : 'text-slate-700 hover:bg-stone-100/70 hover:text-slate-950'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Layers className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
                      <span>{t.nav.stackCalculator}</span>
                    </span>
                    {selectedStackCount > 0 && (
                      <span className="font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                        {selectedStackCount}
                      </span>
                    )}
                  </button>

                  <a
                    href="https://studio.nepalai.tech"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                      isDark
                        ? 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                        : 'text-slate-700 hover:bg-stone-100/70 hover:text-slate-950'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
                      <span>{isNe ? 'नेपालएआई स्टुडियो' : 'NepalAI Studio'}</span>
                    </span>
                    <ArrowUpRight className="h-3 w-3 text-slate-400" />
                  </a>

                  <div className="px-2 pt-2">
                    <PWAInstallButton language={language} className="w-full justify-center" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Zone 3: Calm Utility Controls + Single Matte Primary Action */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          {/* Minimal Language Switch (नेपाली / EN) */}
          <div
            className={`flex items-center rounded-lg border p-0.5 text-xs shrink-0 ${
              isDark ? 'border-white/12 bg-white/[0.04]' : 'border-stone-200 bg-white'
            }`}
            role="group"
            aria-label="Language selection"
          >
            <button
              type="button"
              onClick={() => onSelectLanguage('ne')}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                language === 'ne'
                  ? isDark
                    ? 'bg-white text-slate-950'
                    : 'bg-slate-950 text-white'
                  : isDark
                    ? 'text-slate-400 hover:text-white'
                    : 'text-slate-600 hover:text-slate-950'
              }`}
              aria-pressed={language === 'ne'}
            >
              नेपाली
            </button>
            <button
              type="button"
              onClick={() => onSelectLanguage('en')}
              className={`px-2 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                language === 'en'
                  ? isDark
                    ? 'bg-white text-slate-950'
                    : 'bg-slate-950 text-white'
                  : isDark
                    ? 'text-slate-400 hover:text-white'
                    : 'text-slate-600 hover:text-slate-950'
              }`}
              aria-pressed={language === 'en'}
            >
              EN
            </button>
          </div>

          {/* Quiet Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            className={`h-8 w-8 rounded-lg border transition-colors cursor-pointer flex items-center justify-center shrink-0 ${
              isDark
                ? 'border-white/12 bg-white/[0.04] text-slate-300 hover:text-white hover:border-white/25'
                : 'border-stone-200 bg-white text-slate-600 hover:text-slate-950 hover:border-stone-300'
            }`}
            title={isNe ? 'थिम परिवर्तन' : `Switch to ${isDark ? 'Light' : 'Dark'} Mode`}
            aria-label={t.nav.toggleTheme}
          >
            {isDark ? (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          {/* Subtle User Account / Sign In */}
          {user ? (
            <div className="relative" ref={userMenuRef}>
              <button
                type="button"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className={`flex items-center gap-2 px-2.5 h-8 rounded-lg border text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                  isDark
                    ? 'border-white/12 bg-white/[0.04] hover:border-white/25 text-slate-200'
                    : 'border-stone-200 bg-white hover:border-stone-300 text-slate-800'
                }`}
                aria-expanded={userMenuOpen}
                aria-label="User account and business menu"
              >
                <span className="w-5 h-5 rounded-md bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-bold text-[10px] flex items-center justify-center shrink-0">
                  {(profile?.fullName || user.email || 'N')[0].toUpperCase()}
                </span>
                <span className="font-semibold max-w-[96px] truncate">
                  {currentBusiness?.name || profile?.fullName || (isNe ? 'खाता' : 'Account')}
                </span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform duration-150 ${userMenuOpen ? 'rotate-180' : ''}`}
                />
              </button>

              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.14 }}
                    className={`absolute right-0 mt-3 w-64 rounded-xl border p-2 shadow-xl backdrop-blur-xl z-50 ${
                      isDark
                        ? 'bg-[#0F131C]/98 border-white/10 text-slate-200 shadow-black/50'
                        : 'bg-white/98 border-stone-200 text-slate-800 shadow-stone-900/10'
                    }`}
                  >
                    <div className="p-2.5 pb-3 border-b border-stone-200 dark:border-white/10">
                      <div className="text-xs font-bold text-slate-950 dark:text-white truncate">
                        {profile?.fullName || (isNe ? 'नेपालएआई प्रयोगकर्ता' : 'NepalAI User')}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {user.email}
                      </div>
                      <span className="inline-block mt-1 text-[10px] font-mono text-sky-700 dark:text-sky-400 font-semibold">
                        {profile?.systemRole === 'super_admin'
                          ? isNe ? 'सुपर एडमिन' : 'Super Admin'
                          : isNe ? 'सदस्य खाता' : 'Member'}
                      </span>
                    </div>

                    <div className="py-2 border-b border-stone-200 dark:border-white/10">
                      <div className="text-[10px] font-mono text-slate-400 px-2.5 mb-1">
                        {isNe ? 'सक्रिय व्यापार:' : 'Active Workspace:'}
                      </div>
                      {businesses.map((biz) => {
                        const isCurrent = biz.id === currentBusiness?.id;
                        return (
                          <button
                            key={biz.id}
                            type="button"
                            onClick={() => {
                              setCurrentBusiness(biz);
                              setUserMenuOpen(false);
                            }}
                            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                              isCurrent
                                ? isDark
                                  ? 'bg-white/10 text-white'
                                  : 'bg-stone-100 text-slate-950 font-semibold'
                                : isDark
                                  ? 'text-slate-300 hover:bg-white/[0.05]'
                                  : 'text-slate-700 hover:bg-stone-100/70'
                            }`}
                          >
                            <span className="flex items-center gap-2 truncate">
                              <Building2 className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                              <span className="truncate">{biz.name}</span>
                            </span>
                            {isCurrent && <Check className="h-3.5 w-3.5 text-sky-600 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>

                    <div className="pt-1.5">
                      <button
                        type="button"
                        onClick={async () => {
                          setUserMenuOpen(false);
                          await signOut();
                        }}
                        className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition-colors text-left cursor-pointer"
                      >
                        <LogOut className="h-3.5 w-3.5" />
                        <span>{isNe ? 'लग-आउट गर्नुहोस्' : 'Sign Out'}</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onOpenAuth?.('signin')}
              className={`px-3 h-8 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isDark
                  ? 'border-white/12 bg-white/[0.04] hover:border-white/25 text-slate-200 hover:text-white'
                  : 'border-stone-200 bg-white hover:border-stone-300 text-slate-800 hover:text-slate-950'
              }`}
            >
              {isNe ? 'लग-इन' : 'Sign In'}
            </button>
          )}

          {/* Single Primary Architectural CTA */}
          <button
            type="button"
            onClick={() => onOpenConsultation()}
            className="flex items-center gap-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 dark:text-slate-950 px-3.5 h-8 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>{isNe ? 'परामर्श' : 'Consult'}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile & Tablet Bar Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <div
            className={`flex items-center rounded-lg border p-0.5 text-xs ${
              isDark ? 'border-white/15 bg-white/[0.05]' : 'border-stone-300 bg-white'
            }`}
            role="group"
            aria-label="Language selection"
          >
            <button
              type="button"
              onClick={() => onSelectLanguage('ne')}
              className={`px-2 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                language === 'ne'
                  ? isDark
                    ? 'bg-white text-slate-950'
                    : 'bg-slate-950 text-white'
                  : isDark
                    ? 'text-slate-300'
                    : 'text-slate-700'
              }`}
            >
              नेपाली
            </button>
            <button
              type="button"
              onClick={() => onSelectLanguage('en')}
              className={`px-2 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                language === 'en'
                  ? isDark
                    ? 'bg-white text-slate-950'
                    : 'bg-slate-950 text-white'
                  : isDark
                    ? 'text-slate-300'
                    : 'text-slate-700'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className={`h-9 w-9 flex items-center justify-center rounded-lg border cursor-pointer transition-colors ${
              isDark
                ? 'border-white/15 bg-white/[0.05] text-slate-200'
                : 'border-stone-200 bg-white text-slate-700'
            }`}
            aria-label={t.nav.toggleTheme}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`h-9 w-9 flex items-center justify-center rounded-lg border transition-colors cursor-pointer ${
              mobileOpen
                ? isDark
                  ? 'border-white/40 bg-white/10 text-white'
                  : 'border-slate-900 bg-slate-950 text-white'
                : isDark
                  ? 'border-white/15 bg-white/[0.05] text-slate-200'
                  : 'border-stone-200 bg-white text-slate-800'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Clean Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className={`lg:hidden border-b px-4 py-4 space-y-4 max-h-[85vh] overflow-y-auto ${
              isDark ? 'border-white/10 bg-[#080A0F] text-slate-200' : 'border-stone-200 bg-[#FAF9F6] text-slate-900'
            }`}
            role="region"
            aria-label="Mobile navigation menu"
          >
            {onOpenSearch && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSearch();
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs font-medium min-h-[44px] cursor-pointer ${
                  isDark
                    ? 'border-white/12 bg-white/[0.04] text-slate-300'
                    : 'border-stone-200 bg-white text-slate-700'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Search className="h-4 w-4 text-slate-500" />
                  <span>{isNe ? 'टुल्स तथा सामग्री खोज्नुहोस्...' : 'Search tools, docs, or pages...'}</span>
                </span>
                <kbd className="text-[10px] font-mono text-slate-400">⌘K</kbd>
              </button>
            )}

            <div className="space-y-1">
              {[...primaryPages, ...secondaryPages].map((page) => {
                const isActive = currentPage === page.id;
                const Icon = page.icon;
                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => handlePageSelect(page.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors min-h-[44px] cursor-pointer ${
                      isActive
                        ? isDark
                          ? 'bg-white text-slate-950 font-semibold'
                          : 'bg-slate-950 text-white font-semibold'
                        : isDark
                          ? 'text-slate-200 hover:bg-white/[0.05]'
                          : 'text-slate-800 hover:bg-stone-200/50'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 opacity-75" aria-hidden="true" />
                      <span>{isNe ? page.labelNe : page.labelEn}</span>
                    </span>
                    {isActive && <Check className="h-4 w-4" />}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-stone-200 dark:border-white/10 space-y-2">
              {user ? (
                <div className="flex items-center justify-between px-2 py-1 text-xs">
                  <span className="font-semibold truncate">{profile?.fullName || user.email}</span>
                  <button
                    type="button"
                    onClick={async () => {
                      setMobileOpen(false);
                      await signOut();
                    }}
                    className="text-rose-600 dark:text-rose-400 font-semibold cursor-pointer"
                  >
                    {isNe ? 'लग-आउट' : 'Sign Out'}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth?.('signin');
                  }}
                  className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border text-xs font-semibold min-h-[44px] cursor-pointer ${
                    isDark ? 'border-white/15 bg-white/[0.05] text-white' : 'border-stone-300 bg-white text-slate-950'
                  }`}
                >
                  <UserIcon className="h-4 w-4" />
                  <span>{isNe ? 'लग-इन गर्नुहोस्' : 'Sign In'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenConsultation();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-semibold text-xs min-h-[44px] cursor-pointer"
              >
                <span>{t.nav.bookConsultation}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
