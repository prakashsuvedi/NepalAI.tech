import { safeFetchJson } from './apiClient';
import { HackerNewsStoryItem, Rss2JsonResponse } from './openTrendsApi';

export type AiNewsCategory =
  | 'all'
  | 'Models & LLMs'
  | 'AI Tools & Agents'
  | 'Nepal AI Ecosystem'
  | 'Research & Open Source';

export interface LiveAiNewsItem {
  id: string;
  headline: string;
  summary: string;
  impactForNepal: string;
  category: Exclude<AiNewsCategory, 'all'>;
  source: string;
  sourceUrl: string;
  publishedAt: string;
  dateLabel: string;
  origin: 'open_api' | 'backend' | 'curated';
  scoreLabel?: string;
}

export interface LiveAiNewsFeedResult {
  items: LiveAiNewsItem[];
  origin: 'open_api' | 'backend' | 'curated';
  sources: string[];
  lastUpdated: string;
}

const CACHE_TTL_MS = 10 * 60 * 1000;
const STORAGE_KEY = 'nepalai_live_ai_news_cache_v1';

let memoryCache: {
  fetchedAt: number;
  items: LiveAiNewsItem[];
  sources: string[];
} | null = null;

let inFlightFetch: Promise<{ items: LiveAiNewsItem[]; sources: string[] }> | null = null;

const AI_KEYWORD_REGEX =
  /\b(ai|artificial intelligence|llm|llms|gpt|chatgpt|claude|anthropic|gemini|openai|deepseek|llama|mistral|qwen|hugging\s?face|agent|agents|agentic|mcp|rag|neural|transformer|diffusion|sora|whisper|ocr|inference|gpu|nvidia|robotics|copilot|devanagari|speech|vision|embedding|fine-tun|open.?weights|benchmark)\b/i;

export const CURATED_NEPAL_AI_NEWS: LiveAiNewsItem[] = [
  {
    id: 'nepal-ai-nrb-2026',
    headline: 'NRB $500 Card & 2% Digital Service Tax Rules for AI Subscriptions',
    summary:
      'Commercial banks track prepaid USD card caps and apply 2% DST on foreign AI SaaS tools, pushing teams to combine free API tiers with local NPR billing.',
    impactForNepal:
      'Use free Gemini Flash, Groq LPU, and Ollama stacks to eliminate USD card limits for prototypes and SME apps.',
    category: 'Nepal AI Ecosystem',
    source: 'NRB & Fintech Desk',
    sourceUrl: 'https://nrb.org.np',
    publishedAt: '2026-11-24T09:00:00Z',
    dateLabel: 'Nov 2026',
    origin: 'curated',
    scoreLabel: 'Policy Brief',
  },
  {
    id: 'nepal-ai-devanagari-speech',
    headline: 'Open-Weight Devanagari OCR & Nepali Voice Pipelines Gain Momentum',
    summary:
      'University labs and local engineers are pairing Whisper checkpoints with lightweight vision transformers to parse scanned Nagarikta, Lalpurja, and handwritten Khata ledgers.',
    impactForNepal:
      'Cuts manual municipality, clinic, and kirana bookkeeping data-entry time by over 75%.',
    category: 'Nepal AI Ecosystem',
    source: 'Kathmandu NLP Watch',
    sourceUrl: 'https://ku.edu.np',
    publishedAt: '2026-11-22T08:00:00Z',
    dateLabel: 'Nov 2026',
    origin: 'curated',
    scoreLabel: 'Open Weights',
  },
  {
    id: 'nepal-ai-fonepay-shield',
    headline: 'Real-Time AI Anomaly Detection Expands Across Instant QR & Wallet Rails',
    summary:
      'Payment processors deploy low-latency edge scoring models to flag suspicious QR swaps and synthetic KYC uploads across merchant networks.',
    impactForNepal:
      'Strengthens trust for eSewa, Khalti, and FonePay merchants handling high daily micro-transactions.',
    category: 'Nepal AI Ecosystem',
    source: 'Fintech Nepal',
    sourceUrl: 'https://fonepay.com',
    publishedAt: '2026-11-18T10:00:00Z',
    dateLabel: 'Nov 2026',
    origin: 'curated',
    scoreLabel: 'Production',
  },
  {
    id: 'nepal-ai-it-export',
    headline: 'Nepali Remote AI Builders Leverage Section 95Ka 5% Final TDS Framework',
    summary:
      'Freelancers and software exporters shipping AI automation and RAG agents abroad benefit from 5% withholding clarity on inward USD remittance.',
    impactForNepal:
      'Global AI demand creates high-margin export revenue from Kathmandu, Pokhara, and Biratnagar.',
    category: 'Nepal AI Ecosystem',
    source: 'IRD & Export Guide',
    sourceUrl: 'https://ird.gov.np',
    publishedAt: '2026-11-14T10:00:00Z',
    dateLabel: 'Nov 2026',
    origin: 'curated',
    scoreLabel: 'Tax Clarity',
  },
];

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

function normalizeHeadline(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\u0900-\u097f]+/g, ' ')
    .trim();
}

function formatDateLabel(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Recent';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function isAiRelatedTitle(text: string): boolean {
  return AI_KEYWORD_REGEX.test(text);
}

export function classifyAiNewsCategory(
  headline: string,
  summary = ''
): Exclude<AiNewsCategory, 'all'> {
  const text = `${headline} ${summary}`.toLowerCase();
  if (/(nepal|kathmandu|pokhara|devanagari|nepali|nrb|fonepay|esewa|khalti|mocit)/.test(text)) {
    return 'Nepal AI Ecosystem';
  }
  if (/(arxiv|paper|research|benchmark|open.?source|open.?weights|dataset|llama|qwen|hugging\s?face|whisper|fine-tun)/.test(text)) {
    return 'Research & Open Source';
  }
  if (/(agent|workflow|coding|cursor|copilot|mcp|automation|tool|app|plugin|browser|sdk|api)/.test(text)) {
    return 'AI Tools & Agents';
  }
  return 'Models & LLMs';
}

function inferNepalImpact(category: Exclude<AiNewsCategory, 'all'>, headline: string): string {
  const lower = headline.toLowerCase();
  if (/(open|free|local|ollama|llama|qwen|hugging|whisper|ocr)/.test(lower)) {
    return 'Can be tested or self-hosted in Nepal without USD credit card billing barriers.';
  }
  if (category === 'AI Tools & Agents') {
    return 'Directly applicable for Nepali agencies, SaaS exporters, and WhatsApp business workflows.';
  }
  if (category === 'Research & Open Source') {
    return 'Open weights and benchmarks accelerate local Nepali & Devanagari domain adaptation.';
  }
  return 'Signals the latest capability shift for AI builders, students, and product teams in Nepal.';
}

export function parseHackerNewsAiStories(
  stories: Array<HackerNewsStoryItem | null | undefined>
): LiveAiNewsItem[] {
  const seen = new Set<string>();
  const results: LiveAiNewsItem[] = [];

  for (const story of stories) {
    if (!story || !story.id || !story.title) continue;
    const title = story.title.trim();
    if (!isAiRelatedTitle(title)) continue;

    const norm = normalizeHeadline(title);
    if (seen.has(norm)) continue;
    seen.add(norm);

    const publishedAt = story.time
      ? new Date(story.time * 1000).toISOString()
      : new Date().toISOString();
    const category = classifyAiNewsCategory(title);
    const score = Math.max(10, story.score || 40);

    results.push({
      id: `hn_ai_${story.id}`,
      headline: title,
      summary: `Trending AI & engineering discussion on Hacker News (${score} points). Click to read the original technical release or thread.`,
      impactForNepal: inferNepalImpact(category, title),
      category,
      source: 'Hacker News AI Wire',
      sourceUrl: story.url || `https://news.ycombinator.com/item?id=${story.id}`,
      publishedAt,
      dateLabel: formatDateLabel(publishedAt),
      origin: 'open_api',
      scoreLabel: `${score} pts`,
    });
  }

  return results;
}

export function parseAiRss2JsonFeed(
  payload: Rss2JsonResponse | null | undefined,
  sourceLabel = 'AI News Wire'
): LiveAiNewsItem[] {
  if (!payload || payload.status !== 'ok' || !Array.isArray(payload.items)) {
    return [];
  }

  const seen = new Set<string>();
  const results: LiveAiNewsItem[] = [];

  payload.items.slice(0, 12).forEach((item, idx) => {
    const title = stripHtmlTags(item.title);
    if (!title) return;
    const norm = normalizeHeadline(title);
    if (seen.has(norm)) return;
    seen.add(norm);

    const rawDesc = stripHtmlTags(item.description || item.content);
    const summary =
      rawDesc.length > 190
        ? `${rawDesc.slice(0, 187).trim()}...`
        : rawDesc || 'Latest update from global AI research and product launches.';

    const rawDate = item.pubDate || '';
    const parsedIso =
      rawDate && !Number.isNaN(Date.parse(rawDate.replace(' ', 'T') + 'Z'))
        ? new Date(rawDate.replace(' ', 'T') + 'Z').toISOString()
        : rawDate && !Number.isNaN(Date.parse(rawDate))
          ? new Date(rawDate).toISOString()
          : new Date().toISOString();

    const category = classifyAiNewsCategory(title, summary);

    results.push({
      id: `rss_ai_${idx}_${norm.slice(0, 18).replace(/\s+/g, '_')}`,
      headline: title,
      summary,
      impactForNepal: inferNepalImpact(category, title),
      category,
      source: sourceLabel,
      sourceUrl: item.link || 'https://huggingface.co/blog',
      publishedAt: parsedIso,
      dateLabel: formatDateLabel(parsedIso),
      origin: 'open_api',
    });
  });

  return results;
}

async function fetchWithTimeout<T>(url: string, timeoutMs = 6000): Promise<T | null> {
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

async function fetchLiveHackerNewsAi(): Promise<LiveAiNewsItem[]> {
  const ids = await fetchWithTimeout<number[]>(
    'https://hacker-news.firebaseio.com/v0/topstories.json',
    5500
  );
  if (!Array.isArray(ids) || ids.length === 0) return [];

  const stories = await Promise.all(
    ids.slice(0, 36).map((id) =>
      fetchWithTimeout<HackerNewsStoryItem>(
        `https://hacker-news.firebaseio.com/v0/item/${id}.json`,
        4500
      )
    )
  );
  return parseHackerNewsAiStories(stories).slice(0, 10);
}

async function fetchRssFeedViaBridge(rssUrl: string, label: string): Promise<LiveAiNewsItem[]> {
  const encoded = encodeURIComponent(rssUrl);
  const data = await fetchWithTimeout<Rss2JsonResponse>(
    `https://api.rss2json.com/v1/api.json?rss_url=${encoded}`,
    6500
  );
  return parseAiRss2JsonFeed(data, label).slice(0, 6);
}

function readCache(): { fetchedAt: number; items: LiveAiNewsItem[]; sources: string[] } | null {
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
      Array.isArray(parsed.items) &&
      parsed.items.length > 0
    ) {
      memoryCache = parsed;
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

function writeCache(items: LiveAiNewsItem[], sources: string[]) {
  const payload = { fetchedAt: Date.now(), items, sources };
  memoryCache = payload;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore quota errors
    }
  }
}

async function resolveBrowserOpenAiNews(forceRefresh = false): Promise<{
  items: LiveAiNewsItem[];
  sources: string[];
}> {
  if (!forceRefresh) {
    const cached = readCache();
    if (cached) return { items: cached.items, sources: cached.sources };
  }

  if (inFlightFetch) return inFlightFetch;

  inFlightFetch = (async () => {
    const [hnRes, hfRes, mitRes] = await Promise.allSettled([
      fetchLiveHackerNewsAi(),
      fetchRssFeedViaBridge('https://huggingface.co/blog/feed.xml', 'Hugging Face Blog'),
      fetchRssFeedViaBridge(
        'https://www.technologyreview.com/topic/artificial-intelligence/feed',
        'MIT Tech Review AI'
      ),
    ]);

    const merged: LiveAiNewsItem[] = [];
    const seen = new Set<string>();
    const sources: string[] = [];

    const pushUnique = (list: LiveAiNewsItem[], sourceLabel: string) => {
      if (list.length > 0) sources.push(sourceLabel);
      for (const item of list) {
        const key = normalizeHeadline(item.headline);
        if (!seen.has(key)) {
          seen.add(key);
          merged.push(item);
        }
      }
    };

    if (hfRes.status === 'fulfilled') pushUnique(hfRes.value, 'Hugging Face');
    if (hnRes.status === 'fulfilled') pushUnique(hnRes.value, 'Hacker News AI');
    if (mitRes.status === 'fulfilled') pushUnique(mitRes.value, 'MIT Tech Review');

    if (merged.length > 0) {
      writeCache(merged, sources);
    }

    inFlightFetch = null;
    return { items: merged, sources };
  })().catch(() => {
    inFlightFetch = null;
    return { items: [], sources: [] };
  });

  return inFlightFetch;
}

export function mergeAndFilterAiNews(
  liveItems: LiveAiNewsItem[],
  backendItems: LiveAiNewsItem[],
  opts: { category?: string; search?: string; limit?: number }
): LiveAiNewsItem[] {
  const cat = (opts.category || 'all').trim();
  const q = (opts.search || '').trim().toLowerCase();
  const limit = opts.limit || 16;

  // Interleave live open API items with Nepal ecosystem items so both appear near top
  const combined: LiveAiNewsItem[] = [];
  const seen = new Set<string>();

  const nepalPool = [...backendItems, ...CURATED_NEPAL_AI_NEWS];
  const maxLen = Math.max(liveItems.length, nepalPool.length);

  for (let i = 0; i < maxLen; i++) {
    if (i < liveItems.length) {
      const item = liveItems[i];
      const norm = normalizeHeadline(item.headline);
      if (!seen.has(norm)) {
        seen.add(norm);
        combined.push(item);
      }
    }
    if (i < nepalPool.length && i % 2 === 0) {
      const nItem = nepalPool[i];
      const norm = normalizeHeadline(nItem.headline);
      if (!seen.has(norm)) {
        seen.add(norm);
        combined.push(nItem);
      }
    }
  }

  for (const nItem of nepalPool) {
    const norm = normalizeHeadline(nItem.headline);
    if (!seen.has(norm)) {
      seen.add(norm);
      combined.push(nItem);
    }
  }

  return combined
    .filter((item) => {
      if (cat && cat !== 'all') {
        const matchCat =
          item.category.toLowerCase() === cat.toLowerCase() ||
          item.category.toLowerCase().includes(cat.toLowerCase());
        if (!matchCat) return false;
      }
      if (q) {
        const hay = `${item.headline} ${item.summary} ${item.impactForNepal} ${item.source} ${item.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .slice(0, limit);
}

export async function fetchLiveAiNewsFeed(opts: {
  category?: string;
  search?: string;
  limit?: number;
  forceRefresh?: boolean;
} = {}): Promise<LiveAiNewsFeedResult> {
  const [backendResult, openResult] = await Promise.allSettled([
    safeFetchJson<{ news?: any[] }>('/api/nepal-ai-news'),
    resolveBrowserOpenAiNews(Boolean(opts.forceRefresh)),
  ]);

  const backendItems: LiveAiNewsItem[] = [];
  if (
    backendResult.status === 'fulfilled' &&
    backendResult.value.ok &&
    !backendResult.value.isHtmlFallback &&
    Array.isArray(backendResult.value.data?.news)
  ) {
    for (const raw of backendResult.value.data.news) {
      if (!raw?.headline) continue;
      backendItems.push({
        id: String(raw.id || `backend_${backendItems.length}`),
        headline: String(raw.headline),
        summary: String(raw.summary || ''),
        impactForNepal: String(raw.impactForNepal || raw.impact || ''),
        category: 'Nepal AI Ecosystem',
        source: String(raw.source || 'NepalAI Wire'),
        sourceUrl: String(raw.sourceUrl || 'https://nepalai.tech'),
        publishedAt: new Date().toISOString(),
        dateLabel: String(raw.date || 'Recent'),
        origin: 'backend',
        scoreLabel: raw.verifiedTag ? String(raw.verifiedTag) : undefined,
      });
    }
  }

  const openItems = openResult.status === 'fulfilled' ? openResult.value.items : [];
  const openSources = openResult.status === 'fulfilled' ? openResult.value.sources : [];

  const filtered = mergeAndFilterAiNews(openItems, backendItems, {
    category: opts.category,
    search: opts.search,
    limit: opts.limit,
  });

  const origin: LiveAiNewsFeedResult['origin'] =
    openItems.length > 0 ? 'open_api' : backendItems.length > 0 ? 'backend' : 'curated';

  const sources =
    openSources.length > 0
      ? [...openSources, 'Nepal AI Wire']
      : backendItems.length > 0
        ? ['NepalAI Backend']
        : ['Curated AI Digest'];

  return {
    items: filtered,
    origin,
    sources,
    lastUpdated: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
  };
}
