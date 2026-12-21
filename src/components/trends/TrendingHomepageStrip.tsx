import React, { useEffect, useState } from 'react';
import {
  TrendingUp,
  ArrowRight,
  RefreshCw,
  Cpu,
} from 'lucide-react';
import { AppPage, Language, ThemeMode } from '../../types';
import { TREND_CATEGORIES } from '../../utils/trendsEngine';
import { fetchLiveNepalTrendsWithOpenFallback } from '../../utils/openTrendsApi';
import { getCuratedNepalTrendsFallback } from '../../utils/trendsFallback';

export interface LiveTrendSummary {
  id: string;
  slug: string;
  keyword: string;
  country: string;
  language: string;
  category: string;
  audienceSegment: string;
  trafficBand: string;
  trendScore: number;
  aiWhyTrending?: string | null;
  lastSeenAt: string;
}

interface TrendingHomepageStripProps {
  theme: ThemeMode;
  language: Language;
  onOpenTrendDetail: (slug: string) => void;
  onOpenTrendsRoute: (path: string) => void;
  onOpenDailyTab?: (tab: string) => void;
  onSelectPage?: (page: AppPage) => void;
}

function formatRelativeAge(iso: string, isNe: boolean): string {
  const diffMs = Math.max(0, Date.now() - new Date(iso).getTime());
  const mins = Math.floor(diffMs / 60000);
  if (mins < 60) return isNe ? `${mins || 1} मिनेट अघि` : `${mins || 1}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return isNe ? `${hrs} घण्टा अघि` : `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return isNe ? `${days} दिन अघि` : `${days}d ago`;
}

export const TrendingHomepageStrip: React.FC<TrendingHomepageStripProps> = ({
  theme,
  language,
  onOpenTrendDetail,
  onOpenTrendsRoute,
  onSelectPage,
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const [trends, setTrends] = useState<LiveTrendSummary[]>(() =>
    getCuratedNepalTrendsFallback({ category: 'all', limit: 4 }).slice(0, 4)
  );
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [loading, setLoading] = useState<boolean>(false);
  const [syncing, setSyncing] = useState<boolean>(false);

  const loadTrends = async (category: string, forceRefresh = false) => {
    if (forceRefresh) {
      setSyncing(true);
    } else {
      setTrends((prev) =>
        prev.length > 0
          ? prev
          : getCuratedNepalTrendsFallback({ category, limit: 4 }).slice(0, 4)
      );
    }
    try {
      const result = await fetchLiveNepalTrendsWithOpenFallback({
        category,
        limit: 4,
        forceRefresh,
      });
      if (result.trends.length > 0) {
        setTrends(result.trends.slice(0, 4));
      }
    } finally {
      setLoading(false);
      setSyncing(false);
    }
  };

  useEffect(() => {
    loadTrends(selectedCategory);
  }, [selectedCategory]);

  const handleRefreshFeed = async () => {
    setSyncing(true);
    try {
      await loadTrends(selectedCategory, true);
    } finally {
      setSyncing(false);
    }
  };

  const quickCategories = [
    { slug: 'all', labelEn: 'All Nepal', labelNe: 'सबै' },
    { slug: 'technology-ai', labelEn: 'Tech & AI', labelNe: 'प्रविधि र AI' },
    { slug: 'business-finance', labelEn: 'Business', labelNe: 'व्यवसाय' },
    { slug: 'sports-npl', labelEn: 'Sports', labelNe: 'खेलकुद' },
  ];

  const getCategoryLabel = (slug: string) => {
    const found = TREND_CATEGORIES.find((c) => c.slug === slug);
    if (!found) return slug;
    return isNe ? found.labelNe : found.labelEn;
  };

  const cardFreeModels = [
    {
      name: 'Google Gemini 2.5 Flash',
      tier: '$0 · 1,500 req/day',
      note: isNe ? 'देवनागरी OCR, सारांश र एपीआई प्रयोग' : 'Devanagari OCR, chat, and structured JSON',
    },
    {
      name: 'OpenRouter :free & Groq',
      tier: '$0 · Llama 3.3 / DeepSeek',
      note: isNe ? 'छिटो कोडिङ र एआई एजेन्ट अभ्यास' : 'Fast open-weight inference without a card',
    },
    {
      name: 'Ollama (Local Laptop AI)',
      tier: '$0 · 100% Offline',
      note: isNe ? 'निजी कागजात इन्टरनेट बिना नै प्रशोधन' : 'Run Gemma or Llama privately on your computer',
    },
    {
      name: 'Qwen 2.5 / Gemma 3 Edge',
      tier: '$0 · Open Weights',
      note: isNe ? 'अफिस र कलेज ल्याबका लागि नि:शुल्क होस्टिङ' : 'Self-hosted reasoning for teams and students',
    },
  ];

  return (
    <section
      className={`py-14 sm:py-18 border-t transition-colors ${
        isDark
          ? 'border-white/[0.09] bg-[#070A12] text-slate-100'
          : 'border-[#E4E2DC] bg-[#FAF9F6] text-slate-900'
      }`}
      aria-label="Nepal Trends and Card-Free AI Models"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10">
        <div
          className={`rounded-2xl border overflow-hidden ${
            isDark
              ? 'border-white/[0.09] bg-[#0E1420]'
              : 'border-[#E4E2DC] bg-white shadow-[0_14px_36px_-14px_rgba(15,23,42,0.06)]'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch divide-y lg:divide-y-0 lg:divide-x divide-[#E4E2DC] dark:divide-white/[0.09]">
            {/* Left 7 Columns: Clean Nepal Trends Feed */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div
                  className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b ${
                    isDark ? 'border-white/[0.09]' : 'border-[#E4E2DC]'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-400">
                      <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isNe ? 'नेपाल खोज तथा प्रविधि ट्रेन्ड' : 'LIVE NEPAL SEARCH TRENDS'}</span>
                    </div>
                    <h2
                      className={`mt-1 text-xl sm:text-2xl font-bold tracking-tight font-display ${
                        isDark ? 'text-white' : 'text-slate-950'
                      }`}
                    >
                      {isNe ? 'नेपालमा अहिले के ट्रेन्डमा छ?' : 'Trending in Nepal'}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2">
                    <div
                      className={`flex items-center gap-1 border-b overflow-x-auto max-w-full ${
                        isDark ? 'border-white/[0.09]' : 'border-[#E4E2DC]'
                      }`}
                      role="tablist"
                      aria-label="Filter homepage trends by category"
                    >
                      {quickCategories.map((cat) => {
                        const active = selectedCategory === cat.slug;
                        return (
                          <button
                            key={cat.slug}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setSelectedCategory(cat.slug)}
                            className={`relative px-2.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              active
                                ? isDark
                                  ? 'text-white'
                                  : 'text-slate-950'
                                : isDark
                                  ? 'text-slate-400 hover:text-slate-200'
                                  : 'text-slate-500 hover:text-slate-950'
                            }`}
                          >
                            <span>{isNe ? cat.labelNe : cat.labelEn}</span>
                            {active && (
                              <span
                                className="absolute inset-x-1 bottom-0 h-[2px] bg-sky-700 dark:bg-sky-400"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={handleRefreshFeed}
                      disabled={syncing}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isDark
                          ? 'border-white/12 bg-white/[0.04] text-slate-200 hover:border-white/25'
                          : 'border-[#E4E2DC] bg-[#FAF9F6] text-slate-800 hover:border-slate-400'
                      }`}
                      aria-label="Refresh live Nepal trends feed"
                    >
                      <RefreshCw
                        className={`h-3.5 w-3.5 ${syncing ? 'animate-spin' : ''}`}
                      />
                      <span>{syncing ? (isNe ? 'ताजा हुँदै...' : 'Syncing') : (isNe ? 'रिफ्रेस' : 'Sync')}</span>
                    </button>
                  </div>
                </div>

                {loading ? (
                  <div className="space-y-3 py-5">
                    {[1, 2, 3, 4].map((idx) => (
                      <div
                        key={idx}
                        className={`h-14 rounded-xl border ${
                          isDark
                            ? 'border-white/[0.09] bg-white/[0.03]'
                            : 'border-[#E4E2DC] bg-[#F3F2EE]'
                        }`}
                      />
                    ))}
                  </div>
                ) : trends.length === 0 ? (
                  <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {isNe
                        ? 'यस वर्गमा अहिले सक्रिय ट्रेन्ड भेटिएन।'
                        : 'No active trends stored in this category yet.'}
                    </p>
                    <button
                      type="button"
                      onClick={handleRefreshFeed}
                      className="px-4 py-2 rounded-lg bg-slate-950 hover:bg-slate-800 dark:bg-white dark:text-slate-950 text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {isNe ? 'ताजा फिड तान्नुहोस्' : 'Sync Trends'}
                    </button>
                  </div>
                ) : (
                  <div className="divide-y divide-[#E4E2DC] dark:divide-white/[0.09] pt-2">
                    {trends.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onOpenTrendDetail(item.slug)}
                        className={`group w-full text-left py-4 px-2 rounded-lg transition-colors flex items-center justify-between gap-4 cursor-pointer ${
                          isDark ? 'hover:bg-white/[0.03]' : 'hover:bg-[#FAF9F6]'
                        }`}
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          <span
                            className="font-mono tabular-nums text-xs font-bold pt-0.5 shrink-0 text-slate-400"
                            aria-hidden="true"
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <div className="min-w-0">
                            <div
                              className={`text-sm font-bold leading-snug group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors truncate ${
                                isDark ? 'text-white' : 'text-slate-950'
                              }`}
                            >
                              {item.keyword}
                            </div>
                            <div
                              className={`mt-1 flex flex-wrap items-center gap-1.5 text-xs ${
                                isDark ? 'text-slate-400' : 'text-slate-600'
                              }`}
                            >
                              <span>{getCategoryLabel(item.category)}</span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">{item.trafficBand}</span>
                              <span aria-hidden="true">·</span>
                              <span>{formatRelativeAge(item.lastSeenAt, isNe)}</span>
                            </div>
                          </div>
                        </div>
                        <ArrowRight
                          className="h-4 w-4 text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all shrink-0"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div
                className={`mt-4 pt-4 border-t flex items-center justify-between gap-3 ${
                  isDark ? 'border-white/[0.09]' : 'border-[#E4E2DC]'
                }`}
              >
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {isNe ? 'खोज वेग र मौसमी प्रवृत्ति विश्लेषण' : 'Search velocity & seasonal analytics'}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenTrendsRoute('/trending/nepal')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{isNe ? 'ट्रेन्ड्स हब हेर्नुहोस्' : 'Open Trends Hub'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right 5 Columns: Card-Free & Open AI Radar */}
            <aside
              className={`lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between ${
                isDark ? 'bg-[#151D2E]/45' : 'bg-[#FAF9F6]'
              }`}
              aria-label="Card-Free AI Models Radar"
            >
              <div>
                <div
                  className={`pb-4 border-b ${
                    isDark ? 'border-white/[0.09]' : 'border-[#E4E2DC]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-400">
                    <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isNe ? 'निःशुल्क र खुला मोडल डेस्क' : 'CARD-FREE AI RADAR'}</span>
                  </div>
                  <h3 className={`mt-1 text-base font-bold font-display ${isDark ? 'text-white' : 'text-slate-950'}`}>
                    {isNe ? 'डलर कार्ड बिना चल्ने प्रमुख मोडल' : 'Top Models Without a Dollar Card'}
                  </h3>
                </div>

                <div className="divide-y divide-[#E4E2DC] dark:divide-white/[0.09]">
                  {cardFreeModels.map((model) => (
                    <div key={model.name} className="py-3.5 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-950'}`}>
                          {model.name}
                        </span>
                        <span className="text-[11px] font-mono font-semibold text-sky-700 dark:text-sky-400 shrink-0">
                          {model.tier}
                        </span>
                      </div>
                      <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        {model.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={`mt-4 pt-4 border-t flex flex-wrap items-center justify-between gap-3 text-xs ${
                  isDark ? 'border-white/[0.09]' : 'border-[#E4E2DC]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectPage?.('directory')}
                  className="font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer whitespace-nowrap shrink-0"
                >
                  {isNe ? '४०+ मोडल र शुल्क तुलना' : 'Compare 40+ AI Tools'}
                </button>
                <button
                  type="button"
                  onClick={() => onSelectPage?.('learn')}
                  className="inline-flex items-center gap-1 font-bold text-slate-950 dark:text-white hover:text-sky-700 dark:hover:text-sky-400 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{isNe ? 'सेटअप सिक्नुहोस्' : 'Learn Setup'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
};
