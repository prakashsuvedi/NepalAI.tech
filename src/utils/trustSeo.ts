import {
  SEO_PILLAR_GUIDES,
  SeoPillarGuide,
  getGuideBySlug,
  buildGuideJsonLd,
} from '../data/seoPillarGuides';
import { escapeXml } from './sitemapBuilder';
import type { TrustPageId } from '../components/legal/TrustPages';

export interface TrustPageSeo {
  id: TrustPageId;
  path: string;
  title: string;
  description: string;
  priority: string;
  changefreq: 'weekly' | 'monthly';
  summaryHtml: string;
}

export const TRUST_PAGE_SEO_LIST: TrustPageSeo[] = [
  {
    id: 'about',
    path: '/about',
    title: 'About NepalAI.tech – Mission, Team & Official Sources',
    description:
      'Learn about NepalAI.tech, founder Prakash Suvedi, ScamSpike Solutions Pvt. Ltd., and our official Nepal data sources (NRB, IRD, SEBON, NEA, FENEGOSIDA).',
    priority: '0.85',
    changefreq: 'monthly',
    summaryHtml:
      '<h1>About NepalAI.tech</h1><p>NepalAI.tech is an independent bilingual (Nepali and English) AI education platform, practical daily utility suite, and AI tools directory engineered by ScamSpike Solutions Pvt. Ltd. in Kathmandu, Nepal, founded by Prakash Suvedi.</p>',
  },
  {
    id: 'privacy-policy',
    path: '/privacy-policy',
    title: 'Privacy Policy & Google AdSense Cookie Disclosure | NepalAI',
    description:
      'Read how NepalAI.tech protects your data, handles cookies and optional Google AdSense advertising, and honors Nepal Privacy Act 2075 and GDPR rights.',
    priority: '0.60',
    changefreq: 'monthly',
    summaryHtml:
      '<h1>Privacy Policy &amp; Cookie Disclosure</h1><p>NepalAI.tech details data collection, essential browser storage, optional third-party Google AdSense cookies, opt-out links, and user access/deletion rights.</p>',
  },
  {
    id: 'terms',
    path: '/terms',
    title: 'Terms of Service | NepalAI.tech',
    description:
      'Review the Terms of Service for using NepalAI.tech free AI Academy lessons, guides, calculators, and community utilities.',
    priority: '0.55',
    changefreq: 'monthly',
    summaryHtml:
      '<h1>Terms of Service</h1><p>Terms governing lawful educational and personal use of NepalAI.tech guides, curriculum modules, and calculator tools.</p>',
  },
  {
    id: 'editorial-policy',
    path: '/editorial-policy',
    title: 'Editorial & Fact-Checking Policy | NepalAI.tech',
    description:
      'How NepalAI.tech researches, fact-checks, cites official Nepal authorities, discloses AI assistance, and updates educational guides within 48 hours.',
    priority: '0.70',
    changefreq: 'monthly',
    summaryHtml:
      '<h1>Editorial &amp; Fact-Checking Policy</h1><p>Every guide and calculator formula on NepalAI.tech is human-reviewed and grounded against official NRB, IRD, SEBON, NEA, and FENEGOSIDA sources.</p>',
  },
  {
    id: 'disclaimer',
    path: '/disclaimer',
    title: 'Financial, Legal & Medical Disclaimer | NepalAI.tech',
    description:
      'Educational disclaimer covering NepalAI tax calculators, NEPSE CGT estimators, medical lab report translator, and contract risk scanner.',
    priority: '0.60',
    changefreq: 'monthly',
    summaryHtml:
      '<h1>Financial, Legal &amp; Medical Disclaimer</h1><p>Calculators and educational explainers are for informational literacy only and never replace licensed CA, legal, or medical advice.</p>',
  },
  {
    id: 'contact',
    path: '/contact',
    title: 'Contact NepalAI.tech – Kathmandu, Nepal',
    description:
      'Contact NepalAI.tech for editorial corrections, privacy inquiries, partnerships, press, or AI consulting via contact@nepalai.tech.',
    priority: '0.80',
    changefreq: 'monthly',
    summaryHtml:
      '<h1>Contact NepalAI.tech</h1><p>Email contact@nepalai.tech or prakashsuvedi@gmail.com. ScamSpike Solutions Pvt. Ltd., Kathmandu 44600, Nepal.</p>',
  },
];

export const getTrustPageByPath = (pathname: string): TrustPageSeo | undefined => {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return TRUST_PAGE_SEO_LIST.find((p) => p.path === clean);
};

export interface GuideRouteMatch {
  view: 'hub' | 'article';
  slug?: string;
  guide?: SeoPillarGuide;
}

export const resolveGuideRouteFromPath = (pathname: string): GuideRouteMatch | null => {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/guides') return { view: 'hub' };
  if (clean.startsWith('/guides/')) {
    const slug = clean.slice('/guides/'.length).trim();
    const guide = getGuideBySlug(slug);
    if (guide) return { view: 'article', slug: guide.slug, guide };
  }
  return null;
};

export function buildGuideHubSemanticBody(origin: string): string {
  const base = origin.replace(/\/+$/, '');
  const listHtml = SEO_PILLAR_GUIDES.map(
    (g) =>
      `<article><h2><a href="${escapeXml(`${base}/guides/${g.slug}`)}">${escapeXml(g.titleEn)}</a></h2><p>${escapeXml(g.descriptionEn)}</p></article>`
  ).join('\n');
  return (
    `<div id="nepalai-ssr-shell">` +
    `<header><h1>Free LLM, AI Chat &amp; AI Learning Guides – NepalAI.tech</h1><p>Original bilingual guides covering Large Language Models, free AI chat tools without a dollar card, a 9-level AI learning roadmap, prompt engineering templates, OpenRouter free APIs, offline Ollama setup, and practical AI for Nepal.</p></header>` +
    `<main>${listHtml}</main>` +
    `</div>`
  );
}

export function buildGuideArticleSemanticBody(guide: SeoPillarGuide, origin: string): string {
  const base = origin.replace(/\/+$/, '');
  const sectionsHtml = guide.sections
    .map((s) => {
      const paras = s.paragraphsEn.map((p) => `<p>${escapeXml(p)}</p>`).join('');
      const bullets = s.bulletsEn
        ? `<ul>${s.bulletsEn.map((b) => `<li>${escapeXml(b)}</li>`).join('')}</ul>`
        : '';
      const table = s.table
        ? `<table><thead><tr>${s.table.headers.map((h) => `<th>${escapeXml(h)}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map((r) => `<tr>${r.map((c) => `<td>${escapeXml(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`
        : '';
      return `<section><h2>${escapeXml(s.headingEn)}</h2>${paras}${bullets}${table}</section>`;
    })
    .join('');

  const faqsHtml = guide.faqs
    .map(
      (f) => `<article><h3>${escapeXml(f.questionEn)}</h3><p>${escapeXml(f.answerEn)}</p></article>`
    )
    .join('');

  const relatedHtml = guide.relatedLinks
    .map((l) => `<li><a href="${escapeXml(`${base}${l.href}`)}">${escapeXml(l.labelEn)}</a></li>`)
    .join('');

  const primaryToolHtml = guide.primaryTool
    ? `<p><a href="${escapeXml(`${base}${guide.primaryTool.href}`)}">${escapeXml(guide.primaryTool.labelEn)}</a></p>`
    : '';

  return (
    `<div id="nepalai-ssr-shell"><article>` +
    `<header><h1>${escapeXml(guide.titleEn)}</h1><p>${escapeXml(guide.titleNe)}</p><p>By ${escapeXml(guide.authorName)} · Updated ${escapeXml(guide.updatedDate)}</p><p><strong>Summary:</strong> ${escapeXml(guide.summaryEn)}</p>${primaryToolHtml}</header>` +
    `<main>${sectionsHtml}<section><h2>Frequently Asked Questions</h2>${faqsHtml}</section><nav><h2>Related Resources</h2><ul>${relatedHtml}</ul></nav></main>` +
    `</article></div>`
  );
}

export function buildGuideHubJsonLd(origin: string): Record<string, unknown> {
  const base = origin.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'NepalAI.tech Free LLM, AI Chat & Learning Guides',
    url: `${base}/guides`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: SEO_PILLAR_GUIDES.map((g, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: g.titleEn,
        url: `${base}/guides/${g.slug}`,
      })),
    },
  };
}

export { buildGuideJsonLd };
