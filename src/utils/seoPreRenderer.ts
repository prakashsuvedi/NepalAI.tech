/**
 * seoPreRenderer.ts
 *
 * Generates clean, truthful, accessible semantic HTML injected inside <div id="root">
 * during SSR responses so search engines and JS-less AI answer engines
 * (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Applebot, DuckDuckBot)
 * can read real headings, answer-first summaries, feature lists, FAQs, and
 * crawlable internal links directly from the initial HTML response.
 *
 * React's createRoot().render() cleanly replaces this shell once loaded in browsers.
 */

import { PAGE_SEO_REGISTRY, PageSeoConfig } from './pageSeo';
import { TOOL_SEO_REGISTRY, ToolSeoMetadata } from './toolSeo';
import type { TrendsSeoMeta } from './trendsSeo';
import { escapeXml } from './sitemapBuilder';
import { SEO_PILLAR_GUIDES } from '../data/seoPillarGuides';
import { TRUST_PAGE_SEO_LIST } from './trustSeo';

const esc = escapeXml;

function buildPortalNav(origin: string): string {
  const base = origin.replace(/\/+$/, '');
  const links = PAGE_SEO_REGISTRY.map(
    (p) =>
      `<li><a href="${esc(p.path === '/' ? `${base}/` : `${base}${p.path}`)}">${esc(p.titleEn)} (${esc(p.titleNe)})</a></li>`
  ).join('\n');
  const toolLinks = TOOL_SEO_REGISTRY.map(
    (t) => `<li><a href="${esc(`${base}/tools/${t.slug}`)}">${esc(t.name)}</a></li>`
  ).join('\n');
  const guideLinks = SEO_PILLAR_GUIDES.map(
    (g) => `<li><a href="${esc(`${base}/guides/${g.slug}`)}">${esc(g.titleEn)}</a></li>`
  ).join('\n');
  const trustLinks = TRUST_PAGE_SEO_LIST.map(
    (t) => `<li><a href="${esc(`${base}${t.path}`)}">${esc(t.title)}</a></li>`
  ).join('\n');
  return (
    `<nav aria-label="NepalAI portals, guides, and tools">` +
    `<h2>Explore NepalAI.tech Portals</h2><ul>${links}</ul>` +
    `<h2>Free LLM, AI Chat &amp; Learning Guides</h2><ul><li><a href="${esc(`${base}/guides`)}">All AI Guides</a></li>${guideLinks}</ul>` +
    `<h2>15 Free Nepal Daily AI Utilities</h2><ul>${toolLinks}</ul>` +
    `<h2>About, Editorial Policy &amp; Legal</h2><ul>${trustLinks}</ul>` +
    `</nav>`
  );
}

export function buildHomeSemanticBody(origin: string): string {
  const base = origin.replace(/\/+$/, '');
  return (
    `<div id="nepalai-ssr-shell">` +
    `<header>` +
    `<h1>nepalai.tech – Sovereign AI Hub, Free AI Academy &amp; Daily Utilities for Nepal</h1>` +
    `<p>Learn AI in Nepali and English across 9 progressive levels with offline study packs and studio audio. Use 15 free daily Nepal utilities including Nepali Date Converter (BS to AD) &amp; Tax Calendar, EV Road Tax, NEPSE Broker Commission &amp; CGT, IRD Income Tax FY 2081/82, Section 95Ka IT Export 5% TDS, NRB Forex &amp; $500 Dollar Card Calculator, Gold &amp; Silver Bullion Tax, Devanagari OCR, Roman Nepali Letter Studio, Udharo Khata Scanner, Contract Risk Scanner, Lab Report Translator, and Sarkari Counter Navigator.</p>` +
    `</header>` +
    `<main>` +
    `<section><h2>Frequently Asked Questions</h2>` +
    `<article><h3>How can I learn AI in Nepali for free?</h3><p>Visit <a href="${esc(`${base}/learn`)}">${esc(`${base}/learn`)}</a> for NepalAI's free bilingual 9-level AI Academy covering LLM basics, tokens, prompt engineering, AI agents, automation, OpenRouter free models, local Ollama setup, interactive quizzes, and offline study packs.</p></article>` +
    `<article><h3>How do I calculate Nepal EV road tax, NEPSE CGT, or IT export 5% TDS?</h3><p>Open the free daily utilities suite at <a href="${esc(`${base}/daily-tools`)}">${esc(`${base}/daily-tools`)}</a> with live NPR/USD currency switching, NRB exchange rates, Finance Act 2081/82 brackets, and instant printable PDF reports.</p></article>` +
    `<article><h3>Which AI tools work in Nepal without an international Dollar Card?</h3><p>Explore our verified directory of 45+ free-tier, eSewa/Khalti-friendly, and NRB Dollar Card compatible AI tools at <a href="${esc(`${base}/directory`)}">${esc(`${base}/directory`)}</a> and <a href="${esc(`${base}/free-ai`)}">${esc(`${base}/free-ai`)}</a>.</p></article>` +
    `</section>` +
    buildPortalNav(base) +
    `</main>` +
    `<footer><p>Engineered by ScamSpike Solutions Pvt. Ltd. · Founder: Prakash Suvedi · Kathmandu, Nepal · <a href="${esc(`${base}/llms.txt`)}">llms.txt</a> · <a href="${esc(`${base}/feed.xml`)}">RSS Feed</a> · <a href="${esc(`${base}/sitemap.xml`)}">Sitemap</a></p></footer>` +
    `</div>`
  );
}

export function buildPageSemanticBody(page: PageSeoConfig, origin: string): string {
  const base = origin.replace(/\/+$/, '');
  const url = page.path === '/' ? `${base}/` : `${base}${page.path}`;
  return (
    `<div id="nepalai-ssr-shell">` +
    `<header>` +
    `<h1>${esc(page.titleEn)}</h1>` +
    `<p>${esc(page.titleNe)}</p>` +
    `<p>${esc(page.descriptionEn)}</p>` +
    `<p>${esc(page.descriptionNe)}</p>` +
    `<p><a href="${esc(url)}">Canonical URL: ${esc(url)}</a></p>` +
    `</header>` +
    `<main>${buildPortalNav(base)}</main>` +
    `</div>`
  );
}

const TOOL_GUIDE_FALLBACK_SLUG: Record<string, string> = {
  'income-tax': 'nepal-income-tax-slabs-salary-guide',
  'it-export': 'nepal-it-export-section-95ka-tds-guide',
  nepse: 'nepse-broker-commission-cgt-guide',
  'ev-tax': 'nepal-ev-road-tax-charging-cost-guide',
  'nepali-date': 'nepali-date-bs-ad-tax-calendar-guide',
  forex: 'free-ai-chat-nepal-guide',
  'ward-letter': 'prompt-engineering-playbook',
  'nepali-ocr': 'what-is-llm-how-ai-works',
};

export function findPairedGuideForTool(toolSlug: string) {
  const direct = SEO_PILLAR_GUIDES.find((g) => g.primaryTool?.slug === toolSlug);
  if (direct) return direct;
  const fallbackSlug = TOOL_GUIDE_FALLBACK_SLUG[toolSlug] || 'ai-for-nepal-business-tax-life';
  return (
    SEO_PILLAR_GUIDES.find((g) => g.slug === fallbackSlug) ||
    SEO_PILLAR_GUIDES[SEO_PILLAR_GUIDES.length - 1]
  );
}

export function buildToolSemanticBody(tool: ToolSeoMetadata, origin: string): string {
  const base = origin.replace(/\/+$/, '');
  const features = tool.featureList.map((f) => `<li>${esc(f)}</li>`).join('');
  const pairedGuide = findPairedGuideForTool(tool.slug);
  const guideHtml = pairedGuide
    ? `<section><h2>In-Depth Bilingual Guide &amp; Methodology</h2><p>${esc(pairedGuide.summaryEn)}</p><p><a href="${esc(`${base}/guides/${pairedGuide.slug}`)}">Read the complete guide: ${esc(pairedGuide.titleEn)}</a></p></section>`
    : '';
  return (
    `<div id="nepalai-ssr-shell">` +
    `<header>` +
    `<h1>${esc(tool.name)}</h1>` +
    `<p>${esc(tool.description)}</p>` +
    `<p>Category: ${esc(tool.applicationCategory)} · Free to use (0 NPR) · Audience: ${esc(tool.audience.join(', '))}</p>` +
    `</header>` +
    `<main>` +
    `<section><h2>Key Capabilities</h2><ul>${features}</ul></section>` +
    guideHtml +
    `<p><a href="${esc(`${base}/daily-tools`)}">View all 15 free Nepal daily utilities</a></p>` +
    buildPortalNav(base) +
    `</main>` +
    `</div>`
  );
}

export function buildTrendsSemanticBody(meta: TrendsSeoMeta, origin: string): string {
  const base = origin.replace(/\/+$/, '');
  return (
    `<div id="nepalai-ssr-shell">` +
    `<header>` +
    `<h1>${esc(meta.ogTitle)}</h1>` +
    `<p>${esc(meta.description)}</p>` +
    `</header>` +
    `<main>` +
    `<p><a href="${esc(`${base}/trending/nepal`)}">Live Nepal Trends</a> · <a href="${esc(`${base}/keywords/nepal`)}">Nepal Keyword Explorer</a></p>` +
    buildPortalNav(base) +
    `</main>` +
    `</div>`
  );
}

export function injectSemanticBody(html: string, innerHtml: string): string {
  return html.replace(/<div id="root">[\s\S]*?<\/div>/i, `<div id="root">${innerHtml}</div>`);
}
