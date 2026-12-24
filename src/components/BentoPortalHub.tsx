import React, { useState } from 'react';
import {
  Grid,
  Wrench,
  Sparkles,
  Briefcase,
  ArrowRight,
  LayoutDashboard,
  ShoppingBag,
  TrendingUp,
  ChevronDown,
  GraduationCap,
  PlayCircle,
  Lock,
  BookOpen,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AppPage, ThemeMode, Language } from '../types';
import academyStudioImg from '../assets/images/nepali_academy_collab_1797841182252.jpg';

interface BentoPortalHubProps {
  onSelectPage: (page: AppPage) => void;
  onSelectAcademyChapter?: (chapterId: string) => void;
  onOpenDailyTab?: (tab: string) => void;
  onOpenTrendsRoute?: (path: string) => void;
  onNavigatePath?: (path: string) => void;
  theme: ThemeMode;
  language: Language;
}

export const BentoPortalHub: React.FC<BentoPortalHubProps> = ({
  onSelectPage,
  onSelectAcademyChapter,
  onOpenDailyTab,
  onNavigatePath,
  theme,
  language,
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';
  const [showMoreWorkspaces, setShowMoreWorkspaces] = useState(false);

  const handleNavigate = (page: AppPage) => {
    onSelectPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenChapter = (chapterId: string) => {
    if (onSelectAcademyChapter) {
      onSelectAcademyChapter(chapterId);
    } else {
      handleNavigate('learn');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const previewModules = [
    {
      id: 'ch-01-what-is-ai-history',
      num: '०१',
      numEn: '01',
      titleNe: 'AI के हो र कसरी सोच्छ?',
      titleEn: 'What is AI & Transformer Logic',
      free: true,
    },
    {
      id: 'ch-02-llm-tokens-context',
      num: '०२',
      numEn: '02',
      titleNe: 'टोकन र कन्टेक्स्ट विन्डो',
      titleEn: 'Tokens, Context & Devanagari Math',
      free: true,
    },
    {
      id: 'ch-05-mastering-ai-prompting',
      num: '०५',
      numEn: '05',
      titleNe: '५-चरणीय प्रम्प्ट ढाँचा',
      titleEn: '5-Part Prompt & Chain-of-Thought',
      free: false,
    },
    {
      id: 'ch-10-build-automation-project',
      num: '१०',
      numEn: '10',
      titleNe: 'अटोमेसन र एजेन्ट प्रोजेक्ट',
      titleEn: 'Agents & End-to-End Automation',
      free: false,
    },
  ];

  const utilityDockItems: Array<{
    num: string;
    id: AppPage;
    dailyTab?: string;
    titleEn: string;
    titleNe: string;
    descEn: string;
    descNe: string;
    metaEn: string;
    metaNe: string;
    icon: React.ElementType;
  }> = [
    {
      num: '01',
      id: 'free',
      titleEn: 'Free AI Hub & Data Extractor',
      titleNe: 'निःशुल्क एआई हब र कागजात स्क्यानर',
      descEn: 'Card-free Gemini, OpenRouter & Groq routing with structured Nepali extraction.',
      descNe: 'डलर कार्ड बिना चल्ने AI मोडल र नेपाली कागजातबाट सिधै JSON नतिजा।',
      metaEn: '$0 Tier',
      metaNe: 'निःशुल्क',
      icon: Sparkles,
    },
    {
      num: '02',
      id: 'daily',
      dailyTab: 'khata',
      titleEn: 'Nepal Utilities & Tax Suite (15)',
      titleNe: 'दैनिक नेपाल टुल्स र कर सुइट (१५)',
      descEn: 'Income tax, Section 95Ka, NEPSE CGT, EV road tax, Khata OCR & BS/AD calendar.',
      descNe: 'आयकर, दफा ९५(क), NEPSE CGT, EV कर, खाता OCR र मिति पात्रो।',
      metaEn: '15 Tools',
      metaNe: '१५ उपकरण',
      icon: Wrench,
    },
    {
      num: '03',
      id: 'command-center',
      titleEn: 'Personal Command Center',
      titleNe: 'व्यक्तिगत कमान्ड सेन्टर',
      descEn: 'Pinned daily calculators, saved workspace presets, and instant HamroAI access.',
      descNe: 'पिन गरिएका दैनिक टुल्स, सुरक्षित हिसाब र हाम्रो AI सहायक एकै डेस्कमा।',
      metaEn: 'Workspace',
      metaNe: 'कार्यस्थल',
      icon: LayoutDashboard,
    },
    {
      num: '04',
      id: 'directory',
      titleEn: 'AI Tools Directory & Cost Audit',
      titleNe: 'एआई टुल्स डाइरेक्टरी र लागत तुलना',
      descEn: 'Compare 40+ AI tools by NPR cost, card requirements, and Nepali utility.',
      descNe: '४०+ एआई टुल्सको मासिक खर्च, डलर कार्ड स्थिति र नेपाल उपयोगी समीक्षा।',
      metaEn: '40+ Tools',
      metaNe: '४०+ मोडल',
      icon: Grid,
    },
  ];

  const secondaryPortals: Array<{
    id: AppPage;
    titleEn: string;
    titleNe: string;
    descEn: string;
    descNe: string;
    icon: React.ElementType;
  }> = [
    {
      id: 'trends',
      titleEn: 'Nepal Trends Hub',
      titleNe: 'नेपाल ट्रेन्ड्स हब',
      descEn: 'Search velocity, seasonal curves, and regional analytics.',
      descNe: 'नेपालको खोज प्रवृत्ति, मौसमी नक्सा र क्षेत्रीय विश्लेषण।',
      icon: TrendingUp,
    },
    {
      id: 'commerce',
      titleEn: 'NepalAI Commerce',
      titleNe: 'नेपालएआई कमर्स',
      descEn: 'Local storefronts with eSewa, Khalti & WhatsApp ordering.',
      descNe: 'ईसेवा, खल्ती र ह्वाट्सएप अर्डर सहितको अनलाइन पसल।',
      icon: ShoppingBag,
    },
    {
      id: 'consulting',
      titleEn: 'Enterprise Advisory',
      titleNe: 'संस्थागत एआई परामर्श',
      descEn: 'Custom Nepali RAG agents, OCR pipelines, and corporate workshops.',
      descNe: 'संस्थाहरूका लागि कस्टम नेपाली एआई प्रणाली र कार्यशाला।',
      icon: Briefcase,
    },
    {
      id: 'compliance',
      titleEn: 'AI, Tax & LLM Guides (11)',
      titleNe: 'AI, कर र NEPSE गाइडहरू (११)',
      descEn: 'Bilingual in-depth guides for LLM basics, Section 95Ka, NEPSE CGT, EV tax & BS dates.',
      descNe: 'LLM, आयकर स्ल्याब, ५% IT निर्यात TDS, NEPSE र EV करका विस्तृत गाइड।',
      icon: BookOpen,
    },
  ];

  return (
    <section
      className={`py-16 sm:py-20 border-t transition-colors ${
        isDark
          ? 'border-blue-300/[0.12] bg-[#071225]'
          : 'border-[#D9E6F7] bg-[#F3F8FE]'
      }`}
      aria-label="Masterclass Academy and Essential Nepal Utilities"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b ${
            isDark ? 'border-blue-300/[0.12]' : 'border-[#D9E6F7]'
          }`}
        >
          <div>
            <div className="text-xs font-semibold tracking-[0.06em] uppercase text-[#0E63E5] dark:text-[#60A5FA] mb-1.5">
              {isNe ? 'एकेडेमी र दैनिक कार्यस्थल' : 'Academy Studio & Daily Utilities'}
            </div>
            <h2
              className={`text-2xl sm:text-3xl font-extrabold tracking-tight font-display ${
                isDark ? 'text-white' : 'text-[#0A3572]'
              }`}
            >
              {isNe ? '९-लेभल एआई एकेडेमी र दैनिक उपकरण' : '9-Level AI Academy & Daily Nepal Suite'}
            </h2>
          </div>

          <p className={`text-sm max-w-lg ${isDark ? 'text-blue-100/80' : 'text-[#31517B]'}`}>
            {isNe
              ? '४५ हप्ता, २३० अध्याय, १२ अन्तर्क्रियात्मक ल्याब र नेपाली अडियो सहित — दैनिक कामका १५ उपकरण सँगै।'
              : 'Explore 45 weeks, 230 bilingual chapters, 12 interactive labs, and our 15 verified daily utilities.'}
          </p>
        </div>

        {/* True Asymmetric 7 / 5 Editorial Grid with Matched Heights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 Columns: Masterclass Academy Studio Spotlight */}
          <article className="lg:col-span-7 rounded-2xl overflow-hidden flex flex-col justify-between surface-cozy group/academy">
            <div className="relative aspect-[16/9] max-h-[310px] w-full overflow-hidden bg-stone-200 dark:bg-slate-900">
              <img
                src={academyStudioImg}
                alt={
                  isNe
                    ? 'काठमाडौं स्टुडियोमा सँगै अभ्यास गरिरहेका नेपाली एआई निर्माता'
                    : 'Two young Nepali software engineers collaborating warmly inside a sunlit Kathmandu Valley studio'
                }
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                width={1280}
                height={714}
                className="w-full h-full object-cover object-[center_28%] transition-transform duration-500 ease-out group-hover/academy:scale-[1.02]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0A3572]/95 via-[#0A3572]/38 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3 text-white">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-200">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span>{isNe ? 'निःशुल्क पूर्वदृश्य खुला · ९ लेभल, २३० अध्याय' : 'Free Forever · 9 Levels, 230 Chapters'}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold font-display leading-snug">
                    {isNe ? 'नेपालएआई लर्निङ एकेडेमी' : 'NepalAI Learning Academy'}
                  </h3>
                </div>

                <span className="font-medium tabular-nums text-xs text-blue-100 whitespace-nowrap shrink-0">
                  {isNe ? '१२ ल्याब · ८ प्रोजेक्ट · ९ प्रमाणपत्र' : '12 Labs · 8 Projects · 9 Certs'}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
              <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                {isNe
                  ? 'प्रम्प्ट इन्जिनियरिङ, टोकन बचत, ६ उद्योगमा AI प्रयोग, अटोमेसन एजेन्ट र आफ्नै ल्यापटपमा अफलाइन AI चलाउने प्रयोगात्मक पाठ, प्रतियोगिता र प्रमाणपत्र।'
                  : 'Deep 6-slide interactive modules, live mini-labs, practical Nepal contests, and verifiable certificates from foundation to local LLM deployment.'}
              </p>

              {/* Direct Clickable Chapter Preview Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {previewModules.map((mod) => (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => handleOpenChapter(mod.id)}
                    className={`editorial-card-lift group text-left p-3.5 rounded-xl border flex items-center justify-between gap-3 cursor-pointer ${
                      isDark
                        ? 'border-white/[0.08] bg-[#071225] hover:border-white/20'
                        : 'border-slate-900/[0.07] bg-[#F3F8FE] hover:border-slate-900/20 hover:bg-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[11px] tabular-nums">
                        <span className="font-numeric text-sky-700 dark:text-sky-400 font-bold">
                          {isNe ? `अध्याय ${mod.num}` : `MOD ${mod.numEn}`}
                        </span>
                        <span className="text-slate-400">·</span>
                        <span
                          className={
                            mod.free
                              ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                              : 'text-slate-500 dark:text-slate-400'
                          }
                        >
                          {mod.free ? (isNe ? 'निःशुल्क' : 'Free') : isNe ? 'खाता पछि' : 'Sign in'}
                        </span>
                      </div>
                      <div
                        className={`mt-1 text-xs sm:text-[13px] font-bold truncate group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors ${
                          isDark ? 'text-white' : 'text-slate-950'
                        }`}
                      >
                        {isNe ? mod.titleNe : mod.titleEn}
                      </div>
                    </div>
                    {mod.free ? (
                      <PlayCircle
                        className="h-4 w-4 text-sky-700 dark:text-sky-400 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <Lock
                        className="h-3.5 w-3.5 text-slate-400 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                ))}
              </div>

              <div
                className={`pt-4 border-t flex flex-wrap items-center justify-between gap-3 ${
                  isDark ? 'border-blue-300/[0.12]' : 'border-[#E3ECF8]'
                }`}
              >
                <div className="text-xs text-[#31517B] dark:text-blue-200/80">
                  {isNe
                    ? 'लेभल ० डिजिटल साक्षरता → लेभल ८ एआई स्टार्टअप'
                    : 'Level 0 Foundations → Level 8 SaaS & Monetization'}
                </div>
                <button
                  type="button"
                  onClick={() => handleNavigate('learn')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-xs"
                >
                  <span>{isNe ? 'एकेडेमी ड्यासबोर्ड खोल्नुहोस्' : 'Open Learning Academy'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* Right 5 Columns: Crisp Essential Nepal Utilities Dock */}
          <div className="lg:col-span-5 rounded-2xl overflow-hidden divide-y divide-slate-900/[0.065] dark:divide-white/[0.075] flex flex-col justify-between surface-cozy">
            {utilityDockItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => {
                    if (item.dailyTab && onOpenDailyTab) {
                      onOpenDailyTab(item.dailyTab);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else {
                      handleNavigate(item.id);
                    }
                  }}
                  className={`group flex-1 text-left p-5 sm:p-6 transition-colors flex flex-col justify-between gap-2.5 cursor-pointer ${
                    isDark ? 'hover:bg-white/[0.03]' : 'hover:bg-[#F3F8FE]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="h-9 w-9 rounded-lg icon-tile-soft flex items-center justify-center shrink-0">
                        <Icon className="h-4 w-4 text-slate-700 dark:text-slate-200 group-hover:text-[#0E63E5] dark:group-hover:text-[#60A5FA] transition-colors" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] font-medium tabular-nums text-slate-500 dark:text-slate-400">
                          {item.num} · {isNe ? item.metaNe : item.metaEn}
                        </div>
                        <h3
                          className={`text-sm sm:text-[15px] font-semibold font-display group-hover:text-[#0E63E5] dark:group-hover:text-[#60A5FA] transition-colors truncate ${
                            isDark ? 'text-white' : 'text-slate-950'
                          }`}
                        >
                          {isNe ? item.titleNe : item.titleEn}
                        </h3>
                      </div>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 text-slate-400 group-hover:translate-x-0.5 group-hover:text-[#0E63E5] dark:group-hover:text-[#60A5FA] transition-all shrink-0 mt-1"
                      aria-hidden="true"
                    />
                  </div>

                  <p className={`text-xs sm:text-[13px] leading-relaxed pl-12 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {isNe ? item.descNe : item.descEn}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Collapsible Secondary Workspaces */}
        <AnimatePresence>
          {showMoreWorkspaces && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {secondaryPortals.map((portal) => {
                const Icon = portal.icon;
                return (
                  <button
                    key={portal.titleEn}
                    type="button"
                    onClick={() => {
                      if (portal.icon === BookOpen && onNavigatePath) {
                        onNavigatePath('/guides');
                      } else {
                        handleNavigate(portal.id);
                      }
                    }}
                    className={`editorial-card-lift group text-left rounded-2xl border p-5 flex flex-col justify-between cursor-pointer ${
                      isDark
                        ? 'bg-[#0F2040] border-white/[0.085] hover:border-white/20'
                        : 'bg-white border-slate-900/[0.085] hover:border-slate-900/20'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-2.5">
                        <span className="h-8.5 w-8.5 rounded-lg icon-tile-soft flex items-center justify-center shrink-0">
                          <Icon className="h-4 w-4 text-slate-700 dark:text-slate-200 group-hover:text-[#0E63E5] dark:group-hover:text-[#60A5FA] transition-colors" aria-hidden="true" />
                        </span>
                        <h3 className={`text-sm font-semibold font-display group-hover:text-[#0E63E5] dark:group-hover:text-[#60A5FA] transition-colors ${isDark ? 'text-white' : 'text-slate-950'}`}>
                          {isNe ? portal.titleNe : portal.titleEn}
                        </h3>
                      </div>
                      <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300/90' : 'text-slate-600'}`}>
                        {isNe ? portal.descNe : portal.descEn}
                      </p>
                    </div>
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowMoreWorkspaces((prev) => !prev)}
            aria-expanded={showMoreWorkspaces}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border text-xs font-semibold transition-all duration-200 shadow-soft hover:shadow-cozy cursor-pointer whitespace-nowrap shrink-0 ${
              isDark
                ? 'border-blue-300/[0.16] bg-[#0F2040] hover:border-[#60A5FA]/50 text-blue-100'
                : 'border-[#CFE1F9] bg-white hover:border-[#0E63E5]/45 text-[#0A3572]'
            }`}
          >
            <span>
              {showMoreWorkspaces
                ? isNe
                  ? 'कम देखाउनुहोस्'
                  : 'Show Less'
                : isNe
                  ? 'थप खण्डहरू (ट्रेन्ड्स, कमर्स, परामर्श र नियम)'
                  : 'More Workspaces (Trends, Commerce, Advisory & Compliance)'}
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${showMoreWorkspaces ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </section>
  );
};
