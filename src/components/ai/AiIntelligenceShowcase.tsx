import React, { useEffect, useState } from 'react';
import {
  Sparkles,
  Copy,
  Check,
  ArrowRight,
  RefreshCw,
  ExternalLink,
  ChevronDown,
  Lightbulb,
  Newspaper,
  Wrench,
  Receipt,
  ShieldAlert,
  FileJson,
  Layers,
} from 'lucide-react';
import { AppPage, Language, ThemeMode } from '../../types';
import {
  BLOWN_AI_IDEAS,
  BLOWN_IDEA_GOALS,
  BlownAiIdea,
  BlownIdeaGoal,
} from '../../data/blownAiIdeas';
import {
  AiNewsCategory,
  CURATED_NEPAL_AI_NEWS,
  fetchLiveAiNewsFeed,
  LiveAiNewsItem,
} from '../../utils/openAiNewsApi';
import paperStudioImg from '../../assets/images/devanagari_paper_studio_1796201031787.jpg';
import edgeHardwareImg from '../../assets/images/sovereign_edge_hardware_1796201031898.jpg';
import { HamroAIAvatar } from '../HamroAIAvatar';
import { buildStudioUrl } from '../../utils/studioLink';

interface AiIntelligenceShowcaseProps {
  theme: ThemeMode;
  language: Language;
  onSelectPage: (page: AppPage) => void;
  onOpenDailyTab: (tab: string) => void;
  onRunInHamroAI: (prompt: string) => void;
}

type ShowcaseView = 'overview' | 'ideas' | 'news' | 'tools';

export const AiIntelligenceShowcase: React.FC<AiIntelligenceShowcaseProps> = ({
  theme,
  language,
  onSelectPage,
  onOpenDailyTab,
  onRunInHamroAI,
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const [activeView, setActiveView] = useState<ShowcaseView>('overview');
  const [selectedGoal, setSelectedGoal] = useState<BlownIdeaGoal>('all');
  const [expandedIdeaId, setExpandedIdeaId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [newsCategory, setNewsCategory] = useState<AiNewsCategory>('all');
  const [newsItems, setNewsItems] = useState<LiveAiNewsItem[]>(() =>
    CURATED_NEPAL_AI_NEWS.slice(0, 5)
  );
  const [newsLoading, setNewsLoading] = useState<boolean>(false);
  const [newsSyncing, setNewsSyncing] = useState<boolean>(false);
  const [newsSources, setNewsSources] = useState<string[]>(['Nepal AI Wire']);
  const [lastUpdated, setLastUpdated] = useState<string>('');

  const loadAiNews = async (category: AiNewsCategory, forceRefresh = false) => {
    if (forceRefresh) {
      setNewsSyncing(true);
    }
    try {
      const res = await fetchLiveAiNewsFeed({
        category,
        limit: 8,
        forceRefresh,
      });
      if (res.items.length > 0) {
        setNewsItems(res.items);
      }
      setNewsSources(res.sources);
      setLastUpdated(res.lastUpdated);
    } finally {
      setNewsLoading(false);
      setNewsSyncing(false);
    }
  };

  useEffect(() => {
    loadAiNews(newsCategory);
  }, [newsCategory]);

  const handleCopyPrompt = (idea: BlownAiIdea) => {
    navigator.clipboard.writeText(idea.prompt);
    setCopiedId(idea.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredIdeas = BLOWN_AI_IDEAS.filter(
    (idea) => selectedGoal === 'all' || idea.goal === selectedGoal
  );
  // Display 4 cards in a 2x2 grid in overview so left column height mirrors the 5-article news column
  const visibleIdeas = activeView === 'overview' ? filteredIdeas.slice(0, 4) : filteredIdeas;
  const visibleNews = activeView === 'news' ? newsItems.slice(0, 8) : newsItems.slice(0, 5);

  const featuredTools = [
    {
      id: 'khata',
      icon: Receipt,
      titleEn: 'Khata OCR → IRD',
      titleNe: 'खाता र बिल स्क्यानर',
      descEn: 'Snap credit ledgers into totals and WhatsApp payment reminders.',
      descNe: 'उधारो खाताको फोटोबाट कुल हिसाब र ह्वाट्सएप सन्देश तयार।',
      meta: 'Vision OCR',
      action: () => onOpenDailyTab('khata'),
    },
    {
      id: 'contract',
      icon: ShieldAlert,
      titleEn: 'Contract & Tamasuk Check',
      titleNe: 'तमसुक र सम्झौता जाँच',
      descEn: 'Audit rental, loan, and job agreements against Nepali regulations.',
      descNe: 'भाडा, तमसुक र जागिर सम्झौताका जोखिम बुँदा जाँच।',
      meta: 'Legal Check',
      action: () => onOpenDailyTab('contract'),
    },
    {
      id: 'extractor',
      icon: FileJson,
      titleEn: 'Document JSON Engine',
      titleNe: 'कागजात JSON इन्जिन',
      descEn: 'Convert Nagarikta, Lalpurja, and VAT bills into clean JSON.',
      descNe: 'नागरिकता, लालपुर्जा र भ्याट बिलबाट संरचित डेटा।',
      meta: 'Free Hub',
      action: () => onSelectPage('free'),
    },
    {
      id: 'directory',
      icon: Layers,
      titleEn: '40+ AI Tools Directory',
      titleNe: '४०+ एआई डाइरेक्टरी',
      descEn: 'Compare ChatGPT, Claude, Cursor, and card-free APIs in NPR.',
      descNe: 'डलर कार्ड बिना चल्ने र प्रिमियम एआई सेवाको लागत तुलना।',
      meta: 'Comparison',
      action: () => onSelectPage('directory'),
    },
  ];

  const renderIdeaCard = (idea: BlownAiIdea) => {
    const isExpanded = expandedIdeaId === idea.id;
    const isCopied = copiedId === idea.id;
    const steps = isNe ? idea.stepsNe : idea.stepsEn;

    return (
      <article
        key={idea.id}
        className={`editorial-card-lift rounded-2xl border p-5 flex flex-col justify-between ${
          isDark
            ? 'border-white/[0.085] bg-[#0F2040] hover:border-white/20'
            : 'border-slate-900/[0.085] bg-white hover:border-slate-900/20'
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
            <span className="font-semibold text-sky-700 dark:text-sky-400">
              {isNe ? idea.goalLabelNe : idea.goalLabelEn}
            </span>
            <span className="font-mono text-[11px]">{idea.costLabel}</span>
          </div>

          <h4 className={`text-[15px] font-bold font-display leading-snug ${isDark ? 'text-white' : 'text-slate-950'}`}>
            {isNe ? idea.titleNe : idea.titleEn}
          </h4>

          <p className={`mt-1.5 text-xs leading-relaxed line-clamp-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {isNe ? idea.hookNe : idea.hookEn}
          </p>

          {isExpanded && (
            <div
              className={`mt-3 pt-3 border-t space-y-2.5 text-xs ${
                isDark ? 'border-white/10 text-slate-200' : 'border-[#E4E2DC] text-slate-800'
              }`}
            >
              <ol className="space-y-1.5 list-decimal list-inside leading-relaxed">
                {steps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>

              <div
                className={`p-3 rounded-lg border font-mono text-[11px] leading-relaxed space-y-2 ${
                  isDark ? 'border-white/10 bg-[#070A12] text-slate-200' : 'border-[#E4E2DC] bg-white text-slate-800'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <span>{isNe ? 'तयारी प्रम्प्ट' : 'Prompt'}</span>
                  <button
                    type="button"
                    onClick={() => handleCopyPrompt(idea)}
                    className="inline-flex items-center gap-1 font-sans font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
                  >
                    {isCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    <span>{isCopied ? (isNe ? 'कपी भयो' : 'Copied') : (isNe ? 'कपी' : 'Copy')}</span>
                  </button>
                </div>
                <div>{idea.prompt}</div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-[#E4E2DC] dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onRunInHamroAI(idea.prompt)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 dark:text-slate-950 text-white font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <HamroAIAvatar size="xs" />
              <span>{isNe ? 'HamroAI मा चलाउनुहोस्' : 'Run Prompt'}</span>
            </button>
            <a
              href={buildStudioUrl({
                source: 'ai_showcase',
                title: isNe ? idea.titleNe : idea.titleEn,
                prompt: idea.prompt,
                lang: language,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-semibold transition-colors whitespace-nowrap ${
                isDark
                  ? 'border-white/15 bg-white/[0.04] text-sky-300 hover:border-sky-400/50'
                  : 'border-[#E4E2DC] bg-white text-sky-700 hover:border-sky-500'
              }`}
            >
              <span>Studio</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setExpandedIdeaId(isExpanded ? null : idea.id)}
            aria-expanded={isExpanded}
            className="inline-flex items-center gap-1 font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white cursor-pointer whitespace-nowrap"
          >
            <span>{isExpanded ? (isNe ? 'लुकाउनुहोस्' : 'Hide') : (isNe ? 'विधि र प्रम्प्ट' : 'Steps')}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-150 ${isExpanded ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>
      </article>
    );
  };

  return (
    <section
      className={`py-16 sm:py-20 border-b transition-colors ${
        isDark
          ? 'border-white/[0.08] bg-[#0B1933] text-slate-100'
          : 'border-slate-900/[0.07] bg-white text-slate-950'
      }`}
      aria-label="Practical AI Ideas and Live Updates"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12 space-y-10">
        {/* Editorial Section Header & Mode Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-900/[0.07] dark:border-white/[0.08]">
          <div className="max-w-2xl">
            <div className="text-xs font-medium tracking-[0.06em] uppercase text-[#0E63E5] dark:text-[#60A5FA] mb-1.5">
              {isNe ? 'दैनिक एआई प्रयोग र ताजा अपडेट' : 'Workflows · News · Tools'}
            </div>

            <h2 className={`text-2xl sm:text-3xl font-bold tracking-tight font-display ${isDark ? 'text-white' : 'text-slate-950'}`}>
              {isNe ? 'व्यवहारिक एआई आइडिया र प्रत्यक्ष समाचार' : 'Practical AI Blueprints & Live Updates'}
            </h2>

            <p className={`mt-1.5 text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              {isNe
                ? 'पढाइ, व्यापार र कोडिङमा तुरुन्त प्रयोग गर्न सकिने प्रम्प्ट र विश्व एआई समाचार।'
                : 'Ready-to-run Nepali workflows paired with real-time AI model updates.'}
            </p>
          </div>

          <div
            className="flex items-center gap-1 border-b border-[#E4E2DC] dark:border-white/10 overflow-x-auto max-w-full"
            role="tablist"
            aria-label="Showcase view tabs"
          >
            {[
              { id: 'overview' as const, labelEn: 'Overview', labelNe: 'अवलोकन', icon: Sparkles },
              { id: 'ideas' as const, labelEn: `Ideas (${BLOWN_AI_IDEAS.length})`, labelNe: `आइडिया (${BLOWN_AI_IDEAS.length})`, icon: Lightbulb },
              { id: 'news' as const, labelEn: 'Live News', labelNe: 'समाचार', icon: Newspaper },
              { id: 'tools' as const, labelEn: 'Core Tools', labelNe: 'प्रमुख सेवा', icon: Wrench },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeView === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveView(tab.id)}
                  className={`relative px-3.5 py-2.5 text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? isDark
                        ? 'text-white'
                        : 'text-slate-950'
                      : isDark
                        ? 'text-slate-400 hover:text-slate-200'
                        : 'text-slate-500 hover:text-slate-950'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isNe ? tab.labelNe : tab.labelEn}</span>
                  {active && (
                    <span
                      className={`absolute inset-x-1 bottom-0 h-[2px] rounded-full ${
                        isDark ? 'bg-[#60A5FA]' : 'bg-[#0E63E5]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* OVERVIEW: Symmetric Visual Feature Pair + Equal-Height 7/5 Grid */}
        {activeView === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              <button
                type="button"
                onClick={() => onOpenDailyTab('khata')}
                className={`editorial-card-lift group text-left rounded-2xl border overflow-hidden grid grid-cols-1 sm:grid-cols-12 cursor-pointer ${
                  isDark
                    ? 'border-white/[0.085] bg-[#0F2040] hover:border-white/20'
                    : 'border-slate-900/[0.085] bg-[#F3F8FE] hover:border-slate-900/20'
                }`}
              >
                <div className="sm:col-span-5 h-44 sm:h-full bg-slate-900 overflow-hidden">
                  <img
                    src={paperStudioImg}
                    alt={isNe ? 'हस्तलिखित खाता र कागजात स्क्यानर' : 'Nepali ledger and tablet workspace'}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={896}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-mono text-sky-700 dark:text-sky-400 mb-1">
                      {isNe ? '०१ · देवनागरी कागजात दृष्टि' : '01 · DEVANAGARI VISION'}
                    </div>
                    <h3 className={`text-base font-bold font-display ${isDark ? 'text-white' : 'text-slate-950'}`}>
                      {isNe ? 'खाता, भ्याट बिल र तमसुक स्क्यान' : 'Ledger, VAT & Contract Scanner'}
                    </h3>
                    <p className={`mt-1.5 text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      {isNe
                        ? 'कागजको उधारो खाता र सम्झौताको फोटोबाट तुरुन्त डिजिटल हिसाब र जोखिम जाँच।'
                        : 'Digitize handwritten credit books, VAT invoices, and contracts into structured data.'}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-400">
                    <span>{isNe ? 'स्क्यानर खोल्नुहोस्' : 'Open Document Scanner'}</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onSelectPage('free')}
                className={`editorial-card-lift group text-left rounded-2xl border overflow-hidden grid grid-cols-1 sm:grid-cols-12 cursor-pointer ${
                  isDark
                    ? 'border-white/[0.085] bg-[#0F2040] hover:border-white/20'
                    : 'border-slate-900/[0.085] bg-[#F3F8FE] hover:border-slate-900/20'
                }`}
              >
                <div className="sm:col-span-5 h-44 sm:h-full bg-slate-900 overflow-hidden">
                  <img
                    src={edgeHardwareImg}
                    alt={isNe ? 'अफलाइन र कार्ड-रहित एआई कार्यस्थल' : 'Local edge AI computer workstation'}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={896}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-mono text-sky-700 dark:text-sky-400 mb-1">
                      {isNe ? '०२ · $० कार्ड-रहित पूर्वाधार' : '02 · $0 INFRASTRUCTURE'}
                    </div>
                    <h3 className={`text-base font-bold font-display ${isDark ? 'text-white' : 'text-slate-950'}`}>
                      {isNe ? 'डलर कार्ड बिना र अफलाइन मोडल' : 'Card-Free APIs & Local Models'}
                    </h3>
                    <p className={`mt-1.5 text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      {isNe
                        ? 'Gemini Free, OpenRouter र ल्यापटपमा चल्ने Ollama बाट शून्य खर्चमा एआई चलाउनुहोस्।'
                        : 'Deploy AI tools with free Gemini quotas, OpenRouter open weights, and offline Ollama.'}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-400">
                    <span>{isNe ? 'निःशुल्क एआई हब' : 'Open Free AI Hub'}</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                  </div>
                </div>
              </button>
            </div>

            {/* Matched-Height 7 / 5 Grid: 4 Ideas (2x2) Left + 5 News Right -> ZERO Blank Void */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-950'}`}>
                    {isNe ? 'तुरुन्त चलाउन मिल्ने एआई आइडिया' : 'Ready-to-Run AI Ideas'}
                  </h3>

                  <div className="flex items-center gap-1 overflow-x-auto max-w-full border-b border-[#E4E2DC] dark:border-white/10">
                    {BLOWN_IDEA_GOALS.slice(0, 4).map((g) => {
                      const active = selectedGoal === g.id;
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => setSelectedGoal(g.id)}
                          className={`relative px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                            active
                              ? isDark
                                ? 'text-white'
                                : 'text-slate-950'
                              : isDark
                                ? 'text-slate-400 hover:text-slate-200'
                                : 'text-slate-500 hover:text-slate-950'
                          }`}
                        >
                          <span>{isNe ? g.labelNe : g.labelEn}</span>
                          {active && (
                            <span className="absolute inset-x-1 bottom-0 h-[2px] bg-sky-700 dark:bg-sky-400" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
                  {visibleIdeas.map((idea) => renderIdeaCard(idea))}
                </div>

                <div className="flex items-center justify-between pt-1 text-xs">
                  <span className="text-slate-500 dark:text-slate-400">
                    {isNe ? 'प्रत्येक आइडिया एक क्लिकमा HamroAI मा खुल्छ' : 'One-click test launch inside HamroAI'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveView('ideas')}
                    className="inline-flex items-center gap-1 font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
                  >
                    <span>
                      {isNe
                        ? `सबै ${BLOWN_AI_IDEAS.length} आइडिया हेर्नुहोस्`
                        : `View All ${BLOWN_AI_IDEAS.length} Ideas`}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Right 5 Columns: Matched-Height Live AI News Wire */}
              <div className="lg:col-span-5 rounded-3xl p-6 flex flex-col justify-between surface-cozy">
                <div>
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E4E2DC] dark:border-white/10">
                    <div>
                      <div className="text-[11px] font-mono text-sky-700 dark:text-sky-400">
                        {isNe ? 'प्रत्यक्ष एआई समाचार' : 'LIVE AI WIRE'}
                      </div>
                      <h3 className={`mt-0.5 text-base font-bold font-display ${isDark ? 'text-white' : 'text-slate-950'}`}>
                        {isNe ? 'ताजा एआई अपडेट र नेपाल' : 'Global & Nepal AI News'}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => loadAiNews(newsCategory, true)}
                      disabled={newsSyncing}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer shrink-0 transition-colors ${
                        isDark
                          ? 'border-white/12 bg-white/[0.04] text-slate-200 hover:border-white/25'
                          : 'border-[#E4E2DC] bg-white text-slate-800 hover:border-stone-400'
                      }`}
                      aria-label="Refresh AI News"
                    >
                      <RefreshCw className={`h-3.5 w-3.5 ${newsSyncing ? 'animate-spin' : ''}`} />
                      <span>{newsSyncing ? (isNe ? 'ताजा हुँदै...' : 'Syncing') : (isNe ? 'रिफ्रेस' : 'Sync')}</span>
                    </button>
                  </div>

                  {newsLoading ? (
                    <div className="py-4 space-y-3">
                      {[1, 2, 3, 4, 5].map((idx) => (
                        <div
                          key={idx}
                          className={`h-14 rounded-lg border ${
                            isDark ? 'border-white/10 bg-white/[0.03]' : 'border-[#E4E2DC] bg-white'
                          }`}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="divide-y divide-[#E4E2DC] dark:divide-white/10">
                      {visibleNews.map((item) => (
                        <a
                          key={item.id}
                          href={item.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`group block py-3.5 transition-colors rounded-lg px-2 -mx-2 ${
                            isDark ? 'hover:bg-white/[0.04]' : 'hover:bg-white'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h4
                              className={`text-xs sm:text-[13px] font-semibold leading-snug group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors ${
                                isDark ? 'text-white' : 'text-slate-950'
                              }`}
                            >
                              {item.headline}
                            </h4>
                            <ExternalLink
                              className="h-3.5 w-3.5 text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          </div>

                          <div className="mt-1 text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                            <span className="text-sky-700 dark:text-sky-400 font-semibold">{item.source}</span>
                            {' · '}
                            <span>{item.dateLabel}</span>
                          </div>
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-[#E4E2DC] dark:border-white/10 flex items-center justify-between gap-2 text-xs">
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                    {lastUpdated ? `${lastUpdated}` : newsSources[0] || 'Verified Feeds'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectPage('free')}
                    className="inline-flex items-center gap-1 font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>{isNe ? 'पूर्ण एआई हब' : 'Open AI Hub'}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* IDEAS GALLERY */}
        {activeView === 'ideas' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1 overflow-x-auto max-w-full border-b border-[#E4E2DC] dark:border-white/10">
                {BLOWN_IDEA_GOALS.map((g) => {
                  const active = selectedGoal === g.id;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setSelectedGoal(g.id)}
                      className={`relative px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                        active
                          ? isDark
                            ? 'text-white'
                            : 'text-slate-950'
                          : isDark
                            ? 'text-slate-400 hover:text-slate-200'
                            : 'text-slate-500 hover:text-slate-950'
                      }`}
                    >
                      <span>{isNe ? g.labelNe : g.labelEn}</span>
                      {active && <span className="absolute inset-x-1 bottom-0 h-[2px] bg-sky-700 dark:bg-sky-400" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>

              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {filteredIdeas.length} {isNe ? 'आइडिया' : 'blueprints'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredIdeas.map((idea) => renderIdeaCard(idea))}
            </div>
          </div>
        )}

        {/* LIVE AI NEWS */}
        {activeView === 'news' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1 overflow-x-auto max-w-full border-b border-[#E4E2DC] dark:border-white/10">
                {[
                  { id: 'all' as const, label: isNe ? 'सबै' : 'All' },
                  { id: 'Models & LLMs' as const, label: isNe ? 'मोडल र LLM' : 'Models' },
                  { id: 'AI Tools & Agents' as const, label: isNe ? 'एजेन्ट र सेवा' : 'Agents & Tools' },
                  { id: 'Nepal AI Ecosystem' as const, label: isNe ? 'नेपाल AI' : 'Nepal Ecosystem' },
                  { id: 'Research & Open Source' as const, label: isNe ? 'ओपन सोर्स' : 'Open Source' },
                ].map((cat) => {
                  const active = newsCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setNewsCategory(cat.id)}
                      className={`relative px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                        active
                          ? isDark
                            ? 'text-white'
                            : 'text-slate-950'
                          : isDark
                            ? 'text-slate-400 hover:text-slate-200'
                            : 'text-slate-500 hover:text-slate-950'
                      }`}
                    >
                      <span>{cat.label}</span>
                      {active && <span className="absolute inset-x-1 bottom-0 h-[2px] bg-sky-700 dark:bg-sky-400" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => loadAiNews(newsCategory, true)}
                disabled={newsSyncing}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
                  isDark
                    ? 'border-white/12 bg-white/[0.04] text-slate-200 hover:border-white/25'
                    : 'border-[#E4E2DC] bg-[#F3F8FE] text-slate-800 hover:border-stone-400'
                }`}
              >
                <RefreshCw className={`h-3.5 w-3.5 ${newsSyncing ? 'animate-spin' : ''}`} />
                <span>{newsSyncing ? (isNe ? 'ताजा हुँदै...' : 'Syncing...') : (isNe ? 'ताजा समाचार तान्नुहोस्' : 'Refresh')}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {visibleNews.map((item) => (
                <a
                  key={item.id}
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`editorial-card-lift group rounded-xl border p-5 flex flex-col justify-between transition-colors ${
                    isDark ? 'border-white/10 bg-[#0E1420] hover:border-white/25' : 'border-[#E4E2DC] bg-[#F3F8FE] hover:border-stone-400'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-2">
                      <span className="font-semibold text-sky-700 dark:text-sky-400 truncate">
                        {item.source} · {item.category}
                      </span>
                      <span className="shrink-0">{item.dateLabel}</span>
                    </div>

                    <h4 className={`text-sm sm:text-base font-bold font-display leading-snug group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors ${isDark ? 'text-white' : 'text-slate-950'}`}>
                      {item.headline}
                    </h4>

                    <p className={`mt-1.5 text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-[#E4E2DC] dark:border-white/10 flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-600 dark:text-slate-300 truncate">{item.impactForNepal}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* CORE TOOLS */}
        {activeView === 'tools' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredTools.map((tool) => {
              const Icon = tool.icon;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={tool.action}
                  className={`editorial-card-lift group text-left rounded-2xl border p-5 flex flex-col justify-between cursor-pointer ${
                    isDark
                      ? 'border-white/[0.085] bg-[#0F2040] hover:border-white/20'
                      : 'border-slate-900/[0.085] bg-white hover:border-slate-900/20'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <span className="h-8.5 w-8.5 rounded-lg icon-tile-soft flex items-center justify-center shrink-0">
                        <Icon className="h-4 w-4 text-slate-700 dark:text-slate-200 group-hover:text-[#0E63E5] dark:group-hover:text-[#60A5FA] transition-colors" aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{tool.meta}</span>
                    </div>
                    <h4 className={`text-base font-bold font-display group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors ${isDark ? 'text-white' : 'text-slate-950'}`}>
                      {isNe ? tool.titleNe : tool.titleEn}
                    </h4>
                    <p className={`mt-1.5 text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {isNe ? tool.descNe : tool.descEn}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E4E2DC] dark:border-white/10 flex items-center justify-between text-xs font-bold text-sky-700 dark:text-sky-400">
                    <span>{isNe ? 'खोल्नुहोस्' : 'Open Tool'}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
