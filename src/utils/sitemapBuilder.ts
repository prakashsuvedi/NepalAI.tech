import { PAGE_SEO_REGISTRY } from './pageSeo';
import { TOOL_SEO_REGISTRY } from './toolSeo';
import { TREND_CATEGORIES } from './trendsEngine';
import { SEO_PILLAR_GUIDES } from '../data/seoPillarGuides';
import { TRUST_PAGE_SEO_LIST } from './trustSeo';

export interface SitemapTrendEntry {
  slug: string;
  lastSeenAt?: string | Date | null;
  isActive?: boolean;
  title?: string | null;
}

export interface BuildSitemapOptions {
  origin: string;
  nowIso?: string;
  dynamicTrends?: SitemapTrendEntry[];
}

export function escapeXml(raw: string): string {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildHreflangBlock(loc: string): string {
  const sep = loc.includes('?') ? '&' : '?';
  const neHref = escapeXml(`${loc}${sep}lang=ne`);
  const enHref = escapeXml(`${loc}${sep}lang=en`);
  const defaultHref = escapeXml(loc);
  return (
    `\n    <xhtml:link rel="alternate" hreflang="ne" href="${neHref}"/>` +
    `\n    <xhtml:link rel="alternate" hreflang="en" href="${enHref}"/>` +
    `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${defaultHref}"/>`
  );
}

function buildImageBlock(imageUrl: string, title: string, caption?: string): string {
  const safeLoc = escapeXml(imageUrl);
  const safeTitle = escapeXml(title);
  const captionXml = caption ? `\n      <image:caption>${escapeXml(caption)}</image:caption>` : '';
  return (
    `\n    <image:image>` +
    `\n      <image:loc>${safeLoc}</image:loc>` +
    `\n      <image:title>${safeTitle}</image:title>` +
    captionXml +
    `\n    </image:image>`
  );
}

export const TREND_STATIC_SITEMAP_ROUTES: Array<{
  path: string;
  changefreq: string;
  priority: string;
  title: string;
}> = [
  {
    path: '/trending/nepal',
    changefreq: 'hourly',
    priority: '0.98',
    title: 'Real-Time Nepal Trends & Search Signals',
  },
  {
    path: '/trending/diaspora',
    changefreq: 'hourly',
    priority: '0.94',
    title: 'Global Nepali Diaspora Trending Topics',
  },
  {
    path: '/trending/seasonal',
    changefreq: 'daily',
    priority: '0.93',
    title: 'Nepal Seasonal Search & Demand Intelligence',
  },
  {
    path: '/trending/api',
    changefreq: 'weekly',
    priority: '0.88',
    title: 'NepalAI Trends API Documentation',
  },
  {
    path: '/keywords/nepal',
    changefreq: 'daily',
    priority: '0.95',
    title: 'Nepal Bilingual Keyword Explorer',
  },
  {
    path: '/keywords/nepal/business',
    changefreq: 'weekly',
    priority: '0.92',
    title: 'Nepal Business Keyword Packs & Demand Trends',
  },
];

const FEATURED_PAGE_IMAGES = new Set([
  '/',
  '/learn',
  '/daily-tools',
  '/command-center',
  '/directory',
  '/consulting',
]);

export function buildSitemapXml(options: BuildSitemapOptions): string {
  const cleanOrigin = (options.origin || 'https://nepalai.tech').replace(/\/+$/, '');
  const nowIso = options.nowIso || new Date().toISOString();
  const ogBannerUrl = `${cleanOrigin}/assets/nepal-ai-og-banner.jpg`;
  const appIconUrl = `${cleanOrigin}/pwa-512x512.png`;

  const entries: string[] = [];

  // 1. Primary Crawl-Optimized Portal Pages with bilingual hreflang & image metadata
  for (const page of PAGE_SEO_REGISTRY) {
    const loc = page.path === '/' ? `${cleanOrigin}/` : `${cleanOrigin}${page.path}`;
    const langLinks = buildHreflangBlock(loc);
    const imageBlock = FEATURED_PAGE_IMAGES.has(page.path)
      ? buildImageBlock(
          page.path === '/learn' ? appIconUrl : ogBannerUrl,
          page.titleEn,
          page.descriptionEn
        )
      : '';

    entries.push(
      `<url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${escapeXml(nowIso)}</lastmod>\n    <changefreq>${escapeXml(page.changefreq)}</changefreq>\n    <priority>${escapeXml(page.priority)}</priority>${langLinks}${imageBlock}\n  </url>`
    );
  }

  // 2. All 14 Individual Utility Tool Pages with bilingual hreflang & image metadata
  for (const tool of TOOL_SEO_REGISTRY) {
    const loc = `${cleanOrigin}/tools/${tool.slug}`;
    const langLinks = buildHreflangBlock(loc);
    const imageBlock = buildImageBlock(ogBannerUrl, tool.ogTitle, tool.ogDescription);

    entries.push(
      `<url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${escapeXml(nowIso)}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.94</priority>${langLinks}${imageBlock}\n  </url>`
    );
  }

  // 3. Nepal Trends, Seasonal & Keyword Explorer Routes
  for (const tr of TREND_STATIC_SITEMAP_ROUTES) {
    const loc = `${cleanOrigin}${tr.path}`;
    const langLinks = buildHreflangBlock(loc);
    const imageBlock =
      tr.path === '/trending/nepal' || tr.path === '/keywords/nepal'
        ? buildImageBlock(ogBannerUrl, `NepalAI.tech – ${tr.title}`)
        : '';

    entries.push(
      `<url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${escapeXml(nowIso)}</lastmod>\n    <changefreq>${escapeXml(tr.changefreq)}</changefreq>\n    <priority>${escapeXml(tr.priority)}</priority>${langLinks}${imageBlock}\n  </url>`
    );
  }

  for (const cat of TREND_CATEGORIES) {
    const loc = `${cleanOrigin}/trending/nepal/${cat.slug}`;
    const langLinks = buildHreflangBlock(loc);
    entries.push(
      `<url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${escapeXml(nowIso)}</lastmod>\n    <changefreq>hourly</changefreq>\n    <priority>0.90</priority>${langLinks}\n  </url>`
    );
  }

  // 4. Dynamic Trend Detail Pages from Database
  if (Array.isArray(options.dynamicTrends)) {
    const seen = new Set<string>();
    for (const trend of options.dynamicTrends) {
      if (!trend?.slug) continue;
      const safeSlug = encodeURIComponent(trend.slug);
      if (seen.has(safeSlug)) continue;
      seen.add(safeSlug);

      const loc = `${cleanOrigin}/trending/nepal/${safeSlug}`;
      let lastMod = nowIso;
      if (trend.lastSeenAt) {
        const parsed = new Date(trend.lastSeenAt);
        if (!Number.isNaN(parsed.getTime())) {
          lastMod = parsed.toISOString();
        }
      }
      const changefreq = trend.isActive ? 'hourly' : 'daily';
      const priority = trend.isActive ? '0.92' : '0.80';
      const langLinks = buildHreflangBlock(loc);

      entries.push(
        `<url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${escapeXml(lastMod)}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>${langLinks}\n  </url>`
      );
    }
  }

  // 5. Long-Form Bilingual AI Pillar Guides (Topical Authority Cluster)
  entries.push(
    `<url>\n    <loc>${escapeXml(`${cleanOrigin}/guides`)}</loc>\n    <lastmod>${escapeXml(nowIso)}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.96</priority>${buildHreflangBlock(`${cleanOrigin}/guides`)}\n  </url>`
  );
  for (const guide of SEO_PILLAR_GUIDES) {
    const loc = `${cleanOrigin}/guides/${guide.slug}`;
    entries.push(
      `<url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${escapeXml(`${guide.updatedDate}T00:00:00Z`)}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.95</priority>${buildHreflangBlock(loc)}${buildImageBlock(ogBannerUrl, guide.titleEn, guide.descriptionEn)}\n  </url>`
    );
  }

  // 6. Trust, About, Editorial Policy, Disclaimer, Privacy & Contact Pages
  for (const tp of TRUST_PAGE_SEO_LIST) {
    const loc = `${cleanOrigin}${tp.path}`;
    entries.push(
      `<url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${escapeXml(nowIso)}</lastmod>\n    <changefreq>${tp.changefreq}</changefreq>\n    <priority>${tp.priority}</priority>${buildHreflangBlock(loc)}\n  </url>`
    );
  }

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n` +
    `        xmlns:xhtml="http://www.w3.org/1999/xhtml"\n` +
    `        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n  ` +
    entries.join('\n  ') +
    `\n</urlset>\n`
  );
}

export function collectCanonicalUrls(origin: string, dynamicTrends: SitemapTrendEntry[] = []): string[] {
  const cleanOrigin = (origin || 'https://nepalai.tech').replace(/\/+$/, '');
  const urls: string[] = [];
  for (const page of PAGE_SEO_REGISTRY) {
    urls.push(page.path === '/' ? `${cleanOrigin}/` : `${cleanOrigin}${page.path}`);
  }
  for (const tool of TOOL_SEO_REGISTRY) {
    urls.push(`${cleanOrigin}/tools/${tool.slug}`);
  }
  for (const tr of TREND_STATIC_SITEMAP_ROUTES) {
    urls.push(`${cleanOrigin}${tr.path}`);
  }
  for (const cat of TREND_CATEGORIES) {
    urls.push(`${cleanOrigin}/trending/nepal/${cat.slug}`);
  }
  urls.push(`${cleanOrigin}/guides`);
  for (const guide of SEO_PILLAR_GUIDES) {
    urls.push(`${cleanOrigin}/guides/${guide.slug}`);
  }
  for (const tp of TRUST_PAGE_SEO_LIST) {
    urls.push(`${cleanOrigin}${tp.path}`);
  }
  for (const trend of dynamicTrends) {
    if (!trend?.slug) continue;
    urls.push(`${cleanOrigin}/trending/nepal/${encodeURIComponent(trend.slug)}`);
  }
  return Array.from(new Set(urls));
}
