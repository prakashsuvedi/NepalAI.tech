import React, { useState } from 'react';
import {
  Home,
  GraduationCap,
  Calculator,
  Sparkles,
  LayoutGrid,
  X,
  Search,
  TrendingUp,
  Cpu,
  LayoutDashboard,
  ShoppingBag,
  Briefcase,
  ShieldCheck,
  Sun,
  Moon,
  ArrowUpRight,
  User as UserIcon,
} from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { AppPage, Language, ThemeMode } from '../../types';
import { PWAInstallButton } from './PWAInstallButton';
import { HamroAIAvatar } from '../HamroAIAvatar';

export interface MobileBottomNavProps {
  currentPage: AppPage;
  theme: ThemeMode;
  language: Language;
  onSelectPage: (page: AppPage) => void;
  onOpenSearch: () => void;
  onOpenHamroAI: () => void;
  onOpenAuth?: () => void;
  onToggleTheme: () => void;
  onSelectLanguage: (lang: Language) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentPage,
  theme,
  language,
  onSelectPage,
  onOpenSearch,
  onOpenHamroAI,
  onOpenAuth,
  onToggleTheme,
  onSelectLanguage,
}) => {
  const [sheetOpen, setSheetOpen] = useState(false);
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const navigateTo = (page: AppPage) => {
    setSheetOpen(false);
    onSelectPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const primaryTabs: Array<{
    id: AppPage;
    labelEn: string;
    labelNe: string;
    icon: React.ElementType;
  }> = [
    { id: 'home', labelEn: 'Home', labelNe: 'गृह', icon: Home },
    { id: 'learn', labelEn: 'Academy', labelNe: 'एकेडेमी', icon: GraduationCap },
    { id: 'daily', labelEn: 'Tools', labelNe: 'सेवाहरू', icon: Calculator },
    { id: 'free', labelEn: 'AI Hub', labelNe: 'एआई हब', icon: Sparkles },
  ];

  const moreRoutes: Array<{
    id: AppPage;
    labelEn: string;
    labelNe: string;
    icon: React.ElementType;
  }> = [
    { id: 'hub', labelEn: 'Growth Hub & Labs', labelNe: 'ग्रोथ हब र ल्याब', icon: LayoutDashboard },
    { id: 'trends', labelEn: 'Nepal Trends', labelNe: 'ट्रेन्ड्स', icon: TrendingUp },
    { id: 'directory', labelEn: '40+ AI Tools', labelNe: 'एआई डाइरेक्टरी', icon: Cpu },
    { id: 'command-center', labelEn: 'Workspace', labelNe: 'कार्यस्थल', icon: LayoutDashboard },
    { id: 'commerce', labelEn: 'Commerce', labelNe: 'कमर्स', icon: ShoppingBag },
    { id: 'consulting', labelEn: 'Consulting', labelNe: 'परामर्श', icon: Briefcase },
    { id: 'compliance', labelEn: 'Safety & FAQ', labelNe: 'मद्दत', icon: ShieldCheck },
  ];

  const isMoreActive = moreRoutes.some((r) => r.id === currentPage) || sheetOpen;

  return (
    <MotionConfig reducedMotion="user">
      {/* Compact fixed thumb-zone tab bar (54px + safe-area inset) */}
      <nav
        aria-label={isNe ? 'मोबाइल नेभिगेसन' : 'Mobile bottom navigation'}
        className={`lg:hidden fixed bottom-0 inset-x-0 z-40 border-t pb-safe backdrop-blur-md transition-colors ${
          isDark
            ? 'bg-[#071225]/92 border-blue-300/[0.14] text-slate-300'
            : 'bg-white/92 border-[#CFE1F9] text-[#3B5B85]'
        }`}
      >
        <div className="grid grid-cols-5 h-[54px] items-stretch">
          {primaryTabs.map((tab) => {
            const Icon = tab.icon;
            const active = currentPage === tab.id && !sheetOpen;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => navigateTo(tab.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center gap-0.5 px-1 cursor-pointer transition-colors active:scale-[0.95] ${
                  active
                    ? isDark
                      ? 'text-[#60A5FA]'
                      : 'text-[#0E63E5]'
                    : isDark
                      ? 'text-slate-300 hover:text-white'
                      : 'text-[#496991] hover:text-[#0A254E]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mobile-bottom-nav-indicator"
                    transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                    className={`absolute top-0 inset-x-3 h-[2.5px] rounded-b-full ${
                      isDark ? 'bg-[#60A5FA]' : 'bg-[#0E63E5]'
                    }`}
                    aria-hidden="true"
                  />
                )}
                <Icon className="h-[19px] w-[19px] shrink-0" strokeWidth={active ? 2.4 : 1.9} aria-hidden="true" />
                <span className={`text-[10.5px] leading-none tracking-tight whitespace-nowrap truncate max-w-full ${active ? 'font-bold' : 'font-medium'}`}>
                  {isNe ? tab.labelNe : tab.labelEn}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setSheetOpen((v) => !v)}
            aria-expanded={sheetOpen}
            aria-label={isNe ? 'थप मेनु र एप डाउनलोड' : 'More menu and app download'}
            className={`relative flex flex-col items-center justify-center gap-0.5 px-1 cursor-pointer transition-colors active:scale-[0.95] ${
              isMoreActive
                ? isDark
                  ? 'text-[#60A5FA]'
                  : 'text-[#0E63E5]'
                : isDark
                  ? 'text-slate-300 hover:text-white'
                  : 'text-[#496991] hover:text-[#0A254E]'
            }`}
          >
            {isMoreActive && (
              <motion.span
                layoutId="mobile-bottom-nav-indicator"
                transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                className={`absolute top-0 inset-x-3 h-[2.5px] rounded-b-full ${
                  isDark ? 'bg-[#60A5FA]' : 'bg-[#0E63E5]'
                }`}
                aria-hidden="true"
              />
            )}
            {sheetOpen ? (
              <X className="h-[19px] w-[19px] shrink-0" strokeWidth={2.4} aria-hidden="true" />
            ) : (
              <LayoutGrid className="h-[19px] w-[19px] shrink-0" strokeWidth={isMoreActive ? 2.4 : 1.9} aria-hidden="true" />
            )}
            <span className={`text-[10.5px] leading-none tracking-tight whitespace-nowrap ${isMoreActive ? 'font-bold' : 'font-medium'}`}>
              {isNe ? 'मेनु' : 'More'}
            </span>
          </button>
        </div>
      </nav>

      {/* Slide-up Quick Access Bottom Sheet */}
      <AnimatePresence>
        {sheetOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setSheetOpen(false)}
            className="lg:hidden fixed inset-0 z-[60] bg-black/55 backdrop-blur-xs flex items-end"
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 420, damping: 36 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={isNe ? 'नेपालएआई द्रुत मेनु' : 'NepalAI quick menu'}
              className={`w-full max-h-[82vh] overflow-y-auto rounded-t-3xl border-t px-4 pt-2.5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] shadow-2xl space-y-4 ${
                isDark
                  ? 'bg-[#0B1933] border-blue-300/20 text-slate-100'
                  : 'bg-white border-[#CFE1F9] text-[#0A254E]'
              }`}
            >
              {/* Drag handle */}
              <div className="w-10 h-1 rounded-full bg-slate-400/45 mx-auto" aria-hidden="true" />

              <div className="flex items-center justify-between">
                <span className="text-sm font-bold">
                  {isNe ? 'सबै सेवा र सेटिङ' : 'Explore NepalAI'}
                </span>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  aria-label={isNe ? 'बन्द गर्नुहोस्' : 'Close menu'}
                  className={`h-10 w-10 rounded-xl inline-flex items-center justify-center cursor-pointer ${
                    isDark ? 'hover:bg-white/10 text-slate-300' : 'hover:bg-slate-100 text-slate-600'
                  }`}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Prominent Mobile App Download Card */}
              <PWAInstallButton variant="card" language={language} theme={theme} />

              {/* Quick Actions Row */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setSheetOpen(false);
                    onOpenSearch();
                  }}
                  className={`min-h-[48px] px-3.5 rounded-2xl border flex items-center gap-2.5 text-xs font-semibold cursor-pointer ${
                    isDark ? 'border-white/12 bg-white/[0.04] text-white' : 'border-[#D9E6F7] bg-[#F5F9FF] text-[#0A254E]'
                  }`}
                >
                  <Search className="h-4 w-4 text-[#0E63E5] dark:text-[#60A5FA] shrink-0" />
                  <span className="truncate">{isNe ? 'सबै खोज्नुहोस्' : 'Search All'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSheetOpen(false);
                    onOpenHamroAI();
                  }}
                  className={`min-h-[48px] px-3.5 rounded-2xl border flex items-center gap-2.5 text-xs font-semibold cursor-pointer ${
                    isDark ? 'border-white/12 bg-white/[0.04] text-white' : 'border-[#D9E6F7] bg-[#F5F9FF] text-[#0A254E]'
                  }`}
                >
                  <HamroAIAvatar size="xs" />
                  <span className="truncate">{isNe ? 'हाम्रो AI च्याट' : 'HamroAI Chat'}</span>
                </button>
              </div>

              {/* More Pages Grid */}
              <div className="grid grid-cols-2 gap-2">
                {moreRoutes.map((route) => {
                  const Icon = route.icon;
                  const active = currentPage === route.id;
                  return (
                    <button
                      key={route.id}
                      type="button"
                      onClick={() => navigateTo(route.id)}
                      className={`min-h-[50px] px-3 py-2.5 rounded-2xl border flex items-center gap-2.5 text-left text-xs font-semibold cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#0E63E5] border-[#0E63E5] text-white'
                          : isDark
                            ? 'border-white/10 bg-white/[0.03] text-slate-200 hover:bg-white/[0.07]'
                            : 'border-[#DCE8F9] bg-white text-[#1E3B63] hover:bg-[#F5F9FF]'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0 opacity-90" aria-hidden="true" />
                      <span className="truncate">{isNe ? route.labelNe : route.labelEn}</span>
                    </button>
                  );
                })}
              </div>

              {/* Language, Theme & Studio / Account Row */}
              <div className={`pt-3 border-t flex flex-wrap items-center justify-between gap-2 ${
                isDark ? 'border-white/10' : 'border-[#DCE8F9]'
              }`}>
                <div className={`inline-flex items-center rounded-xl border p-0.5 ${
                  isDark ? 'border-white/15 bg-white/[0.04]' : 'border-[#CFE1F9] bg-[#F3F8FE]'
                }`}>
                  <button
                    type="button"
                    onClick={() => onSelectLanguage('ne')}
                    className={`min-h-[38px] px-3 rounded-lg text-xs font-bold cursor-pointer ${
                      language === 'ne' ? 'bg-[#0E63E5] text-white' : isDark ? 'text-slate-300' : 'text-[#335580]'
                    }`}
                  >
                    नेपाली
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectLanguage('en')}
                    className={`min-h-[38px] px-3 rounded-lg text-xs font-bold cursor-pointer ${
                      language === 'en' ? 'bg-[#0E63E5] text-white' : isDark ? 'text-slate-300' : 'text-[#335580]'
                    }`}
                  >
                    EN
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    className={`min-h-[42px] px-3 rounded-xl border inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer ${
                      isDark ? 'border-white/15 bg-white/[0.04] text-slate-200' : 'border-[#CFE1F9] bg-[#F3F8FE] text-[#1E3B63]'
                    }`}
                  >
                    {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                    <span>{isDark ? (isNe ? 'उज्यालो' : 'Light') : (isNe ? 'अँध्यारो' : 'Dark')}</span>
                  </button>

                  {onOpenAuth && (
                    <button
                      type="button"
                      onClick={() => {
                        setSheetOpen(false);
                        onOpenAuth();
                      }}
                      className={`min-h-[42px] px-3 rounded-xl border inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer ${
                        isDark ? 'border-white/15 bg-white/[0.04] text-slate-200' : 'border-[#CFE1F9] bg-[#F3F8FE] text-[#1E3B63]'
                      }`}
                    >
                      <UserIcon className="h-4 w-4" />
                      <span>{isNe ? 'खाता' : 'Account'}</span>
                    </button>
                  )}

                  <a
                    href="https://studio.nepalai.tech"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[42px] px-3 rounded-xl bg-slate-900 dark:bg-sky-400 text-white dark:text-slate-950 inline-flex items-center gap-1 text-xs font-bold"
                  >
                    <span>Studio</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
};
