import React, { useState } from 'react';
import {
  ArrowRight,
  Search,
  ScanText,
  Wand2,
  Cpu,
  Check,
  Copy,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import { HeroConfig, ThemeMode, Language, AppPage } from '../types';
import { GrowthHubTab } from '../utils/learnerGrowthStore';
import { PWAInstallButton } from './pwa/PWAInstallButton';
import heroHimalayanDawnImg from '../assets/images/nepali_hero_kathmandu_dawn_1797841181421.jpg';

interface HeroProps {
  config: HeroConfig;
  theme: ThemeMode;
  language: Language;
  onOpenConsultation: () => void;
  onExploreConsulting: () => void;
  onOpenAdminPanel: () => void;
  onOpenSearch?: (initialQuery?: string) => void;
  onSelectPage?: (page: AppPage) => void;
  onOpenDailyTab?: (tab: string) => void;
  onOpenHubTab?: (tab: GrowthHubTab) => void;
  onOpenTrendDetail?: (slug: string) => void;
}

type WorkbenchTab = 'ocr' | 'prompt' | 'router';

export const Hero: React.FC<HeroProps> = ({
  theme,
  language,
  onOpenSearch,
  onSelectPage,
  onOpenHubTab,
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';
  const [searchText, setSearchText] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenSearch?.(searchText.trim());
  };

  const popularTopics: {
    labelEn: string;
    labelNe: string;
    action: () => void;
  }[] = [
    {
      labelEn: 'Cybersecurity',
      labelNe: 'साइबर सुरक्षा',
      action: () => (onOpenHubTab ? onOpenHubTab('cyber') : onSelectPage?.('hub')),
    },
    {
      labelEn: 'Python',
      labelNe: 'पाइथन',
      action: () => (onOpenHubTab ? onOpenHubTab('practice') : onSelectPage?.('hub')),
    },
    {
      labelEn: 'AI Tools',
      labelNe: 'एआई उपकरण',
      action: () => onSelectPage?.('free'),
    },
    {
      labelEn: 'Career Guidance',
      labelNe: 'करियर मार्गदर्शन',
      action: () => (onOpenHubTab ? onOpenHubTab('career') : onSelectPage?.('hub')),
    },
    {
      labelEn: 'Data Science',
      labelNe: 'डेटा साइन्स',
      action: () => onSelectPage?.('learn'),
    },
  ];

  return (
    <section
      className={`relative overflow-hidden border-b transition-colors duration-200 ${
        isDark ? 'border-blue-300/[0.14] bg-[#071630]' : 'border-[#CFE1F9] bg-[#E8F2FF]'
      }`}
      aria-label="NepalAI Himalayan Platform Hero"
    >
      {/* Full-bleed Authentic Himalayan Sunrise Backdrop */}
      <img
        src={heroHimalayanDawnImg}
        alt={
          isNe
            ? 'हिमालय र काठमाडौँ उपत्यकाको बिहानी दृश्य'
            : 'Himalayan peaks and Kathmandu sunrise backdrop'
        }
        referrerPolicy="no-referrer"
        fetchPriority="high"
        decoding="async"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-right md:object-[72%_center]"
      />

      {/* Crisp Left Scrim for WCAG AA Headline Contrast */}
      <div
        className={`pointer-events-none absolute inset-0 ${
          isDark
            ? 'bg-gradient-to-r from-[#071225]/96 via-[#081B3B]/86 to-[#0B224A]/35'
            : 'bg-gradient-to-r from-[#F4F9FF]/97 via-[#EBF4FF]/90 to-[#EBF4FF]/18'
        }`}
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-20 ${
          isDark
            ? 'bg-gradient-to-t from-[#071225]/80 to-transparent'
            : 'bg-gradient-to-t from-[#F3F8FE]/85 to-transparent'
        }`}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Left 7 Columns: Headline, Value Proposition, Inline Search & Popular Chips */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-7 space-y-5 text-center lg:text-left"
          >
            <h1 className="text-[2.2rem] sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.032em] font-display leading-[1.08] text-[#0A254E] dark:text-white">
              {isNe ? (
                <>
                  तपाईंको भविष्य{' '}
                  <span className="text-[#0E63E5] dark:text-[#60A5FA]">यहाँबाट सुरु हुन्छ</span>
                </>
              ) : (
                <>
                  Your Future{' '}
                  <span className="text-[#0E63E5] dark:text-[#60A5FA]">Starts Here</span>
                </>
              )}
            </h1>

            <p
              className={`text-base sm:text-[18px] leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium ${
                isDark ? 'text-blue-100/90' : 'text-[#1E3B63]'
              }`}
            >
              {isNe
                ? 'नयाँ सीप सिक्नुहोस्। अवसरहरू पत्ता लगाउनुहोस्। नेपालएआई सँग उज्यालो भोलिको निर्माण गर्नुहोस्।'
                : 'Learn new skills. Discover opportunities. Build a better tomorrow with NepalAI.'}
            </p>

            {/* Working Inline Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className={`w-full max-w-xl mx-auto lg:mx-0 flex items-center p-1.5 rounded-full border transition-colors ${
                isDark
                  ? 'bg-[#0F2040]/95 border-blue-300/25 shadow-[0_14px_34px_-16px_rgba(0,0,0,0.65)]'
                  : 'bg-white border-[#C8DCF7] shadow-[0_14px_32px_-16px_rgba(10,53,114,0.22)]'
              }`}
            >
              <Search
                className="h-4.5 w-4.5 ml-3 mr-2 text-[#0E63E5] dark:text-[#60A5FA] shrink-0"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder={
                  isNe
                    ? 'तपाईं के सिक्न वा हासिल गर्न चाहनुहुन्छ?'
                    : 'What do you want to learn or achieve?'
                }
                aria-label={
                  isNe
                    ? 'तपाईं के सिक्न वा हासिल गर्न चाहनुहुन्छ?'
                    : 'What do you want to learn or achieve?'
                }
                className={`flex-1 min-w-0 h-10 bg-transparent text-sm outline-none ${
                  isDark
                    ? 'text-white placeholder:text-blue-200/60'
                    : 'text-[#0A254E] placeholder:text-[#5B7599]'
                }`}
              />
              <button
                type="submit"
                className="h-10 px-5 sm:px-6 rounded-full bg-[#0E63E5] hover:bg-[#0B54C4] text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                {isNe ? 'खोज्नुहोस्' : 'Search'}
              </button>
            </form>

            {/* 5 Working Popular Chips */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-0.5">
              <span
                className={`text-xs font-semibold mr-1 ${
                  isDark ? 'text-blue-200/80' : 'text-[#2D4F7C]'
                }`}
              >
                {isNe ? 'लोकप्रिय:' : 'Popular:'}
              </span>
              {popularTopics.map((topic) => (
                <button
                  key={topic.labelEn}
                  type="button"
                  onClick={topic.action}
                  className={`px-3 py-1 rounded-full border text-xs font-medium transition-colors cursor-pointer ${
                    isDark
                      ? 'bg-[#0F2040]/80 border-blue-300/25 text-blue-100 hover:bg-[#163161] hover:border-[#60A5FA]'
                      : 'bg-white/85 border-[#C3D8F5] text-[#0A3572] hover:bg-white hover:border-[#0E63E5]'
                  }`}
                >
                  {isNe ? topic.labelNe : topic.labelEn}
                </button>
              ))}
            </div>

            <div className="sm:hidden pt-1 flex justify-center">
              <PWAInstallButton variant="inline" language={language} theme={theme} />
            </div>
          </motion.div>

          {/* Right 5 Columns: Calm Editorial Himalayan Tagline */}
          <div className="hidden lg:flex lg:col-span-5 justify-end items-end pb-1">
            <div className="text-right drop-shadow-[0_2px_14px_rgba(7,18,37,0.72)]">
              <p className="font-serif italic text-2xl xl:text-[28px] font-semibold leading-snug text-white">
                {isNe ? 'आजको सीप,' : 'Skill for Today,'}
                <br />
                {isNe ? 'भोलिको अवसर' : 'Opportunity for Tomorrow'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface HeroCapabilityWorkbenchProps {
  theme: ThemeMode;
  language: Language;
  onSelectPage?: (page: AppPage) => void;
  onOpenDailyTab?: (tab: string) => void;
}

/**
 * Preserved interactive OCR / Prompt Studio / $0 AI Router workbench preview
 * so no existing homepage functionality is lost after the Himalayan hero upgrade.
 */
export const HeroCapabilityWorkbench: React.FC<HeroCapabilityWorkbenchProps> = ({
  theme,
  language,
  onSelectPage,
  onOpenDailyTab,
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const [activeTab, setActiveTab] = useState<WorkbenchTab>('ocr');
  const [ocrPreset, setOcrPreset] = useState<'vat' | 'khata'>('vat');
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const openDailyUtility = (tab: string) => {
    if (onOpenDailyTab) {
      onOpenDailyTab(tab);
    } else {
      onSelectPage?.('daily');
    }
  };

  const samplePromptText = isNe
    ? 'रोल: अनुभवी नेपाली कर सल्लाहकार। सन्दर्भ: मैले विदेशबाट $२,००० सफ्टवेयर निर्यात आम्दानी प्राप्त गरेँ। कार्य: दफा ९५(क) अनुसार ५% अन्तिम टीडीएस र बैंक स्वघोषणा बुँदा संक्षिप्त तालिकामा दिनुहोस्।'
    : 'Role: Nepal Tax Advisor. Context: Received $2,000 inward software export remittance. Task: Output Section 95Ka 5% final TDS computation and bank declaration checklist in tabular JSON.';

  const handleCopyPrompt = () => {
    navigator.clipboard?.writeText(samplePromptText).catch(() => {});
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 1800);
  };

  return (
    <section
      className={`py-4 sm:py-6 ${isDark ? 'bg-[#071225]' : 'bg-[#F3F8FE]'}`}
      aria-label={isNe ? 'प्रत्यक्ष एआई कार्यशाला पूर्वावलोकन' : 'Live AI capability preview'}
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <div
          className={`rounded-2xl border overflow-hidden ${
            isDark
              ? 'border-blue-300/[0.14] bg-[#0F2040] shadow-cozy'
              : 'border-[#D9E6F7] bg-white shadow-[0_12px_34px_-16px_rgba(10,53,114,0.14)]'
          }`}
        >
          <div
            className={`px-4 sm:px-6 pt-3 flex flex-wrap items-center justify-between gap-3 border-b ${
              isDark ? 'border-blue-300/[0.12]' : 'border-[#E3ECF8]'
            }`}
          >
            <div className="flex items-center gap-1 overflow-x-auto max-w-full" role="tablist" aria-label="Interactive capabilities">
              {[
                { id: 'ocr' as const, labelNe: 'देवनागरी OCR', labelEn: 'Devanagari OCR', icon: ScanText },
                { id: 'prompt' as const, labelNe: 'प्रम्प्ट स्टुडियो', labelEn: 'Prompt Studio', icon: Wand2 },
                { id: 'router' as const, labelNe: '$० मोडल राउटर', labelEn: '$0 AI Router', icon: Cpu },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-3.5 py-3 text-xs sm:text-[13px] font-medium inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      active
                        ? 'text-slate-950 dark:text-white font-semibold'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active ? 'text-[#0E63E5] dark:text-[#60A5FA]' : 'opacity-70'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{isNe ? tab.labelNe : tab.labelEn}</span>
                    {active && (
                      <motion.span
                        layoutId="hero-workbench-underline"
                        transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#0E63E5] dark:bg-[#60A5FA]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <span className="hidden sm:inline text-xs text-slate-500 dark:text-slate-400 pb-2">
              {isNe ? 'प्रत्यक्ष पूर्वावलोकन · क्लिक गरी परीक्षण गर्नुहोस्' : 'Live interactive preview'}
            </span>
          </div>

          <div className="p-5 sm:p-6">
            {activeTab === 'ocr' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center animate-fadeIn">
                <div className="lg:col-span-5 space-y-3">
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {isNe ? 'नमुना कागजात छान्नुहोस्:' : 'Choose a sample document:'}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setOcrPreset('vat')}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                        ocrPreset === 'vat'
                          ? 'bg-[#0E63E5] text-white border-[#0E63E5]'
                          : isDark
                            ? 'border-blue-300/[0.16] bg-transparent text-blue-100 hover:bg-white/[0.05]'
                            : 'border-[#CFE1F9] bg-[#F3F8FE] text-[#0A3572] hover:bg-[#E5F0FD]'
                      }`}
                    >
                      {isNe ? 'भ्याट बिल' : 'VAT Invoice'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setOcrPreset('khata')}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                        ocrPreset === 'khata'
                          ? 'bg-[#0E63E5] text-white border-[#0E63E5]'
                          : isDark
                            ? 'border-blue-300/[0.16] bg-transparent text-blue-100 hover:bg-white/[0.05]'
                            : 'border-[#CFE1F9] bg-[#F3F8FE] text-[#0A3572] hover:bg-[#E5F0FD]'
                      }`}
                    >
                      {isNe ? 'उधारो खाता' : 'Credit Khata'}
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => openDailyUtility('khata')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA] hover:underline cursor-pointer"
                  >
                    <span>{isNe ? 'पूर्ण स्क्यानर खोल्नुहोस्' : 'Open full scanner'}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div
                  className={`lg:col-span-7 p-4 rounded-xl border font-mono text-xs leading-relaxed ${
                    isDark
                      ? 'border-white/[0.08] bg-[#071225] text-slate-200'
                      : 'border-slate-900/[0.07] bg-[#F3F8FE] text-slate-800'
                  }`}
                >
                  {ocrPreset === 'vat' ? (
                    <div className="space-y-1">
                      <div className="text-[#0E63E5] dark:text-[#60A5FA] font-semibold">
                        {isNe ? 'निष्कर्षित संरचित डेटा (JSON):' : 'Extracted Structured Output:'}
                      </div>
                      <div>vendor_pan: &quot;604829104&quot; · date_bs: &quot;२०८३-०८-१८&quot;</div>
                      <div>taxable_npr: 12,500 · vat_13_npr: 1,625 · total: रू 14,125</div>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <div className="text-[#0E63E5] dark:text-[#60A5FA] font-semibold">
                        {isNe ? 'हस्तलिखित खाता मिलान नतिजा:' : 'Ledger Audit Output:'}
                      </div>
                      <div>customer: &quot;राम बहादुर गुरुङ&quot; · items: 3 entries</div>
                      <div>total_due: रू 8,450 · whatsapp_reminder: Ready</div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'prompt' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center animate-fadeIn">
                <div className="lg:col-span-4 space-y-2">
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">
                    {isNe ? 'रोल + सन्दर्भ + कार्य ढाँचा' : 'Structured Nepali Tax Prompt'}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isNe
                      ? 'एकेडेमी अध्याय ५ बाट प्रमाणित ५-चरणीय प्रम्प्ट ढाँचा।'
                      : '5-part prompt blueprint from Academy Module 05.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectPage?.('learn')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA] hover:underline cursor-pointer"
                  >
                    <span>{isNe ? 'एकेडेमी खोल्नुहोस्' : 'Open Academy'}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div
                  className={`lg:col-span-8 p-4 rounded-xl border text-xs leading-relaxed ${
                    isDark
                      ? 'border-white/[0.08] bg-[#071225] text-slate-200'
                      : 'border-slate-900/[0.07] bg-[#F3F8FE] text-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[11px] font-medium text-[#0E63E5] dark:text-[#60A5FA]">
                      ROLE + CONTEXT + OUTPUT FORMAT
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyPrompt}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0E63E5] dark:text-[#60A5FA] hover:underline cursor-pointer"
                    >
                      {copiedPrompt ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                      <span>{copiedPrompt ? (isNe ? 'कपी भयो' : 'Copied') : (isNe ? 'कपी' : 'Copy')}</span>
                    </button>
                  </div>
                  <p>{samplePromptText}</p>
                </div>
              </div>
            )}

            {activeTab === 'router' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fadeIn">
                {[
                  {
                    model: 'Gemini 4 Hydrogen / 2.5 Flash',
                    cost: '$0 Free Tier',
                    use: isNe ? 'देवनागरी OCR र विश्लेषण' : 'Devanagari OCR & reasoning',
                  },
                  {
                    model: 'OpenRouter :free + Groq LPU',
                    cost: '$0 Open Weight',
                    use: isNe ? 'कोडिङ र छिटो एजेन्ट' : 'Coding & fast open weights',
                  },
                  {
                    model: 'Ollama Local Laptop Engine',
                    cost: '100% Offline',
                    use: isNe ? 'निजी फाइल सुरक्षित चलाउने' : 'Private local inference',
                  },
                ].map((row) => (
                  <div
                    key={row.model}
                    className={`p-4 rounded-xl border flex flex-col justify-between gap-2 ${
                      isDark
                        ? 'border-white/[0.08] bg-[#071225]'
                        : 'border-slate-900/[0.07] bg-[#F3F8FE]'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-semibold text-slate-900 dark:text-white">{row.model}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{row.use}</div>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="font-numeric text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
                        {row.cost}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectPage?.('free')}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:text-[#0E63E5] dark:hover:text-[#60A5FA] cursor-pointer"
                      >
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        <span>{isNe ? 'खोल्नुहोस्' : 'Open'}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
