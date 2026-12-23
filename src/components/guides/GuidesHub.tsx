import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Search,
  User,
} from 'lucide-react';
import { Language, ThemeMode } from '../../types';
import { SEO_PILLAR_GUIDES, SeoPillarGuide } from '../../data/seoPillarGuides';

interface GuidesHubProps {
  theme: ThemeMode;
  language: Language;
  activeSlug?: string;
  onSelectGuide: (slug?: string) => void;
  onNavigatePath: (path: string) => void;
}

const CATEGORIES: Array<'All' | SeoPillarGuide['category']> = [
  'All',
  'LLM Basics',
  'Free AI',
  'Learning',
  'Prompting',
  'Developers',
  'Nepal AI',
];

export const GuidesHub: React.FC<GuidesHubProps> = ({
  theme,
  language,
  activeSlug,
  onSelectGuide,
  onNavigatePath,
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | SeoPillarGuide['category']>('All');

  const activeGuide = activeSlug
    ? SEO_PILLAR_GUIDES.find((g) => g.slug === activeSlug)
    : undefined;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SEO_PILLAR_GUIDES.filter((guide) => {
      if (selectedCategory !== 'All' && guide.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        guide.titleEn.toLowerCase().includes(q) ||
        guide.titleNe.toLowerCase().includes(q) ||
        guide.descriptionEn.toLowerCase().includes(q) ||
        guide.keywords.toLowerCase().includes(q)
      );
    });
  }, [query, selectedCategory]);

  if (activeGuide) {
    return (
      <article
        className={`mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 ${
          isDark ? 'text-slate-100' : 'text-[#0A254E]'
        }`}
      >
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
          <button
            type="button"
            onClick={() => onNavigatePath('/')}
            className="hover:underline cursor-pointer"
          >
            {isNe ? 'गृह' : 'Home'}
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() => onSelectGuide(undefined)}
            className="inline-flex items-center gap-1 hover:underline cursor-pointer text-[#0E63E5] dark:text-[#60A5FA] font-semibold"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{isNe ? 'AI गाइडहरू' : 'AI Guides'}</span>
          </button>
          <span>/</span>
          <span className="truncate max-w-[240px]">{activeGuide.category}</span>
        </nav>

        <header className={`border-b pb-6 mb-8 ${isDark ? 'border-white/10' : 'border-[#D6E4F7]'}`}>
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#0E63E5] dark:text-[#60A5FA] mb-2">
            {activeGuide.category}
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
            {isNe ? activeGuide.titleNe : activeGuide.titleEn}
          </h1>
          <p className={`mt-2 text-sm font-medium ${isDark ? 'text-slate-300' : 'text-[#3B5B85]'}`}>
            {isNe ? activeGuide.titleEn : activeGuide.titleNe}
          </p>

          <div className={`mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-[#0E63E5] dark:text-[#60A5FA]" />
              <a
                href={activeGuide.authorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:underline"
              >
                {activeGuide.authorName}
              </a>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              <span>
                {isNe ? 'अद्यावधिक:' : 'Updated:'} {activeGuide.updatedDate}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              <span>{activeGuide.readingTimeMin} {isNe ? 'मिनेट पढाइ' : 'min read'}</span>
            </span>
          </div>
        </header>

        {/* Answer-first TL;DR box */}
        <section
          className={`rounded-2xl border p-5 mb-8 ${
            isDark ? 'border-sky-400/25 bg-sky-500/[0.06]' : 'border-[#BFD7F7] bg-[#EEF5FF]'
          }`}
        >
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#0E63E5] dark:text-[#60A5FA] mb-2">
            {isNe ? 'मुख्य सारांश' : 'Quick Answer & Key Takeaways'}
          </h2>
          <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-100' : 'text-[#0A254E]'}`}>
            {isNe ? activeGuide.summaryNe : activeGuide.summaryEn}
          </p>
          <ul className="mt-4 space-y-2">
            {activeGuide.takeawaysEn.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed">
                <CheckCircle2 className="h-4 w-4 text-[#0E63E5] dark:text-[#60A5FA] shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Main editorial sections */}
        <div className="space-y-8">
          {activeGuide.sections.map((section, idx) => (
            <section key={idx} className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                {isNe ? section.headingNe : section.headingEn}
              </h2>
              {(isNe ? section.paragraphsNe : section.paragraphsEn).map((p, pIdx) => (
                <p key={pIdx} className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-200' : 'text-[#1E3B63]'}`}>
                  {p}
                </p>
              ))}
              {(isNe && section.bulletsNe ? section.bulletsNe : section.bulletsEn) && (
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
                  {(isNe && section.bulletsNe ? section.bulletsNe : section.bulletsEn)?.map((b, bIdx) => (
                    <li key={bIdx} className={isDark ? 'text-slate-200' : 'text-[#1E3B63]'}>
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              {section.table && (
                <div className={`overflow-x-auto rounded-xl border mt-4 ${isDark ? 'border-white/10' : 'border-[#D6E4F7]'}`}>
                  <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[480px]">
                    <thead className={isDark ? 'bg-white/[0.06] text-white' : 'bg-[#EEF5FF] text-[#0A254E]'}>
                      <tr>
                        {section.table.headers.map((h) => (
                          <th key={h} className="px-4 py-3 font-bold border-b border-inherit">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className={isDark ? 'border-b border-white/[0.07]' : 'border-b border-[#EDF2FA]'}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="px-4 py-3 align-top">
                              {cell.startsWith('/') ? (
                                <button
                                  type="button"
                                  onClick={() => onNavigatePath(cell)}
                                  className="text-[#0E63E5] dark:text-[#60A5FA] font-semibold hover:underline cursor-pointer"
                                >
                                  {cell}
                                </button>
                              ) : (
                                cell
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* FAQ Section matching FAQPage JSON-LD */}
        <section className={`mt-10 pt-8 border-t space-y-4 ${isDark ? 'border-white/10' : 'border-[#D6E4F7]'}`}>
          <h2 className="text-xl font-bold">
            {isNe ? 'बारम्बार सोधिने प्रश्नहरू (FAQ)' : 'Frequently Asked Questions'}
          </h2>
          <div className="space-y-3">
            {activeGuide.faqs.map((faq, idx) => (
              <div
                key={idx}
                className={`rounded-2xl border p-4 sm:p-5 ${
                  isDark ? 'border-white/10 bg-white/[0.03]' : 'border-[#D6E4F7] bg-white'
                }`}
              >
                <h3 className="text-sm sm:text-base font-bold">
                  {isNe ? faq.questionNe : faq.questionEn}
                </h3>
                <p className={`mt-2 text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-[#2B4770]'}`}>
                  {isNe ? faq.answerNe : faq.answerEn}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Next Steps */}
        <section className={`mt-10 pt-8 border-t ${isDark ? 'border-white/10' : 'border-[#D6E4F7]'}`}>
          <h2 className="text-base font-bold mb-3">
            {isNe ? 'अर्को उपयोगी कदम' : 'Explore Related Tools & Guides'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {activeGuide.relatedLinks.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => onNavigatePath(link.href)}
                className={`flex items-center justify-between gap-2 p-4 rounded-2xl border text-left text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  isDark
                    ? 'border-white/12 bg-white/[0.04] hover:bg-white/[0.08] text-white'
                    : 'border-[#CFE1F9] bg-[#F5F9FF] hover:bg-[#E8F1FD] text-[#0A254E]'
                }`}
              >
                <span>{isNe ? link.labelNe : link.labelEn}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#0E63E5] dark:text-[#60A5FA]" />
              </button>
            ))}
          </div>
        </section>
      </article>
    );
  }

  return (
    <section
      className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 ${
        isDark ? 'text-slate-100' : 'text-[#0A254E]'
      }`}
    >
      <header className="max-w-3xl space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E63E5] dark:text-[#60A5FA]">
          <BookOpen className="h-4 w-4" />
          <span>{isNe ? 'मूलभूत AI ज्ञान पुस्तकालय' : 'Original AI Research & Guides'}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          {isNe ? 'निःशुल्क AI, LLM र प्रम्प्ट गाइडहरू' : 'Free LLM, AI Chat & Learning Guides'}
        </h1>
        <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-[#335580]'}`}>
          {isNe
            ? 'शून्यदेखि व्यावहारिक AI निर्माणसम्म: टोकन, फ्री AI च्याट, प्रम्प्ट सूत्र, OpenRouter/Ollama र नेपालका दैनिक कर तथा व्यवसायिक उपयोगबारे प्रमाणित गाइडहरू।'
            : 'Clear, human-verified guides in English and Nepali covering Large Language Models, free AI chat tools, prompt engineering, local Ollama APIs, and practical AI for Nepal.'}
        </p>
      </header>

      {/* Search & Category Filters */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isNe ? 'गाइड खोज्नुहोस् (LLM, free AI, prompt)...' : 'Search guides (LLM, free AI, prompt)...'}
            className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#0E63E5] ${
              isDark ? 'bg-white/[0.04] border-white/15 text-white' : 'bg-white border-[#CFE1F9] text-[#0A254E]'
            }`}
          />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 snap-x snap-mandatory">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`snap-start shrink-0 px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#0E63E5] text-white'
                  : isDark
                    ? 'bg-white/[0.05] text-slate-300 hover:bg-white/[0.1]'
                    : 'bg-[#EEF5FF] text-[#2B4770] hover:bg-[#DFECFE]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((guide) => (
          <article
            key={guide.slug}
            className={`flex flex-col rounded-2xl border p-5 transition-all hover:shadow-lg ${
              isDark ? 'border-white/10 bg-white/[0.03] hover:border-sky-400/40' : 'border-[#D6E4F7] bg-white hover:border-[#0E63E5]/50'
            }`}
          >
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-bold text-[#0E63E5] dark:text-[#60A5FA]">{guide.category}</span>
              <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>
                {guide.readingTimeMin} {isNe ? 'मिनेट' : 'min'}
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-bold leading-snug">
              <button
                type="button"
                onClick={() => onSelectGuide(guide.slug)}
                className="text-left hover:text-[#0E63E5] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
              >
                {isNe ? guide.titleNe : guide.titleEn}
              </button>
            </h2>
            <p className={`mt-2 text-xs sm:text-sm leading-relaxed flex-1 ${isDark ? 'text-slate-300' : 'text-[#335580]'}`}>
              {isNe ? guide.descriptionNe : guide.descriptionEn}
            </p>
            <div className={`mt-4 pt-3 border-t flex items-center justify-between text-xs ${isDark ? 'border-white/10 text-slate-400' : 'border-[#EDF2FA] text-slate-500'}`}>
              <span>{guide.authorName}</span>
              <button
                type="button"
                onClick={() => onSelectGuide(guide.slug)}
                className="inline-flex items-center gap-1 font-bold text-[#0E63E5] dark:text-[#60A5FA] hover:underline cursor-pointer"
              >
                <span>{isNe ? 'पढ्नुहोस्' : 'Read Guide'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
