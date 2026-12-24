import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowUpRight,
  Menu,
  X,
  Sun,
  Moon,
  Search,
  Layers,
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
  GraduationCap,
  Calculator,
  ScanText,
  Scale,
  Compass,
  Coins,
  Cpu,
  HeartPulse,
  Mic,
  FileEdit,
  ArrowRightLeft,
  FileCheck2,
  Zap,
  Scan,
  Home,
  LayoutGrid,
  Sparkles,
  CalendarDays,
  BookOpen,
  FolderKanban,
  Users,
  Code2,
  Globe2,
  CheckSquare,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ThemeMode, Language, AppPage } from '../types';
import { GrowthHubTab } from '../utils/learnerGrowthStore';
import { NepalAILogo } from './NepalAILogo';
import { HamroAIAvatar } from './HamroAIAvatar';
import { TRANSLATIONS } from '../data/translations';
import { useAuth } from '../context/AuthContext';
import { PWAInstallButton } from './pwa/PWAInstallButton';

export interface NavbarProps {
  theme: ThemeMode;
  language: Language;
  currentPage: AppPage;
  onSelectPage: (page: AppPage) => void;
  onNavigatePath?: (path: string) => void;
  onOpenDailyTab?: (tab: string) => void;
  onOpenHubTab?: (tab: GrowthHubTab) => void;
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
  onNavigatePath,
  onOpenDailyTab,
  onOpenHubTab,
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
  const [toolsMenuOpen, setToolsMenuOpen] = useState(false);
  const [hamroMenuOpen, setHamroMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const toolsRef = useRef<HTMLDivElement>(null);
  const hamroRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const { user, profile, currentBusiness, businesses, setCurrentBusiness, signOut } = useAuth();

  const isDark = theme === 'dark';
  const t = TRANSLATIONS[language] || TRANSLATIONS.ne;
  const isNe = language === 'ne';

  const dailyToolGroups = [
    {
      headingEn: 'Devanagari AI Suites',
      headingNe: 'देवनागरी एआई सेवाहरू',
      items: [
        { tab: 'khata', labelEn: 'Khata & Bill OCR', labelNe: 'खाता र बिल स्क्यानर', icon: ScanText },
        { tab: 'contract', labelEn: 'Tamasuk & Risk Check', labelNe: 'तमसुक र सम्झौता जाँच', icon: Scale },
        { tab: 'health', labelEn: 'Lab & Rx Translator', labelNe: 'ल्याब र औषधि गाइड', icon: HeartPulse },
        { tab: 'voice', labelEn: 'Nepali Voice & Script', labelNe: 'नेपाली आवाज र बोली', icon: Mic },
        { tab: 'ocr', labelEn: 'Nagarikta & Lalpurja OCR', labelNe: 'नागरिकता र लालपुर्जा OCR', icon: Scan },
      ],
    },
    {
      headingEn: 'Nepal Finance & Tax',
      headingNe: 'नेपाली कर, सेयर र बजार',
      items: [
        { tab: 'tax', labelEn: 'IRD Income Tax & Salary', labelNe: 'आयकर र तलब टीडीएस', icon: Calculator },
        { tab: 'it_export', labelEn: 'IT Export 5% Sec 95Ka', labelNe: 'दफा ९५(क) निर्यात कर', icon: FileCheck2 },
        { tab: 'nepse', labelEn: 'NEPSE Commission & CGT', labelNe: 'नेप्से कमिसन र लाभकर', icon: TrendingUp },
        { tab: 'bullion', labelEn: 'Gold & Silver Tola Audit', labelNe: 'सुनचाँदी तोला र ज्याला', icon: Coins },
        { tab: 'fx', labelEn: 'NRB Forex & $500 Card', labelNe: 'राष्ट्र बैंक मुद्रा र डलर कार्ड', icon: ArrowRightLeft },
      ],
    },
    {
      headingEn: 'Gov, Mobility & Land',
      headingNe: 'सरकारी, सवारी र जग्गा',
      items: [
        { tab: 'date', labelEn: 'Nepali Date (BS↔AD)', labelNe: 'नेपाली मिति र कर पात्रो', icon: CalendarDays },
        { tab: 'sarkari', labelEn: 'Sarkari Counter Guide', labelNe: 'सरकारी काम गाइड', icon: Building2 },
        { tab: 'ev', labelEn: 'EV Tax & NEA Charging', labelNe: 'ईभी कर र चार्जिङ हिसाब', icon: Zap },
        { tab: 'letter', labelEn: 'Roman Letter & Preeti PDF', labelNe: 'वडा निवेदन र प्रीति PDF', icon: FileEdit },
        { tab: 'market', labelEn: 'Kalimati & Ropani/Bigha', labelNe: 'कालिमाटी दर र जग्गा नाप', icon: Compass },
      ],
    },
  ];

  const secondaryPages: { id: AppPage; labelEn: string; labelNe: string; icon: React.ElementType }[] = [
    { id: 'trends', labelEn: 'Nepal Trends Hub', labelNe: 'नेपाल खोज प्रवृत्ति', icon: TrendingUp },
    { id: 'directory', labelEn: '40+ AI Tools Directory', labelNe: '४०+ एआई डाइरेक्टरी', icon: Cpu },
    { id: 'command-center', labelEn: 'Command Center', labelNe: 'मेरो कार्यस्थल', icon: LayoutDashboard },
    { id: 'commerce', labelEn: 'NepalAI Commerce', labelNe: 'अनलाइन कमर्स पोर्टल', icon: ShoppingBag },
    { id: 'consulting', labelEn: 'Enterprise Advisory', labelNe: 'संस्थागत परामर्श', icon: Briefcase },
    { id: 'compliance', labelEn: 'Compliance & FAQ', labelNe: 'नियम तथा मद्दत', icon: ShieldCheck },
  ];

  const growthHubLinks: { tab: GrowthHubTab; labelEn: string; labelNe: string; icon: React.ElementType }[] = [
    { tab: 'roadmap', labelEn: 'Skills & Roadmap', labelNe: 'सीप र रोडम्याप', icon: Compass },
    { tab: 'practice', labelEn: 'Practice Playground', labelNe: 'प्र्याक्टिस प्लेग्राउन्ड', icon: Code2 },
    { tab: 'projects', labelEn: 'Projects & Portfolio', labelNe: 'प्रोजेक्ट र पोर्टफोलियो', icon: FolderKanban },
    { tab: 'career', labelEn: 'Career Centre', labelNe: 'करियर सेन्टर', icon: Briefcase },
    { tab: 'language', labelEn: 'Language Lab', labelNe: 'ल्याङ्ग्वेज ल्याब', icon: Globe2 },
    { tab: 'productivity', labelEn: 'Productivity Studio', labelNe: 'प्रोडक्टिभिटी स्टुडियो', icon: CheckSquare },
    { tab: 'cyber', labelEn: 'Cybersecurity Lab', labelNe: 'साइबर सुरक्षा ल्याब', icon: ShieldCheck },
    { tab: 'community', labelEn: 'Community & Resources', labelNe: 'समुदाय र स्रोत', icon: Users },
  ];

  const handleHubJump = (tab: GrowthHubTab) => {
    setMoreOpen(false);
    setMobileOpen(false);
    if (onOpenHubTab) {
      onOpenHubTab(tab);
    } else {
      onSelectPage('hub');
    }
  };

  const isSecondaryActive = secondaryPages.some((p) => p.id === currentPage) || currentPage === 'hub';

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (toolsRef.current && !toolsRef.current.contains(e.target as Node)) {
        setToolsMenuOpen(false);
      }
      if (hamroRef.current && !hamroRef.current.contains(e.target as Node)) {
        setHamroMenuOpen(false);
      }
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
    setToolsMenuOpen(false);
    setHamroMenuOpen(false);
    setMoreOpen(false);
    setUserMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToolJump = (tab: string) => {
    setToolsMenuOpen(false);
    setMobileOpen(false);
    if (onOpenDailyTab) {
      onOpenDailyTab(tab);
    } else {
      onSelectPage('daily');
    }
  };

  const navLinkClass = (active: boolean) =>
    `relative px-2.5 h-9 rounded-lg text-[13.5px] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
      active
        ? isDark
          ? 'bg-[#1D75F5]/20 text-white font-semibold'
          : 'bg-[#E8F1FD] text-[#0A3572] font-semibold'
        : isDark
          ? 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
          : 'text-[#334E73] hover:bg-[#F0F6FE] hover:text-[#0A254E]'
    }`;

  const navIconClass = (active: boolean) =>
    `h-[15px] w-[15px] shrink-0 transition-colors ${
      active
        ? isDark
          ? 'text-[#60A5FA]'
          : 'text-[#0E63E5]'
        : isDark
          ? 'text-slate-400'
          : 'text-[#527096]'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 w-full h-14 lg:h-16 border-b transition-colors duration-200 surface-glass ${
        isDark
          ? 'border-blue-300/[0.12] text-slate-100'
          : 'border-[#0B3B82]/[0.09] text-[#0A254E]'
      }`}
      role="banner"
    >
      <div className="mx-auto flex h-14 lg:h-16 w-full max-w-[1440px] items-center justify-between gap-3 sm:gap-4 px-3.5 sm:px-6 lg:px-10 xl:px-12">
        {/* Zone 1: Clean Single-Line Brand Lockup */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => handlePageSelect('home')}
            className="flex items-center rounded-lg cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0B5CAD] whitespace-nowrap shrink-0"
            aria-label="NepalAI Home"
          >
            <NepalAILogo theme={theme} size="md" showDevanagariTag={false} />
          </button>
        </div>

        {/* Zone 2: Clean Icon-Supported Single-Line Navigation Bar */}
        <nav
          className="hidden lg:flex items-center gap-1 xl:gap-1.5 shrink min-w-0"
          role="navigation"
          aria-label="Primary site navigation"
        >
          <button
            type="button"
            onClick={() => handlePageSelect('home')}
            className={navLinkClass(currentPage === 'home')}
            aria-current={currentPage === 'home' ? 'page' : undefined}
          >
            <Home className={navIconClass(currentPage === 'home')} aria-hidden="true" />
            <span>{isNe ? 'गृहपृष्ठ' : 'Home'}</span>
          </button>

          <button
            type="button"
            onClick={() => handlePageSelect('learn')}
            className={navLinkClass(currentPage === 'learn')}
            aria-current={currentPage === 'learn' ? 'page' : undefined}
          >
            <GraduationCap className={navIconClass(currentPage === 'learn')} aria-hidden="true" />
            <span>{isNe ? 'एआई एकेडेमी' : 'Academy'}</span>
          </button>

          {/* Daily Services Mega Submenu (All 15 Utilities) */}
          <div className="relative" ref={toolsRef}>
            <button
              type="button"
              onClick={() => {
                setToolsMenuOpen((v) => !v);
                setHamroMenuOpen(false);
                setMoreOpen(false);
              }}
              className={navLinkClass(currentPage === 'daily' || toolsMenuOpen)}
              aria-expanded={toolsMenuOpen}
            >
              <LayoutGrid className={navIconClass(currentPage === 'daily' || toolsMenuOpen)} aria-hidden="true" />
              <span>{isNe ? 'दैनिक सेवा' : 'Daily Suite'}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 opacity-70 transition-transform duration-150 ${toolsMenuOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {toolsMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.14 }}
                  className={`absolute left-0 mt-2 w-[700px] rounded-2xl border p-4 shadow-popover z-50 ${
                    isDark
                      ? 'bg-[#131720] border-white/[0.1] text-slate-200'
                      : 'bg-white border-slate-900/[0.09] text-slate-900'
                  }`}
                >
                  <div className="grid grid-cols-3 gap-4">
                    {dailyToolGroups.map((group) => (
                      <div key={group.headingEn} className="space-y-1">
                        <div className="px-2 pb-1 text-[11px] font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                          {isNe ? group.headingNe : group.headingEn}
                        </div>
                        <div className="space-y-0.5">
                          {group.items.map((item) => {
                            const Icon = item.icon;
                            return (
                              <button
                                key={item.tab}
                                type="button"
                                onClick={() => handleToolJump(item.tab)}
                                className={`group w-full flex items-center gap-2.5 px-2 py-1.5 rounded-lg text-xs font-medium text-left transition-colors cursor-pointer ${
                                  isDark
                                    ? 'text-slate-200 hover:bg-white/[0.06] hover:text-white'
                                    : 'text-slate-700 hover:bg-stone-100 hover:text-slate-950'
                                }`}
                              >
                                <span className="h-6.5 w-6.5 rounded-md icon-tile-soft flex items-center justify-center shrink-0">
                                  <Icon className="h-3.5 w-3.5 text-slate-600 dark:text-slate-300 group-hover:text-[#0B5CAD] dark:group-hover:text-[#7BB7F0] transition-colors" aria-hidden="true" />
                                </span>
                                <span className="truncate">{isNe ? item.labelNe : item.labelEn}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 pt-3 border-t border-slate-900/[0.07] dark:border-white/[0.08] flex items-center justify-between px-2">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {isNe ? 'कुल १५ दैनिक नेपाली सेवा र क्याल्कुलेटर' : 'All 15 verified Nepal daily tools'}
                    </span>
                    <button
                      type="button"
                      onClick={() => handlePageSelect('daily')}
                      className="text-xs font-semibold text-[#0B5CAD] dark:text-[#7BB7F0] hover:underline cursor-pointer"
                    >
                      {isNe ? 'सबै १५ उपकरण खोल्नुहोस् →' : 'Open All 15 Tools →'}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => handlePageSelect('free')}
            className={navLinkClass(currentPage === 'free')}
            aria-current={currentPage === 'free' ? 'page' : undefined}
          >
            <Sparkles className={navIconClass(currentPage === 'free')} aria-hidden="true" />
            <span>{isNe ? 'एआई हब' : 'Free AI Hub'}</span>
          </button>

          {/* HamroAI + studio.nepalai.tech Menu with Nepali Gunyo Choli Avatar */}
          <div className="relative" ref={hamroRef}>
            <button
              type="button"
              onClick={() => {
                setHamroMenuOpen((v) => !v);
                setToolsMenuOpen(false);
                setMoreOpen(false);
              }}
              className={navLinkClass(hamroMenuOpen)}
              aria-expanded={hamroMenuOpen}
            >
              <HamroAIAvatar size="xs" />
              <span>{isNe ? 'हाम्रो AI' : 'HamroAI'}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 opacity-70 transition-transform duration-150 ${hamroMenuOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {hamroMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.14 }}
                  className={`absolute left-0 mt-2 w-76 rounded-2xl border p-2.5 shadow-popover z-50 space-y-1.5 ${
                    isDark
                      ? 'bg-[#131720] border-white/[0.1] text-slate-200'
                      : 'bg-white border-slate-900/[0.09] text-slate-800'
                  }`}
                >
                  {onOpenHamroAI && (
                    <button
                      type="button"
                      onClick={() => {
                        setHamroMenuOpen(false);
                        onOpenHamroAI();
                      }}
                      className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                        isDark
                          ? 'hover:bg-white/[0.06] text-white'
                          : 'hover:bg-stone-100 text-slate-950'
                      }`}
                    >
                      <HamroAIAvatar size="sm" />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold truncate">
                          {isNe ? 'हाम्रो AI च्याट खोल्नुहोस्' : 'Open HamroAI Assistant'}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {isNe ? 'नेपाली र रोमन सहायक · अडियो सहित' : 'Bilingual Nepal AI Chat & Voice'}
                        </div>
                      </div>
                    </button>
                  )}

                  <a
                    href="https://studio.nepalai.tech"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setHamroMenuOpen(false)}
                    className={`w-full flex items-center justify-between gap-2 p-2.5 rounded-xl border transition-colors ${
                      isDark
                        ? 'border-white/[0.09] bg-white/[0.03] hover:bg-white/[0.07] text-white'
                        : 'border-slate-900/[0.08] bg-stone-50 hover:bg-stone-100 text-slate-950'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold truncate">
                        {isNe ? 'नेपालएआई स्टुडियो' : 'NepalAI Studio'}
                      </div>
                      <div className="text-[11px] font-medium text-[#0B5CAD] dark:text-[#7BB7F0] truncate">
                        studio.nepalai.tech
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Explore / Secondary Portals Popover */}
          <div className="relative" ref={moreRef}>
            <button
              type="button"
              onClick={() => {
                setMoreOpen((v) => !v);
                setToolsMenuOpen(false);
                setHamroMenuOpen(false);
              }}
              className={navLinkClass(isSecondaryActive || moreOpen)}
              aria-expanded={moreOpen}
              aria-label={isNe ? 'थप सेवाहरू' : 'More workspaces'}
            >
              <Compass className={navIconClass(isSecondaryActive || moreOpen)} aria-hidden="true" />
              <span>{isNe ? 'अन्वेषण' : 'Explore'}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 opacity-70 transition-transform duration-150 ${moreOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.14 }}
                  className={`absolute left-0 mt-2 w-68 rounded-2xl border p-2 shadow-popover z-50 ${
                    isDark
                      ? 'bg-[#131720] border-white/[0.1] text-slate-200'
                      : 'bg-white border-slate-900/[0.09] text-slate-800'
                  }`}
                >
                  <div className="px-2.5 pt-1 pb-1 text-[10.5px] font-bold uppercase tracking-wider text-[#0E63E5] dark:text-[#60A5FA]">
                    {isNe ? 'व्यक्तिगत ग्रोथ हब' : 'Personal Growth Hub'}
                  </div>
                  <div className="grid grid-cols-1 gap-0.5 mb-1.5">
                    {growthHubLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.tab}
                          type="button"
                          onClick={() => handleHubJump(item.tab)}
                          className={`group w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors text-left cursor-pointer ${
                            isDark
                              ? 'text-slate-200 hover:bg-white/[0.05] hover:text-white'
                              : 'text-slate-700 hover:bg-[#F0F6FE] hover:text-[#0A254E]'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5 text-[#0E63E5] dark:text-[#60A5FA] shrink-0" aria-hidden="true" />
                          <span className="truncate">{isNe ? item.labelNe : item.labelEn}</span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="my-1.5 border-t border-slate-900/[0.07] dark:border-white/[0.08]" />
                  <button
                    type="button"
                    onClick={() => {
                      setMoreOpen(false);
                      if (onNavigatePath) {
                        onNavigatePath('/guides');
                      } else {
                        window.location.assign('/guides');
                      }
                    }}
                    className={`group w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs font-medium transition-colors text-left cursor-pointer ${
                      isDark
                        ? 'text-slate-200 hover:bg-white/[0.05] hover:text-white'
                        : 'text-slate-700 hover:bg-stone-100/80 hover:text-slate-950'
                    }`}
                  >
                    <span className="h-6.5 w-6.5 rounded-md icon-tile-soft flex items-center justify-center shrink-0">
                      <BookOpen className="h-3.5 w-3.5 text-[#0E63E5] dark:text-[#60A5FA]" aria-hidden="true" />
                    </span>
                    <span>{isNe ? 'निःशुल्क AI र कर गाइडहरू (११)' : 'Free AI, Tax & LLM Guides (11)'}</span>
                  </button>

                  {secondaryPages.map((page) => {
                    const Icon = page.icon;
                    const isActive = currentPage === page.id;
                    return (
                      <button
                        key={page.id}
                        type="button"
                        onClick={() => handlePageSelect(page.id)}
                        className={`group w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs font-medium transition-colors text-left cursor-pointer ${
                          isActive
                            ? isDark
                              ? 'bg-white/[0.09] text-white font-semibold'
                              : 'bg-stone-100 text-slate-950 font-semibold'
                            : isDark
                              ? 'text-slate-200 hover:bg-white/[0.05] hover:text-white'
                              : 'text-slate-700 hover:bg-stone-100/80 hover:text-slate-950'
                        }`}
                      >
                        <span className="h-6.5 w-6.5 rounded-md icon-tile-soft flex items-center justify-center shrink-0">
                          <Icon className="h-3.5 w-3.5 text-slate-600 dark:text-slate-300 group-hover:text-[#0B5CAD] dark:group-hover:text-[#7BB7F0] transition-colors" aria-hidden="true" />
                        </span>
                        <span>{isNe ? page.labelNe : page.labelEn}</span>
                      </button>
                    );
                  })}

                  <div className="my-1.5 border-t border-slate-900/[0.07] dark:border-white/[0.08]" />

                  {onOpenSearch && (
                    <button
                      type="button"
                      onClick={() => {
                        setMoreOpen(false);
                        onOpenSearch();
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium transition-colors text-left cursor-pointer ${
                        isDark
                          ? 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                          : 'text-slate-700 hover:bg-stone-100 hover:text-slate-950'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Search className="h-3.5 w-3.5 text-slate-400" />
                        <span>{isNe ? 'खोज्नुहोस्' : 'Quick Search'}</span>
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
                      className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium transition-colors text-left cursor-pointer ${
                        isDark
                          ? 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                          : 'text-slate-700 hover:bg-stone-100 hover:text-slate-950'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <HamroAIAvatar size="xs" />
                        <span>{isNe ? 'हाम्रो एआई सहायक' : 'HamroAI Assistant'}</span>
                      </span>
                    </button>
                  )}

                  <a
                    href="https://studio.nepalai.tech"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMoreOpen(false)}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                      isDark
                        ? 'text-[#7BB7F0] hover:bg-white/[0.05]'
                        : 'text-[#0B5CAD] hover:bg-stone-100'
                    }`}
                  >
                    <span>{isNe ? 'नेपालएआई स्टुडियो' : 'studio.nepalai.tech'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setMoreOpen(false);
                      onOpenStackCalculator();
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium transition-colors text-left cursor-pointer ${
                      isDark
                        ? 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                        : 'text-slate-700 hover:bg-stone-100 hover:text-slate-950'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Layers className="h-3.5 w-3.5 text-slate-400" />
                      <span>{t.nav.stackCalculator}</span>
                    </span>
                    {selectedStackCount > 0 && (
                      <span className="font-numeric text-[11px] font-semibold text-[#0B5CAD] dark:text-[#7BB7F0]">
                        {selectedStackCount}
                      </span>
                    )}
                  </button>

                  <div className="px-2 pt-2">
                    <PWAInstallButton language={language} theme={theme} className="w-full justify-center" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Zone 3: Calm Controls & Primary CTA */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          {/* Clean Neutral Segmented Language Switch */}
          <div
            className={`flex items-center rounded-lg border p-0.5 text-xs shrink-0 ${
              isDark ? 'border-white/[0.1] bg-[#131720]' : 'border-slate-900/[0.09] bg-stone-100/80'
            }`}
            role="group"
            aria-label="Language selection"
          >
            <button
              type="button"
              onClick={() => onSelectLanguage('ne')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                language === 'ne'
                  ? isDark
                    ? 'bg-white text-slate-950 font-semibold shadow-2xs'
                    : 'bg-white text-slate-950 font-semibold shadow-xs'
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
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                language === 'en'
                  ? isDark
                    ? 'bg-white text-slate-950 font-semibold shadow-2xs'
                    : 'bg-white text-slate-950 font-semibold shadow-xs'
                  : isDark
                    ? 'text-slate-400 hover:text-white'
                    : 'text-slate-600 hover:text-slate-950'
              }`}
              aria-pressed={language === 'en'}
            >
              EN
            </button>
          </div>

          {/* Theme Switcher */}
          <button
            type="button"
            onClick={onToggleTheme}
            className={`h-8.5 w-8.5 rounded-lg border transition-colors cursor-pointer flex items-center justify-center shrink-0 ${
              isDark
                ? 'border-white/[0.1] bg-[#131720] text-slate-300 hover:text-white hover:border-white/25'
                : 'border-slate-900/[0.09] bg-white text-slate-600 hover:text-slate-950 hover:border-slate-900/25'
            }`}
            title={isNe ? 'थिम परिवर्तन' : `Switch to ${isDark ? 'Light' : 'Dark'} Mode`}
            aria-label={t.nav.toggleTheme}
          >
            {isDark ? <Sun className="h-3.5 w-3.5" aria-hidden="true" /> : <Moon className="h-3.5 w-3.5" aria-hidden="true" />}
          </button>

          {/* User Account Menu */}
          {user ? (
            <div className="relative" ref={userMenuRef}>
              <button
                type="button"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className={`flex items-center gap-2 px-2.5 h-8 rounded-lg border text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                  isDark
                    ? 'border-white/10 bg-[#0E1420] hover:border-white/25 text-slate-200'
                    : 'border-[#E4E2DC] bg-white hover:border-stone-400 text-slate-800'
                }`}
                aria-expanded={userMenuOpen}
                aria-label="Account menu"
              >
                <span className="w-5 h-5 rounded-md bg-sky-700 dark:bg-sky-400 text-white dark:text-slate-950 font-bold text-[10px] flex items-center justify-center shrink-0">
                  {(profile?.fullName || user.email || 'N')[0].toUpperCase()}
                </span>
                <span className="font-semibold max-w-[88px] truncate">
                  {currentBusiness?.name || profile?.fullName || (isNe ? 'खाता' : 'Account')}
                </span>
                <ChevronDown className={`h-3 w-3 transition-transform duration-150 ${userMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.14 }}
                    className={`absolute right-0 mt-2 w-64 rounded-2xl border p-2 shadow-2xl z-50 ${
                      isDark
                        ? 'bg-[#0E1420] border-white/10 text-slate-200 shadow-black/60'
                        : 'bg-white border-[#E4E2DC] text-slate-800 shadow-slate-900/10'
                    }`}
                  >
                    <div className="p-2.5 pb-3 border-b border-[#E4E2DC] dark:border-white/10">
                      <div className="text-xs font-bold text-slate-950 dark:text-white truncate">
                        {profile?.fullName || (isNe ? 'नेपालएआई सदस्य' : 'NepalAI Member')}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {user.email}
                      </div>
                    </div>

                    {businesses.length > 0 && (
                      <div className="py-2 border-b border-[#E4E2DC] dark:border-white/10">
                        <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 px-2.5 mb-1">
                          {isNe ? 'कार्यस्थल:' : 'Workspace:'}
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
                                    : 'bg-[#F3F2EE] text-slate-950 font-semibold'
                                  : isDark
                                    ? 'text-slate-300 hover:bg-white/[0.05]'
                                    : 'text-slate-700 hover:bg-[#FAF9F6]'
                              }`}
                            >
                              <span className="flex items-center gap-2 truncate">
                                <Building2 className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                                <span className="truncate">{biz.name}</span>
                              </span>
                              {isCurrent && <Check className="h-3.5 w-3.5 text-sky-600 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    )}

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
                        <span>{isNe ? 'लग-आउट' : 'Sign Out'}</span>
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
              className={`px-3 h-8.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isDark
                  ? 'border-white/[0.1] bg-[#131720] hover:border-white/25 text-slate-200 hover:text-white'
                  : 'border-slate-900/[0.1] bg-white hover:border-slate-900/25 text-slate-800 hover:text-slate-950'
              }`}
            >
              {isNe ? 'लग-इन' : 'Sign In'}
            </button>
          )}

          {/* Single Primary CTA — Clean Solid Architectural Ink */}
          <button
            type="button"
            onClick={() => onOpenConsultation()}
            className="flex items-center gap-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 dark:text-slate-950 px-3.5 h-8.5 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>{isNe ? 'परामर्श' : 'Consult'}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <div
            className={`flex items-center rounded-lg border p-0.5 text-xs ${
              isDark ? 'border-white/[0.1] bg-[#131720]' : 'border-slate-900/[0.09] bg-stone-100/80'
            }`}
            role="group"
            aria-label="Language selection"
          >
            <button
              type="button"
              onClick={() => onSelectLanguage('ne')}
              className={`min-h-[36px] min-w-[34px] px-2.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                language === 'ne'
                  ? isDark
                    ? 'bg-white text-slate-950 font-semibold'
                    : 'bg-white text-slate-950 font-semibold shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              ने
            </button>
            <button
              type="button"
              onClick={() => onSelectLanguage('en')}
              className={`min-h-[36px] min-w-[34px] px-2.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                language === 'en'
                  ? isDark
                    ? 'bg-white text-slate-950 font-semibold'
                    : 'bg-white text-slate-950 font-semibold shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className={`h-10 w-10 flex items-center justify-center rounded-lg border cursor-pointer transition-colors ${
              isDark ? 'border-white/[0.1] bg-[#131720] text-slate-200' : 'border-slate-900/[0.09] bg-white text-slate-700'
            }`}
            aria-label={t.nav.toggleTheme}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`h-10 w-10 flex items-center justify-center rounded-lg border transition-colors cursor-pointer ${
              mobileOpen
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950 border-transparent'
                : isDark
                  ? 'border-white/[0.1] bg-[#131720] text-slate-200'
                  : 'border-slate-900/[0.09] bg-white text-slate-800'
            }`}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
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
            className={`lg:hidden border-b px-4 py-4 pb-8 space-y-4 max-h-[82vh] overflow-y-auto backdrop-blur-2xl shadow-popover ${
              isDark ? 'border-white/10 bg-[#080D18]/98 text-slate-200' : 'border-slate-900/[0.08] bg-white/98 text-slate-900'
            }`}
          >
            {/* Prominent Mobile App Download Option */}
            <PWAInstallButton variant="card" language={language} theme={theme} />

            {onOpenSearch && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSearch();
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs font-medium min-h-[44px] cursor-pointer ${
                  isDark ? 'border-white/12 bg-[#0E1420] text-slate-300' : 'border-[#E4E2DC] bg-white text-slate-700'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Search className="h-4 w-4 text-sky-700 dark:text-sky-400" />
                  <span>{isNe ? 'खोज्नुहोस्...' : 'Search NepalAI...'}</span>
                </span>
                <kbd className="text-[10px] font-mono text-slate-400">⌘K</kbd>
              </button>
            )}

            {/* HamroAI Chat & studio.nepalai.tech Mobile Bridge */}
            <div className="grid grid-cols-2 gap-2">
              {onOpenHamroAI && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenHamroAI();
                  }}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-semibold min-h-[44px] cursor-pointer ${
                    isDark ? 'border-white/12 bg-[#0E1420] text-white' : 'border-[#E4E2DC] bg-white text-slate-950'
                  }`}
                >
                  <HamroAIAvatar size="xs" />
                  <span className="truncate">{isNe ? 'हाम्रो AI च्याट' : 'HamroAI Chat'}</span>
                </button>
              )}
              <a
                href="https://studio.nepalai.tech"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between gap-1.5 px-3 py-2.5 rounded-xl border text-xs font-semibold min-h-[44px] ${
                  isDark
                    ? 'border-sky-400/25 bg-sky-500/10 text-sky-200'
                    : 'border-sky-200 bg-sky-50 text-sky-900'
                }`}
              >
                <span className="truncate font-semibold">studio.nepalai.tech</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="space-y-1">
              {[
                { id: 'home' as const, labelEn: 'Home', labelNe: 'गृहपृष्ठ', icon: Compass },
                { id: 'learn' as const, labelEn: 'AI Academy', labelNe: 'एआई एकेडेमी', icon: GraduationCap },
                { id: 'daily' as const, labelEn: 'Daily Tools (15)', labelNe: 'दैनिक सेवा (१५)', icon: Calculator },
                { id: 'free' as const, labelEn: 'Free AI Hub', labelNe: 'निःशुल्क एआई हब', icon: ScanText },
                ...secondaryPages,
              ].map((page) => {
                const isActive = currentPage === page.id;
                const Icon = page.icon;
                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => handlePageSelect(page.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors min-h-[44px] cursor-pointer ${
                      isActive
                        ? 'bg-sky-700 text-white dark:bg-sky-400 dark:text-slate-950 font-semibold'
                        : isDark
                          ? 'text-slate-200 hover:bg-white/[0.05]'
                          : 'text-slate-800 hover:bg-white'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 opacity-80" aria-hidden="true" />
                      <span>{isNe ? page.labelNe : page.labelEn}</span>
                    </span>
                    {isActive && <Check className="h-4 w-4" />}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  if (onNavigatePath) {
                    onNavigatePath('/guides');
                  } else {
                    window.location.assign('/guides');
                  }
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors min-h-[44px] cursor-pointer ${
                  isDark ? 'text-slate-200 hover:bg-white/[0.05]' : 'text-slate-800 hover:bg-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <BookOpen className="h-4 w-4 text-[#0E63E5] dark:text-[#60A5FA]" aria-hidden="true" />
                  <span>{isNe ? 'AI र कर गाइडहरू (११)' : 'Free AI & Tax Guides (11)'}</span>
                </span>
              </button>
            </div>

            {/* Growth Hub Quick Links on Mobile */}
            <div className="pt-2 border-t border-[#E4E2DC] dark:border-white/10 space-y-2">
              <div className="px-1 text-[11px] font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
                {isNe ? 'व्यक्तिगत ग्रोथ हब (रोडम्याप, करियर, ल्याब):' : 'Personal Growth Hub & Labs:'}
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {growthHubLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.tab}
                      type="button"
                      onClick={() => handleHubJump(item.tab)}
                      className={`flex items-center gap-2 px-2.5 py-2 rounded-lg border text-xs font-medium text-left cursor-pointer ${
                        isDark
                          ? 'border-white/10 bg-[#0E1420] text-slate-300'
                          : 'border-[#DCE9FB] bg-[#F4F9FF] text-[#0A254E]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 text-[#0E63E5] dark:text-[#60A5FA] shrink-0" aria-hidden="true" />
                      <span className="truncate">{isNe ? item.labelNe : item.labelEn}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Direct 15 Daily Utilities Grid on Mobile */}
            <div className="pt-2 border-t border-[#E4E2DC] dark:border-white/10 space-y-2">
              <div className="px-1 text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                {isNe ? 'सिधै खोल्नुहोस् (१५ दैनिक सेवा):' : 'Quick Launch (15 Daily Tools):'}
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {dailyToolGroups.flatMap((g) => g.items).map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.tab}
                      type="button"
                      onClick={() => handleToolJump(item.tab)}
                      className={`flex items-center gap-2 px-2.5 py-2 rounded-lg border text-xs font-medium text-left cursor-pointer ${
                        isDark
                          ? 'border-white/10 bg-[#0E1420] text-slate-300'
                          : 'border-[#E4E2DC] bg-white text-slate-800'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 text-sky-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
                      <span className="truncate">{isNe ? item.labelNe : item.labelEn}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 border-t border-[#E4E2DC] dark:border-white/10 space-y-2">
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
                    isDark ? 'border-white/12 bg-[#0E1420] text-white' : 'border-[#E4E2DC] bg-white text-slate-950'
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
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-950 dark:bg-sky-400 text-white dark:text-slate-950 font-semibold text-xs min-h-[44px] cursor-pointer"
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
