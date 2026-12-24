import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  Calendar,
  CheckCircle2,
  Clock,
  Search,
  Share2,
  User,
} from 'lucide-react';
import { Language, ThemeMode } from '../../types';
import { SEO_PILLAR_GUIDES, SeoPillarGuide } from '../../data/seoPillarGuides';
import { buildToolShareUrl, ViralSharePayload } from '../../utils/shareResultCards';
import { ShareResultModal } from '../ui/ShareResultModal';

interface GuidesHubProps {
  theme: ThemeMode;
  language: Language;
  activeSlug?: string;
  onSelectGuide: (slug?: string) => void;
  onNavigatePath: (path: string) => void;
}

const CATEGORIES: Array<'All' | SeoPillarGuide['category']> = [
  'All',
  'Nepal Tax',
  'Markets & EV',
  'LLM Basics',
  'Free AI',
  'Learning',
  'Prompting',
  'Developers',
  'Nepal AI',
];

function buildGuideSharePayload(guide: SeoPillarGuide, isNe: boolean): ViralSharePayload {
  const shareUrl = buildToolShareUrl(`guides/${guide.slug}`, {});
  const takeaways = guide.takeawaysEn.slice(0, 3);
  return {
    toolSlug: `guides/${guide.slug}`,
    kicker: `NEPALAI GUIDE · ${guide.category.toUpperCase()}`,
    title: isNe ? guide.titleNe : guide.titleEn,
    subtitle: isNe ? guide.titleEn : guide.titleNe,
    heroLabel: isNe ? 'पढ्ने समय र श्रेणी' : 'Reading Time & Edition',
    heroValue: `${guide.readingTimeMin} min · Bilingual EN/NE`,
    heroBadge: guide.primaryTool
      ? `${isNe ? 'अन्तर्क्रियात्मक उपकरण:' : 'Paired Tool:'} ${guide.primaryTool.href}`
      : `Updated ${guide.updatedDate}`,
    metrics: [
      {
        label: 'Key Point 1',
        value: (takeaways[0] || guide.summaryEn).slice(0, 44),
        accent: 'primary',
      },
      {
        label: 'Key Point 2',
        value: (takeaways[1] || guide.descriptionEn).slice(0, 44),
        accent: 'positive',
      },
      {
        label: 'Key Point 3',
        value: (takeaways[2] || `By ${guide.authorName}`).slice(0, 44),
      },
      {
        label: 'Author & Verify',
        value: `${guide.authorName} · ${guide.updatedDate}`,
      },
    ],
    footnote: 'Free Bilingual AI & Nepal Financial Guides · nepalai.tech/guides',
    shareUrl,
    fileNameBase: `nepalai-guide-${guide.slug}`,
    captionEn: `${guide.titleEn}\n\nKey takeaway: ${takeaways[0] || guide.descriptionEn}\n\nRead the full guide & run the free calculator: ${shareUrl}`,
    captionNe: `${guide.titleNe}\n\n${guide.descriptionNe}\n\nपूरा गाइड र निःशुल्क क्याल्कुलेटर हेर्नुहोस्: ${shareUrl}`,
    embedTitle: guide.titleEn,
  };
}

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
  const [sharePayload, setSharePayload] = useState<ViralSharePayload | null>(null);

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
        guide.descriptionNe.toLowerCase().includes(q) ||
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
            <span>{isNe ? 'AI र कर गाइडहरू' : 'AI & Tax Guides'}</span>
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

          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-xs ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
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
                <span className="tabular-nums">
                  {isNe ? 'अद्यावधिक:' : 'Updated:'} {activeGuide.updatedDate}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                <span className="tabular-nums">{activeGuide.readingTimeMin} {isNe ? 'मिनेट पढाइ' : 'min read'}</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {activeGuide.primaryTool && (
                <button
                  type="button"
                  onClick={() => onNavigatePath(activeGuide.primaryTool!.href)}
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#0E63E5] hover:bg-[#0B52C0] text-white px-4 py-2 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Calculator className="h-4 w-4 shrink-0" />
                  <span>{isNe ? activeGuide.primaryTool.labelNe : activeGuide.primaryTool.labelEn}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setSharePayload(buildGuideSharePayload(activeGuide, isNe))}
                className={`min-h-[44px] inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isDark
                    ? 'border-white/15 bg-white/[0.05] hover:bg-white/[0.1] text-white'
                    : 'border-[#CFE1F9] bg-white hover:bg-[#EEF5FF] text-[#0A254E]'
                }`}
              >
                <Share2 className="h-3.5 w-3.5 text-[#0E63E5] dark:text-[#60A5FA]" />
                <span>{isNe ? 'कार्ड सेयर गर्नुहोस्' : 'Share Guide Card'}</span>
              </button>
            </div>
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
          {activeGuide.primaryTool && (
            <div className={`mt-4 pt-4 border-t flex flex-wrap items-center justify-between gap-3 ${isDark ? 'border-sky-400/20' : 'border-[#CFE1F9]'}`}>
              <span className={`text-xs font-medium ${isDark ? 'text-sky-200' : 'text-[#1E3B63]'}`}>
                {isNe ? 'सैद्धान्तिक पढेपछि सिधै वास्तविक हिसाब चलाउनुहोस्:' : 'Apply this guide instantly using our verified Nepal calculator:'}
              </span>
              <button
                type="button"
                onClick={() => onNavigatePath(activeGuide.primaryTool!.href)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0E63E5] dark:text-[#60A5FA] hover:underline cursor-pointer"
              >
                <span>{isNe ? activeGuide.primaryTool.labelNe : activeGuide.primaryTool.labelEn}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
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
                            <td key={cIdx} className="px-4 py-3 align-top tabular-nums">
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

        <ShareResultModal
          isOpen={sharePayload !== null}
          onClose={() => setSharePayload(null)}
          payload={sharePayload}
          theme={theme}
          language={language}
        />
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
          <span>{isNe ? 'मूलभूत AI र नेपाल कर पुस्तकालय' : 'Original AI, Tax & Utility Guides (11)'}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          {isNe ? 'निःशुल्क AI, LLM, कर र NEPSE गाइडहरू' : 'Free LLM, Nepal Tax, NEPSE & AI Guides'}
        </h1>
        <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-[#335580]'}`}>
          {isNe
            ? 'टोकन र फ्री AI च्याटदेखि आ.व. २०८१/८२ आयकर, ५% IT निर्यात TDS, NEPSE CGT, EV सवारी कर र वि.सं. मिति पात्रोसम्मका ११ प्रमाणित द्विभाषी गाइडहरू।'
            : 'Clear, human-verified bilingual guides covering Large Language Models, free AI chat, Nepal FY 2081/82 salary tax, 5% IT export TDS, NEPSE CGT, EV road tax, and Bikram Sambat dates.'}
        </p>
      </header>

      {/* Search & Category Filters */}
      <div className="flex flex-col lg:flex-row gap-3 lg:items-center justify-between">
        <div className="relative w-full lg:max-w-sm shrink-0">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isNe ? 'गाइड खोज्नुहोस् (tax, NEPSE, LLM, EV)...' : 'Search guides (tax, NEPSE, LLM, EV)...'}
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
              className={`snap-start shrink-0 px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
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
              <span className={`tabular-nums ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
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
            <div className={`mt-4 pt-3 border-t flex items-center justify-between gap-2 text-xs ${isDark ? 'border-white/10 text-slate-400' : 'border-[#EDF2FA] text-slate-500'}`}>
              {guide.primaryTool ? (
                <button
                  type="button"
                  onClick={() => onNavigatePath(guide.primaryTool!.href)}
                  className="inline-flex items-center gap-1 font-medium hover:text-[#0E63E5] dark:hover:text-[#60A5FA] cursor-pointer truncate"
                >
                  <Calculator className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{guide.primaryTool.href}</span>
                </button>
              ) : (
                <span>{guide.authorName}</span>
              )}
              <button
                type="button"
                onClick={() => onSelectGuide(guide.slug)}
                className="inline-flex items-center gap-1 font-bold text-[#0E63E5] dark:text-[#60A5FA] hover:underline cursor-pointer shrink-0"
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

