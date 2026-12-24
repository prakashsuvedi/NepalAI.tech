import { PAGE_SEO_REGISTRY } from './pageSeo';
import { TOOL_SEO_REGISTRY } from './toolSeo';
import { escapeXml, SitemapTrendEntry } from './sitemapBuilder';
import { SEO_PILLAR_GUIDES } from '../data/seoPillarGuides';

export interface BuildRssOptions {
  origin: string;
  now?: Date;
  dynamicTrends?: SitemapTrendEntry[];
}

export function buildRssFeedXml(options: BuildRssOptions): string {
  const cleanOrigin = (options.origin || 'https://nepalai.tech').replace(/\/+$/, '');
  const now = options.now || new Date();
  const buildDate = now.toUTCString();

  const items: string[] = [];

  for (const guide of SEO_PILLAR_GUIDES) {
    const url = `${cleanOrigin}/guides/${guide.slug}`;
    const pubDate = new Date(`${guide.updatedDate}T00:00:00Z`).toUTCString();
    items.push(
      `    <item>\n` +
        `      <title>${escapeXml(guide.titleEn)}</title>\n` +
        `      <link>${escapeXml(url)}</link>\n` +
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>\n` +
        `      <description>${escapeXml(`${guide.descriptionEn} ${guide.descriptionNe}`)}</description>\n` +
        `      <category>${escapeXml(guide.category)}</category>\n` +
        `      <pubDate>${escapeXml(pubDate)}</pubDate>\n` +
        `    </item>`
    );
  }

  for (const page of PAGE_SEO_REGISTRY) {
    const url = page.path === '/' ? `${cleanOrigin}/` : `${cleanOrigin}${page.path}`;
    items.push(
      `    <item>\n` +
        `      <title>${escapeXml(page.titleEn)}</title>\n` +
        `      <link>${escapeXml(url)}</link>\n` +
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>\n` +
        `      <description>${escapeXml(`${page.descriptionEn} ${page.descriptionNe}`)}</description>\n` +
        `      <category>AI Portal</category>\n` +
        `      <pubDate>${escapeXml(buildDate)}</pubDate>\n` +
        `    </item>`
    );
  }

  for (const tool of TOOL_SEO_REGISTRY) {
    const url = `${cleanOrigin}/tools/${tool.slug}`;
    items.push(
      `    <item>\n` +
        `      <title>${escapeXml(tool.ogTitle)}</title>\n` +
        `      <link>${escapeXml(url)}</link>\n` +
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>\n` +
        `      <description>${escapeXml(tool.ogDescription)}</description>\n` +
        `      <category>${escapeXml(tool.applicationCategory)}</category>\n` +
        `      <pubDate>${escapeXml(buildDate)}</pubDate>\n` +
        `    </item>`
    );
  }

  for (const trend of (options.dynamicTrends || []).slice(0, 40)) {
    if (!trend?.slug) continue;
    const url = `${cleanOrigin}/trending/nepal/${encodeURIComponent(trend.slug)}`;
    const pubDate =
      trend.lastSeenAt && !Number.isNaN(new Date(trend.lastSeenAt).getTime())
        ? new Date(trend.lastSeenAt).toUTCString()
        : buildDate;
    const label = trend.title || trend.slug.replace(/-/g, ' ');
    items.push(
      `    <item>\n` +
        `      <title>${escapeXml(label)} – Nepal Trends</title>\n` +
        `      <link>${escapeXml(url)}</link>\n` +
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>\n` +
        `      <description>${escapeXml(`Live Nepal search signal and AI-verified analysis for ${label}.`)}</description>\n` +
        `      <category>Nepal Trends</category>\n` +
        `      <pubDate>${escapeXml(pubDate)}</pubDate>\n` +
        `    </item>`
    );
  }

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n` +
    `  <channel>\n` +
    `    <title>NepalAI.tech – Sovereign AI Academy, Tools &amp; Nepal Trends</title>\n` +
    `    <link>${escapeXml(cleanOrigin)}/</link>\n` +
    `    <description>Bilingual (Nepali &amp; English) AI learning academy, 15 free daily Nepal utilities, verified AI tools directory, and live Nepal search trends.</description>\n` +
    `    <language>ne-NP</language>\n` +
    `    <lastBuildDate>${escapeXml(buildDate)}</lastBuildDate>\n` +
    `    <atom:link href="${escapeXml(cleanOrigin)}/feed.xml" rel="self" type="application/rss+xml"/>\n` +
    `    <image>\n` +
    `      <url>${escapeXml(cleanOrigin)}/pwa-512x512.png</url>\n` +
    `      <title>NepalAI.tech</title>\n` +
    `      <link>${escapeXml(cleanOrigin)}/</link>\n` +
    `    </image>\n` +
    items.join('\n') +
    `\n  </channel>\n` +
    `</rss>\n`
  );
}
