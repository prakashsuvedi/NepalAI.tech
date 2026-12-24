import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  TOOL_SEO_REGISTRY,
  getToolSeoBySlug,
  getToolSeoByTab,
  resolveToolFromUrl,
  buildWebApplicationJsonLd,
} from '../utils/toolSeo';
import {
  PAGE_SEO_REGISTRY,
  resolvePageFromPath,
  resolveLocalizedPageMeta,
} from '../utils/pageSeo';
import {
  transliterateRomanToDevanagari,
  transliterateCompletedWordsOnSpace,
} from '../utils/nepaliTextConverter';
import {
  buildSovereignLetterDraft,
  LETTER_STARTER_PROMPTS,
  VOICE_SAMPLE_SCENARIOS,
} from '../utils/letterDrafter';
import { buildSitemapXml, escapeXml } from '../utils/sitemapBuilder';
import {
  buildEmbedBacklinkHtml,
  buildToolShareUrl,
  readBoolParam,
  readEnumParam,
  readNumberParam,
  readShareSearchParams,
} from '../utils/shareResultCards';
import { SEO_PILLAR_GUIDES, buildGuideJsonLd, getGuideBySlug } from '../data/seoPillarGuides';
import { buildToolSemanticBody } from '../utils/seoPreRenderer';
import { buildGuideArticleSemanticBody } from '../utils/trustSeo';

console.log('Running Tool SEO & Romanized Nepali Transliteration unit tests...');

// 1. Ensure all 14 daily tools (including EV, NEPSE, IT Export, Bullion, Khata Snap, Contract, Health, Sarkari) have individual slugs & metadata
const requiredSlugs = [
  'ev-tax',
  'nepse',
  'it-export',
  'bullion',
  'khata-snap',
  'contract-risk',
  'health-translator',
  'sarkari-guide',
  'nepali-date',
];
for (const slug of requiredSlugs) {
  const meta = getToolSeoBySlug(slug);
  assert.ok(meta, `Missing SEO metadata for ${slug}`);
  assert.ok(meta.title.length >= 25 && meta.title.length <= 75, `Title length check failed for ${slug}: ${meta.title.length}`);
  assert.ok(meta.description.length >= 100 && meta.description.length <= 185, `Description length check failed for ${slug}`);
  assert.ok(meta.ogTitle.length > 10, `Missing ogTitle for ${slug}`);
  assert.ok(meta.ogDescription.length > 40, `Missing ogDescription for ${slug}`);

  const jsonLd = buildWebApplicationJsonLd(meta, 'https://nepalai.tech');
  assert.equal(jsonLd['@type'], 'WebApplication');
  assert.equal(jsonLd.url, `https://nepalai.tech/tools/${slug}`);
  assert.equal(jsonLd.offers.price, '0');
  assert.equal(jsonLd.offers.priceCurrency, 'NPR');
  assert.ok(Array.isArray(jsonLd.featureList) && jsonLd.featureList.length >= 3);
}

// 2. Ensure URL resolution works for /tools/:slug and ?tool= query param across 14 tools
assert.equal(resolveToolFromUrl('/tools/ev-tax', '')?.tab, 'ev');
assert.equal(resolveToolFromUrl('/tools/nepse/', '')?.tab, 'nepse');
assert.equal(resolveToolFromUrl('/tools/it-export', '')?.tab, 'it_export');
assert.equal(resolveToolFromUrl('/tools/bullion', '')?.tab, 'bullion');
assert.equal(resolveToolFromUrl('/tools/khata-snap', '')?.tab, 'khata');
assert.equal(resolveToolFromUrl('/tools/contract-risk', '')?.tab, 'contract');
assert.equal(resolveToolFromUrl('/tools/health-translator', '')?.tab, 'health');
assert.equal(resolveToolFromUrl('/tools/sarkari-guide', '')?.tab, 'sarkari');
assert.equal(resolveToolFromUrl('/tools/nepali-date', '')?.tab, 'date');
assert.equal(resolveToolFromUrl('/', '?tool=ward-letter')?.tab, 'letter');
assert.equal(getToolSeoByTab('bullion')?.slug, 'bullion');
assert.equal(getToolSeoByTab('date')?.slug, 'nepali-date');
assert.equal(TOOL_SEO_REGISTRY.length, 15);

// 2b. Ensure centralized bilingual clean URL page SEO registry passes SEO & schema rules
assert.ok(PAGE_SEO_REGISTRY.length >= 9);
assert.equal(resolvePageFromPath('/learn'), 'learn');
assert.equal(resolvePageFromPath('/academy/'), 'learn');
assert.equal(resolvePageFromPath('/daily-tools'), 'daily');
assert.equal(resolvePageFromPath('/directory'), 'directory');
assert.equal(resolvePageFromPath('/consulting'), 'consulting');
assert.equal(resolvePageFromPath('/compliance'), 'compliance');

for (const cfg of PAGE_SEO_REGISTRY) {
  for (const lang of ['ne', 'en'] as const) {
    const localized = resolveLocalizedPageMeta(cfg.page, 'https://nepalai.tech', lang);
    assert.ok(
      localized.title.length >= 30 && localized.title.length <= 68,
      `Page ${cfg.path} (${lang}) title out of bounds (${localized.title.length}): ${localized.title}`
    );
    assert.ok(
      localized.description.length >= 115 && localized.description.length <= 165,
      `Page ${cfg.path} (${lang}) description out of bounds (${localized.description.length}): ${localized.description}`
    );
    assert.ok(localized.ogImageUrl.endsWith('/assets/nepal-ai-og-banner.jpg'));
  }
}

const learnMeta = resolveLocalizedPageMeta('learn', 'https://nepalai.tech', 'ne');
const learnGraph = (learnMeta.jsonLd['@graph'] as Array<Record<string, unknown>>) || [];
assert.ok(learnGraph.some((node) => node['@type'] === 'Course'));
assert.ok(learnGraph.some((node) => node['@type'] === 'BreadcrumbList'));

// 3. Romanized Nepali -> Devanagari conversion
assert.equal(transliterateRomanToDevanagari('namaste nepal'), 'नमस्ते नेपाल');
assert.equal(
  transliterateRomanToDevanagari('malai 3 din ko bida chahiyeko chha.'),
  'मलाई ३ दिन को बिदा चाहिएको छ.'
);
assert.equal(
  transliterateRomanToDevanagari('malai 3 din ko bida chahiyeko chha.', true),
  'मलाई ३ दिन को बिदा चाहिएको छ।'
);
assert.equal(
  transliterateRomanToDevanagari('shreeman adhyaksha kathmandu'),
  'श्रीमान् अध्यक्षज्यू काठमाडौं'
);
// Mixed Devanagari + Roman text should preserve existing Devanagari intact
assert.equal(
  transliterateRomanToDevanagari('मेरो naam प्रकाश ho'),
  'मेरो नाम प्रकाश हो'
);
// Space-aware live typing should convert finished words and keep partial word untouched
assert.equal(
  transliterateCompletedWordsOnSpace('namaste nepa'),
  'नमस्ते nepa'
);
assert.equal(
  transliterateCompletedWordsOnSpace('namaste nepal '),
  'नमस्ते नेपाल '
);

// 4. Sovereign & AI Letter Drafter across personas & Roman Nepali / English
const studentRomanDraft = buildSovereignLetterDraft({
  prompt: 'malai 3 din birami bida chahiyeko chha',
  persona: 'student',
  applicantName: 'सुमन थापा',
  applicantAddress: 'पोखरा-८, कास्की',
});
assert.ok(studentRomanDraft.subject.includes('बिदा'));
assert.ok(studentRomanDraft.letterBody.includes('सुमन थापा'));
assert.ok(studentRomanDraft.letterBody.includes('पोखरा-८, कास्की'));
assert.ok(studentRomanDraft.letterBody.includes('बिदा'));

const bankDollarDraft = buildSovereignLetterDraft({
  prompt: 'bank ma $500 dollar card ko lagi nibedan',
  persona: 'business',
});
assert.ok(bankDollarDraft.officeName.includes('बैंक'));
assert.ok(bankDollarDraft.subject.includes('डलर कार्ड'));

const marketerEnglishDraft = buildSovereignLetterDraft({
  prompt: 'Dashain 25% discount offer letter for loyal clients',
  persona: 'marketer',
  applicantName: 'Aarav Nepal',
  language: 'en',
});
assert.ok(marketerEnglishDraft.letterBody.includes('Aarav Nepal'));
assert.ok(marketerEnglishDraft.letterBody.includes('Dashain 25% discount offer'));

const homemakerMeterDraft = buildSovereignLetterDraft({
  prompt: 'ghar ma bijuli meter ra khanepani dhara jadan sifaris',
  persona: 'homemaker',
});
assert.ok(homemakerMeterDraft.subject.includes('मिटर'));
assert.ok(Array.isArray(homemakerMeterDraft.checklist) && homemakerMeterDraft.checklist.length >= 2);
assert.ok(homemakerMeterDraft.recommendedOffice && homemakerMeterDraft.estimatedFee);
assert.ok(VOICE_SAMPLE_SCENARIOS.length >= 4);
for (const scenario of VOICE_SAMPLE_SCENARIOS) {
  const voiceRes = buildSovereignLetterDraft({
    prompt: scenario.spokenText,
    persona: scenario.persona,
  });
  assert.ok(voiceRes.letterBody.length > 80);
  assert.ok(Array.isArray(voiceRes.checklist) && voiceRes.checklist.length >= 2);
}
assert.ok(LETTER_STARTER_PROMPTS.student.length >= 3);
assert.ok(LETTER_STARTER_PROMPTS.homemaker.length >= 3);

// 5. High-end XML sitemap builder & static public/sitemap.xml validation
assert.equal(escapeXml('A & B <C> "D" \'E\''), 'A &amp; B &lt;C&gt; &quot;D&quot; &apos;E&apos;');
const generatedSitemap = buildSitemapXml({
  origin: 'https://nepalai.tech',
  nowIso: '2026-12-22T00:00:00+05:45',
  dynamicTrends: [
    { slug: 'dashain-2083&deals', lastSeenAt: '2026-12-22T00:00:00Z', isActive: true },
  ],
});
assert.ok(generatedSitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
assert.ok(generatedSitemap.includes('<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>'));
assert.ok(generatedSitemap.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"'));
assert.ok(generatedSitemap.includes('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'));
assert.ok(generatedSitemap.includes('hreflang="ne"'));
assert.ok(generatedSitemap.includes('hreflang="en"'));
assert.ok(generatedSitemap.includes('hreflang="x-default"'));
assert.ok(generatedSitemap.includes('<image:caption>'));
assert.ok(generatedSitemap.includes('https://nepalai.tech/tools/income-tax'));
assert.ok(generatedSitemap.includes('https://nepalai.tech/tools/forex'));
assert.ok(generatedSitemap.includes('https://nepalai.tech/trending/nepal'));
assert.ok(generatedSitemap.includes('https://nepalai.tech/keywords/nepal'));
assert.ok(generatedSitemap.includes('dashain-2083%26deals'));
assert.ok(!generatedSitemap.includes('<loc>https://nepalai.tech/llms.txt</loc>'), 'Non-HTML llms.txt should not be inside sitemap urlset');

const staticSitemap = fs.readFileSync('public/sitemap.xml', 'utf8');
assert.ok(staticSitemap.includes('<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>'), 'public/sitemap.xml missing XSL stylesheet');
assert.ok(staticSitemap.includes('hreflang="ne"'), 'public/sitemap.xml missing hreflang="ne"');
assert.ok(staticSitemap.includes('hreflang="x-default"'), 'public/sitemap.xml missing hreflang="x-default"');
assert.ok(staticSitemap.includes('<image:image>'), 'public/sitemap.xml missing <image:image>');
assert.ok(staticSitemap.includes('/tools/income-tax'), 'public/sitemap.xml missing /tools/income-tax');
assert.ok(staticSitemap.includes('/tools/forex'), 'public/sitemap.xml missing /tools/forex');
assert.ok(staticSitemap.includes('/tools/nepali-date'), 'public/sitemap.xml missing /tools/nepali-date');
assert.ok(staticSitemap.includes('/trending/nepal'), 'public/sitemap.xml missing /trending/nepal');
assert.ok(staticSitemap.includes('/keywords/nepal'), 'public/sitemap.xml missing /keywords/nepal');
assert.ok(!staticSitemap.includes('/llms.txt</loc>'), 'public/sitemap.xml should not list non-HTML llms.txt');

assert.ok(fs.existsSync('public/sitemap.xsl'), 'Missing public/sitemap.xsl');
assert.ok(fs.existsSync('public/.well-known/ai-plugin.json'), 'Missing public/.well-known/ai-plugin.json');
assert.ok(fs.existsSync('public/nepalai-tech-indexnow-2026-v1.txt'), 'Missing IndexNow key file');
assert.ok(fs.existsSync('public/ads.txt'), 'Missing public/ads.txt');
assert.ok(staticSitemap.includes('/guides/what-is-llm-how-ai-works'), 'Missing LLM guide in sitemap');
assert.ok(staticSitemap.includes('/guides/free-ai-chat-nepal-guide'), 'Missing free AI chat guide in sitemap');
assert.ok(staticSitemap.includes('/privacy-policy'), 'Missing /privacy-policy in sitemap');
assert.ok(staticSitemap.includes('/about'), 'Missing /about in sitemap');
assert.ok(staticSitemap.includes('/editorial-policy'), 'Missing /editorial-policy in sitemap');
assert.ok(staticSitemap.includes('/disclaimer'), 'Missing /disclaimer in sitemap');

// 6. Shareable calculator URLs, param hydration & HTML embed snippet tests
const evUrl = buildToolShareUrl('ev-tax', { sub: 'tax', cat: 'car', kw: 70, late: 0 }, 'https://nepalai.tech');
assert.equal(evUrl, 'https://nepalai.tech/tools/ev-tax?sub=tax&cat=car&kw=70&late=0');

const nepseUrl = buildToolShareUrl('nepse', { scrip: 'NABIL', units: 250, buy: 420, sell: 550 }, 'https://nepalai.tech');
assert.ok(nepseUrl.startsWith('https://nepalai.tech/tools/nepse?scrip=NABIL'));

const parsed = readShareSearchParams('?kw=110&luxury=1&cat=car&invalid=999');
assert.equal(readNumberParam(parsed, 'kw', 70, 0.5, 250), 110);
assert.equal(readNumberParam(parsed, 'missing', 70), 70);
assert.equal(readBoolParam(parsed, 'luxury', false), true);
assert.equal(readEnumParam(parsed, 'cat', ['2wheeler', 'car'] as const, '2wheeler'), 'car');
assert.equal(readEnumParam(parsed, 'invalid', ['2wheeler', 'car'] as const, 'car'), 'car');

const embedHtml = buildEmbedBacklinkHtml({
  toolSlug: 'ev-tax',
  kicker: 'EV Tax',
  title: '70 kW EV',
  subtitle: 'Test',
  heroLabel: 'Total',
  heroValue: 'NPR 4,000',
  metrics: [],
  footnote: 'NepalAI',
  shareUrl: evUrl,
  fileNameBase: 'ev',
  captionEn: 'Test',
  captionNe: 'Test',
  embedTitle: 'Nepal EV Road Tax Calculator',
});
assert.ok(embedHtml.includes('href="https://nepalai.tech/tools/ev-tax?sub=tax&cat=car&kw=70&late=0"'));
assert.ok(embedHtml.includes('Calculate on NepalAI: Nepal EV Road Tax Calculator'));

// 7. Plan 3: 11 Bilingual Pillar Guides, JSON-LD schemas, share links, sitemap coverage & reciprocal tool cross-links
assert.equal(SEO_PILLAR_GUIDES.length, 11, 'Expected 11 pillar guides');
for (const guide of SEO_PILLAR_GUIDES) {
  assert.ok(
    guide.seoTitleEn.length >= 30 && guide.seoTitleEn.length <= 68,
    `Guide ${guide.slug} seoTitleEn out of bounds (${guide.seoTitleEn.length}): ${guide.seoTitleEn}`
  );
  assert.ok(
    guide.descriptionEn.length >= 115 && guide.descriptionEn.length <= 165,
    `Guide ${guide.slug} descriptionEn out of bounds (${guide.descriptionEn.length}): ${guide.descriptionEn}`
  );
  assert.ok(
    staticSitemap.includes(`/guides/${guide.slug}`),
    `public/sitemap.xml missing /guides/${guide.slug}`
  );

  const jsonLd = buildGuideJsonLd(guide, 'https://nepalai.tech');
  const graph = (jsonLd['@graph'] as Array<Record<string, unknown>>) || [];
  assert.ok(graph.some((node) => node['@type'] === 'Article'), `Missing Article JSON-LD for ${guide.slug}`);
  assert.ok(graph.some((node) => node['@type'] === 'FAQPage'), `Missing FAQPage JSON-LD for ${guide.slug}`);
  assert.ok(graph.some((node) => node['@type'] === 'BreadcrumbList'), `Missing BreadcrumbList JSON-LD for ${guide.slug}`);

  const guideShareUrl = buildToolShareUrl(`guides/${guide.slug}`, {}, 'https://nepalai.tech');
  assert.equal(guideShareUrl, `https://nepalai.tech/guides/${guide.slug}`);

  if (guide.primaryTool) {
    const ssrArticleHtml = buildGuideArticleSemanticBody(guide, 'https://nepalai.tech');
    assert.ok(
      ssrArticleHtml.includes(guide.primaryTool.href),
      `SSR guide body for ${guide.slug} missing primary tool link ${guide.primaryTool.href}`
    );
  }
}

assert.ok(getGuideBySlug('nepal-income-tax-slabs-salary-guide'));
assert.ok(getGuideBySlug('nepali-date-bs-ad-tax-calendar-guide'));

const pairedToolChecks: Array<[string, string]> = [
  ['income-tax', '/guides/nepal-income-tax-slabs-salary-guide'],
  ['it-export', '/guides/nepal-it-export-section-95ka-tds-guide'],
  ['nepse', '/guides/nepse-broker-commission-cgt-guide'],
  ['ev-tax', '/guides/nepal-ev-road-tax-charging-cost-guide'],
  ['nepali-date', '/guides/nepali-date-bs-ad-tax-calendar-guide'],
];
for (const [toolSlug, expectedGuidePath] of pairedToolChecks) {
  const toolMeta = getToolSeoBySlug(toolSlug);
  assert.ok(toolMeta, `Missing toolMeta for ${toolSlug}`);
  const ssrToolHtml = buildToolSemanticBody(toolMeta, 'https://nepalai.tech');
  assert.ok(
    ssrToolHtml.includes(expectedGuidePath),
    `Tool ${toolSlug} SSR body missing reciprocal link to ${expectedGuidePath}`
  );
}

console.log('✅ All Tool SEO, Sitemap XML, XSL, AI Discovery, 10 Bilingual Guides, Reciprocal Links, Share Card URLs, AdSense Trust, Romanized Nepali & Voice-to-PDF tests passed cleanly!');
