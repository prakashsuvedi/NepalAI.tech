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
} from 'lucide-react';
import { AppPage, ThemeMode, Language } from '../types';
import academyStudioImg from '../assets/images/academy_editorial_studio_1796201032791.jpg';

interface BentoPortalHubProps {
  onSelectPage: (page: AppPage) => void;
  onOpenTrendsRoute?: (path: string) => void;
  theme: ThemeMode;
  language: Language;
}

export const BentoPortalHub: React.FC<BentoPortalHubProps> = ({
  onSelectPage,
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

  const companionDestinations: Array<{
    num: string;
    id: AppPage;
    titleEn: string;
    titleNe: string;
    descEn: string;
    descNe: string;
    icon: React.ElementType;
  }> = [
    {
      num: '01',
      id: 'free',
      titleEn: 'Free AI Hub & News',
      titleNe: 'निःशुल्क एआई हब र समाचार',
      descEn: 'Card-free Gemini, OpenRouter & Ollama routing plus verified daily AI news.',
      descNe: 'डलर कार्ड बिना चल्ने मोडल, कागजात JSON र ताजा एआई खबर।',
      icon: Sparkles,
    },
    {
      num: '02',
      id: 'daily',
      titleEn: 'AI Copilots & Tools (14)',
      titleNe: 'दैनिक एआई सहयात्री र टुल्स',
      descEn: 'Khata OCR, contract risk audit, voice-to-letter studio, and daily calculators.',
      descNe: 'खाता स्क्यानर, तमसुक जाँच, नेपाली आवाज र दैनिक उपकरण।',
      icon: Wrench,
    },
    {
      num: '03',
      id: 'command-center',
      titleEn: 'Personal Command Center',
      titleNe: 'कमान्ड सेन्टर कार्यथलो',
      descEn: 'Quick unified launcher for pinned utilities, saved workspace notes, and HamroAI.',
      descNe: 'पिन गरिएका टुल्स, सुरक्षित हिसाब र हाम्रो एआई सहायक।',
      icon: LayoutDashboard,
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
      descEn: 'Search velocity, seasonal maps, and diaspora analytics.',
      descNe: 'नेपालको खोज प्रवृत्ति, मौसमी नक्सा र प्रवास विश्लेषण।',
      icon: TrendingUp,
    },
    {
      id: 'directory',
      titleEn: 'AI Tools Directory',
      titleNe: 'एआई टुल्स डाइरेक्टरी',
      descEn: '40+ global AI tools compared with Nepal access and pricing.',
      descNe: '४०+ एआई टुल्सको नेपाल पहुँच र लागत तुलनात्मक सूची।',
      icon: Grid,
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
      titleNe: 'संस्थागत परामर्श',
      descEn: 'Custom Nepali RAG agents, OCR pipelines, and workshops.',
      descNe: 'संस्थाहरूका लागि कस्टम नेपाली एआई र तालिम।',
      icon: Briefcase,
    },
    {
      id: 'compliance',
      titleEn: 'Compliance & Help',
      titleNe: 'नियम तथा मद्दत',
      descEn: 'Digital rules, card guidelines, and platform answers.',
      descNe: 'प्रमुख नियम, मार्गदर्शन र सोधिने प्रश्नहरू।',
      icon: ShieldCheck,
    },
  ];

  return (
    <section
      className={`py-14 sm:py-20 border-t transition-colors ${
        isDark ? 'border-white/[0.08] bg-[#080A0F]' : 'border-stone-200/90 bg-white'
      }`}
      aria-label="Platform Workspaces"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b border-stone-200 dark:border-white/[0.08]">
          <div>
            <div className="text-xs font-medium text-sky-700 dark:text-sky-400 mb-1.5">
              {isNe ? 'कार्यस्थान र खण्डहरू' : 'PLATFORM WORKSPACES'}
            </div>
            <h2
              className={`text-2xl sm:text-3xl font-bold tracking-tight font-display ${
                isDark ? 'text-white' : 'text-slate-950'
              }`}
            >
              {isNe ? 'नेपालएआईका मुख्य खण्डहरू' : 'Designed for Focus, Built for Action'}
            </h2>
          </div>

          <p className={`text-sm max-w-md ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            {isNe
              ? 'सिकाइ, निःशुल्क एआई, दैनिक कार्यप्रणाली र परामर्शका लागि सफा र व्यवस्थित कार्यस्थल।'
              : 'Distinct workspaces for structured learning, free inference, and everyday utilities.'}
          </p>
        </div>

        {/* True Asymmetric 7 / 5 Editorial Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 Columns: Featured Editorial Spotlight (AI Learning Academy) */}
          <article
            className={`lg:col-span-7 rounded-2xl border overflow-hidden flex flex-col justify-between transition-colors ${
              isDark
                ? 'bg-[#0F131C] border-white/10'
                : 'bg-[#FAF9F6] border-stone-200/90'
            }`}
          >
            <div className="relative h-60 sm:h-72 overflow-hidden bg-stone-200 dark:bg-slate-900">
              <img
                src={academyStudioImg}
                alt={
                  isNe
                    ? 'एआई सिकाइ एकेडेमीमा अभ्यास गरिरहेका नेपाली विद्यार्थी र इन्जिनियरहरू'
                    : 'Learners collaborating in the sunlit NepalAI Academy studio'
                }
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3 text-xs text-white">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <GraduationCap className="h-4 w-4 text-sky-300" aria-hidden="true" />
                  <span>{isNe ? '१२ अध्याय · नेपाली र English' : '12 Modules · Nepali & English'}</span>
                </span>
                <span className="font-mono text-[11px] text-slate-200">
                  {isNe ? 'प्रमाणपत्र सहित' : 'Certified Track'}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <h3 className={`text-xl font-bold font-display ${isDark ? 'text-white' : 'text-slate-950'}`}>
                  {isNe ? 'नेपालएआई सिकाइ एकेडेमी (LMS)' : 'NepalAI Learning Academy'}
                </h3>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {isNe
                    ? 'शून्य प्राविधिक ज्ञानबाट सुरु गरी प्रम्प्ट, टोकन बचत, AI एजेन्ट, अटोमेसन र आफ्नै ल्यापटपमा अफलाइन मोडल चलाउने व्यावहारिक पाठहरू।'
                    : 'Progress sequentially from everyday AI foundations and token economics to autonomous workflows, generative media, and local LLMs.'}
                </p>
              </div>

              <div className="pt-4 border-t border-stone-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {isNe ? '०१. आधारभूत · ०२. प्रम्प्ट र कमाइ · ०३. एजेन्ट' : '01. Basics · 02. Prompts · 03. Agents'}
                </div>
                <button
                  type="button"
                  onClick={() => handleNavigate('learn')}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-950 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{isNe ? 'एकेडेमी खोल्नुहोस्' : 'Open Academy'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* Right 5 Columns: Crisp Editorial Numbered Destination List */}
          <div
            className={`lg:col-span-5 rounded-2xl border divide-y flex flex-col justify-between ${
              isDark
                ? 'bg-[#0F131C] border-white/10 divide-white/10'
                : 'bg-[#FAF9F6] border-stone-200/90 divide-stone-200'
            }`}
          >
            {companionDestinations.map((dest) => {
              const Icon = dest.icon;
              return (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => handleNavigate(dest.id)}
                  className={`group flex-1 text-left p-6 transition-colors flex flex-col justify-between gap-3 cursor-pointer ${
                    isDark ? 'hover:bg-white/[0.03]' : 'hover:bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-slate-400">
                        {dest.num}
                      </span>
                      <h3 className={`text-base font-bold font-display group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors ${isDark ? 'text-white' : 'text-slate-950'}`}>
                        {isNe ? dest.titleNe : dest.titleEn}
                      </h3>
                    </div>
                    <Icon className="h-4 w-4 text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
                  </div>

                  <div className="flex items-end justify-between gap-4 pl-7">
                    <p className={`text-xs sm:text-[13px] leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      {isNe ? dest.descNe : dest.descEn}
                    </p>
                    <ArrowRight className="h-4 w-4 text-slate-400 group-hover:translate-x-0.5 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-all shrink-0" aria-hidden="true" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Collapsible Secondary Workspaces */}
        {showMoreWorkspaces && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {secondaryPortals.map((portal) => {
              const Icon = portal.icon;
              return (
                <button
                  key={portal.id}
                  type="button"
                  onClick={() => handleNavigate(portal.id)}
                  className={`text-left rounded-xl border p-5 flex flex-col justify-between transition-colors cursor-pointer ${
                    isDark
                      ? 'bg-[#0F131C] border-white/10 hover:border-white/25'
                      : 'bg-[#FAF9F6] border-stone-200 hover:border-slate-400'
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
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              isDark
                ? 'border-white/12 bg-[#0F131C] hover:border-white/25 text-slate-200'
                : 'border-stone-300 bg-[#FAF9F6] hover:border-slate-500 text-slate-800'
            }`}
          >
            <span>
              {showMoreWorkspaces
                ? isNe
                  ? 'कम देखाउनुहोस्'
                  : 'Show Less'
                : isNe
                  ? 'थप खण्डहरू (ट्रेन्ड्स, डाइरेक्टरी, कमर्स र परामर्श)'
                  : 'More Workspaces (Trends, Directory, Commerce & Advisory)'}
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
