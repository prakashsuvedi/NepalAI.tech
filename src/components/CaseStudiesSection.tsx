import React, { useState } from 'react';
import { CASE_STUDIES } from '../data/caseStudies';
import { CaseStudy, CaseStudyCategory, ThemeMode, Language } from '../types';
import { Layers, MapPin, Clock, ArrowRight } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import { HorizontalScrollStrip } from './ui/HorizontalScrollStrip';

interface CaseStudiesSectionProps {
  theme?: ThemeMode;
  language?: Language;
  onSelectCaseStudy: (caseStudy: CaseStudy) => void;
  onOpenConsultation: (serviceTitle?: string) => void;
}

const CATEGORIES: { id: CaseStudyCategory; label: string; nepali: string }[] = [
  { id: 'All', label: 'All Projects', nepali: 'सबै परियोजनाहरू' },
  { id: 'Fintech & KYC', label: 'Fintech & KYC', nepali: 'बैंकिङ र केवाइसी' },
  { id: 'Voice & NLP', label: 'Voice & NLP', nepali: 'भाषा र च्याटबट' },
  { id: 'Tourism & Edge', label: 'Tourism & Edge', nepali: 'पर्यटन र अफलाइन' },
  { id: 'Health & Gov', label: 'Health & Gov', nepali: 'स्वास्थ्य र सरकारी' },
  { id: 'AgriTech', label: 'AgriTech', nepali: 'कृषि प्रविधि' },
];

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({
  theme = 'dark',
  language = 'en',
  onSelectCaseStudy,
  onOpenConsultation,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CaseStudyCategory>('All');
  const isDark = theme === 'dark';
  const t = TRANSLATIONS[language];

  const filteredCaseStudies =
    selectedCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) => cs.category === selectedCategory);

  return (
    <section
      id="case-studies"
      className={`py-16 md:py-24 relative border-t transition-colors duration-300 ${
        isDark ? 'border-white/[0.08]' : 'border-slate-200 bg-slate-50/50'
      }`}
      aria-labelledby="case-studies-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-500/20">
          <div className="max-w-2xl">
            <div className={`flex items-center gap-2 text-xs mb-2 ${isDark ? 'text-cyan-400' : 'text-cyan-800'}`}>
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-['Noto_Sans_Devanagari'] font-semibold">
                {language === 'ne' ? 'सफल परियोजनाहरू' : 'Production Case Studies'}
              </span>
              <span className={isDark ? 'text-slate-500' : 'text-slate-400'} aria-hidden="true">•</span>
              <span className={`font-mono uppercase tracking-wider text-xs ${
                isDark ? 'text-slate-300' : 'text-slate-700'
              }`}>
                {t.caseStudies.badge}
              </span>
            </div>

            <h2
              id="case-studies-heading"
              className={`text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight font-display ${
                isDark ? 'text-white' : 'text-slate-950'
              }`}
            >
              <span className={`block text-xl sm:text-2xl mb-1 ${
                isDark ? 'text-slate-200' : 'text-slate-800'
              }`}>
                {language === 'ne' ? 'नेपालमा कार्यान्वयन गरिएका एआई परियोजनाहरू' : 'Proven Sovereign Deployments'}
              </span>
              <span>{t.caseStudies.title}</span>
            </h2>

            <p className={`mt-2 text-sm leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-slate-700'
            }`}>
              {t.caseStudies.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenConsultation('Custom AI Project Commission')}
            aria-label="Commission or propose a custom AI project"
            className={`self-start md:self-auto px-4 py-2.5 rounded-xl border text-xs font-semibold transition-colors flex items-center gap-1.5 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-cyan-500 cursor-pointer ${
              isDark
                ? 'bg-white/[0.05] border-white/15 text-slate-100 hover:text-white hover:border-cyan-400/60'
                : 'bg-white border-slate-300 text-slate-900 hover:border-cyan-600 hover:text-cyan-800 shadow-xs'
            }`}
          >
            <span className={language === 'ne' ? "font-['Noto_Sans_Devanagari']" : ''}>
              {language === 'ne' ? 'नयाँ परियोजना सुरु गर्नुहोस्' : 'Commission a Project'}
            </span>
            <ArrowRight className={`h-3.5 w-3.5 ${isDark ? 'text-cyan-400' : 'text-cyan-700'}`} aria-hidden="true" />
          </button>
        </div>

        {/* Minimalist Filter Tabs */}
        <HorizontalScrollStrip
          className="py-6"
          contentClassName="gap-2"
          role="tablist"
          ariaLabel="Filter case studies by industry domain"
          tone={isDark ? 'dark' : 'light'}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              type="button"
              aria-selected={selectedCategory === cat.id}
              aria-label={`Show ${cat.label} case studies`}
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap flex items-center gap-1.5 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-cyan-500 cursor-pointer ${
                selectedCategory === cat.id
                  ? isDark
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-xs'
                    : 'bg-cyan-700 text-white font-bold shadow-xs'
                  : isDark
                  ? 'bg-white/[0.03] border border-white/10 text-slate-300 hover:text-white'
                  : 'bg-white border border-slate-300 text-slate-700 hover:text-slate-950 shadow-xs'
              }`}
            >
              <span>{cat.label}</span>
              <span className="text-xs opacity-85 font-['Noto_Sans_Devanagari']">({cat.nepali})</span>
            </button>
          ))}
        </HorizontalScrollStrip>

        {/* Minimalist 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCaseStudies.map((study) => (
            <article
              key={study.id}
              tabIndex={0}
              role="button"
              aria-label={`View case study: ${study.title} for ${study.client}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectCaseStudy(study);
                }
              }}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors group cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                isDark
                  ? 'border-white/15 bg-white/[0.02] hover:border-cyan-400/50 hover:bg-white/[0.04]'
                  : 'border-slate-200 bg-white hover:border-cyan-500 shadow-xs'
              }`}
              onClick={() => onSelectCaseStudy(study)}
            >
              <div>
                {/* Category & Location */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`text-xs font-mono px-2 py-0.5 rounded border ${
                    isDark
                      ? 'border-cyan-500/35 bg-cyan-500/15 text-cyan-300'
                      : 'border-cyan-300 bg-cyan-50 text-cyan-900 font-semibold'
                  }`}>
                    {study.category}
                  </span>

                  <span className={`flex items-center gap-1 text-xs ${
                    isDark ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    <span>{study.location}</span>
                  </span>
                </div>

                <h3 className={`text-base font-bold mb-1.5 transition-colors ${
                  isDark ? 'text-white group-hover:text-cyan-300' : 'text-slate-950 group-hover:text-cyan-700'
                }`}>
                  {study.title}
                </h3>

                <p className={`text-xs mb-4 line-clamp-3 leading-relaxed ${
                  isDark ? 'text-slate-300' : 'text-slate-700'
                }`}>
                  {study.summary}
                </p>

                {/* Metrics */}
                <div className={`grid grid-cols-2 gap-2 mb-4 p-3 rounded-xl border tabular-nums ${
                  isDark ? 'border-white/10 bg-white/[0.03]' : 'border-slate-200 bg-slate-50'
                }`}>
                  {study.metrics.slice(0, 2).map((m, idx) => (
                    <div key={idx}>
                      <div className={`text-sm font-bold font-mono ${isDark ? 'text-white' : 'text-slate-950'}`}>
                        {m.value}
                      </div>
                      <div className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4" aria-label="Technologies used">
                  {study.technologies.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className={`rounded-md border px-2 py-0.5 text-xs font-mono ${
                        isDark
                          ? 'bg-white/[0.05] border-white/10 text-slate-200'
                          : 'bg-slate-100 border-slate-200 text-slate-800'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className={`pt-3 border-t flex items-center justify-between ${
                isDark ? 'border-white/10' : 'border-slate-200'
              }`}>
                <span className={`flex items-center gap-1 text-xs font-mono ${
                  isDark ? 'text-slate-300' : 'text-slate-700'
                }`}>
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  <span>{study.duration}</span>
                </span>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectCaseStudy(study);
                  }}
                  aria-label={`Read full case study for ${study.title}`}
                  className={`text-xs font-semibold flex items-center gap-1 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-cyan-500 rounded px-1 transition-colors cursor-pointer ${
                    isDark ? 'text-cyan-300 hover:text-cyan-200' : 'text-cyan-800 hover:text-cyan-950'
                  }`}
                >
                  <span className={language === 'ne' ? "font-['Noto_Sans_Devanagari']" : ''}>
                    {t.caseStudies.viewDetails}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
