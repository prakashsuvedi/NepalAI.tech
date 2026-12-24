import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Search, 
  X, 
  Sparkles, 
  Briefcase, 
  HelpCircle, 
  Compass, 
  ArrowRight, 
  ExternalLink, 
  Check, 
  Layers, 
  SlidersHorizontal,
  Command,
  CornerDownLeft,
  ChevronRight,
  Globe2,
  Cpu,
  FileText,
  TrendingUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ThemeMode, Language } from '../types';
import { NEPAL_AI_TOOLS } from '../data/nepalTools';
import { CONSULTING_OFFERINGS } from '../data/consultingOfferings';
import { FAQ_ITEMS } from '../data/faqData';
import { TRANSLATIONS } from '../data/translations';
import { fetchLiveNepalTrendsWithOpenFallback } from '../utils/openTrendsApi';
import { TOOL_SEO_REGISTRY } from '../utils/toolSeo';
import { ACADEMY_CHAPTERS } from '../data/aiAcademyCurriculum';
import { HamroAIAvatar } from './HamroAIAvatar';
import { HorizontalScrollStrip } from './ui/HorizontalScrollStrip';

export type SearchCategory = 'all' | 'trends' | 'tools' | 'consulting' | 'sections' | 'faqs';

interface SearchResultItem {
  id: string;
  category: 'trend' | 'tool' | 'consulting' | 'section' | 'faq';
  titleEn: string;
  titleNe: string;
  descriptionEn: string;
  descriptionNe: string;
  badge?: string;
  extraInfo?: string;
  keywords: string[];
  actionType: 'navigate' | 'consultation' | 'link' | 'faq' | 'trends';
  targetId?: string;
  trendsPath?: string;
  linkUrl?: string;
  consultingServiceTitle?: string;
}

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialQuery?: string;
  theme?: ThemeMode;
  language?: Language;
  onSelectPage?: (page: any) => void;
  onNavigateSection?: (sectionId: string) => void;
  onOpenTrendsRoute?: (path: string) => void;
  onOpenConsultation?: (serviceTitle?: string) => void;
  onOpenStackCalculator?: () => void;
  onOpenHamroAI?: () => void;
  onOpenAdminPanel?: () => void;
  onSelectLanguage?: (lang: Language) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  initialQuery,
  theme = 'dark',
  language = 'en',
  onSelectPage,
  onNavigateSection,
  onOpenTrendsRoute,
  onOpenConsultation,
  onOpenStackCalculator,
  onOpenHamroAI,
  onOpenAdminPanel,
  onSelectLanguage,
}) => {
  const [query, setQuery] = useState(initialQuery || '');
  const [selectedCategory, setSelectedCategory] = useState<SearchCategory>('all');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [liveTrends, setLiveTrends] = useState<Array<{ slug: string; keyword: string; category: string; trafficBand: string; aiWhyTrending?: string }>>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const isDark = theme === 'dark';
  const isNepali = language === 'ne';
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  // Load active live Nepal trends when Global Search opens
  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    fetchLiveNepalTrendsWithOpenFallback({ limit: 10 }).then((res) => {
      if (!active) return;
      setLiveTrends(res.trends);
    });
    return () => {
      active = false;
    };
  }, [isOpen]);

  // Build searchable index
  const allSearchItems = useMemo<SearchResultItem[]>(() => {
    const items: SearchResultItem[] = [];

    // 0. Nepal AI + Trends Routes & Live Topics
    const trendShortcuts: SearchResultItem[] = [
      {
        id: 'trend-hub-nepal',
        category: 'trend',
        titleEn: 'Trending Now Nepal (Live Search Pulse)',
        titleNe: 'नेपालमा अहिले ट्रेन्डिङ (प्रत्यक्ष खोज)',
        descriptionEn: 'Live top searches across 11 Nepal verticals with source-cited AI explainers.',
        descriptionNe: '११ वर्गमा नेपालका ताजा खोज र प्रमाणित समाचार स्रोत सहितको व्याख्या।',
        badge: 'Nepal AI + Trends',
        keywords: ['trending', 'nepal', 'trends', 'google trends', 'rss', 'live', 'pulse'],
        actionType: 'trends',
        trendsPath: '/trending/nepal',
      },
      {
        id: 'trend-keyword-explorer',
        category: 'trend',
        titleEn: 'Nepal Tri-Script Keyword Explorer (EN / Roman / नेपाली)',
        titleNe: 'नेपाल त्रि-लिपि किबोर्ड एक्सप्लोरर',
        descriptionEn: 'Expand English, Romanized Nepali, and Devanagari keywords with A-vs-B comparison and CSV export.',
        descriptionNe: 'अंग्रेजी, रोमन नेपाली र देवनागरी किबोर्ड भेरिएन्ट तथा व्यावसायिक उद्देश्य।',
        badge: 'Keywords',
        keywords: ['keyword', 'seo', 'romanized', 'devanagari', 'compare', 'csv', 'ai jobs nepal'],
        actionType: 'trends',
        trendsPath: '/keywords/nepal',
      },
      {
        id: 'trend-diaspora',
        category: 'trend',
        titleEn: 'Nepali Diaspora Trends (US, UK, UAE, AU, JP, CA)',
        titleNe: 'नेपाली प्रवास ट्रेन्ड्स (६ देश)',
        descriptionEn: 'Track Nepal-related search surges across the US, Australia, UK, UAE, Japan, and Canada.',
        descriptionNe: 'विदेशमा रहेका नेपालीहरूको खोज र रेमिट्यान्स/यात्रा रुचि।',
        badge: 'Diaspora',
        keywords: ['diaspora', 'nrn', 'us', 'australia', 'uk', 'uae', 'japan', 'canada', 'remittance'],
        actionType: 'trends',
        trendsPath: '/trending/diaspora',
      },
      {
        id: 'trend-business-kw',
        category: 'trend',
        titleEn: 'Nepal Business & Local-Service Keyword Packs',
        titleNe: 'नेपाली व्यवसायिक किबोर्ड प्याक',
        descriptionEn: 'High-intent local and NRN commercial keyword ideas for Nepali SMEs and marketers.',
        descriptionNe: 'दन्त चिकित्सा, ट्रेकिङ, भुक्तानी र प्रवासी सेवाका लागि किबोर्ड।',
        badge: 'Business SEO',
        keywords: ['business keywords', 'commercial', 'dentist kathmandu', 'trekking', 'ecommerce'],
        actionType: 'trends',
        trendsPath: '/keywords/nepal/business',
      },
      {
        id: 'trend-api-vault',
        category: 'trend',
        titleEn: 'Trends Briefs Vault, Watchlist & REST API v1',
        titleNe: 'सेभ गरिएका ब्रिफ, वाचलिस्ट र API v1',
        descriptionEn: 'Access saved bilingual SEO briefs, tracked keywords, digest previews, and REST API keys.',
        descriptionNe: 'बचत गरिएका सामग्री योजना, डाइजेस्ट र डेभलपर एपीआई कुञ्जी।',
        badge: 'Creator & API',
        keywords: ['api', 'developer', 'briefs', 'watchlist', 'digest', 'vault'],
        actionType: 'trends',
        trendsPath: '/trending/api',
      },
    ];
    items.push(...trendShortcuts);

    liveTrends.forEach((tr) => {
      items.push({
        id: `live-trend-${tr.slug}`,
        category: 'trend',
        titleEn: tr.keyword,
        titleNe: `${tr.keyword} (${tr.trafficBand})`,
        descriptionEn: tr.aiWhyTrending || `Live Nepal search trend (${tr.trafficBand}) in ${tr.category}.`,
        descriptionNe: tr.aiWhyTrending || `नेपालमा प्रत्यक्ष ट्रेन्डिङ (${tr.trafficBand})`,
        badge: `Live · ${tr.trafficBand}`,
        keywords: [tr.keyword.toLowerCase(), tr.category.toLowerCase(), tr.slug.toLowerCase(), 'trending'],
        actionType: 'trends',
        trendsPath: `/trending/nepal/${tr.slug}`,
      });
    });

    // 1. Navigation Sections & Pages
    const sections: SearchResultItem[] = [
      {
        id: 'sec-hero',
        category: 'section',
        titleEn: 'Home & Sovereign Overview',
        titleNe: 'गृहपृष्ठ र स्वायत्त एआई परिचय',
        descriptionEn: 'Explore Nepal\'s sovereign AI foundation, dual-currency pricing, and key metrics.',
        descriptionNe: 'नेपालको आफ्नै स्वायत्त एआई प्लेटफर्म र परिदृश्य।',
        badge: 'Page Section',
        keywords: ['home', 'hero', 'overview', 'nepalai', 'gharapristha', 'start'],
        actionType: 'navigate',
        targetId: 'hero',
      },
      {
        id: 'sec-about',
        category: 'section',
        titleEn: 'About Sovereign AI & Devanagari',
        titleNe: 'हाम्रो बारेमा र देवनागरी मोडल',
        descriptionEn: 'Learn about indigenous Devanagari models, NRB compliance, and local Kathmandu Tier-3 data residency.',
        descriptionNe: 'देवनागरी मोडल, राष्ट्र बैंक निर्देशिका र काठमाडौँ डेटा सेन्टर।',
        badge: 'About',
        keywords: ['about', 'sovereign', 'devanagari', 'nrb', 'datacenter', 'hamro barema', 'kathmandu'],
        actionType: 'navigate',
        targetId: 'about',
      },
      {
        id: 'sec-studio',
        category: 'section',
        titleEn: 'NepalAI Studio Workbench',
        titleNe: 'NepalAI स्टुडियो वर्कबेन्च',
        descriptionEn: 'Sora-2 Video Studio, HamroAI Chatbot, Devanagari Voice Synthesis, and Timeline Video Editor.',
        descriptionNe: 'सोरा-२ भिडियो, हाम्रो एआई च्याट, देवनागरी भ्वाइस र भिडियो सम्पादक।',
        badge: 'Studio',
        keywords: ['studio', 'workbench', 'sora', 'hamroai', 'voice', 'audio', 'video', 'editor', 'chat'],
        actionType: 'navigate',
        targetId: 'studio-bento',
      },
      {
        id: 'sec-consulting',
        category: 'section',
        titleEn: 'Enterprise AI Consulting & Architecture',
        titleNe: 'संस्थागत एआई परामर्श तथा इन्जिनियरिङ',
        descriptionEn: 'Custom 2-week MVP sprints, Devanagari OCR, NRB audit compliance, and WhatsApp banking bot.',
        descriptionNe: '२-हप्ते प्रोटोटाइप स्प्रिन्ट, देवनागरी ओसीआर, एनआरबी अडिट तथा बैंकिङ एजेन्ट।',
        badge: 'Services',
        keywords: ['consulting', 'services', 'enterprise', 'advisory', 'paramarsha', 'sprint', 'architecture', 'pricing'],
        actionType: 'navigate',
        targetId: 'consulting',
      },
      {
        id: 'sec-directory',
        category: 'section',
        titleEn: 'Verified AI Tools Directory (Nepal-Ready)',
        titleNe: 'प्रमाणित एआई टुल्स डाइरेक्टरी',
        descriptionEn: 'Filter 20+ verified tools supporting eSewa, Khalti, Nepali cards, and local workflows.',
        descriptionNe: 'नेपालमा चल्ने २०+ एआई टुल्स, eSewa र खल्ती भुक्तानी मार्गनिर्देशन।',
        badge: 'Directory',
        keywords: ['tools', 'directory', 'chatgpt', 'claude', 'deepseek', 'esewa', 'khalti', 'dollar card', 'calculator'],
        actionType: 'navigate',
        targetId: 'tools-directory',
      },
      {
        id: 'sec-free-tools',
        category: 'section',
        titleEn: 'Free AI Tools, APIs & Free Tiers in Nepal',
        titleNe: 'नि:शुल्क एआई टुल्स र खुला एपीआई',
        descriptionEn: 'Explore top free AI models, DeepSeek R1, Groq high-speed tokens, and zero-dollar solutions.',
        descriptionNe: 'नि:शुल्क एआई मोडेल, DeepSeek R1 र Groq खुला एपीआई।',
        badge: 'Free Tier',
        keywords: ['free', 'open source', 'apis', 'deepseek', 'groq', 'nisshulka', 'zero dollar'],
        actionType: 'navigate',
        targetId: 'free-ai-tools',
      },
      {
        id: 'sec-automation',
        category: 'section',
        titleEn: 'AI Automation Workflows for Nepal',
        titleNe: 'स्वचालित एआई कार्यप्रवाह',
        descriptionEn: 'Automated invoice parsing, Devanagari KYC extraction, and social media scheduling.',
        descriptionNe: 'स्वचालित बिलिङ, नागरिकता KYC र सामाजिक सञ्जाल व्यवस्थापन।',
        badge: 'Automation',
        keywords: ['automation', 'workflows', 'make', 'n8n', 'zapier', 'invoice', 'kyc'],
        actionType: 'navigate',
        targetId: 'automation',
      },
      {
        id: 'sec-daily',
        category: 'section',
        titleEn: 'Daily Essential AI Tools (Office & School)',
        titleNe: 'दैनिक प्रयोगका अत्यावश्यक एआई टुल्स',
        descriptionEn: 'Essential everyday AI for students, writers, developers, and office productivity.',
        descriptionNe: 'विद्यार्थी, कार्यालय र लेखकहरूका लागि दैनिक एआई।',
        badge: 'Essentials',
        keywords: ['daily', 'essentials', 'student', 'office', 'writing', 'dainik'],
        actionType: 'navigate',
        targetId: 'daily-tools',
      },
      {
        id: 'sec-case-studies',
        category: 'section',
        titleEn: 'Case Studies & Production Deployments',
        titleNe: 'केस स्टडी तथा सफलताका कथाहरू',
        descriptionEn: 'Real-world implementations in Himalayan Bank, Trekking agencies, and Healthcare.',
        descriptionNe: 'नेपालका बैंक, पर्यटन र स्वास्थ्य संस्थामा एआई सफलता।',
        badge: 'Case Studies',
        keywords: ['case studies', 'success stories', 'banks', 'himalayan', 'trekking', 'healthcare'],
        actionType: 'navigate',
        targetId: 'case-studies',
      },
      {
        id: 'sec-faq',
        category: 'section',
        titleEn: 'Frequently Asked Questions (FAQ)',
        titleNe: 'प्राय: सोधिने प्रश्नहरू (FAQ)',
        descriptionEn: 'Answers to eSewa/Khalti billing, $500 Dollar Card, Devanagari OCR accuracy, and NRB laws.',
        descriptionNe: 'eSewa भुक्तानी, डलर कार्ड, राष्ट्र बैंक नियम र शुद्धतासम्बन्धी प्रश्नोत्तर।',
        badge: 'FAQ',
        keywords: ['faq', 'questions', 'help', 'esewa payment', 'dollar card limit', 'prashna'],
        actionType: 'navigate',
        targetId: 'faq',
      },
      {
        id: 'sec-contact',
        category: 'section',
        titleEn: 'Contact & Scoping Inquiry',
        titleNe: 'सम्पर्क तथा परामर्श फाराम',
        descriptionEn: 'Reach out to our Kathmandu engineering lab via WhatsApp, email, or direct consultation booking.',
        descriptionNe: 'काठमाडौँ इन्जिनियरिङ ल्याबसँग ह्वाट्सएप वा ईमेल मार्फत सिधै जोडिनुहोस्।',
        badge: 'Contact',
        keywords: ['contact', 'email', 'phone', 'whatsapp', 'address', 'kathmandu', 'samparka'],
        actionType: 'navigate',
        targetId: 'contact',
      },
      {
        id: 'sec-admin',
        category: 'section',
        titleEn: 'Admin Control Center & Leads Hub',
        titleNe: 'प्रशासक प्यानल (Admin Dashboard & Studio Sync)',
        descriptionEn: 'Live administrative dashboard, pending consulting leads tracker, and studio.nepalai.tech synchronization.',
        descriptionNe: 'प्रत्यक्ष परामर्श लिड, स्टुडियो प्रयोगकर्ता र मूल्य निर्धारण व्यवस्थापन।',
        badge: 'Admin Panel',
        keywords: ['admin', 'panel', 'dashboard', 'leads', 'studio', 'config', 'settings', 'prashasak', 'tokens'],
        actionType: 'navigate',
        targetId: 'admin-modal',
      },
    ];
    items.push(...sections);

    // 1B. AI Learning Academy Chapters
    ACADEMY_CHAPTERS.forEach((ch, idx) => {
      items.push({
        id: `academy-mod-${ch.id}`,
        category: 'section',
        titleEn: `Academy ${ch.number}: ${ch.titleEn}`,
        titleNe: `एकेडेमी पाठ ${ch.number}: ${ch.titleNe}`,
        descriptionEn: ch.subtitleEn,
        descriptionNe: ch.subtitleNe,
        badge: idx < 2 ? 'Free Preview' : 'Academy',
        keywords: [ch.titleEn.toLowerCase(), ch.titleNe.toLowerCase(), 'academy', 'lesson', 'module', `lesson ${ch.number}`],
        actionType: 'navigate',
        targetId: `academy:${ch.id}`,
      });
    });

    // 1C. All 14 Daily Nepal Utilities
    TOOL_SEO_REGISTRY.forEach((toolSeo) => {
      items.push({
        id: `daily-util-${toolSeo.tab}`,
        category: 'section',
        titleEn: toolSeo.name,
        titleNe: toolSeo.name,
        descriptionEn: toolSeo.description,
        descriptionNe: toolSeo.ogDescription,
        badge: 'Daily Tool',
        keywords: toolSeo.keywords.split(',').map((k) => k.trim().toLowerCase()),
        actionType: 'navigate',
        targetId: `daily:${toolSeo.tab}`,
      });
    });

    // 2. AI Tools from Directory
    NEPAL_AI_TOOLS.forEach((tool) => {
      items.push({
        id: `tool-${tool.id}`,
        category: 'tool',
        titleEn: tool.name,
        titleNe: `${tool.name} (नेपाल-तयार)`,
        descriptionEn: tool.description,
        descriptionNe: `${tool.category} • $${tool.monthlyPriceUsd}/mo (रू ${Math.round(tool.monthlyPriceUsd * 135).toLocaleString()}) • ${tool.paymentDetails}`,
        badge: tool.category,
        extraInfo: `$${tool.monthlyPriceUsd}/mo • NPR ${Math.round(tool.monthlyPriceUsd * 135).toLocaleString()}`,
        keywords: [
          tool.name.toLowerCase(),
          tool.category.toLowerCase(),
          tool.paymentDetails.toLowerCase(),
          tool.keyCapability.toLowerCase(),
          tool.nepalPaymentStatus.toLowerCase(),
          tool.worksInNepal.toLowerCase(),
          (tool.businessUsageTier || '').toLowerCase(),
          'ai tool',
          'software',
        ],
        actionType: 'navigate',
        targetId: 'tools-directory',
      });
    });

    // 3. Consulting Offerings
    CONSULTING_OFFERINGS.forEach((offering) => {
      items.push({
        id: `consulting-${offering.id}`,
        category: 'consulting',
        titleEn: offering.title,
        titleNe: offering.title,
        descriptionEn: `${offering.subtitle} — Starting from ${offering.startingPriceNpr} (${offering.startingPriceUsd}).`,
        descriptionNe: `${offering.subtitle} — सुरुवाती लागत: ${offering.startingPriceNpr} (${offering.startingPriceUsd})।`,
        badge: offering.tier,
        extraInfo: `${offering.startingPriceNpr} (${offering.startingPriceUsd})`,
        keywords: [
          offering.title.toLowerCase(),
          offering.subtitle.toLowerCase(),
          offering.tier.toLowerCase(),
          ...(offering.deliverables || []).map(d => d.toLowerCase()),
          'consulting',
          'service',
          'advisory',
          'paramarsha',
        ],
        actionType: 'consultation',
        consultingServiceTitle: offering.title,
      });
    });

    // 4. FAQ Topics
    FAQ_ITEMS.forEach((faq) => {
      items.push({
        id: `faq-${faq.id}`,
        category: 'faq',
        titleEn: faq.questionEn,
        titleNe: faq.questionNe,
        descriptionEn: faq.answerEn,
        descriptionNe: faq.answerNe,
        badge: faq.category,
        keywords: [
          faq.questionEn.toLowerCase(),
          faq.questionNe.toLowerCase(),
          faq.answerEn.toLowerCase(),
          faq.answerNe.toLowerCase(),
          ...(faq.tags || []).map(t => t.toLowerCase()),
          'faq',
          'help',
          'question',
          'prashna',
        ],
        actionType: 'faq',
        targetId: 'faq',
      });
    });

    return items;
  }, [liveTrends]);

  // Filtered items based on query and category
  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    
    return allSearchItems.filter((item) => {
      // Category filter
      if (selectedCategory !== 'all') {
        if (selectedCategory === 'trends' && item.category !== 'trend') return false;
        if (selectedCategory === 'tools' && item.category !== 'tool') return false;
        if (selectedCategory === 'consulting' && item.category !== 'consulting') return false;
        if (selectedCategory === 'sections' && item.category !== 'section') return false;
        if (selectedCategory === 'faqs' && item.category !== 'faq') return false;
      }

      // Empty query shows curated top essentials
      if (!q) {
        return true;
      }

      // Multilingual matching across title, descriptions, and keyword tokens
      const matchesEn = item.titleEn.toLowerCase().includes(q) || item.descriptionEn.toLowerCase().includes(q);
      const matchesNe = item.titleNe.toLowerCase().includes(q) || item.descriptionNe.toLowerCase().includes(q);
      const matchesKeywords = item.keywords.some((kw) => kw.includes(q));
      const matchesBadge = item.badge?.toLowerCase().includes(q);

      return matchesEn || matchesNe || matchesKeywords || matchesBadge;
    });
  }, [allSearchItems, query, selectedCategory]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setQuery(initialQuery || '');
      setSelectedIndex(0);
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [isOpen, initialQuery]);

  // Handle Keyboard navigation inside modal
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev < filteredResults.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : filteredResults.length - 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredResults[selectedIndex]) {
          handleSelectItem(filteredResults[selectedIndex]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredResults, selectedIndex]);

  // Reset selectedIndex when results change
  useEffect(() => {
    setSelectedIndex(0);
  }, [query, selectedCategory]);

  // Auto-scroll selected item into view
  useEffect(() => {
    if (listRef.current) {
      const activeEl = listRef.current.querySelector(`[data-index="${selectedIndex}"]`) as HTMLElement;
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [selectedIndex]);

  const handleSelectItem = (item: SearchResultItem) => {
    onClose();

    if (item.actionType === 'trends' && item.trendsPath && onOpenTrendsRoute) {
      onOpenTrendsRoute(item.trendsPath);
    } else if (item.actionType === 'consultation' && onOpenConsultation) {
      onOpenConsultation(item.consultingServiceTitle || item.titleEn);
    } else if (item.targetId === 'admin-modal') {
      if (onOpenAdminPanel) {
        onOpenAdminPanel();
      }
    } else if (item.actionType === 'navigate' || item.actionType === 'faq') {
      if (item.targetId) {
        if (onNavigateSection) {
          onNavigateSection(item.targetId);
        } else if (onSelectPage) {
          const fallbackMap: Record<string, string> = {
            hero: 'home',
            about: 'home',
            'studio-bento': 'command-center',
            consulting: 'consulting',
            'tools-directory': 'directory',
            'free-ai-tools': 'free',
            automation: 'free',
            'daily-tools': 'daily',
            'case-studies': 'consulting',
            faq: 'compliance',
            contact: 'compliance',
          };
          onSelectPage(fallbackMap[item.targetId] || 'home');
        } else {
          const el = document.getElementById(item.targetId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    }
  };

  const getCategoryIcon = (cat: SearchResultItem['category']) => {
    switch (cat) {
      case 'trend':
        return TrendingUp;
      case 'tool':
        return Cpu;
      case 'consulting':
        return Briefcase;
      case 'faq':
        return HelpCircle;
      case 'section':
      default:
        return Compass;
    }
  };

  const categories: { id: SearchCategory; labelEn: string; labelNe: string; count: number }[] = [
    { id: 'all', labelEn: 'All Results', labelNe: 'सबै नतिजाहरू', count: allSearchItems.length },
    { id: 'trends', labelEn: 'Live Trends', labelNe: 'ताजा ट्रेन्ड्स', count: allSearchItems.filter(i => i.category === 'trend').length },
    { id: 'tools', labelEn: 'AI Tools', labelNe: 'एआई टुल्स', count: allSearchItems.filter(i => i.category === 'tool').length },
    { id: 'consulting', labelEn: 'Consulting', labelNe: 'परामर्श सेवा', count: allSearchItems.filter(i => i.category === 'consulting').length },
    { id: 'sections', labelEn: 'Sections', labelNe: 'पृष्ठ खण्डहरू', count: allSearchItems.filter(i => i.category === 'section').length },
    { id: 'faqs', labelEn: 'FAQs', labelNe: 'प्रश्नोत्तर (FAQ)', count: allSearchItems.filter(i => i.category === 'faq').length },
  ];

  const popularPills = [
    { labelEn: 'eSewa & Khalti', labelNe: 'eSewa र Khalti', query: 'esewa' },
    { labelEn: 'Devanagari OCR', labelNe: 'देवनागरी ओसीआर', query: 'ocr' },
    { labelEn: '$500 Dollar Card', labelNe: '$५०० डलर कार्ड', query: 'dollar card' },
    { labelEn: 'HamroAI LLM', labelNe: 'हाम्रो एआई च्याट', query: 'hamroai' },
    { labelEn: 'DeepSeek R1', labelNe: 'DeepSeek R1', query: 'deepseek' },
    { labelEn: 'Sora-2 Video', labelNe: 'सोरा-२ भिडियो', query: 'sora' },
    { labelEn: 'NRB Compliance', labelNe: 'NRB निर्देशिका', query: 'nrb' },
  ];

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-3 sm:p-6 sm:pt-14 bg-[#060E1E]/65 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
      role="presentation"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Global Search and Quick Navigation"
        initial={{ opacity: 0, scale: 0.97, y: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: -8 }}
        transition={{ duration: 0.18 }}
        className={`relative w-full max-w-3xl rounded-2xl border overflow-hidden flex flex-col max-h-[86vh] ${
          isDark
            ? 'border-blue-200/15 bg-[#0B1528] text-slate-100 shadow-[0_24px_80px_rgba(0,0,0,0.65)]'
            : 'border-[#D5E0EE] bg-white text-slate-900 shadow-[0_24px_70px_rgba(11,29,58,0.22)]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className={`relative flex items-center px-4 sm:px-6 py-3.5 border-b gap-3 ${
          isDark ? 'border-white/10' : 'border-[#E6EDF5]'
        }`}>
          <Search className="h-[18px] w-[18px] text-[#0E63E5] dark:text-[#60A5FA] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isNepali
                ? 'एआई टुल्स, परामर्श, FAQ वा पृष्ठ खोज्नुहोस्... (उदा. eSewa, OCR, HamroAI)'
                : 'Search AI tools, consulting, FAQs, or guides... (e.g. eSewa, OCR, Sora)'
            }
            className={`w-full min-w-0 bg-transparent text-sm sm:text-[15px] font-medium focus:outline-hidden ${
              isDark ? 'text-white placeholder-slate-400' : 'text-slate-950 placeholder-slate-500'
            }`}
            aria-label="Global search input"
          />

          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer shrink-0 ${
                isDark ? 'text-slate-300 hover:text-white hover:bg-white/10' : 'text-slate-500 hover:text-slate-950 hover:bg-slate-100'
              }`}
              aria-label="Clear search query"
            >
              <X className="h-4 w-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className={`hidden sm:inline-flex items-center justify-center px-2.5 py-1 rounded-lg border text-[11px] font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              isDark
                ? 'bg-white/[0.06] border-white/15 text-slate-300 hover:text-white hover:bg-white/[0.12]'
                : 'bg-[#F5F8FC] border-[#D5E0EE] text-slate-600 hover:text-slate-950 hover:bg-[#EAF1FA]'
            }`}
            aria-label="Close search"
          >
            ESC
          </button>

          <button
            type="button"
            onClick={onClose}
            className={`sm:hidden p-1.5 rounded-lg cursor-pointer shrink-0 ${
              isDark ? 'text-slate-200 hover:text-white' : 'text-slate-700 hover:text-slate-950'
            }`}
            aria-label="Close search"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Category Filter Tabs (Underline style + pinned language toggle) */}
        <div className={`px-4 sm:px-6 border-b ${
          isDark ? 'border-white/10 bg-[#0B1528]' : 'border-[#E6EDF5] bg-white'
        }`}>
          <HorizontalScrollStrip
            ariaLabel={isNepali ? 'खोज वर्गहरू' : 'Search categories'}
            fadeColor={isDark ? '#0B1528' : '#FFFFFF'}
            tone={isDark ? 'dark' : 'light'}
            contentClassName="gap-4 sm:gap-5 pr-2"
            trailing={
              onSelectLanguage ? (
                <div className={`flex items-center pl-3 ml-2 border-l shrink-0 ${
                  isDark ? 'border-white/10' : 'border-[#E6EDF5]'
                }`}>
                  <button
                    type="button"
                    onClick={() => onSelectLanguage(language === 'en' ? 'ne' : 'en')}
                    className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      isDark
                        ? 'text-slate-200 hover:text-white hover:bg-white/[0.08]'
                        : 'text-[#0A3572] hover:bg-[#EEF4FC]'
                    }`}
                    aria-label={language === 'en' ? 'Switch search language to Nepali' : 'Switch search language to English'}
                  >
                    <Globe2 className="h-3.5 w-3.5 text-[#0E63E5] dark:text-[#60A5FA] shrink-0" aria-hidden="true" />
                    <span>{language === 'en' ? 'नेपाली' : 'EN'}</span>
                  </button>
                </div>
              ) : undefined
            }
          >
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative py-2.5 text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 border-b-2 -mb-px ${
                    isActive
                      ? isDark
                        ? 'border-[#60A5FA] text-white'
                        : 'border-[#0E63E5] text-[#0A3572]'
                      : isDark
                        ? 'border-transparent text-slate-400 hover:text-slate-200'
                        : 'border-transparent text-slate-600 hover:text-slate-950'
                  }`}
                >
                  <span>{isNepali ? cat.labelNe : cat.labelEn}</span>
                  <span className={`text-[11px] tabular-nums font-medium ${
                    isActive
                      ? isDark ? 'text-[#60A5FA]' : 'text-[#0E63E5]'
                      : isDark ? 'text-slate-500' : 'text-slate-400'
                  }`}>
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </HorizontalScrollStrip>
        </div>

        {/* Popular Queries Strip when query is empty */}
        {!query && (
          <div className={`px-4 sm:px-6 py-2 border-b text-xs ${
            isDark ? 'bg-[#0E1A31] border-white/10' : 'bg-[#F8FAFD] border-[#E6EDF5]'
          }`}>
            <HorizontalScrollStrip
              ariaLabel={isNepali ? 'लोकप्रिय खोज' : 'Trending searches'}
              fadeColor={isDark ? '#0E1A31' : '#F8FAFD'}
              tone={isDark ? 'dark' : 'light'}
              contentClassName="gap-1.5 pr-2"
              leading={
                <span className={`shrink-0 pr-2.5 text-xs font-medium whitespace-nowrap ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}>
                  {isNepali ? 'लोकप्रिय खोज:' : 'Trending:'}
                </span>
              }
            >
              {popularPills.map((pill, pIdx) => (
                <button
                  key={pIdx}
                  type="button"
                  onClick={() => setQuery(pill.query)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                    isDark
                      ? 'bg-white/[0.04] hover:bg-[#17305E] hover:text-white hover:border-blue-400/35 border-white/10 text-slate-200'
                      : 'bg-white hover:bg-[#EEF4FC] hover:text-[#0A3572] hover:border-[#BFD6F6] border-[#DCE5F1] text-slate-700'
                  }`}
                >
                  {isNepali ? pill.labelNe : pill.labelEn}
                </button>
              ))}
            </HorizontalScrollStrip>
          </div>
        )}

        {/* Unified AI Engine Query Bridges: Hamro AI, Studio, Perplexity, ChatGPT, Claude, DeepSeek */}
        <div className={`px-4 sm:px-6 py-2 border-b text-xs ${
          isDark ? 'bg-[#0D1E3B]/75 border-blue-300/12' : 'bg-[#F1F6FD] border-[#DCE7F6]'
        }`}>
          <HorizontalScrollStrip
            ariaLabel={isNepali ? 'एआई इन्जिनहरू' : 'AI Engines'}
            fadeColor={isDark ? '#0D1E3B' : '#F1F6FD'}
            tone={isDark ? 'dark' : 'light'}
            contentClassName="gap-1.5 pr-2"
            leading={
              <span className={`shrink-0 pr-2.5 font-semibold inline-flex items-center gap-1.5 whitespace-nowrap ${
                isDark ? 'text-[#93C5FD]' : 'text-[#0A3572]'
              }`}>
                <Sparkles className="h-3.5 w-3.5 text-[#0E63E5] dark:text-[#60A5FA]" aria-hidden="true" />
                <span>{isNepali ? 'एआई इन्जिन:' : 'AI Engines:'}</span>
              </span>
            }
          >
            {onOpenHamroAI && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenHamroAI();
                }}
                className={`px-2.5 py-1 rounded-md border transition-colors font-semibold inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap cursor-pointer ${
                  isDark
                    ? 'bg-[#0E63E5] border-[#3B82F6] text-white hover:bg-[#1D72F3]'
                    : 'bg-[#0A3572] border-[#0A3572] text-white hover:bg-[#0E4A9E]'
                }`}
              >
                <HamroAIAvatar size="xs" />
                <span>{isNepali ? 'हाम्रो एआई च्याट' : 'Hamro AI Chat'}</span>
              </button>
            )}

            <a
              href="https://studio.nepalai.tech"
              target="_blank"
              rel="noopener noreferrer"
              className={`px-2.5 py-1 rounded-md border transition-colors font-semibold inline-flex items-center gap-1 shrink-0 whitespace-nowrap ${
                isDark
                  ? 'bg-white/[0.05] border-blue-200/15 text-[#93C5FD] hover:text-white hover:bg-white/[0.1]'
                  : 'bg-white border-[#CBD8EA] text-[#0A3572] hover:bg-[#EBF4FF] hover:border-[#9EC0EE]'
              }`}
            >
              <span>studio.nepalai.tech</span>
              <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
            </a>

            <a
              href={`https://www.perplexity.ai/search?q=${encodeURIComponent(query ? query + ' in Nepal context' : 'Nepal AI sovereign tools NRB compliance')}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-2.5 py-1 rounded-md border transition-colors font-medium inline-flex items-center gap-1 shrink-0 whitespace-nowrap ${
                isDark
                  ? 'bg-white/[0.04] border-white/12 text-slate-200 hover:text-white hover:bg-white/[0.1]'
                  : 'bg-white border-[#D5E0EE] text-slate-700 hover:text-[#0A3572] hover:bg-[#EEF4FC]'
              }`}
            >
              <span>Perplexity Pro</span>
              <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
            </a>

            <a
              href={`https://chatgpt.com/?q=${encodeURIComponent(query ? query : 'Nepal AI enterprise consulting')}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-2.5 py-1 rounded-md border transition-colors font-medium inline-flex items-center gap-1 shrink-0 whitespace-nowrap ${
                isDark
                  ? 'bg-white/[0.04] border-white/12 text-slate-200 hover:text-white hover:bg-white/[0.1]'
                  : 'bg-white border-[#D5E0EE] text-slate-700 hover:text-[#0A3572] hover:bg-[#EEF4FC]'
              }`}
            >
              <span>ChatGPT</span>
              <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
            </a>

            <a
              href={`https://claude.ai/new?q=${encodeURIComponent(query ? query : 'Architecture for sovereign LLM in Nepal')}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-2.5 py-1 rounded-md border transition-colors font-medium inline-flex items-center gap-1 shrink-0 whitespace-nowrap ${
                isDark
                  ? 'bg-white/[0.04] border-white/12 text-slate-200 hover:text-white hover:bg-white/[0.1]'
                  : 'bg-white border-[#D5E0EE] text-slate-700 hover:text-[#0A3572] hover:bg-[#EEF4FC]'
              }`}
            >
              <span>Claude 3.7</span>
              <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
            </a>

            <a
              href={`https://chat.deepseek.com/?q=${encodeURIComponent(query ? query : 'DeepSeek R1 reasoning')}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-2.5 py-1 rounded-md border transition-colors font-medium inline-flex items-center gap-1 shrink-0 whitespace-nowrap ${
                isDark
                  ? 'bg-white/[0.04] border-white/12 text-slate-200 hover:text-white hover:bg-white/[0.1]'
                  : 'bg-white border-[#D5E0EE] text-slate-700 hover:text-[#0A3572] hover:bg-[#EEF4FC]'
              }`}
            >
              <span>DeepSeek R1</span>
              <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
            </a>
          </HorizontalScrollStrip>
        </div>

        {/* Results List */}
        <div
          ref={listRef}
          className="flex-1 overflow-y-auto overscroll-contain p-2.5 sm:p-3 space-y-1 max-h-[50vh]"
          role="listbox"
        >
          {filteredResults.length === 0 ? (
            <div className="py-12 px-4 text-center space-y-2.5">
              <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${
                isDark ? 'bg-white/[0.04] border-white/12 text-slate-300' : 'bg-[#F5F8FC] border-[#DCE5F1] text-slate-600'
              }`}>
                <Search className="h-5 w-5" />
              </div>
              <p className={`text-sm font-semibold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                {isNepali ? `"${query}" को लागि कुनै नतिजा फेला परेन` : `No matches found for "${query}"`}
              </p>
              <p className={`text-xs max-w-sm mx-auto ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {isNepali
                  ? 'कृपया अन्य नेपाली वा अंग्रेजी शब्दहरू (उदा: eSewa, OCR, HamroAI, Consulting) प्रयोग गर्नुहोस्।'
                  : 'Try searching for keywords like eSewa, Devanagari, Cloud, NRB, or Consulting.'}
              </p>
            </div>
          ) : (
            filteredResults.map((item, index) => {
              const isSelected = index === selectedIndex;
              const IconComp = getCategoryIcon(item.category);

              return (
                <div
                  key={item.id}
                  data-index={index}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelectItem(item)}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`px-3 py-2.5 rounded-xl transition-colors cursor-pointer flex items-center justify-between gap-3 group border ${
                    isSelected
                      ? isDark
                        ? 'bg-[#12264A]/85 border-blue-400/35 text-white'
                        : 'bg-[#F0F6FF] border-[#C5DAF5] text-slate-950'
                      : isDark
                        ? 'hover:bg-white/[0.04] border-transparent text-slate-100'
                        : 'hover:bg-[#F7FAFE] border-transparent text-slate-900'
                  }`}
                >
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? isDark
                          ? 'bg-[#0E63E5] text-white'
                          : 'bg-[#0E63E5] text-white'
                        : isDark
                          ? 'bg-white/[0.06] text-[#93C5FD]'
                          : 'bg-[#F1F5FB] text-[#0A3572]'
                    }`}>
                      <IconComp className="h-4 w-4" aria-hidden="true" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-x-2 gap-y-0.5 flex-wrap">
                        <span className="font-display text-sm font-semibold tracking-[-0.01em]">
                          {isNepali ? item.titleNe : item.titleEn}
                        </span>

                        {item.badge && (
                          <span className={`text-[11px] font-medium ${
                            isSelected
                              ? isDark ? 'text-[#93C5FD]' : 'text-[#0E63E5]'
                              : isDark ? 'text-slate-400' : 'text-slate-500'
                          }`}>
                            · {item.badge}
                          </span>
                        )}

                        {item.extraInfo && (
                          <span className={`text-[11px] font-medium tabular-nums ${
                            isDark ? 'text-[#60A5FA]' : 'text-[#0A3572]'
                          }`}>
                            · {item.extraInfo}
                          </span>
                        )}
                      </div>

                      <p className={`text-xs mt-0.5 line-clamp-2 leading-relaxed ${
                        isSelected
                          ? isDark ? 'text-slate-200' : 'text-slate-700'
                          : isDark ? 'text-slate-400' : 'text-slate-600'
                      }`}>
                        {isNepali ? item.descriptionNe : item.descriptionEn}
                      </p>
                    </div>
                  </div>

                  {/* Action Indicator */}
                  <div className="shrink-0 self-center">
                    <div className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-all whitespace-nowrap ${
                      isSelected
                        ? isDark
                          ? 'bg-[#60A5FA] text-[#071225]'
                          : 'bg-[#0E63E5] text-white'
                        : isDark
                          ? 'text-slate-400 opacity-0 group-hover:opacity-100'
                          : 'text-slate-500 opacity-0 group-hover:opacity-100'
                    }`}>
                      <span className="hidden sm:inline">
                        {item.actionType === 'consultation'
                          ? isNepali ? 'परामर्श' : 'Book Scope'
                          : isNepali ? 'खोल्नुहोस्' : 'Open'}
                      </span>
                      <CornerDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Shortcut Helper Bar */}
        <div className={`px-4 sm:px-6 py-2.5 border-t flex flex-wrap items-center justify-between gap-2 text-xs ${
          isDark ? 'border-white/10 text-slate-400 bg-[#091222]' : 'border-[#E6EDF5] text-slate-500 bg-[#F8FAFD]'
        }`}>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <kbd className={`px-1.5 py-0.5 rounded text-[11px] font-medium border ${
                isDark ? 'bg-white/[0.08] border-white/15 text-slate-200' : 'bg-white border-[#D5E0EE] text-slate-700'
              }`}>↑↓</kbd>
              <span>{isNepali ? 'सार्नुहोस्' : 'Navigate'}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <kbd className={`px-1.5 py-0.5 rounded text-[11px] font-medium border ${
                isDark ? 'bg-white/[0.08] border-white/15 text-slate-200' : 'bg-white border-[#D5E0EE] text-slate-700'
              }`}>↵</kbd>
              <span>{isNepali ? 'छान्नुहोस्' : 'Open'}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <kbd className={`px-1.5 py-0.5 rounded text-[11px] font-medium border ${
                isDark ? 'bg-white/[0.08] border-white/15 text-slate-200' : 'bg-white border-[#D5E0EE] text-slate-700'
              }`}>ESC</kbd>
              <span>{isNepali ? 'बन्द' : 'Close'}</span>
            </span>
          </div>

          <span className={`font-semibold tracking-tight ${isDark ? 'text-slate-300' : 'text-[#0A3572]'}`}>
            nepalai.tech
          </span>
        </div>
      </motion.div>
    </div>
  );
};
