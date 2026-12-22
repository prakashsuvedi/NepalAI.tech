import React from 'react';
import {
  Cpu,
  GraduationCap,
  Lock,
  Server,
  ArrowUpRight,
  CalendarCheck,
  ShieldCheck,
} from 'lucide-react';
import { ThemeMode, Language } from '../types';
import { CollapsibleSection } from './ui/CollapsibleSection';

interface AboutSectionProps {
  theme: ThemeMode;
  language: Language;
  onOpenConsultation: (serviceTitle?: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  theme,
  language,
  onOpenConsultation,
}) => {
  const isDark = theme === 'dark';
  const isNepali = language === 'ne';

  const pillars = [
    {
      num: '01',
      icon: GraduationCap,
      title: isNepali ? 'नेपाली भाषामा क्रमिक एआई सिकाइ' : 'Structured Nepali AI Academy',
      desc: isNepali
        ? 'आधारभूत प्रम्प्टदेखि एजेन्ट, अटोमेसन र आफ्नै कम्प्युटरमा AI चलाउने १२ अध्याय।'
        : '12 progressive modules covering prompts, tokens, agents, automation, and local LLMs.',
    },
    {
      num: '02',
      icon: Server,
      title: isNepali ? 'डलर कार्ड बिनाको एपीआई र मोडल' : 'Card-Free & Open AI Models',
      desc: isNepali
        ? 'Gemini Free, OpenRouter :free, Groq र अफलाइन Ollama चलाउने व्यावहारिक गाइड।'
        : 'Practical guides for Gemini free tier, OpenRouter :free, Groq, and local Ollama.',
    },
    {
      num: '03',
      icon: Cpu,
      title: isNepali ? 'देवनागरी OCR र आवाज प्रविधि' : 'Devanagari OCR & Voice AI',
      desc: isNepali
        ? 'नेपाली कागजात, खाता, बिल र बोलीलाई सफा डिजिटल रूप दिने स्थानीय उपकरण।'
        : 'Purpose-built Devanagari document extraction, transcription, and bilingual workflows.',
    },
    {
      num: '04',
      icon: Lock,
      title: isNepali ? 'निजी डेटा सुरक्षा र नियन्त्रण' : 'Isolated User Privacy',
      desc: isNepali
        ? 'प्रत्येक प्रयोगकर्ताको सिकाइ प्रगति, नोट र प्रमाणपत्र निजी खातामा मात्र सीमित।'
        : 'Per-user isolated storage in our database for private notes, progress, and certificates.',
    },
  ];

  return (
    <section
      id="about"
      className={`py-14 sm:py-18 border-t transition-colors duration-200 ${
        isDark ? 'border-white/[0.09] bg-[#070A12]' : 'border-[#E4E2DC] bg-[#FAF9F6]'
      }`}
      aria-labelledby="about-heading"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10">
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 mb-6 border-b ${
            isDark ? 'border-white/[0.09]' : 'border-[#E4E2DC]'
          }`}
        >
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-sky-700 dark:text-sky-400 mb-1.5">
              {isNepali ? 'संरचना र नेतृत्व' : 'ARCHITECTURE & LEADERSHIP'}
            </div>

            <h2
              id="about-heading"
              className={`text-2xl sm:text-3xl font-bold tracking-tight font-display ${
                isDark ? 'text-white' : 'text-slate-950'
              }`}
            >
              {isNepali
                ? 'नेपालको भाषा, व्यवसाय र सिकाइका लागि निर्मित'
                : 'Built for Nepal’s Language & Practical Needs'}
            </h2>

            <p
              className={`mt-2 text-sm leading-relaxed ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {isNepali
                ? 'सरल नेपाली सिकाइ, देवनागरी प्रविधि र संस्थागत एआई इन्जिनियरिङ एउटै विश्वासिलो मञ्चमा।'
                : 'Combining accessible Nepali AI education, Devanagari tools, and enterprise engineering.'}
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() =>
                onOpenConsultation(
                  isNepali
                    ? 'संस्थागत एआई परामर्श'
                    : 'Enterprise AI Architecture Advisory'
                )
              }
              className="inline-flex items-center gap-2 rounded-xl bg-slate-950 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer min-h-[42px] whitespace-nowrap shrink-0"
            >
              <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{isNepali ? 'परामर्श बुक गर्नुहोस्' : 'Book Consultation'}</span>
            </button>
          </div>
        </div>

        <CollapsibleSection
          isDark={isDark}
          defaultOpen={false}
          icon={<ShieldCheck className="h-4 w-4 text-sky-700 dark:text-sky-400" />}
          title={isNepali ? 'मुख्य प्रविधि र सिकाइ आधारहरू' : 'Core Architecture & Learning Pillars'}
          meta={isNepali ? '४ आधार · हेर्न क्लिक गर्नुहोस्' : '4 Pillars'}
          className="mb-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.num}
                  className={`p-4 rounded-xl border flex flex-col justify-between transition-colors ${
                    isDark ? 'border-white/[0.09] bg-[#0E1420]' : 'border-[#E4E2DC] bg-white'
                  }`}
                >
                  <div>
                    <Icon className="h-4 w-4 text-sky-700 dark:text-sky-400 mb-3" aria-hidden="true" />
                    <h3 className={`text-sm font-bold font-display mb-1.5 ${isDark ? 'text-white' : 'text-slate-950'}`}>
                      {pillar.title}
                    </h3>
                    <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </CollapsibleSection>

        <div
          className={`rounded-2xl border p-6 transition-colors ${
            isDark
              ? 'border-white/[0.09] bg-[#0E1420]'
              : 'border-[#E4E2DC] bg-white shadow-[0_14px_36px_-14px_rgba(15,23,42,0.06)]'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                {isNepali ? 'इन्जिनियरिङ र नेतृत्व' : 'Engineering & Leadership'}
              </div>
              <div className={`text-sm sm:text-base font-bold font-display ${isDark ? 'text-white' : 'text-slate-950'}`}>
                {isNepali
                  ? 'स्क्यामस्पाइक सोलुसन्स प्रा. लि. · प्रकाश सुवेदी'
                  : 'Scamspike Solutions Pvt. Ltd. · Prakash Suvedi'}
              </div>
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {isNepali
                  ? 'काठमाडौं, नेपाल · साइबर सुरक्षा र एआई इन्जिनियरिङ'
                  : 'Kathmandu, Nepal · Cybersecurity & AI Engineering'}
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
              <a
                href="https://prakashsuvedi.com.np"
                target="_blank"
                rel="noopener noreferrer"
                className={`px-3.5 py-2 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer min-h-[38px] whitespace-nowrap shrink-0 ${
                  isDark
                    ? 'border-white/12 bg-white/[0.04] text-slate-100 hover:border-white/30'
                    : 'border-[#E4E2DC] bg-[#FAF9F6] text-slate-900 hover:bg-white hover:border-slate-400'
                }`}
              >
                <span>prakashsuvedi.com.np</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-sky-700 dark:text-sky-400" aria-hidden="true" />
              </a>

              <a
                href="https://scamspike.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`px-3.5 py-2 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer min-h-[38px] whitespace-nowrap shrink-0 ${
                  isDark
                    ? 'border-white/12 bg-white/[0.04] text-slate-100 hover:border-white/30'
                    : 'border-[#E4E2DC] bg-[#FAF9F6] text-slate-900 hover:bg-white hover:border-slate-400'
                }`}
              >
                <span>scamspike.com</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-sky-700 dark:text-sky-400" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
