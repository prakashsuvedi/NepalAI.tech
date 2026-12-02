import {
  buildDeterministicWhyTrending,
  buildFallbackTriScriptVariants,
  classifyTrendByRules,
  isNepalRelevantForDiaspora,
  normalizeKeyword,
  parseTrafficBandNumber,
  toTrendSlug,
} from './trendsEngine';
import {
  CURATED_NEPAL_TRENDS,
  CuratedTrendRecord,
  getCuratedDiasporaTrendsFallback,
  getCuratedNepalTrendsFallback,
  getCuratedTrendDetailFallback,
} from './trendsFallback';
import { safeFetchJson } from './apiClient';

export type TrendsDataOrigin = 'backend' | 'open_api' | 'curated';

export interface OpenTrendsFetchResult {
  trends: CuratedTrendRecord[];
  origin: TrendsDataOrigin;
  sources: string[];
}

export interface Rss2JsonItem {
  title?: string;
  pubDate?: string;
  link?: string;
  thumbnail?: string;
  description?: string;
  content?: string;
}

export interface Rss2JsonResponse {
  status?: string;
  items?: Rss2JsonItem[];
}

export interface WikimediaTopResponse {
  items?: Array<{
    project?: string;
    year?: string;
    month?: string;
    day?: string;
    articles?: Array<{
      article: string;
      views: number;
      rank: number;
    }>;
  }>;
}

export interface HackerNewsStoryItem {
  id: number;
  title?: string;
  url?: string;
  score?: number;
  time?: number;
  by?: string;
}

const CACHE_TTL_MS = 10 * 60 * 1000;
const STORAGE_KEY = 'nepalai_open_trends_cache_v1';

let memoryCache: {
  fetchedAt: number;
  trends: CuratedTrendRecord[];
  sources: string[];
} | null = null;
let inFlightOpenFetch: Promise<{ trends: CuratedTrendRecord[]; sources: string[] }> | null = null;

function stripHtmlTags(raw?: string): string {
  if (!raw) return '';
  return raw
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function rankTrafficBand(rankIndex: number): string {
  if (rankIndex === 0) return '50K+ searches';
  if (rankIndex <= 3) return '20K+ searches';
  if (rankIndex <= 7) return '10K+ searches';
  return '5K+ searches';
}

function buildTrendRecord(input: {
  id: string;
  keyword: string;
  country: string;
  trafficBand: string;
  trendScore: number;
  publishedAt: string;
  sourceName: string;
  sourceTitle: string;
  sourceUrl: string;
  snippet?: string;
  imageUrl?: string | null;
  categoryOverride?: string;
}): CuratedTrendRecord {
  const cleanKeyword = input.keyword.trim();
  const slug = toTrendSlug(cleanKeyword);
  const classified = classifyTrendByRules(cleanKeyword, [input.sourceTitle, input.snippet || '']);
  const category = input.categoryOverride || classified.category;
  const analysis = buildFallbackTriScriptVariants(cleanKeyword);
  const trafficFloor = parseTrafficBandNumber(input.trafficBand);
  const newsItem = {
    id: `news_${input.id}`,
    title: input.sourceTitle || cleanKeyword,
    url: input.sourceUrl,
    source: input.sourceName,
    snippet: input.snippet || undefined,
    publishedAt: input.publishedAt,
  };

  const aiWhyTrending =
    input.snippet && input.snippet.length >= 24
      ? input.snippet
      : buildDeterministicWhyTrending(
          cleanKeyword,
          category as any,
          input.trafficBand,
          [newsItem]
        );

  const firstSeen = new Date(
    Math.max(0, new Date(input.publishedAt).getTime() - 3 * 3600_000)
  ).toISOString();

  return {
    id: input.id,
    slug,
    keyword: cleanKeyword,
    keywordNormalized: normalizeKeyword(cleanKeyword),
    country: input.country,
    language: classified.language,
    category,
    audienceSegment: classified.audienceSegment,
    trafficBand: input.trafficBand,
    numericTrafficFloor: trafficFloor,
    trendScore: Math.max(45, Math.min(99, Math.round(input.trendScore))),
    aiWhyTrending,
    citations: [
      {
        title: newsItem.title,
        url: newsItem.url,
        source: newsItem.source,
      },
    ],
    relatedQueries: analysis.relatedQueries,
    triScriptVariants: analysis.variants,
    linkedToolTab: classified.linkedToolTab || null,
    imageUrl: input.imageUrl || null,
    isActive: true,
    firstSeenAt: firstSeen,
    lastSeenAt: input.publishedAt,
    newsItems: [newsItem],
    snapshots: [
      {
        id: `snap_${input.id}_1`,
        capturedAt: firstSeen,
        rankPosition: 4,
        trafficBand: input.trafficBand,
        numericTrafficFloor: Math.max(500, Math.round(trafficFloor * 0.65)),
        velocityDelta: 12,
      },
      {
        id: `snap_${input.id}_2`,
        capturedAt: input.publishedAt,
        rankPosition: 1,
        trafficBand: input.trafficBand,
        numericTrafficFloor: trafficFloor,
        velocityDelta: 24,
      },
    ],
  };
}

/**
 * Pure parser for rss2json Google Trends Nepal RSS bridge response.
 */
export function parseRss2JsonTrendsResponse(
  payload: Rss2JsonResponse | null | undefined,
  country = 'NP'
): CuratedTrendRecord[] {
  if (!payload || payload.status !== 'ok' || !Array.isArray(payload.items)) {
    return [];
  }
  const seen = new Set<string>();
  const results: CuratedTrendRecord[] = [];

  payload.items.forEach((item, idx) => {
    const title = (item.title || '').trim();
    if (!title) return;
    const norm = normalizeKeyword(title);
    if (seen.has(norm)) return;
    seen.add(norm);

    const parsedDate =
      item.pubDate && !Number.isNaN(Date.parse(item.pubDate.replace(' ', 'T') + 'Z'))
        ? new Date(item.pubDate.replace(' ', 'T') + 'Z').toISOString()
        : item.pubDate && !Number.isNaN(Date.parse(item.pubDate))
          ? new Date(item.pubDate).toISOString()
          : new Date().toISOString();

    const snippet = stripHtmlTags(item.description || item.content);
    const band = rankTrafficBand(idx);
    const link = item.link || `https://trends.google.com/trending?geo=${encodeURIComponent(country)}`;

    results.push(
      buildTrendRecord({
        id: `open_gt_${country.toLowerCase()}_${idx}_${toTrendSlug(title).slice(0, 24)}`,
        keyword: title,
        country,
        trafficBand: band,
        trendScore: Math.max(66, 96 - idx * 2),
        publishedAt: parsedDate,
        sourceName: `Google Trends (${country}) Open Feed`,
        sourceTitle: `${title} — Live Search Interest (${country})`,
        sourceUrl: link,
        snippet,
        imageUrl: item.thumbnail || null,
      })
    );
  });

  return results;
}

const WIKI_SKIP_PREFIXES = [
  'Main_Page',
  'मुख्य_पृष्ठ',
  'Special:',
  'विशेष:',
  'Wikipedia:',
  'विकिपिडिया:',
  'File:',
  'चित्र:',
  'Portal:',
  'प्रवेशद्वार:',
  'Category:',
  'श्रेणी:',
  'Help:',
  'मद्दत:',
  'Template:',
  'ढाँचा:',
];

/**
 * Pure parser for Wikimedia REST Top Pageviews API response.
 */
export function parseWikimediaTopArticles(
  payload: WikimediaTopResponse | null | undefined,
  projectLabel = 'Nepali Wikipedia'
): CuratedTrendRecord[] {
  const firstItem = payload?.items?.[0];
  const articles = firstItem?.articles;
  if (!Array.isArray(articles) || articles.length === 0) return [];

  const dateIso =
    firstItem?.year && firstItem?.month && firstItem?.day
      ? new Date(`${firstItem.year}-${firstItem.month}-${firstItem.day}T12:00:00Z`).toISOString()
      : new Date().toISOString();

  const domain = firstItem?.project?.includes('.') ? firstItem.project : 'ne.wikipedia.org';
  const filtered = articles
    .filter((a) => {
      if (!a?.article) return false;
      return !WIKI_SKIP_PREFIXES.some((prefix) => a.article.startsWith(prefix));
    })
    .slice(0, 8);

  return filtered.map((a, idx) => {
    const keyword = decodeURIComponent(a.article).replace(/_/g, ' ').trim();
    const viewsLabel = `${Math.max(100, Math.round(a.views || 0)).toLocaleString('en-US')}+ reads`;
    return buildTrendRecord({
      id: `open_wiki_${idx}_${toTrendSlug(keyword).slice(0, 20)}`,
      keyword,
      country: 'NP',
      trafficBand: viewsLabel,
      trendScore: Math.max(60, 88 - idx * 3),
      publishedAt: dateIso,
      sourceName: `${projectLabel} Open API`,
      sourceTitle: `${keyword} — Top Read Topic on ${projectLabel}`,
      sourceUrl: `https://${domain}/wiki/${encodeURIComponent(a.article)}`,
      snippet: `Ranked #${a.rank || idx + 1} most-read topic on ${projectLabel} (${Math.round(a.views || 0).toLocaleString('en-US')} daily views).`,
    });
  });
}

/**
 * Pure parser for Hacker News Firebase API stories (Technology & AI stream).
 */
export function parseHackerNewsItems(stories: Array<HackerNewsStoryItem | null | undefined>): CuratedTrendRecord[] {
  return stories
    .filter((s): s is HackerNewsStoryItem => Boolean(s && s.id && s.title))
    .slice(0, 5)
    .map((story, idx) => {
      const title = story.title!.trim();
      const score = Math.max(10, story.score || 50);
      const publishedAt = story.time ? new Date(story.time * 1000).toISOString() : new Date().toISOString();
      return buildTrendRecord({
        id: `open_hn_${story.id}`,
        keyword: title,
        country: 'GLOBAL',
        trafficBand: `${score} pts · HN`,
        trendScore: Math.min(92, Math.max(64, Math.round(62 + Math.log10(score) * 11))),
        publishedAt,
        sourceName: 'Hacker News Open API',
        sourceTitle: title,
        sourceUrl: story.url || `https://news.ycombinator.com/item?id=${story.id}`,
        snippet: `Trending developer & AI story on Hacker News (${score} upvotes).`,
        categoryOverride: 'technology-ai',
      });
    });
}

async function fetchWithTimeout<T>(url: string, timeoutMs = 6500): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(url, { signal: controller.signal });
    if (!resp.ok) return null;
    return (await resp.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function getUtcDatePathDaysAgo(daysAgo: number): string {
  const d = new Date(Date.now() - daysAgo * 86_400_000);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}/${m}/${day}`;
}

async function fetchWikimediaNepaliTrends(): Promise<CuratedTrendRecord[]> {
  for (const daysAgo of [2, 3, 4]) {
    const datePath = getUtcDatePathDaysAgo(daysAgo);
    const data = await fetchWithTimeout<WikimediaTopResponse>(
      `https://wikimedia.org/api/rest_v1/metrics/pageviews/top/ne.wikipedia/all-access/${datePath}`
    );
    const parsed = parseWikimediaTopArticles(data, 'Nepali Wikipedia');
    if (parsed.length > 0) return parsed;
  }
  return [];
}

async function fetchGoogleTrendsOpenRssJson(geo = 'NP'): Promise<CuratedTrendRecord[]> {
  const targetRss = encodeURIComponent(`https://trends.google.com/trending/rss?geo=${geo}`);
  const data = await fetchWithTimeout<Rss2JsonResponse>(
    `https://api.rss2json.com/v1/api.json?rss_url=${targetRss}`
  );
  return parseRss2JsonTrendsResponse(data, geo);
}

async function fetchHackerNewsTechTrends(): Promise<CuratedTrendRecord[]> {
  const ids = await fetchWithTimeout<number[]>(
    'https://hacker-news.firebaseio.com/v0/topstories.json',
    5000
  );
  if (!Array.isArray(ids) || ids.length === 0) return [];
  const stories = await Promise.all(
    ids.slice(0, 5).map((id) =>
      fetchWithTimeout<HackerNewsStoryItem>(
        `https://hacker-news.firebaseio.com/v0/item/${id}.json`,
        4500
      )
    )
  );
  return parseHackerNewsItems(stories);
}

function readStoredOpenCache(): { fetchedAt: number; trends: CuratedTrendRecord[]; sources: string[] } | null {
  if (memoryCache && Date.now() - memoryCache.fetchedAt < CACHE_TTL_MS) {
    return memoryCache;
  }
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed.fetchedAt === 'number' &&
      Date.now() - parsed.fetchedAt < CACHE_TTL_MS &&
      Array.isArray(parsed.trends) &&
      parsed.trends.length > 0
    ) {
      memoryCache = parsed;
      return parsed;
    }
  } catch {
    // Ignore storage read errors
  }
  return null;
}

function writeOpenCache(trends: CuratedTrendRecord[], sources: string[]) {
  const payload = { fetchedAt: Date.now(), trends, sources };
  memoryCache = payload;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota errors
    }
  }
}

async function resolveBrowserOpenTrends(forceRefresh = false): Promise<{
  trends: CuratedTrendRecord[];
  sources: string[];
}> {
  if (!forceRefresh) {
    const cached = readStoredOpenCache();
    if (cached) {
      return { trends: cached.trends, sources: cached.sources };
    }
  }

  if (inFlightOpenFetch) {
    return inFlightOpenFetch;
  }

  inFlightOpenFetch = (async () => {
    const [gtRes, wikiRes, hnRes] = await Promise.allSettled([
      fetchGoogleTrendsOpenRssJson('NP'),
      fetchWikimediaNepaliTrends(),
      fetchHackerNewsTechTrends(),
    ]);

    const sources: string[] = [];
    const merged: CuratedTrendRecord[] = [];
    const seenSlugs = new Set<string>();

    const pushUnique = (list: CuratedTrendRecord[], label: string) => {
      if (list.length > 0) sources.push(label);
      for (const item of list) {
        if (!seenSlugs.has(item.slug)) {
          seenSlugs.add(item.slug);
          merged.push(item);
        }
      }
    };

    if (gtRes.status === 'fulfilled') pushUnique(gtRes.value, 'Google Trends NP');
    if (wikiRes.status === 'fulfilled') pushUnique(wikiRes.value, 'Nepali Wikipedia');
    if (hnRes.status === 'fulfilled') pushUnique(hnRes.value, 'Hacker News AI');

    if (merged.length > 0) {
      writeOpenCache(merged, sources);
    }

    inFlightOpenFetch = null;
    return { trends: merged, sources };
  })().catch(() => {
    inFlightOpenFetch = null;
    return { trends: [], sources: [] };
  });

  return inFlightOpenFetch;
}

function filterAndTopUpTrends(
  liveTrends: CuratedTrendRecord[],
  opts: { category?: string; search?: string; limit?: number }
): CuratedTrendRecord[] {
  const cat = (opts.category || 'all').trim();
  const q = (opts.search || '').trim().toLowerCase();
  const limit = opts.limit || 20;

  const combined: CuratedTrendRecord[] = [...liveTrends];
  const seen = new Set(combined.map((t) => t.slug));
  for (const cur of CURATED_NEPAL_TRENDS) {
    if (!seen.has(cur.slug)) {
      seen.add(cur.slug);
      combined.push(cur);
    }
  }

  const filtered = combined.filter((item) => {
    if (cat && cat !== 'all' && item.category !== cat) return false;
    if (q) {
      const hay = `${item.keyword} ${item.aiWhyTrending} ${item.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return filtered.slice(0, limit);
}

/**
 * Unified fetcher for Nepal trends:
 * 1. Tries backend `/api/trends/nepal` when available.
 * 2. On static deployment (HTML fallback) or backend unavailability, fetches live CORS-enabled Open APIs
 *    (Google Trends NP Open RSS-JSON + Nepali Wikipedia Pageviews API + Hacker News AI) and supplements
 *    with curated benchmarks for specific categories.
 */
export async function fetchLiveNepalTrendsWithOpenFallback(opts: {
  category?: string;
  search?: string;
  limit?: number;
  forceRefresh?: boolean;
}): Promise<OpenTrendsFetchResult> {
  const cat = opts.category || 'all';
  const search = opts.search || '';
  const limit = opts.limit || 20;

  if (!opts.forceRefresh) {
    const backendRes = await safeFetchJson<{ success?: boolean; trends?: CuratedTrendRecord[] }>(
      `/api/trends/nepal?category=${encodeURIComponent(cat)}&search=${encodeURIComponent(
        search
      )}&limit=${limit}`
    );

    if (
      backendRes.ok &&
      !backendRes.isHtmlFallback &&
      backendRes.data?.success &&
      Array.isArray(backendRes.data.trends) &&
      backendRes.data.trends.length > 0
    ) {
      return {
        trends: backendRes.data.trends,
        origin: 'backend',
        sources: ['NepalAI Backend RSS'],
      };
    }
  } else {
    // Attempt backend ingestion first if backend exists
    const ingestRes = await safeFetchJson<any>('/api/trends/ingest', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ includeDiaspora: false }),
    });
    if (ingestRes.ok && !ingestRes.isHtmlFallback && ingestRes.data?.success) {
      const refreshed = await safeFetchJson<{ success?: boolean; trends?: CuratedTrendRecord[] }>(
        `/api/trends/nepal?category=${encodeURIComponent(cat)}&search=${encodeURIComponent(
          search
        )}&limit=${limit}`
      );
      if (refreshed.ok && Array.isArray(refreshed.data?.trends) && refreshed.data.trends.length > 0) {
        return {
          trends: refreshed.data.trends,
          origin: 'backend',
          sources: ['NepalAI Backend RSS'],
        };
      }
    }
  }

  const openRes = await resolveBrowserOpenTrends(Boolean(opts.forceRefresh));
  if (openRes.trends.length > 0) {
    return {
      trends: filterAndTopUpTrends(openRes.trends, { category: cat, search, limit }),
      origin: 'open_api',
      sources: openRes.sources,
    };
  }

  return {
    trends: getCuratedNepalTrendsFallback({ category: cat, search, limit }),
    origin: 'curated',
    sources: ['Curated Nepal Benchmarks'],
  };
}

/**
 * Fetches Diaspora trends via backend when present, or live Open API + Diaspora filter on static builds.
 */
export async function fetchLiveDiasporaTrendsWithOpenFallback(opts: {
  country?: string;
  search?: string;
  forceRefresh?: boolean;
}): Promise<{
  trends: CuratedTrendRecord[];
  partners: any[];
  origin: TrendsDataOrigin;
}> {
  const country = opts.country || 'ALL';
  const search = opts.search || '';

  const res = await safeFetchJson<{ success?: boolean; trends?: CuratedTrendRecord[]; partners?: any[] }>(
    `/api/trends/diaspora?country=${encodeURIComponent(country)}&search=${encodeURIComponent(search)}`
  );

  if (
    res.ok &&
    !res.isHtmlFallback &&
    res.data?.success &&
    Array.isArray(res.data.trends) &&
    res.data.trends.length > 0
  ) {
    return {
      trends: res.data.trends,
      partners: Array.isArray(res.data.partners) ? res.data.partners : [],
      origin: 'backend',
    };
  }

  const openRes = await resolveBrowserOpenTrends(Boolean(opts.forceRefresh));
  const relevantLive = openRes.trends.filter((t) =>
    isNepalRelevantForDiaspora(t.keyword, t.newsItems?.map((n) => n.title) || [])
  );
  const curated = getCuratedDiasporaTrendsFallback(country, search);

  const seen = new Set<string>();
  const combined: CuratedTrendRecord[] = [];
  for (const item of [...relevantLive, ...curated]) {
    if (!seen.has(item.slug)) {
      seen.add(item.slug);
      combined.push(item);
    }
  }

  return {
    trends: combined,
    partners: [],
    origin: relevantLive.length > 0 ? 'open_api' : 'curated',
  };
}

/**
 * Resolves full trend detail by slug across backend, cached Open API items, and curated benchmarks.
 */
export async function fetchLiveTrendDetailWithOpenFallback(
  slug: string
): Promise<CuratedTrendRecord> {
  const res = await safeFetchJson<{ trend?: CuratedTrendRecord }>(
    `/api/trends/detail/${encodeURIComponent(slug)}`
  );
  if (res.ok && !res.isHtmlFallback && res.data?.trend) {
    return res.data.trend;
  }

  const cached = readStoredOpenCache();
  const openMatch = cached?.trends.find((t) => t.slug === slug);
  if (openMatch) {
    return {
      ...openMatch,
    };
  }

  return getCuratedTrendDetailFallback(slug) as CuratedTrendRecord;
}
