import React, { useState } from 'react';
import {
  Grid,
  Wrench,
  Sparkles,
  Briefcase,
  ShieldCheck,
  ArrowRight,
  LayoutDashboard,
  ShoppingBag,
  TrendingUp,
  ChevronDown,
  GraduationCap,
  PlayCircle,
  Lock,
} from 'lucide-react';
import { AppPage, ThemeMode, Language } from '../types';
import academyStudioImg from '../assets/images/academy_editorial_studio_1796201032791.jpg';

interface BentoPortalHubProps {
  onSelectPage: (page: AppPage) => void;
  onSelectAcademyChapter?: (chapterId: string) => void;
  onOpenDailyTab?: (tab: string) => void;
  onOpenTrendsRoute?: (path: string) => void;
  theme: ThemeMode;
  language: Language;
}

export const BentoPortalHub: React.FC<BentoPortalHubProps> = ({
  onSelectPage,
  onSelectAcademyChapter,
  onOpenDailyTab,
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
      titleEn: 'Nepal Utilities & Tax Suite (14)',
      titleNe: 'दैनिक नेपाल टुल्स र कर सुइट (१४)',
      descEn: 'Khata OCR, contract risk audit, IRD salary tax, EMI, NRB forex & BS/AD converter.',
      descNe: 'उधारो खाता OCR, तमसुक जाँच, तलब कर, विनिमय दर र मिति रूपान्तरण।',
      metaEn: '14 Tools',
      metaNe: '१४ उपकरण',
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
      titleEn: 'Compliance & Guides',
      titleNe: 'नियम, गोपनीयता र मद्दत',
      descEn: 'NRB $500 card rules, 2% DST guide, and verified FAQ answers.',
      descNe: 'डलर कार्ड नियम, डिजिटल सेवा कर र सोधिने प्रश्नहरूको उत्तर।',
      icon: ShieldCheck,
    },
  ];

  return (
    <section
      className={`py-14 sm:py-18 border-t transition-colors ${
        isDark ? 'border-white/[0.09] bg-[#070A12]' : 'border-[#E4E2DC] bg-[#FAF9F6]'
      }`}
      aria-label="Masterclass Academy and Essential Nepal Utilities"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10">
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b ${
            isDark ? 'border-white/[0.09]' : 'border-[#E4E2DC]'
          }`}
        >
          <div>
            <div className="text-xs font-semibold text-sky-700 dark:text-sky-400 mb-1.5">
              {isNe ? 'एकेडेमी र दैनिक कार्यस्थल' : 'ACADEMY STUDIO & DAILY UTILITIES'}
            </div>
            <h2
              className={`text-2xl sm:text-3xl font-bold tracking-tight font-display ${
                isDark ? 'text-white' : 'text-slate-950'
              }`}
            >
              {isNe ? '१२-अध्याय सिकाइ र दैनिक एआई उपकरण' : '12-Module Masterclass & Daily Nepal Suite'}
            </h2>
          </div>

          <p className={`text-sm max-w-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            {isNe
              ? 'पहिलो २ अध्याय बिना लग-इन निःशुल्क पढ्नुहोस् र नेपाली आवाजमा सुन्नुहोस्, वा दैनिक कामका १४ उपकरण प्रयोग गर्नुहोस्।'
              : 'Preview Modules 1 & 2 openly with natural voice narration, or launch our 14 verified daily tools.'}
          </p>
        </div>

        {/* True Asymmetric 7 / 5 Editorial Grid with Matched Heights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 Columns: Masterclass Academy Studio Spotlight */}
          <article
            className={`lg:col-span-7 rounded-2xl border overflow-hidden flex flex-col justify-between transition-colors ${
              isDark
                ? 'bg-[#0E1420] border-white/[0.09]'
                : 'bg-white border-[#E4E2DC] shadow-[0_14px_36px_-14px_rgba(15,23,42,0.06)]'
            }`}
          >
            <div className="relative h-60 sm:h-68 overflow-hidden bg-stone-200 dark:bg-slate-900">
              <img
                src={academyStudioImg}
                alt={
                  isNe
                    ? 'नेपालएआई सिकाइ एकेडेमीमा अभ्यास र अध्ययन'
                    : 'Learners studying in the NepalAI Masterclass Studio'
                }
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3 text-white">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-300">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span>{isNe ? 'निःशुल्क पूर्वदृश्य खुला · अध्याय १ र २' : 'Open Preview · Modules 1 & 2 Free'}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold font-display leading-snug">
                    {isNe ? 'नेपालएआई मास्टरक्लास एकेडेमी' : 'NepalAI Masterclass Academy'}
                  </h3>
                </div>

                <span className="font-mono text-xs text-slate-200 whitespace-nowrap shrink-0">
                  {isNe ? '१२ अध्याय · नेपाली अडियो सहित' : '12 Modules · Gemini Voice'}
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
                    className={`group text-left p-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                      isDark
                        ? 'border-white/[0.09] bg-[#151D2E]/70 hover:border-sky-400/50 hover:bg-[#151D2E]'
                        : 'border-[#E4E2DC] bg-[#FAF9F6] hover:border-sky-700/50 hover:bg-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[11px] font-mono">
                        <span className="text-sky-700 dark:text-sky-400 font-bold">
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
                  isDark ? 'border-white/[0.09]' : 'border-[#E4E2DC]'
                }`}
              >
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {isNe
                    ? 'तह १ आधारभूत · तह २ अभ्यासकर्ता · तह ३ आर्किटेक्ट'
                    : 'Stage 1 Foundation · Stage 2 Practitioner · Stage 3 Architect'}
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenChapter('ch-01-what-is-ai-history')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{isNe ? 'अध्याय १ निःशुल्क खोल्नुहोस्' : 'Start Free Lesson 1'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* Right 5 Columns: Crisp Essential Nepal Utilities Dock */}
          <div
            className={`lg:col-span-5 rounded-2xl border divide-y flex flex-col justify-between ${
              isDark
                ? 'bg-[#0E1420] border-white/[0.09] divide-white/[0.09]'
                : 'bg-white border-[#E4E2DC] divide-[#E4E2DC] shadow-[0_14px_36px_-14px_rgba(15,23,42,0.06)]'
            }`}
          >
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
                    isDark ? 'hover:bg-white/[0.03]' : 'hover:bg-[#FAF9F6]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono text-xs font-semibold text-slate-400 shrink-0">
                        {item.num}
                      </span>
                      <h3
                        className={`text-sm sm:text-base font-bold font-display group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors truncate ${
                          isDark ? 'text-white' : 'text-slate-950'
                        }`}
                      >
                        {isNe ? item.titleNe : item.titleEn}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-sky-700 dark:text-sky-400 shrink-0">
                      <span>{isNe ? item.metaNe : item.metaEn}</span>
                      <Icon className="h-3.5 w-3.5 text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-4 pl-7">
                    <p className={`text-xs sm:text-[13px] leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      {isNe ? item.descNe : item.descEn}
                    </p>
                    <ArrowRight
                      className="h-4 w-4 text-slate-400 group-hover:translate-x-0.5 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-all shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Collapsible Secondary Workspaces */}
        {showMoreWorkspaces && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {secondaryPortals.map((portal) => {
              const Icon = portal.icon;
              return (
                <button
                  key={portal.id}
                  type="button"
                  onClick={() => handleNavigate(portal.id)}
                  className={`text-left rounded-xl border p-5 flex flex-col justify-between transition-colors cursor-pointer ${
                    isDark
                      ? 'bg-[#0E1420] border-white/[0.09] hover:border-white/25'
                      : 'bg-white border-[#E4E2DC] hover:border-slate-400'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <Icon className="h-4 w-4 text-sky-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
                      <h3 className={`text-sm font-bold font-display ${isDark ? 'text-white' : 'text-slate-950'}`}>
                        {isNe ? portal.titleNe : portal.titleEn}
                      </h3>
                    </div>
                    <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      {isNe ? portal.descNe : portal.descEn}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-7 flex justify-center">
          <button
            type="button"
            onClick={() => setShowMoreWorkspaces((prev) => !prev)}
            aria-expanded={showMoreWorkspaces}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isDark
                ? 'border-white/12 bg-[#0E1420] hover:border-white/25 text-slate-200'
                : 'border-[#E4E2DC] bg-white hover:border-slate-400 text-slate-800'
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
