import React from 'react';
import { ArrowUpRight, Video, Mic, MessageSquare, Film, QrCode } from 'lucide-react';
import { ThemeMode, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { buildStudioUrl } from '../utils/studioLink';

interface StudioBannerProps {
  theme?: ThemeMode;
  language?: Language;
}

export const StudioBanner: React.FC<StudioBannerProps> = ({ theme = 'dark', language = 'en' }) => {
  const isDark = theme === 'dark';
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const isNepali = language === 'ne';

  const bentoTools = [
    {
      id: 'sora-video',
      titleEn: 'Sora-2 Video Studio',
      titleNe: 'सोरा-२ भिडियो स्टुडियो',
      descEn: 'Cinematic video generation with prompt-guided motion and camera control.',
      descNe: 'प्रम्प्ट मार्फत सिनेमाटिक भिडियो उत्पादन र क्यामेरा नियन्त्रण।',
      icon: Video,
      pricing: isNepali ? 'नि:शुल्क परीक्षण + टप-अप' : 'Free Trial + Top-up',
    },
    {
      id: 'hamro-ai',
      titleEn: 'HamroAI Assistant',
      titleNe: 'हाम्रो एआई सहायक',
      descEn: 'Bilingual Devanagari and English LLM grounded in Nepal financial directives.',
      descNe: 'नेपालको कानुनी र वित्तीय नियम बुझ्ने द्विभाषिक भाषा मोडल।',
      icon: MessageSquare,
      pricing: isNepali ? 'नि:शुल्क र प्रो टियर' : 'Free & Pro Tiers',
    },
    {
      id: 'neural-voice',
      titleEn: 'Devanagari Neural Voice',
      titleNe: 'देवनागरी न्युरल आवाज',
      descEn: 'Natural 24kHz Nepali speech synthesis and voice generation.',
      descNe: 'प्राकृतिक नेपाली लवज र शुद्ध उच्चारणसहितको टेक्स्ट-टु-स्पीच।',
      icon: Mic,
      pricing: isNepali ? 'रू ०.१५ / शब्द' : 'NPR 0.15 / word',
    },
    {
      id: 'timeline-editor',
      titleEn: 'Timeline Video Editor',
      titleNe: 'टाइमलाइन भिडियो सम्पादक',
      descEn: 'Assemble clips, neural voiceovers, and Devanagari subtitles directly in-browser.',
      descNe: 'भिडियो, अडियो र देवनागरी क्याप्सन जोडेर ब्राउजरमै छिटो रेन्डर।',
      icon: Film,
      pricing: isNepali ? 'नि:शुल्क ब्राउजर टुल' : 'Free Browser Tool',
    },
  ];

  return (
    <section
      className={`py-16 md:py-20 border-t transition-colors duration-300 ${
        isDark ? 'border-white/[0.08] bg-[#070A12]' : 'border-[#E4E2DC] bg-[#FAF9F6]'
      }`}
      id="studio-bento"
      aria-label="NepalAI Studio Platform Showcase"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E4E2DC] dark:border-white/[0.08] mb-8">
          <div>
            <div className="text-xs font-mono font-semibold tracking-wider text-sky-700 dark:text-sky-400 mb-2 uppercase">
              {isNepali ? 'मल्टिमोडल स्टुडियो' : 'Multimodal Studio'}
            </div>
            <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight font-display ${
              isDark ? 'text-white' : 'text-slate-950'
            }`}>
              {t.studioBanner.title}
            </h2>
            <p className={`mt-2 text-sm max-w-xl ${
              isDark ? 'text-slate-200' : 'text-slate-700'
            }`}>
              {t.studioBanner.subtitle}
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={buildStudioUrl({ source: 'studio_banner', lang: language })}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                isDark 
                  ? 'bg-sky-400 hover:bg-sky-300 text-slate-950' 
                  : 'bg-slate-950 hover:bg-slate-800 text-white'
              }`}
            >
              <span>{t.studioBanner.openStudio}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* 4 Clean Bento Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {bentoTools.map((tool) => {
            const IconComp = tool.icon;
            return (
              <a
                key={tool.id}
                href={buildStudioUrl({
                  source: 'studio_banner_card',
                  tool: tool.id,
                  title: isNepali ? tool.titleNe : tool.titleEn,
                  lang: language,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className={`rounded-2xl border p-5 transition-colors duration-200 block cursor-pointer group ${
                  isDark
                    ? 'border-white/[0.09] bg-[#0E1420] hover:border-white/25'
                    : 'border-[#E4E2DC] bg-white hover:border-stone-400 shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2.5 rounded-xl transition-colors ${
                    isDark 
                      ? 'bg-sky-500/15 text-sky-300 group-hover:bg-sky-500/25' 
                      : 'bg-sky-50 text-sky-700 group-hover:bg-sky-100'
                  }`}>
                    <IconComp className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-mono text-sky-700 dark:text-sky-300 font-bold px-2.5 py-0.5 rounded-md bg-sky-500/10">
                    {tool.pricing}
                  </span>
                </div>

                <h3 className={`text-base font-bold font-display transition-colors group-hover:text-sky-700 dark:group-hover:text-sky-300 ${isDark ? 'text-white' : 'text-slate-950'}`}>
                  {isNepali ? tool.titleNe : tool.titleEn}
                </h3>

                <p className={`mt-1.5 text-sm leading-relaxed ${
                  isDark ? 'text-slate-200' : 'text-slate-700'
                }`}>
                  {isNepali ? tool.descNe : tool.descEn}
                </p>
              </a>
            );
          })}
        </div>

        {/* Bottom Payment Support Notice */}
        <div className={`mt-8 pt-4 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs ${
          isDark ? 'border-white/[0.08] text-slate-300' : 'border-[#E4E2DC] text-slate-700'
        }`}>
          <div className="flex items-center gap-2">
            <QrCode className="h-4 w-4 text-sky-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
            <span>
              {isNepali
                ? 'FonePay QR, eSewa, Khalti र डलर कार्डबाट सीधै भुक्तानी उपलब्ध (रू / $ दुवै)।'
                : 'Direct billing available via FonePay QR, eSewa, Khalti, and Dollar Cards (NPR & USD).'}
            </span>
          </div>
          <span className="font-mono text-xs font-semibold">studio.nepalai.tech</span>
        </div>

      </div>
    </section>
  );
};
