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
import { HeroConfig, ThemeMode, Language, AppPage } from '../types';
import { Button } from './ui/Button';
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
      className={`relative overflow-hidden py-10 sm:py-16 lg:py-20 transition-colors duration-300 border-b ${
        isDark
          ? 'bg-[#070A12] text-slate-100 border-white/[0.08]'
          : 'bg-[#FAF9F6] text-slate-950 border-[#E4E2DC]'
      }`}
      aria-label="NepalAI Sovereign Platform Hero"
    >
      {/* Subtle Transparent Neural Synaptic Background Mesh */}
      <div
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 680"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className={`w-full h-full ${
            isDark ? 'opacity-[0.22]' : 'opacity-[0.16]'
          }`}
        >
          <defs>
            <radialGradient id="hero-neural-fade" cx="65%" cy="46%" r="68%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="60%" stopColor="white" stopOpacity="0.65" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask id="hero-neural-mask">
              <rect width="1440" height="680" fill="url(#hero-neural-fade)" />
            </mask>
          </defs>

          <g
            mask="url(#hero-neural-mask)"
            stroke={isDark ? '#38BDF8' : '#0369A1'}
            fill={isDark ? '#38BDF8' : '#0369A1'}
          >
            {/* Base Architectural Neural Connections */}
            <g strokeWidth="1" strokeOpacity="0.45">
              <path d="M90 120 L270 190 L440 110 L620 220 L820 135 L1030 215 L1240 105 L1390 195" />
              <path d="M160 360 L330 280 L510 390 L690 285 L880 395 L1085 295 L1290 385 L1410 315" />
              <path d="M210 560 L410 470 L615 565 L795 460 L985 555 L1190 465 L1365 550" />
              <path d="M270 190 L330 280 L410 470" />
              <path d="M440 110 L510 390 L615 565" />
              <path d="M620 220 L690 285 L795 460" />
              <path d="M820 135 L880 395 L985 555" />
              <path d="M1030 215 L1085 295 L1190 465" />
              <path d="M1240 105 L1290 385 L1365 550" />
              <path d="M620 220 L880 395" />
              <path d="M820 135 L1085 295" />
              <path d="M1030 215 L1290 385" />
            </g>

            {/* Animated Signal Pulses Travelling Along Synaptic Paths */}
            <g fill="none" strokeWidth="1.6" strokeLinecap="round">
              <path
                d="M90 120 L270 190 L440 110 L620 220 L820 135 L1030 215 L1240 105"
                className="hero-neural-pulse"
              />
              <path
                d="M160 360 L330 280 L510 390 L690 285 L880 395 L1085 295 L1290 385"
                className="hero-neural-pulse-slow"
              />
              <path
                d="M440 110 L510 390 L795 460 L1085 295 L1290 385"
                className="hero-neural-pulse"
                style={{ animationDelay: '-2.6s' }}
              />
              <path
                d="M620 220 L690 285 L985 555 L1190 465 L1390 195"
                className="hero-neural-pulse-slow"
                style={{ animationDelay: '-4.2s' }}
              />
            </g>

            {/* Subtle Breathing Junction Nodes */}
            {[
              { x: 270, y: 190, r: 3, delay: '0s' },
              { x: 440, y: 110, r: 3.5, delay: '0.8s' },
              { x: 620, y: 220, r: 3.2, delay: '1.6s' },
              { x: 820, y: 135, r: 4, delay: '0.4s' },
              { x: 1030, y: 215, r: 3.4, delay: '1.2s' },
              { x: 1240, y: 105, r: 3.6, delay: '2.1s' },
              { x: 330, y: 280, r: 2.8, delay: '1.9s' },
              { x: 510, y: 390, r: 3.2, delay: '0.5s' },
              { x: 690, y: 285, r: 3.8, delay: '1.4s' },
              { x: 880, y: 395, r: 3.5, delay: '2.4s' },
              { x: 1085, y: 295, r: 4, delay: '0.9s' },
              { x: 1290, y: 385, r: 3.4, delay: '1.7s' },
              { x: 410, y: 470, r: 2.6, delay: '2.0s' },
              { x: 795, y: 460, r: 3.2, delay: '0.7s' },
              { x: 985, y: 555, r: 3.5, delay: '1.5s' },
              { x: 1190, y: 465, r: 3.2, delay: '2.6s' },
            ].map((node, idx) => (
              <g key={idx} className="hero-neural-node" style={{ animationDelay: node.delay }}>
                <circle cx={node.x} cy={node.y} r={node.r * 2.5} fillOpacity="0.16" stroke="none" />
                <circle cx={node.x} cy={node.y} r={node.r} fillOpacity="0.85" stroke="none" />
              </g>
            ))}
          </g>
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left 6 Columns: Editorial Positioning & Search/CTA Launcher */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6 text-left">
            <div className="text-xs font-medium tracking-wide text-sky-700 dark:text-sky-400">
              {isNe ? 'नेपालएआई · सिकाइ, एआई सेवा र दैनिक कार्यशाला' : 'NEPALAI · ACADEMY, APIS & DAILY SUITE'}
            </div>

            <h1 className="text-[2.25rem] sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-[-0.03em] font-display leading-[1.14] max-w-2xl">
              {isNe ? (
                <>
                  नेपालको भाषामा आधुनिक{' '}
                  <span className="text-sky-700 dark:text-sky-400">एआई कार्यशाला</span>।
                </>
              ) : (
                <>
                  Modern AI Engineering,{' '}
                  <span className="text-sky-700 dark:text-sky-400">Built for Nepal</span>.
                </>
              )}
            </h1>

            <p
              className={`text-base sm:text-[17px] leading-relaxed max-w-xl ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {isNe
                ? 'डलर कार्ड बिना चल्ने एआई मोडल, देवनागरी कागजात स्क्यानर, १२ अध्याय मास्टरक्लास एकेडेमी र नेपाली दैनिक हिसाब एउटै मञ्चमा।'
                : 'Card-free AI model routing, Devanagari document OCR, a deep 12-module learning academy, and verified Nepali financial utilities.'}
            </p>

            {/* Quick Command Search Bar */}
            <div className="w-full max-w-xl pt-1">
              <button
                type="button"
                onClick={onOpenSearch}
                className={`group w-full flex items-center justify-between px-4 h-12 rounded-xl border transition-all cursor-pointer text-left ${
                  isDark
                    ? 'border-white/12 bg-[#0E1420]/90 hover:border-sky-400/50 text-slate-200'
                    : 'border-[#E4E2DC] bg-white/95 hover:border-sky-700/60 text-slate-900 shadow-xs'
                }`}
              >
                <span className="flex items-center gap-3 text-sm min-w-0">
                  <Search className="h-4 w-4 text-sky-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
                  <span className="truncate text-slate-500 dark:text-slate-400">
                    {isNe
                      ? 'खोज्नुहोस्: पाठ १, खाता OCR, दफा ९५(क), डलर दर...'
                      : 'Search lessons, Khata OCR, Section 95Ka, or NRB forex...'}
                  </span>
                </span>
                <kbd
                  className={`hidden sm:inline-flex text-[11px] font-mono px-2 py-0.5 rounded border shrink-0 ${
                    isDark
                      ? 'border-white/10 bg-[#151D2E] text-slate-400'
                      : 'border-[#E4E2DC] bg-[#FAF9F6] text-slate-500'
                  }`}
                >
                  ⌘K
                </kbd>
              </button>
            </div>

            {/* Action Buttons: 1 Primary Solid CTA + 1 Quiet Secondary */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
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

            {/* Clean Unboxed Proof Strip */}
            <div
              className={`pt-5 border-t flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono ${
                isDark ? 'border-white/[0.08] text-slate-400' : 'border-[#E4E2DC] text-slate-600'
              }`}
            >
              <span>{isNe ? '१२ मास्टरक्लास पाठ' : '12 Masterclass Modules'}</span>
              <span aria-hidden="true">·</span>
              <span>{isNe ? 'जेमिनी नेपाली अडियो' : 'Neural Nepali Voiceover'}</span>
              <span aria-hidden="true">·</span>
              <span>{isNe ? '$० कार्ड-रहित मोडल' : '$0 Card-Free Routing'}</span>
            </div>
          </div>

          {/* Right 6 Columns: Framed Visual Studio + Live Interactive Workbench */}
          <div className="lg:col-span-6 flex">
            <div
              className={`w-full rounded-2xl border overflow-hidden flex flex-col justify-between transition-colors ${
                isDark
                  ? 'border-white/10 bg-[#0E1420] shadow-[0_18px_44px_-14px_rgba(0,0,0,0.6)]'
                  : 'border-[#E4E2DC] bg-white shadow-[0_14px_36px_-14px_rgba(15,23,42,0.08)]'
              }`}
            >
              {/* Measured Studio Photograph Banner with 4.5:1+ Contrast Scrim */}
              <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-900">
                <img
                  src={heroStudioImg}
                  alt={
                    isNe
                      ? 'हिमाली दृश्य सहितको आधुनिक नेपाली एआई स्टुडियो'
                      : 'Modern sunlit Nepali AI engineering studio overlooking Himalayan peaks'
                  }
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#070A12]/92 via-[#070A12]/35 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-mono text-sky-300">
                      {isNe ? 'प्रत्यक्ष कार्यशाला पूर्वावलोकन' : 'INTERACTIVE STUDIO PREVIEW'}
                    </div>
                    <div className="text-sm sm:text-base font-bold text-white font-display mt-0.5">
                      {isNe
                        ? 'देवनागरी कागजात, प्रम्प्ट र कार्ड-रहित एआई'
                        : 'Devanagari Vision, Prompts & Card-Free AI'}
                    </div>
                  </div>

                  <a
                    href="https://studio.nepalai.tech"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-white/25 bg-black/50 hover:bg-black/75 px-2.5 py-1.5 text-[11px] font-mono font-semibold text-white transition-colors whitespace-nowrap shrink-0 backdrop-blur-xs"
                  >
                    <span>studio.nepalai.tech</span>
                    <ArrowUpRight className="h-3 w-3 text-sky-300" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Interactive Capability Switcher Tabs */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                <div
                  className={`grid grid-cols-3 gap-1 p-1 rounded-xl border ${
                    isDark ? 'border-white/10 bg-[#070A12]' : 'border-[#E4E2DC] bg-[#F3F2EE]'
                  }`}
                  role="tablist"
                  aria-label="Hero workbench capabilities"
                >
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
                        className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                          active
                            ? isDark
                              ? 'bg-[#151D2E] text-white shadow-xs'
                              : 'bg-white text-slate-950 shadow-xs'
                            : isDark
                              ? 'text-slate-400 hover:text-slate-200'
                              : 'text-slate-600 hover:text-slate-950'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 text-sky-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
                        <span className="truncate">{isNe ? tab.labelNe : tab.labelEn}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Tab 1: Live Devanagari Extraction Demo */}
                {activeTab === 'ocr' && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="flex items-center justify-between text-xs">
                      <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>
                        {isNe ? 'नमुना कागजात छान्नुहोस्:' : 'Select sample document:'}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setOcrPreset('vat')}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                            ocrPreset === 'vat'
                              ? 'bg-sky-700 text-white dark:bg-sky-400 dark:text-slate-950'
                              : isDark
                                ? 'bg-white/5 text-slate-300'
                                : 'bg-[#F3F2EE] text-slate-700'
                          }`}
                        >
                          {isNe ? 'भ्याट बिल' : 'VAT Invoice'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setOcrPreset('khata')}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                            ocrPreset === 'khata'
                              ? 'bg-sky-700 text-white dark:bg-sky-400 dark:text-slate-950'
                              : isDark
                                ? 'bg-white/5 text-slate-300'
                                : 'bg-[#F3F2EE] text-slate-700'
                          }`}
                        >
                          {isNe ? 'उधारो खाता' : 'Credit Khata'}
                        </button>
                      </div>
                    </div>

                    <div
                      className={`p-3.5 rounded-xl border font-mono text-[11.5px] leading-relaxed ${
                        isDark
                          ? 'border-white/10 bg-[#070A12] text-slate-200'
                          : 'border-[#E4E2DC] bg-[#FAF9F6] text-slate-800'
                      }`}
                    >
                      {ocrPreset === 'vat' ? (
                        <div className="space-y-1">
                          <div className="text-sky-700 dark:text-sky-400 font-semibold">
                            {isNe ? 'निष्कर्षित संरचित डेटा (JSON):' : 'Extracted Structured Output:'}
                          </div>
                          <div>vendor_pan: &quot;604829104&quot; · date_bs: &quot;२०८३-०८-१८&quot;</div>
                          <div>taxable_npr: 12,500 · vat_13_npr: 1,625 · total: रू 14,125</div>
                        </div>
                      ) : (
                        <div className="space-y-1">
                          <div className="text-sky-700 dark:text-sky-400 font-semibold">
                            {isNe ? 'हस्तलिखित खाता मिलान नतिजा:' : 'Ledger Audit Output:'}
                          </div>
                          <div>customer: &quot;राम बहादुर गुरुङ&quot; · items: 3 entries</div>
                          <div>total_due: रू 8,450 · whatsapp_reminder: Ready</div>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {isNe ? 'नेपाली बिल वा फोटो सिधै स्क्यान गर्नुहोस्' : 'Scan handwritten bills or IDs in seconds'}
                      </span>
                      <button
                        type="button"
                        onClick={() => openDailyUtility('khata')}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer whitespace-nowrap"
                      >
                        <span>{isNe ? 'पूर्ण स्क्यानर खोल्नुहोस्' : 'Open Full Scanner'}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Tab 2: 5-Part Prompt Optimizer */}
                {activeTab === 'prompt' && (
                  <div className="space-y-3 animate-fadeIn">
                    <div
                      className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                        isDark
                          ? 'border-white/10 bg-[#070A12] text-slate-200'
                          : 'border-[#E4E2DC] bg-[#FAF9F6] text-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                          {isNe ? 'रोल + सन्दर्भ + कार्य ढाँचा' : 'ROLE + CONTEXT + OUTPUT FORMAT'}
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyPrompt}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
                        >
                          {copiedPrompt ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                          <span>{copiedPrompt ? (isNe ? 'कपी भयो' : 'Copied') : (isNe ? 'कपी' : 'Copy')}</span>
                        </button>
                      </div>
                      <p>{samplePromptText}</p>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {isNe ? 'एकेडेमी अध्याय ५ मा प्रम्प्ट कला विस्तृत छ' : 'Mastered in Academy Module 05'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectPage?.('learn')}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer whitespace-nowrap"
                      >
                        <span>{isNe ? 'एकेडेमी खोल्नुहोस्' : 'Learn Prompting'}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Tab 3: Card-Free Model Router */}
                {activeTab === 'router' && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="divide-y divide-[#E4E2DC] dark:divide-white/10 border border-[#E4E2DC] dark:border-white/10 rounded-xl overflow-hidden text-xs">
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
                          className={`px-3.5 py-2.5 flex items-center justify-between gap-2 ${
                            isDark ? 'bg-[#070A12]' : 'bg-[#FAF9F6]'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="font-semibold truncate">{row.model}</div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{row.use}</div>
                          </div>
                          <span className="font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-400 shrink-0">
                            {row.cost}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {isNe ? 'अन्तर्राष्ट्रिय डलर कार्ड आवश्यक पर्दैन' : 'No international USD credit card required'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectPage?.('free')}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer whitespace-nowrap"
                      >
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{isNe ? 'निःशुल्क एआई हब' : 'Open Free Hub'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
