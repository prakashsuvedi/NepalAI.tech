/**
 * pageSeo.ts
 *
 * Centralized Bilingual SEO, OpenGraph, Twitter Card, Canonical URL, hreflang,
 * and Schema.org JSON-LD registry for every top-level portal route on NepalAI.tech.
 * Shared identically between SSR (server.ts) and Client SPA (App.tsx).
 */

import type { AppPage, Language } from '../types';
import { TOOL_SEO_REGISTRY, DEFAULT_SITE_SEO } from './toolSeo';

export interface PageSeoConfig {
  page: AppPage;
  path: string;
  aliases: string[];
  titleNe: string;
  titleEn: string;
  descriptionNe: string;
  descriptionEn: string;
  keywords: string;
  ogType: 'website' | 'article';
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
  buildJsonLd: (origin: string) => Record<string, unknown>;
}

const cleanOrigin = (origin: string) => origin.replace(/\/+$/, '');

export const PAGE_SEO_REGISTRY: PageSeoConfig[] = [
  {
    page: 'home',
    path: '/',
    aliases: ['/home'],
    titleNe: 'nepalai.tech – नेपाल एआई मञ्च, दैनिक उपकरण र एकेडेमी',
    titleEn: 'NepalAI.tech – Sovereign AI Hub, Academy & Daily Tools',
    descriptionNe:
      'नेपाली भाषामा नि:शुल्क AI एकेडेमी, दैनिक हिसाब, देवनागरी OCR, NEPSE कर, EV कर, सरकारी काम गाइड र डलर कार्ड बिनाका AI उपकरणहरू।',
    descriptionEn:
      'Learn AI in Nepali & English, use 14 free daily Nepal utilities (EV Tax, NEPSE CGT, Khata OCR, Sarkari Guide), and explore dollar-card-free AI tools.',
    keywords:
      'NepalAI, AI in Nepal, Learn AI in Nepali, Nepal AI Academy, EV road tax calculator Nepal, NEPSE CGT calculator, Section 95Ka IT export Nepal, Nepali OCR, Roman Nepali typing, eSewa Khalti AI tools, HamroAI, Prakash Suvedi, ScamSpike Solutions',
    ogType: 'website',
    changefreq: 'daily',
    priority: '1.0',
    buildJsonLd: (origin) => {
      const base = cleanOrigin(origin);
      return {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            '@id': `${base}/#website`,
            url: `${base}/`,
            name: 'nepalai.tech – NepalAI Hub & Academy',
            inLanguage: ['ne-NP', 'en-US'],
            potentialAction: {
              '@type': 'SearchAction',
              target: `${base}/keywords/nepal?q={search_term_string}`,
              'query-input': 'required name=search_term_string',
            },
          },
          {
            '@type': 'Organization',
            '@id': `${base}/#organization`,
            name: 'NepalAI.tech (ScamSpike Solutions Pvt. Ltd.)',
            url: `${base}/`,
            logo: `${base}/pwa-512x512.png`,
            founder: {
              '@type': 'Person',
              name: 'Prakash Suvedi',
              url: 'https://prakashsuvedi.com.np',
            },
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Kathmandu',
              addressRegion: 'Bagmati Province',
              addressCountry: 'NP',
            },
          },
        ],
      };
    },
  },
  {
    page: 'learn',
    path: '/learn',
    aliases: ['/academy', '/ai-academy'],
    titleNe: 'AI सिकाइ एकेडेमी (शून्यदेखि विशेषज्ञ) | NepalAI',
    titleEn: 'AI Learning Academy in Nepali & English (Free LMS) | NepalAI',
    descriptionNe:
      'नेपाली र अंग्रेजीमा १२ अध्यायको नि:शुल्क AI कोर्स: LLM, टोकन बचत, प्रम्प्ट कला, AI एजेन्ट, अटोमेसन, भिडियो निर्माण र प्रमाणीकरण परीक्षा।',
    descriptionEn:
      'Master AI from beginner to expert in Nepali & English across 12 interactive modules: LLMs, tokens, prompt craft, agents, automation, OpenRouter & Ollama.',
    keywords:
      'Learn AI in Nepali, AI course in Nepal, free AI LMS Nepal, ChatGPT course Nepali, AI agent automation Nepali, OpenRouter Ollama tutorial Nepal, LLM token calculator Nepali, AI certificate Nepal',
    ogType: 'website',
    changefreq: 'daily',
    priority: '0.98',
    buildJsonLd: (origin) => {
      const base = cleanOrigin(origin);
      return {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Course',
            '@id': `${base}/learn#course`,
            name: 'NepalAI Sovereign AI Mastery Academy (शून्यदेखि विशेषज्ञ AI पाठ्यक्रम)',
            description:
              'Complete 12-module progressive AI curriculum in Nepali and English covering LLM fundamentals, token optimization, 6 Nepal industries, agents, automation, generative media, and local Ollama deployment with final certification.',
            provider: {
              '@type': 'Organization',
              name: 'NepalAI Technologies',
              sameAs: base,
            },
            inLanguage: ['ne', 'en'],
            isAccessibleForFree: true,
            educationalLevel: 'Beginner, Intermediate, Advanced',
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'NPR',
              category: 'Free',
            },
            hasCourseInstance: {
              '@type': 'CourseInstance',
              courseMode: 'online',
              courseWorkload: 'PT14H',
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
              { '@type': 'ListItem', position: 2, name: 'AI Learning Academy', item: `${base}/learn` },
            ],
          },
        ],
      };
    },
  },
  {
    page: 'daily',
    path: '/daily-tools',
    aliases: ['/tools'],
    titleNe: 'दैनिक नेपाली उपकरण र एआई स्टुडियो (१४ औजार) | NepalAI',
    titleEn: '14 Free Nepal Daily Utilities (EV Tax, NEPSE, OCR) | NepalAI',
    descriptionNe:
      'EV सवारी कर, NEPSE CGT, सुनचाँदी भाउ, NRB विनिमय दर, उधारो खाता स्क्यानर, करार जाँच, सरकारी काम गाइड र रोमन नेपाली निवेदन PDF स्टुडियो।',
    descriptionEn:
      'Access 14 free daily Nepal utilities: EV Road Tax, NEPSE CGT, Section 95Ka IT Export, Gold Bullion, Roman Nepali Letters, Devanagari OCR & Sarkari Counter Guide.',
    keywords:
      'Nepal daily tools, EV road tax calculator, NEPSE broker commission calculator, gold price Nepal, Roman to Nepali typing, ward nibedan format, udharo khata scanner, sarkari kaam guide Nepal, health lab report Nepali',
    ogType: 'website',
    changefreq: 'daily',
    priority: '0.97',
    buildJsonLd: (origin) => {
      const base = cleanOrigin(origin);
      return {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: 'NepalAI Daily Utilities Suite (14 Free Sovereign Tools)',
            url: `${base}/daily-tools`,
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: TOOL_SEO_REGISTRY.map((tool, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: tool.name,
                url: `${base}/tools/${tool.slug}`,
              })),
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
              { '@type': 'ListItem', position: 2, name: 'Daily Tools', item: `${base}/daily-tools` },
            ],
          },
        ],
      };
    },
  },
  {
    page: 'command-center',
    path: '/command-center',
    aliases: ['/dashboard'],
    titleNe: 'नेपालएआई कमान्ड सेन्टर र पिन वर्कस्पेस | NepalAI',
    titleEn: 'NepalAI Command Center & Workspace Terminal | NepalAI',
    descriptionNe:
      'तपाईंका मनपर्ने नेपाली दैनिक उपकरण, गणना इतिहास, कर, NEPSE हिसाब र live NRB विनिमय दर एउटै द्रुत कमान्ड सेन्टर ड्यासबोर्डबाट चलाउनुहोस्।',
    descriptionEn:
      'Unified NepalAI workspace dashboard with quick search across 21 utilities, pinned financial calculators, NRB rates, and saved calculation history.',
    keywords:
      'NepalAI Command Center, Nepal utility dashboard, IRD income tax workspace, Nepal financial calculators hub',
    ogType: 'website',
    changefreq: 'daily',
    priority: '0.94',
    buildJsonLd: (origin) => {
      const base = cleanOrigin(origin);
      return {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'NepalAI Sovereign Command Center',
        url: `${base}/command-center`,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'NPR' },
      };
    },
  },
  {
    page: 'directory',
    path: '/directory',
    aliases: ['/ai-tools', '/tools-directory'],
    titleNe: 'नेपाल AI टुल्स डाइरेक्टरी (डलर कार्ड बिना) | NepalAI',
    titleEn: 'Nepal AI Tools Directory (eSewa, Khalti & Free) | NepalAI',
    descriptionNe:
      'eSewa, Khalti वा नि:शुल्क प्रयोग गर्न मिल्ने ४५+ उत्कृष्ट AI मोडल र टुल्सको सूची — कोडिङ, लेखन, भिडियो, नेपाली आवाज र अटोमेसन तुलना सहित।',
    descriptionEn:
      'Browse 45+ AI tools verified for Nepal payment compatibility (eSewa, Khalti, NRB Dollar Card & $0 Free Tiers) across coding, writing, video & automation.',
    keywords:
      'AI tools in Nepal, pay ChatGPT with eSewa Khalti, AI tools without dollar card Nepal, best AI coding tools Nepal, AI cost calculator NPR',
    ogType: 'website',
    changefreq: 'daily',
    priority: '0.93',
    buildJsonLd: (origin) => {
      const base = cleanOrigin(origin);
      return {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: 'Nepal-Ready AI Tools Directory',
            url: `${base}/directory`,
            description:
              'Verified AI software and API tools categorized by local Nepal payment support, eSewa/Khalti compatibility, and NPR pricing.',
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
              { '@type': 'ListItem', position: 2, name: 'AI Tools Directory', item: `${base}/directory` },
            ],
          },
        ],
      };
    },
  },
  {
    page: 'free',
    path: '/free-ai',
    aliases: ['/free'],
    titleNe: 'नि:शुल्क AI API, OpenRouter र समाचार | NepalAI',
    titleEn: 'Free AI Models, OpenRouter APIs & Nepal AI News | NepalAI',
    descriptionNe:
      'डलर कार्ड बिना $0 मा प्रयोग गर्न मिल्ने Google AI Studio, OpenRouter, Ollama अफलाइन मोडल र विश्व तथा नेपालको ताजा AI समाचार फिड।',
    descriptionEn:
      'Use top AI models at $0 without a dollar card: Google AI Studio free tier, OpenRouter :free endpoints, local Ollama setup & live Nepal AI news.',
    keywords:
      'Free AI API Nepal, OpenRouter free models, Gemini free tier Nepal, run Ollama locally Nepal, Nepal AI news today',
    ogType: 'website',
    changefreq: 'daily',
    priority: '0.91',
    buildJsonLd: (origin) => {
      const base = cleanOrigin(origin);
      return {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Free AI Developer Tier & Live Nepal AI Intelligence',
        url: `${base}/free-ai`,
        description:
          'Curated $0 AI endpoints, OpenRouter free model routing, local open-weight deployment guides, and real-time Nepal AI news.',
      };
    },
  },
  {
    page: 'consulting',
    path: '/consulting',
    aliases: ['/enterprise'],
    titleNe: 'नेपाल एआई परामर्श र सफ्टवेयर निर्माण सेवा | NepalAI',
    titleEn: 'Enterprise AI Consulting & Custom LLM Engineering | NepalAI',
    descriptionNe:
      'नेपाली संस्था, बैंक, उद्योग र स्टार्टअपका लागि कस्टम नेपाली LLM, देवनागरी OCR, अटोमेसन र सफ्टवेयर आर्किटेक्चर परामर्श — NPR र USD मा।',
    descriptionEn:
      'Turnkey AI consulting in Nepal: custom Nepali RAG agents, Devanagari KYC OCR, n8n workflow automation & NRB-compliant architectures with full IP transfer.',
    keywords:
      'AI consulting Nepal, custom LLM developer Kathmandu, Devanagari OCR engineering, enterprise AI Nepal, ScamSpike Solutions consulting',
    ogType: 'website',
    changefreq: 'weekly',
    priority: '0.92',
    buildJsonLd: (origin) => {
      const base = cleanOrigin(origin);
      return {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: 'NepalAI Enterprise AI Consulting',
        url: `${base}/consulting`,
        areaServed: ['Nepal', 'Worldwide'],
        priceRange: 'NPR 95,000 - NPR 450,000',
        provider: {
          '@type': 'Organization',
          name: 'ScamSpike Solutions Pvt. Ltd.',
          url: 'https://scamspike.com',
        },
      };
    },
  },
  {
    page: 'commerce',
    path: '/commerce',
    aliases: ['/store'],
    titleNe: 'NepalAI कमर्स, eSewa/Khalti र स्टोरफ्रन्ट | NepalAI',
    titleEn: 'NepalAI Commerce — eSewa, Khalti & IRD Storefront | NepalAI',
    descriptionNe:
      'नेपाली व्यवसायका लागि eSewa, Khalti र FonePay QR एकीकृत डिजिटल स्टोरफ्रन्ट, १३% VAT बिलिङ र ह्वाट्सएप अर्डर व्यवस्थापन प्रणाली।',
    descriptionEn:
      'Launch multi-tenant Nepali online storefronts with native eSewa v2, Khalti, FonePay QR checkout, 13% IRD VAT receipts & instant WhatsApp order alerts.',
    keywords:
      'Nepal ecommerce eSewa Khalti integration, FonePay dynamic QR invoice, IRD 13% VAT storefront Nepal',
    ogType: 'website',
    changefreq: 'weekly',
    priority: '0.88',
    buildJsonLd: (origin) => {
      const base = cleanOrigin(origin);
      return {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'NepalAI Multi-Tenant Commerce Portal',
        url: `${base}/commerce`,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'All',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'NPR' },
      };
    },
  },
  {
    page: 'compliance',
    path: '/compliance',
    aliases: ['/faq', '/help'],
    titleNe: 'नेपाल AI नीति, नियम, गोपनीयता र प्रश्नोत्तर | NepalAI',
    titleEn: 'Compliance, NRB Rules, Privacy & FAQ | NepalAI',
    descriptionNe:
      'NRB डलर कार्ड सीमा, eSewa/Khalti भुक्तानी, हाम्रो डाटाबेस सुरक्षा र गोपनीयता, धारा ९५क कर र NepalAI प्लेटफर्म सम्बन्धी प्रमुख प्रश्नहरूको उत्तर।',
    descriptionEn:
      'Answers on NRB $500 dollar card compliance, Section 95Ka 5% IT export TDS, data privacy isolation, and NepalAI enterprise SLAs.',
    keywords:
      'NepalAI FAQ, NRB dollar card AI rules, Nepal AI data privacy, Section 95Ka IT tax compliance',
    ogType: 'website',
    changefreq: 'monthly',
    priority: '0.85',
    buildJsonLd: (origin) => {
      const base = cleanOrigin(origin);
      return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        url: `${base}/compliance`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How can I learn AI in Nepali from scratch?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Visit /learn on nepalai.tech to access 12 progressive bilingual modules in Nepali and English with interactive sandboxes, quizzes, and certificates.',
            },
          },
          {
            '@type': 'Question',
            name: 'How can users in Nepal access AI tools without an international Dollar Card?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'NepalAI indexes $0 free APIs (Google AI Studio, OpenRouter free tier, local Ollama) and tools supporting local eSewa, Khalti, or NPR billing.',
            },
          },
          {
            '@type': 'Question',
            name: 'How is user data protected in the NepalAI Learning Academy?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'All course enrollments, milestone notes, quiz scores, and certificates are stored securely in our database with strict per-user privacy isolation.',
            },
          },
        ],
      };
    },
  },
  {
    page: 'hub',
    path: '/hub',
    aliases: ['/roadmap', '/practice', '/projects', '/career', '/language', '/productivity', '/cybersecurity', '/community'],
    titleNe: 'व्यक्तिगत सिकाइ हब: रोडम्याप, करियर र ल्याब | NepalAI',
    titleEn: 'Growth Hub: Roadmap, Practice, Career & Labs | NepalAI',
    descriptionNe:
      'सीप जाँच, व्यक्तिगत रोडम्याप, कोडिङ प्लेग्राउन्ड, पोर्टफोलियो, करियर सेन्टर, ल्याङ्ग्वेज ल्याब र साइबर सुरक्षा अभ्यास एउटै निःशुल्क मञ्चमा।',
    descriptionEn:
      'Free bilingual skills check, learning roadmap, code sandbox, portfolio builder, CV helper, language lab, and defensive cyber safety lab.',
    keywords:
      'NepalAI Hub, Skills Assessment Nepal, Personal Learning Roadmap, Practice Playground Nepal, Career Centre Nepal, CV Builder Nepal, Language Lab Nepali English, Cybersecurity Safety Lab Nepal',
    ogType: 'website',
    changefreq: 'weekly',
    priority: '0.94',
    buildJsonLd: (origin) => ({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'NepalAI Personal Growth Hub',
      url: `${cleanOrigin(origin)}/hub`,
      inLanguage: ['ne-NP', 'en-US'],
    }),
  },
];

const PAGE_BY_ID = new Map<AppPage, PageSeoConfig>(
  PAGE_SEO_REGISTRY.map((cfg) => [cfg.page, cfg])
);

export function getPageSeoConfig(page: AppPage): PageSeoConfig {
  const normalized: AppPage = page === 'dashboard' ? 'command-center' : page;
  return PAGE_BY_ID.get(normalized) || PAGE_SEO_REGISTRY[0];
}

export function resolvePageFromPath(pathname: string): AppPage | null {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  if (clean === '/') return 'home';

  for (const cfg of PAGE_SEO_REGISTRY) {
    if (cfg.path === clean || cfg.aliases.includes(clean)) {
      return cfg.page;
    }
  }
  return null;
}

export function resolveLocalizedPageMeta(
  page: AppPage,
  originUrl: string,
  language: Language = 'ne'
) {
  const cfg = getPageSeoConfig(page);
  const base = cleanOrigin(originUrl);
  const canonicalUrl = cfg.path === '/' ? `${base}/` : `${base}${cfg.path}`;
  const isNe = language === 'ne';

  return {
    cfg,
    canonicalUrl,
    ogImageUrl: `${base}${DEFAULT_SITE_SEO.ogImagePath}`,
    title: isNe ? cfg.titleNe : cfg.titleEn,
    description: isNe ? cfg.descriptionNe : cfg.descriptionEn,
    jsonLd: cfg.buildJsonLd(base),
  };
}

function upsertMeta(attr: 'name' | 'property', key: string, value: string) {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  if (typeof document === 'undefined') return;
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applyClientPageSeo(page: AppPage, language: Language = 'ne'): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const meta = resolveLocalizedPageMeta(page, window.location.origin, language);
  document.title = meta.title;

  upsertLink('canonical', meta.canonicalUrl);
  const sep = meta.canonicalUrl.includes('?') ? '&' : '?';
  upsertLink('alternate', `${meta.canonicalUrl}${sep}lang=ne`, 'ne');
  upsertLink('alternate', `${meta.canonicalUrl}${sep}lang=en`, 'en');
  upsertLink('alternate', meta.canonicalUrl, 'x-default');

  upsertMeta('name', 'description', meta.description);
  upsertMeta('name', 'keywords', meta.cfg.keywords);

  upsertMeta('property', 'og:type', meta.cfg.ogType);
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('property', 'og:url', meta.canonicalUrl);
  upsertMeta('property', 'og:site_name', DEFAULT_SITE_SEO.siteName);
  upsertMeta('property', 'og:image', meta.ogImageUrl);

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', meta.title);
  upsertMeta('name', 'twitter:description', meta.description);
  upsertMeta('name', 'twitter:image', meta.ogImageUrl);

  let script = document.getElementById('nepalai-tool-jsonld') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'nepalai-tool-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(meta.jsonLd);
}
