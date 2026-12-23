import React from 'react';
import { ArrowLeft, Mail, MapPin, ShieldCheck, FileText, BookCheck, AlertTriangle, Users } from 'lucide-react';
import { Language, ThemeMode } from '../../types';

export type TrustPageId =
  | 'about'
  | 'privacy-policy'
  | 'terms'
  | 'editorial-policy'
  | 'disclaimer'
  | 'contact';

interface TrustPagesProps {
  page: TrustPageId;
  theme: ThemeMode;
  language: Language;
  onNavigatePath: (path: string) => void;
}

export const TrustPages: React.FC<TrustPagesProps> = ({ page, theme, language, onNavigatePath }) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const cardCls = `rounded-2xl border p-5 sm:p-6 space-y-3 ${
    isDark ? 'border-white/10 bg-white/[0.03]' : 'border-[#D6E4F7] bg-white'
  }`;

  const renderContent = () => {
    switch (page) {
      case 'about':
        return (
          <>
            <header className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E63E5] dark:text-[#60A5FA]">
                <Users className="h-4 w-4" />
                <span>About NepalAI.tech</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                {isNe ? 'NepalAI.tech बारेमा' : 'About NepalAI.tech & Our Mission'}
              </h1>
              <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-[#2B4770]'}`}>
                NepalAI.tech is Nepal’s independent bilingual (Nepali & English) AI education platform, practical utility suite, and AI tools directory engineered by <strong>ScamSpike Solutions Pvt. Ltd.</strong> in Kathmandu.
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <section className={cardCls}>
                <h2 className="text-lg font-bold">Leadership &amp; Accountability</h2>
                <p className="text-sm leading-relaxed opacity-90">
                  Founded and architected by{' '}
                  <a href="https://prakashsuvedi.com.np" target="_blank" rel="noopener noreferrer" className="text-[#0E63E5] dark:text-[#60A5FA] font-semibold hover:underline">
                    Prakash Suvedi
                  </a>{' '}
                  under ScamSpike Solutions Pvt. Ltd. Every calculator, AI Academy level, and published research guide is reviewed for clarity, local accuracy, and safe responsible usage.
                </p>
              </section>
              <section className={cardCls}>
                <h2 className="text-lg font-bold">Official Benchmark Sources</h2>
                <ul className="list-disc pl-5 text-sm space-y-1 opacity-90">
                  <li>Nepal Rastra Bank (NRB) official foreign exchange benchmarks</li>
                  <li>Inland Revenue Department (IRD) Finance Act 2081/82 slabs</li>
                  <li>SEBON &amp; CDSC brokerage/CGT fee schedules</li>
                  <li>FENEGOSIDA bullion reference rates &amp; Kalimati produce market</li>
                  <li>Nepal Electricity Authority (NEA) Time-of-Day EV tariffs</li>
                </ul>
              </section>
            </div>
          </>
        );

      case 'privacy-policy':
        return (
          <>
            <header className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E63E5] dark:text-[#60A5FA]">
                <ShieldCheck className="h-4 w-4" />
                <span>Privacy Policy · Last Updated: 2026-12-23</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Privacy Policy &amp; Cookie Disclosure
              </h1>
              <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-[#2B4770]'}`}>
                We respect your privacy and align our practices with Nepal’s Individual Privacy Act 2075, GDPR principles, and Google AdSense publisher policies.
              </p>
            </header>

            <section className={cardCls}>
              <h2 className="text-lg font-bold">1. Information We Collect</h2>
              <p className="text-sm leading-relaxed opacity-90">
                Most NepalAI calculators run locally in your browser without requiring sign-up. If you optionally create an Academy account or submit a consultation form, we store only the information you provide (such as email, display name, learning progress, or inquiry details) to deliver the requested feature.
              </p>
            </section>

            <section className={cardCls}>
              <h2 className="text-lg font-bold">2. Cookies &amp; Third-Party Advertising (Google AdSense)</h2>
              <p className="text-sm leading-relaxed opacity-90">
                When enabled, third-party vendors including Google may use cookies (including DoubleClick / advertising cookies) to serve ads based on a user’s prior visits to this website or other websites. Users may opt out of personalized advertising by visiting{' '}
                <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-[#0E63E5] dark:text-[#60A5FA] font-semibold hover:underline">
                  Google Ads Settings
                </a>{' '}
                or{' '}
                <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-[#0E63E5] dark:text-[#60A5FA] font-semibold hover:underline">
                  aboutads.info
                </a>
                .
              </p>
              <p className="text-sm leading-relaxed opacity-90">
                You can also select “Essential Only” in our on-site cookie banner or clear browser storage anytime.
              </p>
            </section>

            <section className={cardCls}>
              <h2 className="text-lg font-bold">3. Uploaded Documents &amp; AI Processing</h2>
              <p className="text-sm leading-relaxed opacity-90">
                Do not upload sensitive passwords, banking OTPs, or unredacted identity numbers. Text submitted to interactive AI tools is processed solely to return your requested extraction, summary, or draft.
              </p>
            </section>

            <section className={cardCls}>
              <h2 className="text-lg font-bold">4. Your Rights &amp; Contact</h2>
              <p className="text-sm leading-relaxed opacity-90">
                Request access, correction, or deletion of your account data anytime by emailing{' '}
                <a href="mailto:contact@nepalai.tech" className="text-[#0E63E5] dark:text-[#60A5FA] font-semibold hover:underline">
                  contact@nepalai.tech
                </a>{' '}
                or{' '}
                <a href="mailto:prakashsuvedi@gmail.com" className="text-[#0E63E5] dark:text-[#60A5FA] font-semibold hover:underline">
                  prakashsuvedi@gmail.com
                </a>
                .
              </p>
            </section>
          </>
        );

      case 'terms':
        return (
          <>
            <header className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E63E5] dark:text-[#60A5FA]">
                <FileText className="h-4 w-4" />
                <span>Terms of Service · Last Updated: 2026-12-23</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Terms of Service</h1>
            </header>
            <section className={cardCls}>
              <h2 className="text-lg font-bold">1. Acceptable Use</h2>
              <p className="text-sm leading-relaxed opacity-90">
                NepalAI.tech grants you a non-exclusive license to use our free educational lessons, research guides, and daily utilities for lawful personal, academic, or business purposes. Automated scraping abuse, harmful prompt injection, or attempts to bypass authentication are prohibited.
              </p>
            </section>
            <section className={cardCls}>
              <h2 className="text-lg font-bold">2. Educational Nature &amp; Accuracy</h2>
              <p className="text-sm leading-relaxed opacity-90">
                While we strive to keep NRB rates, tax brackets, and technical guides accurate, all calculations and AI-generated drafts are provided “as is” for informational and educational assistance without warranty.
              </p>
            </section>
            <section className={cardCls}>
              <h2 className="text-lg font-bold">3. Intellectual Property</h2>
              <p className="text-sm leading-relaxed opacity-90">
                Original curriculum modules, guides, code, branding, and visual assets belong to ScamSpike Solutions Pvt. Ltd. / NepalAI.tech. You may cite short excerpts with attribution and a direct link back to the original page.
              </p>
            </section>
          </>
        );

      case 'editorial-policy':
        return (
          <>
            <header className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E63E5] dark:text-[#60A5FA]">
                <BookCheck className="h-4 w-4" />
                <span>Editorial &amp; Verification Policy</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Editorial Standards &amp; Fact-Checking Policy
              </h1>
            </header>
            <section className={cardCls}>
              <h2 className="text-lg font-bold">How We Produce &amp; Verify Content</h2>
              <ul className="list-disc pl-5 text-sm space-y-2 opacity-90">
                <li><strong>Human Editorial Ownership:</strong> Every pillar guide and Academy level is structured and reviewed under the direction of Prakash Suvedi.</li>
                <li><strong>Primary Source Grounding:</strong> Tax, forex, EV, NEPSE, and bullion formulas reference published government, NRB, IRD, SEBON, and NEA circulars.</li>
                <li><strong>AI Assistance Transparency:</strong> Where AI drafts or translates bilingual summaries, human editors verify numbers, terminology, and safety disclaimers before publication.</li>
                <li><strong>Corrections &amp; Updates:</strong> Spot an outdated slab or broken detail? Email <a href="mailto:contact@nepalai.tech" className="text-[#0E63E5] dark:text-[#60A5FA] font-semibold hover:underline">contact@nepalai.tech</a> and we review updates within 48 hours.</li>
              </ul>
            </section>
          </>
        );

      case 'disclaimer':
        return (
          <>
            <header className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <AlertTriangle className="h-4 w-4" />
                <span>Important Disclaimers</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Financial, Legal &amp; Medical Disclaimer
              </h1>
            </header>
            <section className={cardCls}>
              <h2 className="text-lg font-bold">Tax, NEPSE &amp; Financial Tools</h2>
              <p className="text-sm leading-relaxed opacity-90">
                Income tax, Section 95Ka IT export, EV road tax, bullion VAT, and NEPSE CGT calculators provide educational estimates only and do not constitute licensed accounting, tax filing, or investment advice.
              </p>
            </section>
            <section className={cardCls}>
              <h2 className="text-lg font-bold">Medical Lab Report Translator</h2>
              <p className="text-sm leading-relaxed opacity-90">
                Explanations of lab markers are strictly for literacy and doctor-visit preparation — never for diagnosis, prescription, or emergency medical decisions. Always consult a qualified physician.
              </p>
            </section>
            <section className={cardCls}>
              <h2 className="text-lg font-bold">Contract &amp; Legal Risk Scanner</h2>
              <p className="text-sm leading-relaxed opacity-90">
                Clause risk alerts highlight common review points for educational awareness and do not create an attorney-client relationship. Consult a licensed advocate before signing binding agreements.
              </p>
            </section>
          </>
        );

      case 'contact':
        return (
          <>
            <header className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E63E5] dark:text-[#60A5FA]">
                <Mail className="h-4 w-4" />
                <span>Contact Us</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Contact NepalAI.tech</h1>
              <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-[#2B4770]'}`}>
                Reach our team for editorial corrections, privacy requests, partnerships, press, or enterprise AI consulting. We respond within 1–2 business days.
              </p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <section className={cardCls}>
                <h2 className="text-base font-bold">Direct Email</h2>
                <a href="mailto:contact@nepalai.tech" className="block text-sm font-semibold text-[#0E63E5] dark:text-[#60A5FA] hover:underline">
                  contact@nepalai.tech
                </a>
                <a href="mailto:prakashsuvedi@gmail.com" className="block text-sm font-semibold text-[#0E63E5] dark:text-[#60A5FA] hover:underline">
                  prakashsuvedi@gmail.com
                </a>
              </section>
              <section className={cardCls}>
                <h2 className="text-base font-bold">Headquarters</h2>
                <p className="text-sm flex items-start gap-2 opacity-90">
                  <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-[#0E63E5] dark:text-[#60A5FA]" />
                  <span>ScamSpike Solutions Pvt. Ltd.<br />Kathmandu, Bagmati Province 44600, Nepal</span>
                </p>
              </section>
            </div>
          </>
        );
    }
  };

  return (
    <article
      className={`mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6 ${
        isDark ? 'text-slate-100' : 'text-[#0A254E]'
      }`}
    >
      <button
        type="button"
        onClick={() => onNavigatePath('/')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA] hover:underline cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>{isNe ? 'गृहपृष्ठमा फर्कनुहोस्' : 'Back to Home'}</span>
      </button>

      {renderContent()}

      <nav className={`pt-6 border-t flex flex-wrap gap-3 text-xs ${isDark ? 'border-white/10' : 'border-[#D6E4F7]'}`}>
        {([
          ['/about', 'About'],
          ['/privacy-policy', 'Privacy Policy'],
          ['/terms', 'Terms'],
          ['/editorial-policy', 'Editorial Policy'],
          ['/disclaimer', 'Disclaimer'],
          ['/contact', 'Contact'],
          ['/guides', 'AI Guides'],
        ] as const).map(([path, label]) => (
          <button
            key={path}
            type="button"
            onClick={() => onNavigatePath(path)}
            className="text-[#0E63E5] dark:text-[#60A5FA] font-semibold hover:underline cursor-pointer"
          >
            {label}
          </button>
        ))}
      </nav>
    </article>
  );
};
