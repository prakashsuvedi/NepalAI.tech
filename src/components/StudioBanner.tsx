import React from 'react';
import { ArrowUpRight, Video, Mic, MessageSquare, Film, QrCode } from 'lucide-react';
import { ThemeMode, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { buildStudioUrl } from '../utils/studioLink';
import studioDeskImg from '../assets/images/nepali_studio_multimodal_1797841180874.jpg';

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
      className={`py-16 md:py-20 border-t transition-colors duration-200 ${
        isDark
          ? 'border-white/[0.08] bg-[#0B1933]'
          : 'border-slate-900/[0.07] bg-[#F3F8FE]'
      }`}
      id="studio-bento"
      aria-label="NepalAI Studio Platform Showcase"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12 space-y-7">
        {/* Clean Architectural Studio Banner Card */}
        <div className="rounded-2xl overflow-hidden surface-cozy">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6">
              <div>
                <div className="text-xs font-medium tracking-[0.06em] text-[#0E63E5] dark:text-[#60A5FA] mb-2 uppercase">
                  {isNepali ? 'मल्टिमोडल स्टुडियो' : 'Multimodal Studio'}
                </div>
                <h2 className={`text-2xl sm:text-3xl font-bold tracking-tight font-display leading-tight ${
                  isDark ? 'text-white' : 'text-slate-950'
                }`}>
                  {t.studioBanner.title}
                </h2>
                <p className={`mt-3 text-sm sm:text-[15px] leading-relaxed max-w-xl ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}>
                  {t.studioBanner.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={buildStudioUrl({ source: 'studio_banner', lang: language })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950"
                >
                  <span>{t.studioBanner.openStudio}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  studio.nepalai.tech
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-[280px] overflow-hidden bg-slate-900 border-t lg:border-t-0 lg:border-l border-slate-900/[0.07] dark:border-white/[0.08]">
              <img
                src={studioDeskImg}
                alt={
                  isNepali
                    ? 'नेपालको आधुनिक मल्टिमोडल एआई स्टुडियो कार्यकक्ष'
                    : 'Minimalist wooden creative AI production desk in Nepal with soft daylight'
                }
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                width={1280}
                height={714}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* 4 Clean Neutral Bento Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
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
                className={`editorial-card-lift rounded-2xl border p-5 sm:p-6 flex flex-col justify-between cursor-pointer group ${
                  isDark
                    ? 'border-white/[0.085] bg-[#0F2040] hover:border-white/20'
                    : 'border-slate-900/[0.085] bg-white hover:border-slate-900/20'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="h-9 w-9 rounded-lg icon-tile-soft flex items-center justify-center">
                      <IconComp className="h-4 w-4 text-slate-700 dark:text-slate-200 group-hover:text-[#0E63E5] dark:group-hover:text-[#60A5FA] transition-colors" aria-hidden="true" />
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-slate-400 group-hover:text-[#0E63E5] dark:group-hover:text-[#60A5FA] transition-colors"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className={`text-base font-semibold font-display transition-colors group-hover:text-[#0E63E5] dark:group-hover:text-[#60A5FA] ${isDark ? 'text-white' : 'text-slate-950'}`}>
                    {isNepali ? tool.titleNe : tool.titleEn}
                  </h3>

                  <p className={`mt-1.5 text-xs sm:text-[13px] leading-relaxed ${
                    isDark ? 'text-slate-400' : 'text-slate-600'
                  }`}>
                    {isNepali ? tool.descNe : tool.descEn}
                  </p>
                </div>

                <div className={`mt-5 pt-3 border-t text-xs font-mono font-medium text-[#0E63E5] dark:text-[#60A5FA] ${
                  isDark ? 'border-white/[0.07]' : 'border-slate-900/[0.06]'
                }`}>
                  {tool.pricing}
                </div>
              </a>
            );
          })}
        </div>

        {/* Bottom Payment Support Notice */}
        <div className={`pt-4 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs ${
          isDark ? 'border-white/[0.08] text-slate-400' : 'border-slate-900/[0.07] text-slate-600'
        }`}>
          <div className="flex items-center gap-2.5">
            <QrCode className="h-4 w-4 text-[#0E63E5] dark:text-[#60A5FA] shrink-0" aria-hidden="true" />
            <span>
              {isNepali
                ? 'FonePay QR, eSewa, Khalti र डलर कार्डबाट सीधै भुक्तानी उपलब्ध (रू / $ दुवै)।'
                : 'Direct billing available via FonePay QR, eSewa, Khalti, and Dollar Cards (NPR & USD).'}
            </span>
          </div>
          <span className="font-mono text-xs font-medium text-slate-700 dark:text-slate-300">studio.nepalai.tech</span>
        </div>
      </div>
    </section>
  );
};

