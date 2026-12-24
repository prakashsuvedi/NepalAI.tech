import React from 'react';
import { ArrowUpRight, Mail, MapPin, ShieldCheck, FileText } from 'lucide-react';
import { ThemeMode, Language, AppPage } from '../types';
import { NepalAILogo } from './NepalAILogo';
import { TRANSLATIONS } from '../data/translations';
import { PWAInstallButton } from './pwa/PWAInstallButton';

interface FooterProps {
  theme?: ThemeMode;
  language?: Language;
  onSelectPage?: (page: AppPage) => void;
  onOpenConsultation: () => void;
  onOpenPrivacyPolicy?: () => void;
  onOpenAdminPanel?: () => void;
  onNavigatePath?: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ 
  theme = 'light', 
  language = 'ne', 
  onSelectPage,
  onOpenConsultation,
  onOpenPrivacyPolicy,
  onOpenAdminPanel,
  onNavigatePath
}) => {
  const isDark = theme === 'dark';
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const isNepali = language === 'ne';

  const handlePageClick = (e: React.MouseEvent, page: AppPage) => {
    e.preventDefault();
    if (onSelectPage) {
      onSelectPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      className={`border-t text-xs transition-colors duration-200 ${
        isDark
          ? 'border-blue-300/[0.12] bg-[#071225] text-blue-100/85'
          : 'border-[#CFE1F9] bg-[#F3F8FE] text-[#2B4770]'
      }`}
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 pt-12 pb-28 lg:pb-16 sm:px-6 lg:px-10 xl:px-12">
        
        <div className={`grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b ${isDark ? 'border-blue-300/[0.12]' : 'border-[#D9E6F7]'}`}>
          
          {/* Brand & Provenance */}
          <div className="md:col-span-5 space-y-4">
            <NepalAILogo theme={theme} size="md" showDevanagariTag={true} />

            <p className={`text-xs sm:text-sm leading-relaxed max-w-md ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}>
              {t.footer.tagline}
            </p>

            {/* Authoritative Single Provenance Block */}
            <div className="p-4 sm:p-5 rounded-2xl text-xs max-w-md surface-cozy">
              <div className="font-semibold text-sky-700 dark:text-sky-300 flex items-center gap-2 mb-2">
                <span className="h-6 w-6 rounded-lg icon-tile-soft flex items-center justify-center shrink-0">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                </span>
                <span>{isNepali ? 'स्क्यामस्पाइक सोलुसन्सद्वारा निर्मित' : 'Engineered by Scamspike Solutions'}</span>
              </div>
              <p className="text-xs leading-relaxed">
                {isNepali ? (
                  <>
                    प्लेटफर्म डिजाइन र निर्माण:{' '}
                    <a
                      href="https://scamspike.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline decoration-stone-300 dark:decoration-white/20 hover:text-sky-700 dark:hover:text-sky-300 transition-colors"
                    >
                      स्क्यामस्पाइक सोलुसन्स प्रा. लि.
                    </a>
                    {' '}· संस्थापक:{' '}
                    <a
                      href="https://prakashsuvedi.com.np"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline decoration-stone-300 dark:decoration-white/20 hover:text-sky-700 dark:hover:text-sky-300 transition-colors"
                    >
                      प्रकाश सुवेदी (Prakash Suvedi)
                    </a>
                  </>
                ) : (
                  <>
                    Platform designed and engineered by{' '}
                    <a
                      href="https://scamspike.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline decoration-stone-300 dark:decoration-white/20 hover:text-sky-700 dark:hover:text-sky-300 transition-colors"
                    >
                      Scamspike Solutions Pvt. Ltd.
                    </a>
                    {' '}· Founder:{' '}
                    <a
                      href="https://prakashsuvedi.com.np"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline decoration-stone-300 dark:decoration-white/20 hover:text-sky-700 dark:hover:text-sky-300 transition-colors"
                    >
                      Prakash Suvedi
                    </a>
                    .
                  </>
                )}
              </p>
            </div>

            <div className="flex items-center gap-1.5 text-xs pt-1 text-slate-600 dark:text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-sky-700 dark:text-sky-400" aria-hidden="true" />
              <span>{t.footer.nepalLocations}</span>
            </div>

            <div className="max-w-md pt-2">
              <PWAInstallButton variant="card" language={language} theme={theme} />
            </div>
          </div>

          {/* Quick Navigation Pages */}
          <div className="md:col-span-3 space-y-2.5">
            <h3 className={`text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-white' : 'text-slate-950'}`}>
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={(e) => handlePageClick(e, 'home')}
                  className="hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer text-left"
                >
                  {isNepali ? 'गृहपृष्ठ' : 'Home Overview'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={(e) => handlePageClick(e, 'learn')}
                  className="hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer text-left font-medium"
                >
                  {isNepali ? 'एआई सिकाइ एकेडेमी' : 'AI Learning Academy'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={(e) => handlePageClick(e, 'daily')}
                  className="hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer text-left"
                >
                  {isNepali ? 'दैनिक एआई सहयात्री र टुल्स' : 'Daily AI Suite & Tools'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={(e) => handlePageClick(e, 'free')}
                  className="hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer text-left"
                >
                  {isNepali ? 'निःशुल्क एआई हब र समाचार' : 'Free AI Hub & News'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={(e) => handlePageClick(e, 'command-center')}
                  className="hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer text-left"
                >
                  {isNepali ? 'कमान्ड सेन्टर' : 'Command Center'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={(e) => handlePageClick(e, 'trends')}
                  className="hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer text-left"
                >
                  {isNepali ? 'नेपाल ट्रेन्ड्स हब' : 'Nepal Trends Hub'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={(e) => handlePageClick(e, 'directory')}
                  className="hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer text-left"
                >
                  {isNepali ? 'एआई टुल्स डाइरेक्टरी' : 'AI Tools Directory'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={(e) => handlePageClick(e, 'consulting')}
                  className="hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer text-left"
                >
                  {isNepali ? 'संस्थागत परामर्श सेवा' : 'Enterprise Consulting'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={(e) => handlePageClick(e, 'compliance')}
                  className="hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer text-left"
                >
                  {isNepali ? 'नियम, गोपनीयता र मद्दत' : 'Compliance & FAQ'}
                </button>
              </li>
            </ul>
          </div>

          {/* Platform & Resources */}
          <div className="md:col-span-2 space-y-2.5">
            <h3 className={`text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-white' : 'text-slate-950'}`}>
              {isNepali ? 'स्रोत र स्टुडियो' : 'Studio & Resources'}
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="https://studio.nepalai.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sky-700 dark:text-sky-400 hover:underline font-semibold"
                >
                  <span>NepalAI Studio</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="text-sky-700 dark:text-sky-400 hover:underline flex items-center gap-1 cursor-pointer text-left font-semibold"
                >
                  <span>{isNepali ? 'परामर्श बुक गर्नुहोस्' : 'Book Scoping Advisory'}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              </li>
              <li>
                <a
                  href="/guides"
                  onClick={(e) => {
                    if (onNavigatePath) {
                      e.preventDefault();
                      onNavigatePath('/guides');
                    }
                  }}
                  className="hover:text-slate-950 dark:hover:text-white transition-colors font-semibold text-sky-700 dark:text-sky-400"
                >
                  {isNepali ? 'AI गाइडहरू (LLM र फ्री AI)' : 'AI Guides (LLM & Free AI)'}
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    if (onNavigatePath) {
                      e.preventDefault();
                      onNavigatePath('/about');
                    }
                  }}
                  className="hover:text-slate-950 dark:hover:text-white transition-colors"
                >
                  {isNepali ? 'हाम्रो बारेमा' : 'About Us'}
                </a>
              </li>
              <li>
                <a
                  href="/editorial-policy"
                  onClick={(e) => {
                    if (onNavigatePath) {
                      e.preventDefault();
                      onNavigatePath('/editorial-policy');
                    }
                  }}
                  className="hover:text-slate-950 dark:hover:text-white transition-colors"
                >
                  {isNepali ? 'सम्पादकीय नीति' : 'Editorial Policy'}
                </a>
              </li>
              <li>
                <a
                  href="/privacy-policy"
                  onClick={(e) => {
                    if (onNavigatePath) {
                      e.preventDefault();
                      onNavigatePath('/privacy-policy');
                    } else if (onOpenPrivacyPolicy) {
                      e.preventDefault();
                      onOpenPrivacyPolicy();
                    }
                  }}
                  className="hover:text-slate-950 dark:hover:text-white transition-colors"
                >
                  {t.footer.privacyPolicy}
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  onClick={(e) => {
                    if (onNavigatePath) {
                      e.preventDefault();
                      onNavigatePath('/terms');
                    }
                  }}
                  className="hover:text-slate-950 dark:hover:text-white transition-colors"
                >
                  {isNepali ? 'सेवा शर्तहरू' : 'Terms of Service'}
                </a>
              </li>
              <li>
                <a
                  href="/disclaimer"
                  onClick={(e) => {
                    if (onNavigatePath) {
                      e.preventDefault();
                      onNavigatePath('/disclaimer');
                    }
                  }}
                  className="hover:text-slate-950 dark:hover:text-white transition-colors"
                >
                  {isNepali ? 'अस्वीकरण (Disclaimer)' : 'Disclaimer'}
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    if (onNavigatePath) {
                      e.preventDefault();
                      onNavigatePath('/contact');
                    }
                  }}
                  className="hover:text-slate-950 dark:hover:text-white transition-colors"
                >
                  {isNepali ? 'सम्पर्क' : 'Contact'}
                </a>
              </li>
              <li>
                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-950 dark:hover:text-white transition-colors inline-flex items-center gap-1 font-medium text-xs"
                >
                  <FileText className="h-3 w-3 text-sky-700 dark:text-sky-400" />
                  <span>AI Agent (llms.txt)</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-2 space-y-2.5">
            <h3 className={`text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-white' : 'text-slate-950'}`}>
              {t.footer.contactUs}
            </h3>
            <div className="space-y-2 text-xs">
              <a
                href="mailto:contact@nepalai.tech"
                className="flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-white transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-sky-700 dark:text-sky-400 shrink-0" />
                <span>contact@nepalai.tech</span>
              </a>
              <a
                href="https://prakashsuvedi.com.np"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sky-700 dark:text-sky-400 hover:underline font-medium text-xs"
              >
                <span>prakashsuvedi.com.np</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Kathmandu & Pokhara, Nepal
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Clean Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 pr-2 sm:pr-44 text-xs text-slate-600 dark:text-slate-400">
          <div>
            © {new Date().getFullYear()} nepalai.tech · Scamspike Solutions Pvt. Ltd. (Prakash Suvedi).
          </div>

          <div className="flex items-center gap-4">
            {onOpenAdminPanel && (
              <button
                type="button"
                onClick={onOpenAdminPanel}
                className="text-sky-700 dark:text-sky-400 hover:underline cursor-pointer font-semibold whitespace-nowrap shrink-0"
              >
                Admin Studio
              </button>
            )}
          </div>
        </div>

      </div>

      {/* Deep Himalayan Navy Identity Strip */}
      <div className="bg-[#0A254E] text-white border-t border-white/10">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12 py-4 pb-20 lg:pb-4 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <button
            type="button"
            onClick={(e) => handlePageClick(e, 'home')}
            className="cursor-pointer shrink-0"
            aria-label="NepalAI Home"
          >
            <NepalAILogo theme="dark" size="sm" showDevanagariTag={false} />
          </button>

          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-blue-100/90" aria-label="Footer quick links">
            {[
              { path: '/about', labelEn: 'About Us', labelNe: 'हाम्रो बारेमा' },
              { path: '/contact', labelEn: 'Help', labelNe: 'मद्दत' },
              { path: '/privacy-policy', labelEn: 'Privacy', labelNe: 'गोपनीयता' },
              { path: '/terms', labelEn: 'Terms', labelNe: 'शर्तहरू' },
              { path: '/contact', labelEn: 'Contact', labelNe: 'सम्पर्क' },
            ].map((item, idx) => (
              <a
                key={`${item.labelEn}-${idx}`}
                href={item.path}
                onClick={(e) => {
                  if (onNavigatePath) {
                    e.preventDefault();
                    onNavigatePath(item.path);
                  }
                }}
                className="hover:text-white transition-colors font-medium"
              >
                {isNepali ? item.labelNe : item.labelEn}
              </a>
            ))}
          </nav>

          <div className="text-blue-100/85 font-medium text-center md:text-right">
            {isNepali ? 'डिजिटल सशक्त नेपालका लागि सँगै' : 'Together for a digitally empowered Nepal'}
          </div>
        </div>
      </div>
    </footer>
  );
};
