import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  ScanText,
  GraduationCap,
  Wand2,
  Cpu,
  Check,
  Copy,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import { HeroConfig, ThemeMode, Language, AppPage } from '../types';
import { Button } from './ui/Button';
import { PWAInstallButton } from './pwa/PWAInstallButton';
import heroStudioImg from '../assets/images/hero_himalayan_studio_1796201031703.jpg';

interface HeroProps {
  config: HeroConfig;
  theme: ThemeMode;
  language: Language;
  onOpenConsultation: () => void;
  onExploreConsulting: () => void;
  onOpenAdminPanel: () => void;
  onOpenSearch?: () => void;
  onSelectPage?: (page: AppPage) => void;
  onOpenDailyTab?: (tab: string) => void;
  onOpenTrendDetail?: (slug: string) => void;
}

type WorkbenchTab = 'ocr' | 'prompt' | 'router';

export const Hero: React.FC<HeroProps> = ({
  theme,
  language,
  onOpenSearch,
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
      className={`relative overflow-hidden py-8 sm:py-14 lg:py-20 transition-colors duration-200 border-b ${
        isDark
          ? 'bg-gradient-to-br from-[#071225] via-[#0B224A] to-[#0D2E63] text-slate-100 border-blue-300/[0.12]'
          : 'bg-gradient-to-br from-[#EBF4FF] via-[#F4F9FF] to-[#DFEEFF] text-[#0A254E] border-[#CFE1F9]'
      }`}
      aria-label="NepalAI Sovereign Platform Hero"
    >
      {/* Delicate Transparent Neural Synaptic Background Mesh (single clean layer, zero image soup) */}
      <div
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 680"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className={`w-full h-full ${isDark ? 'opacity-[0.14]' : 'opacity-[0.09]'}`}
        >
          <defs>
            <radialGradient id="hero-neural-fade" cx="62%" cy="42%" r="64%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="65%" stopColor="white" stopOpacity="0.55" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask id="hero-neural-mask">
              <rect width="1440" height="680" fill="url(#hero-neural-fade)" />
            </mask>
          </defs>

          <g
            mask="url(#hero-neural-mask)"
            stroke={isDark ? '#60A5FA' : '#0E63E5'}
            fill={isDark ? '#60A5FA' : '#0E63E5'}
          >
            <g strokeWidth="0.9" strokeOpacity="0.5">
              <path d="M120 130 L300 190 L480 120 L660 215 L860 140 L1070 210 L1270 115" />
              <path d="M180 360 L350 285 L540 385 L720 290 L910 385 L1110 295 L1310 375" />
              <path d="M300 190 L350 285 L440 465" />
              <path d="M660 215 L720 290 L820 460" />
              <path d="M1070 210 L1110 295 L1210 465" />
              <path d="M660 215 L910 385" />
              <path d="M860 140 L1110 295" />
            </g>

            <g fill="none" strokeWidth="1.4" strokeLinecap="round">
              <path
                d="M120 130 L300 190 L480 120 L660 215 L860 140 L1070 210 L1270 115"
                className="hero-neural-pulse"
              />
              <path
                d="M180 360 L350 285 L540 385 L720 290 L910 385 L1110 295 L1310 375"
                className="hero-neural-pulse-slow"
              />
            </g>

            {[
              { x: 300, y: 190, r: 2.8, delay: '0s' },
              { x: 660, y: 215, r: 3.2, delay: '1.2s' },
              { x: 860, y: 140, r: 3.2, delay: '0.5s' },
              { x: 1070, y: 210, r: 3, delay: '1.8s' },
              { x: 720, y: 290, r: 3.4, delay: '1.0s' },
              { x: 1110, y: 295, r: 3.2, delay: '2.1s' },
            ].map((node, idx) => (
              <g key={idx} className="hero-neural-node" style={{ animationDelay: node.delay }}>
                <circle cx={node.x} cy={node.y} r={node.r * 2.2} fillOpacity="0.14" stroke="none" />
                <circle cx={node.x} cy={node.y} r={node.r} fillOpacity="0.85" stroke="none" />
              </g>
            ))}
          </g>
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12 space-y-12 lg:space-y-14">
        {/* Top Split: Spacious Editorial Headline + Uncropped 16:10 Authentic Nepali Photograph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 6 Columns */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-6 space-y-6 text-center lg:text-left"
          >
            <div className="text-xs font-semibold tracking-[0.06em] uppercase text-[#0E63E5] dark:text-[#60A5FA]">
              {isNe ? 'नेपालएआई · एकेडेमी, मोडल र दैनिक कार्यशाला' : 'NepalAI · Academy, Models & Daily Suite'}
            </div>

            <h1 className="text-[2.25rem] sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-[-0.032em] font-display leading-[1.1] text-[#0A3572] dark:text-white max-w-2xl mx-auto lg:mx-0">
              {isNe ? (
                <>
                  नेपालको भाषामा आधुनिक{' '}
                  <span className="text-[#0E63E5] dark:text-[#60A5FA]">एआई कार्यशाला</span>।
                </>
              ) : (
                <>
                  Modern AI Engineering,{' '}
                  <span className="text-[#0E63E5] dark:text-[#60A5FA]">Built for Nepal</span>.
                </>
              )}
            </h1>

            <p
              className={`text-base sm:text-[17px] leading-relaxed max-w-xl mx-auto lg:mx-0 ${
                isDark ? 'text-blue-100/85' : 'text-[#2D4F7C]'
              }`}
            >
              {isNe
                ? 'डलर कार्ड बिना चल्ने एआई मोडल, देवनागरी कागजात स्क्यानर, ९-लेभल (२३० अध्याय) द्विभाषिक एआई र LLM एकेडेमी तथा नेपाली दैनिक हिसाब एउटै मञ्चमा।'
                : 'Card-free AI model routing, Devanagari document OCR, a complete 9-level (230-chapter) bilingual AI & LLM academy, and verified Nepali financial utilities.'}
            </p>

            {/* Clean Command Search Bar */}
            <div className="w-full max-w-xl mx-auto lg:mx-0 pt-0.5">
              <button
                type="button"
                onClick={onOpenSearch}
                className={`group w-full flex items-center justify-between px-4 h-12 rounded-xl border transition-colors cursor-pointer text-left ${
                  isDark
                    ? 'border-blue-300/[0.18] bg-[#0F2040]/90 hover:border-[#60A5FA]/50 text-blue-50'
                    : 'border-[#CFE1F9] bg-white hover:border-[#0E63E5]/45 text-[#0A254E] shadow-soft'
                }`}
              >
                <span className="flex items-center gap-3 text-sm min-w-0">
                  <Search className="h-4 w-4 text-[#0E63E5] dark:text-[#60A5FA] shrink-0 transition-colors" aria-hidden="true" />
                  <span className="truncate text-[#4B6A94] dark:text-blue-200/70">
                    {isNe
                      ? 'खोज्नुहोस्: लेभल ४, RAG, खाता OCR, दफा ९५(क)...'
                      : 'Search Level 4, RAG, Khata OCR, Section 95Ka, or NRB forex...'}
                  </span>
                </span>
                <kbd
                  className={`hidden sm:inline-flex text-[11px] font-mono px-2 py-0.5 rounded-md border shrink-0 ${
                    isDark
                      ? 'border-blue-300/20 bg-white/[0.06] text-blue-200'
                      : 'border-[#CFE1F9] bg-[#F3F8FE] text-[#0A3572]'
                  }`}
                >
                  ⌘K
                </kbd>
              </button>
            </div>

            {/* Clean Authoritative Actions */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <Button
                variant="primary"
                size="lg"
                onClick={() => onSelectPage?.('learn')}
                leftIcon={<GraduationCap className="h-4 w-4" />}
              >
                {isNe ? 'निःशुल्क पाठ १ हेर्नुहोस्' : 'Start Free Lesson 01'}
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => onSelectPage?.('daily')}
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                {isNe ? 'दैनिक सेवा र उपकरण' : 'Explore Daily Tools'}
              </Button>
            </div>

            <div className="sm:hidden -mt-2 flex justify-center">
              <PWAInstallButton variant="inline" language={language} theme={theme} />
            </div>

            {/* Calm Unboxed Proof Row */}
            <div
              className={`pt-4 border-t flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-1.5 text-xs font-medium ${
                isDark ? 'border-blue-300/[0.14] text-blue-200/80' : 'border-[#CFE1F9] text-[#2D4F7C]'
              }`}
            >
              <span>{isNe ? '९ लेभल · २३० अध्याय' : '9 Levels · 230 Chapters'}</span>
              <span aria-hidden="true" className="text-[#0E63E5]">·</span>
              <span>{isNe ? '१२ अन्तर्क्रियात्मक ल्याब' : '12 Interactive Labs'}</span>
              <span aria-hidden="true" className="text-[#0E63E5]">·</span>
              <span>{isNe ? 'नेपाली अडियो र प्रमाणपत्र' : 'Voiceover & Verified Certs'}</span>
            </div>
          </motion.div>

          {/* Right 6 Columns: Clean Full Aspect-Ratio Photographic Frame (No Cropped Box Soup) */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-6"
          >
            <div
              className={`rounded-2xl overflow-hidden border ${
                isDark
                  ? 'border-blue-300/[0.16] bg-[#0F2040] shadow-[0_24px_56px_-20px_rgba(0,0,0,0.68)]'
                  : 'border-[#CFE1F9] bg-white shadow-[0_20px_48px_-18px_rgba(10,53,114,0.18)]'
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                <img
                  src={heroStudioImg}
                  alt={
                    isNe
                      ? 'हिमाली दृश्य सहितको आधुनिक नेपाली एआई इन्जिनियरिङ स्टुडियो'
                      : 'Nepali software engineer working calmly in a sunlit studio overlooking Himalayan peaks'
                  }
                  referrerPolicy="no-referrer"
                  fetchPriority="high"
                  decoding="async"
                  width={1280}
                  height={714}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div
                className={`px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 border-t text-xs ${
                  isDark
                    ? 'border-blue-300/[0.12] bg-[#0F2040] text-blue-100'
                    : 'border-[#E3ECF8] bg-white text-[#2D4F7C]'
                }`}
              >
                <span className="font-semibold text-[#0A3572] dark:text-blue-100">
                  {isNe
                    ? 'नेपालमै बनेको, देवनागरी र हिमाली सन्दर्भका लागि'
                    : 'Crafted in Nepal for Devanagari & local workflows'}
                </span>
                <a
                  href="https://studio.nepalai.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono font-semibold text-[#0E63E5] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>studio.nepalai.tech</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Sleek Full-Width Interactive Capability Workbench (Balanced Horizontal Frame) */}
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
                      <span className="font-mono text-[11px] font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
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
