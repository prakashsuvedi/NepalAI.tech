import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Globe,
  Languages,
  Mic,
  Play,
  Sparkles,
  Star,
  Target,
  Trophy,
} from 'lucide-react';
import { Language, ThemeMode } from '../../types';
import { ACADEMY_CHAPTERS } from '../../data/aiAcademyCurriculum';
import {
  TOTAL_BLUEPRINT_CHAPTERS,
  TOTAL_BLUEPRINT_WEEKS,
} from '../../data/academyBlueprintCurriculum';
import heroStudioImg from '../../assets/images/hero_himalayan_studio_1796201031703.jpg';
import academyCollabImg from '../../assets/images/nepali_academy_collab_1797841182252.jpg';

export type AcademyNavView =
  | 'dashboard'
  | 'courses'
  | 'classroom'
  | 'quizzes'
  | 'tutor'
  | 'projects'
  | 'glossary'
  | 'exam'
  | 'cohort';

interface AcademyDashboardViewProps {
  theme: ThemeMode;
  language: Language;
  completedLessonsCount: number;
  totalInteractiveLessons: number;
  xpPoints: number;
  certificatesCount: number;
  nextChapterId: string;
  onSwitchLanguage: (lang: Language) => void;
  onNavigateView: (view: AcademyNavView) => void;
  onOpenChapter: (chapterId: string) => void;
}

const GOAL_STORAGE_KEY = 'nepalai_daily_goal_minutes';

export const AcademyDashboardView: React.FC<AcademyDashboardViewProps> = ({
  theme,
  language,
  completedLessonsCount,
  totalInteractiveLessons,
  xpPoints,
  certificatesCount,
  nextChapterId,
  onSwitchLanguage,
  onNavigateView,
  onOpenChapter,
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const [dailyGoalMinutes, setDailyGoalMinutes] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(GOAL_STORAGE_KEY));
      if (saved === 15 || saved === 20 || saved === 30) return saved;
    } catch {
      // ignore storage errors
    }
    return 20;
  });

  const todayKey = `nepalai_study_mins_${new Date().toISOString().slice(0, 10)}`;
  const [trackedMinutes, setTrackedMinutes] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(todayKey));
      if (Number.isFinite(saved) && saved >= 0) return Math.round(saved);
    } catch {
      // ignore storage errors
    }
    return 0;
  });

  useEffect(() => {
    try {
      localStorage.setItem(GOAL_STORAGE_KEY, String(dailyGoalMinutes));
    } catch {
      // ignore storage errors
    }
  }, [dailyGoalMinutes]);

  // Increment active study tracker gently while learner has the Academy dashboard open
  useEffect(() => {
    const id = window.setInterval(() => {
      setTrackedMinutes((prev) => {
        const next = prev + 1;
        try {
          localStorage.setItem(todayKey, String(next));
        } catch {
          // ignore
        }
        return next;
      });
    }, 60_000);
    return () => window.clearInterval(id);
  }, [todayKey]);

  const progressPct =
    totalInteractiveLessons > 0
      ? Math.round((completedLessonsCount / totalInteractiveLessons) * 100)
      : 0;

  // Truthful daily progress combining active session minutes + completed lesson credit
  const studiedMinutes = Math.min(
    dailyGoalMinutes,
    trackedMinutes + (completedLessonsCount > 0 ? Math.min(10, completedLessonsCount * 2) : 0)
  );
  const goalPct =
    dailyGoalMinutes > 0
      ? Math.min(100, Math.round((studiedMinutes / dailyGoalMinutes) * 100))
      : 0;

  const nextChapter =
    ACADEMY_CHAPTERS.find((c) => c.id === nextChapterId) || ACADEMY_CHAPTERS[0];

  // SVG donut math (truthful 0% when no lessons completed)
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (progressPct / 100) * circumference;

  const cardSurface = isDark
    ? 'bg-[#0F2040] border-blue-300/[0.12] text-white'
    : 'bg-white border-[#D9E6F7] text-[#0A254E] shadow-[0_6px_22px_-12px_rgba(10,53,114,0.12)]';

  return (
    <div className="space-y-5">
      {/* 1. Sky-Blue Himalayan Hero Banner (Matches Showcase Top Hero) */}
      <section
        style={{ '--stagger': 0 } as React.CSSProperties}
        className={`course-card-stagger relative overflow-hidden rounded-2xl border ${
          isDark
            ? 'border-blue-300/[0.16] bg-gradient-to-r from-[#0B2A59] via-[#0F3978] to-[#0E4A96]'
            : 'border-[#CFE1F9] bg-gradient-to-r from-[#EBF4FF] via-[#DFEEFF] to-[#CEE4FF]'
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center gap-3.5 relative z-10">
            <h1
              className={`text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold font-display tracking-[-0.03em] leading-[1.12] ${
                isDark ? 'text-white' : 'text-[#0A3572]'
              }`}
            >
              {isNe ? 'सीमा बिना सिक्नुहोस्।' : 'Learn without limits.'}
            </h1>
            <p
              className={`text-base sm:text-lg font-semibold ${
                isDark ? 'text-blue-100' : 'text-[#0E2F5E]'
              }`}
            >
              {isNe
                ? 'तपाईंको एआई यात्रा यहाँबाट सुरु हुन्छ।'
                : 'Your AI & LLM journey starts here.'}
            </p>
            <p
              className={`text-xs sm:text-sm max-w-xl leading-relaxed ${
                isDark ? 'text-blue-100/85' : 'text-[#2D4F7C]'
              }`}
            >
              {isNe
                ? `लेभल ० देखि ८ सम्म (${TOTAL_BLUEPRINT_WEEKS} हप्ता, ${TOTAL_BLUEPRINT_CHAPTERS} अध्याय) — नेपाली र अंग्रेजी दुवै भाषामा निःशुल्क, व्यावहारिक र प्रमाणित पाठ्यक्रम।`
                : `Level 0 to Level 8 (${TOTAL_BLUEPRINT_WEEKS} weeks, ${TOTAL_BLUEPRINT_CHAPTERS} chapters) — free, bilingual, practical AI engineering from foundations to SaaS launch.`}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenChapter(nextChapter.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{isNe ? 'अध्ययन सुरु गर्नुहोस्' : 'Start Learning'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateView('courses')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isDark
                    ? 'border-white/25 bg-white/10 text-white hover:bg-white/15'
                    : 'border-[#0E63E5]/25 bg-white/80 text-[#0A3572] hover:bg-white'
                }`}
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>{isNe ? 'सबै ९ तह हेर्नुहोस्' : 'Explore All 9 Levels'}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateView('quizzes')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isDark
                    ? 'border-emerald-300/35 bg-emerald-500/15 text-emerald-100 hover:bg-emerald-500/25'
                    : 'border-emerald-600/25 bg-emerald-50/90 text-emerald-900 hover:bg-emerald-50'
                }`}
              >
                <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                <span>{isNe ? 'अध्याय क्विज' : 'Chapter Quizzes'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[190px] sm:min-h-[220px] lg:min-h-0 overflow-hidden">
            <img
              src={heroStudioImg}
              alt={
                isNe
                  ? 'हिमाली दृश्य सहितको नेपाली एआई सिकाइ केन्द्र'
                  : 'Nepali AI learner studying in a bright studio overlooking the Himalayas'
              }
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              width={1280}
              height={714}
              className="w-full h-full object-cover object-[center_30%]"
            />
            <div
              className={`hidden lg:block absolute inset-y-0 left-0 w-24 pointer-events-none ${
                isDark
                  ? 'bg-gradient-to-r from-[#0E4A96] to-transparent'
                  : 'bg-gradient-to-r from-[#CEE4FF] to-transparent'
              }`}
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      {/* 2. Signature Bilingual Pathway Cards Side-by-Side */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* English Curriculum Track */}
        <div
          style={{ '--stagger': 1 } as React.CSSProperties}
          className={`course-card-stagger course-tile-motion relative overflow-hidden rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-4 ${
            isDark
              ? 'border-blue-400/20 bg-[#0F244A]'
              : 'border-[#CFE1F9] bg-gradient-to-br from-[#F4F9FF] via-[#E8F2FE] to-[#DCEBFF]'
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>English Curriculum</span>
              </div>
              <h2 className={`text-xl font-extrabold font-display ${isDark ? 'text-white' : 'text-[#0A254E]'}`}>
                Learn AI in English
              </h2>
              <p className={`text-xs sm:text-sm ${isDark ? 'text-blue-100/80' : 'text-[#31517B]'}`}>
                Level 0 → Level 8 · Global engineering standards
              </p>
            </div>
            <div className="h-11 w-11 rounded-xl bg-white dark:bg-[#16346A] border border-[#CFE1F9] dark:border-blue-400/20 flex items-center justify-center text-[#0E63E5] dark:text-[#60A5FA] font-extrabold text-sm shrink-0 shadow-xs">
              EN
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-medium text-[#31517B] dark:text-blue-200/85">
              <span>{completedLessonsCount}/{totalInteractiveLessons} interactive labs</span>
              <span className="font-mono font-semibold text-[#0E63E5] dark:text-[#60A5FA]">{progressPct}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-white/90 dark:bg-blue-950/80 overflow-hidden">
              <div
                className="h-full w-full rounded-full bg-[#0E63E5] diagram-step-progress"
                style={{ transform: `scaleX(${progressPct / 100})` }}
              />
            </div>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => {
                  onSwitchLanguage('en');
                  onOpenChapter(nextChapter.id);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
              >
                <span>Start English Track</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Nepali Curriculum Track */}
        <div
          style={{ '--stagger': 2 } as React.CSSProperties}
          className={`course-card-stagger course-tile-motion relative overflow-hidden rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-4 ${
            isDark
              ? 'border-blue-400/20 bg-[#12223F]'
              : 'border-[#DCE5F4] bg-gradient-to-br from-[#FFFFFF] via-[#F7FAFF] to-[#EEF4FC]'
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
                <Languages className="h-4 w-4" aria-hidden="true" />
                <span>नेपाली पाठ्यक्रम</span>
              </div>
              <h2 className={`text-xl font-extrabold font-display ${isDark ? 'text-white' : 'text-[#0A254E]'}`}>
                नेपालीमा एआई सिक्नुहोस्
              </h2>
              <p className={`text-xs sm:text-sm ${isDark ? 'text-blue-100/80' : 'text-[#31517B]'}`}>
                शून्यदेखि विशेषज्ञ · नेपाली अडियो र उदाहरण सहित
              </p>
            </div>
            <div className="h-11 w-11 rounded-xl bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-400/25 flex items-center justify-center text-rose-700 dark:text-rose-300 font-extrabold text-sm shrink-0">
              ने
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-medium text-[#31517B] dark:text-blue-200/85">
              <span>{TOTAL_BLUEPRINT_CHAPTERS} अध्याय · ९ तहको पूर्ण पाठ्यक्रम</span>
              <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">{progressPct}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-200/80 dark:bg-blue-950/80 overflow-hidden">
              <div
                className="h-full w-full rounded-full bg-emerald-500 diagram-step-progress"
                style={{ transform: `scaleX(${progressPct / 100})` }}
              />
            </div>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => {
                  onSwitchLanguage('ne');
                  onOpenChapter(nextChapter.id);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0A3572] hover:bg-[#082857] dark:bg-[#257AF5] dark:hover:bg-[#3B8BF7] text-white text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
              >
                <span>नेपालीमा अध्ययन सुरु गर्नुहोस्</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Continue Learning + Overall Progress Donut Ring */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Continue Learning */}
        <article
          style={{ '--stagger': 3 } as React.CSSProperties}
          className={`course-card-stagger lg:col-span-7 rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-4 ${cardSurface}`}
        >
          <div className="flex items-center gap-2.5">
            <span className="h-8 w-8 rounded-full bg-[#0E63E5] text-white flex items-center justify-center shrink-0">
              <Play className="h-3.5 w-3.5 fill-current ml-0.5" aria-hidden="true" />
            </span>
            <h2 className="text-lg font-bold font-display">
              {isNe ? 'अध्ययन जारी राख्नुहोस्' : 'Continue Learning'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-5 relative aspect-[16/10] rounded-xl overflow-hidden bg-[#0A3572]">
              <img
                src={academyCollabImg}
                alt={
                  isNe
                    ? 'अन्तर्क्रियात्मक कक्षाकोठा'
                    : 'Interactive classroom session'
                }
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                width={1280}
                height={714}
                className="w-full h-full object-cover object-[center_28%]"
              />
              <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-slate-950/75 text-white text-[11px] font-mono">
                {String(nextChapter.number).padStart(2, '0')} / {totalInteractiveLessons}
              </span>
            </div>

            <div className="sm:col-span-7 space-y-3">
              <div className="text-xs font-medium text-[#0E63E5] dark:text-[#60A5FA]">
                {isNe
                  ? `अध्याय ${nextChapter.number} · अन्तर्क्रियात्मक कक्षा`
                  : `Module ${nextChapter.number} · Interactive Classroom`}
              </div>
              <h3 className="text-base sm:text-lg font-bold leading-snug">
                {isNe ? nextChapter.titleNe : nextChapter.titleEn}
              </h3>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                  <span>{isNe ? 'पाठ्यक्रम प्रगति' : 'Completion'}</span>
                  <span className="font-mono font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
                    {progressPct}%
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#E8F1FD] dark:bg-blue-950 overflow-hidden">
                  <div
                    className="h-full w-full rounded-full bg-[#0E63E5] diagram-step-progress"
                    style={{ transform: `scaleX(${progressPct / 100})` }}
                  />
                </div>
              </div>

              <div className="pt-1 flex justify-end sm:justify-start">
                <button
                  type="button"
                  onClick={() => onOpenChapter(nextChapter.id)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
                >
                  <span>{isNe ? 'अगाडि बढ्नुहोस्' : 'Continue'}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* Your Progress Card with SVG Donut Ring */}
        <article
          style={{ '--stagger': 4 } as React.CSSProperties}
          className={`course-card-stagger lg:col-span-5 rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-4 ${cardSurface}`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Trophy className="h-4 w-4 text-[#0E63E5] dark:text-[#60A5FA]" aria-hidden="true" />
              <h2 className="text-lg font-bold font-display">
                {isNe ? 'तपाईंको प्रगति' : 'Your Progress'}
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              {TOTAL_BLUEPRINT_CHAPTERS} {isNe ? 'अध्याय' : 'blueprint'}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="space-y-3">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {isNe ? 'समग्र प्रगति' : 'Overall Progress'}
                </div>
                <div className="text-3xl font-extrabold font-display tracking-tight text-[#0A254E] dark:text-white mt-0.5">
                  {progressPct}%
                </div>
              </div>

              <div className="space-y-1.5 text-xs sm:text-sm">
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" aria-hidden="true" />
                  <span className="font-semibold tabular-nums">
                    {completedLessonsCount} / {totalInteractiveLessons}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 text-xs">
                    {isNe ? 'पाठ पूरा' : 'Lessons'}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                  <Star className="h-4 w-4 text-amber-500 fill-amber-400 shrink-0" aria-hidden="true" />
                  <span className="font-semibold tabular-nums">{xpPoints}</span>
                  <span className="text-slate-500 dark:text-slate-400 text-xs">
                    {isNe ? 'अंक (XP)' : 'Points'}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                  <Award className="h-4 w-4 text-[#0E63E5] dark:text-[#60A5FA] shrink-0" aria-hidden="true" />
                  <span className="font-semibold tabular-nums">{certificatesCount}</span>
                  <span className="text-slate-500 dark:text-slate-400 text-xs">
                    {isNe ? 'प्रमाणपत्र' : 'Certificates'}
                  </span>
                </div>
              </div>
            </div>

            {/* Clean SVG Donut Ring */}
            <div className="relative h-24 w-24 shrink-0">
              <svg viewBox="0 0 96 96" className="h-full w-full -rotate-90" aria-hidden="true">
                <circle
                  cx="48"
                  cy="48"
                  r={radius}
                  fill="none"
                  stroke={isDark ? '#1A325C' : '#E6EFFB'}
                  strokeWidth="10"
                />
                <circle
                  cx="48"
                  cy="48"
                  r={radius}
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeOffset}
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-sm font-bold font-mono text-[#0A254E] dark:text-white">
                {progressPct}%
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* 4. Bottom Row: Daily Learning Goal + Quick Access + Free Forever */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        {/* Daily Learning Goal */}
        <article
          style={{ '--stagger': 5 } as React.CSSProperties}
          className={`course-card-stagger md:col-span-4 rounded-2xl border p-5 flex flex-col justify-between gap-3 ${cardSurface}`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="h-8 w-8 rounded-lg bg-amber-50 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <Target className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-bold">
                  {isNe ? 'दैनिक सिकाइ लक्ष्य' : 'Daily Learning Goal'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {isNe
                    ? `आज कम्तीमा ${dailyGoalMinutes} मिनेट अभ्यास`
                    : `Study for ${dailyGoalMinutes} min today`}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {[15, 20, 30].map((mins) => (
              <button
                key={mins}
                type="button"
                onClick={() => setDailyGoalMinutes(mins)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  dailyGoalMinutes === mins
                    ? 'bg-[#0E63E5] text-white'
                    : isDark
                      ? 'bg-white/[0.06] text-slate-300 hover:bg-white/10'
                      : 'bg-[#EEF5FE] text-[#0A3572] hover:bg-[#DCEBFF]'
                }`}
              >
                {mins}m
              </button>
            ))}
          </div>

          <div className="space-y-1.5">
            <div className="h-2.5 w-full rounded-full bg-[#E8F1FD] dark:bg-blue-950 overflow-hidden">
              <div
                className="h-full w-full rounded-full bg-emerald-500 diagram-step-progress"
                style={{ transform: `scaleX(${goalPct / 100})` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs font-mono text-slate-600 dark:text-slate-300">
              <span>{goalPct}%</span>
              <span>
                {studiedMinutes} / {dailyGoalMinutes} min
              </span>
            </div>
          </div>
        </article>

        {/* Quick Access */}
        <article
          style={{ '--stagger': 6 } as React.CSSProperties}
          className={`course-card-stagger md:col-span-5 rounded-2xl border p-5 flex flex-col justify-between gap-3 ${cardSurface}`}
        >
          <h3 className="text-sm font-bold">{isNe ? 'छिटो पहुँच' : 'Quick Access'}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { id: 'glossary' as const, labelEn: 'Glossary', labelNe: 'शब्दकोश', icon: BookOpen, tint: 'text-[#0E63E5] bg-[#EBF4FF] dark:bg-blue-500/15 dark:text-blue-300' },
              { id: 'tutor' as const, labelEn: 'AI Tutor', labelNe: 'AI शिक्षक', icon: Mic, tint: 'text-sky-600 bg-sky-50 dark:bg-sky-500/15 dark:text-sky-300' },
              { id: 'projects' as const, labelEn: 'Labs', labelNe: 'प्रोजेक्ट', icon: ClipboardCheck, tint: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-500/15 dark:text-emerald-300' },
              { id: 'exam' as const, labelEn: 'Certificates', labelNe: 'प्रमाणपत्र', icon: Award, tint: 'text-amber-600 bg-amber-50 dark:bg-amber-500/15 dark:text-amber-300' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigateView(item.id)}
                  className={`course-tile-motion flex flex-col items-center justify-center gap-1.5 rounded-xl border p-3 text-center cursor-pointer ${
                    isDark
                      ? 'border-blue-300/10 bg-white/[0.03] hover:bg-white/[0.07]'
                      : 'border-[#E2ECFA] bg-[#F8FBFF] hover:bg-[#EDF5FF] hover:border-[#BED7F7]'
                  }`}
                >
                  <span className={`h-9 w-9 rounded-lg flex items-center justify-center ${item.tint}`}>
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-semibold leading-tight">
                    {isNe ? item.labelNe : item.labelEn}
                  </span>
                </button>
              );
            })}
          </div>
        </article>

        {/* Free Launch Access + Future Fonepay/Visa Readiness Card */}
        <article
          style={{ '--stagger': 7 } as React.CSSProperties}
          className={`course-card-stagger course-tile-motion md:col-span-3 rounded-2xl border p-5 flex flex-col justify-between gap-3 ${
            isDark
              ? 'border-emerald-400/20 bg-emerald-950/35 text-emerald-50'
              : 'border-emerald-200 bg-gradient-to-br from-[#F0FDF7] to-[#E1F9ED] text-[#0A3A2A]'
          }`}
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2 font-bold text-sm">
              <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
              <span>{isNe ? 'सुरुवाती पहुँच: आज निःशुल्क' : 'Free During Launch Access'}</span>
            </div>
            <p className={`text-xs leading-relaxed ${isDark ? 'text-emerald-100/80' : 'text-[#1F5642]'}`}>
              {isNe
                ? 'अहिले सबै ९ तह पूर्ण निःशुल्क छन्। पछि उच्च तहमा Fonepay QR र Visa Card बाट सस्तो शुल्क लागू हुनेछ।'
                : 'All 9 levels are 100% free right now. Future advanced tiers will support nominal Fonepay QR & Visa Card fees.'}
            </p>
          </div>
          <div className="space-y-2">
            <div className={`text-[11px] font-medium ${isDark ? 'text-emerald-200/80' : 'text-emerald-800/85'}`}>
              {isNe ? 'लेभल ० सधैं निःशुल्क · Fonepay QR · Visa' : 'Level 0 Always Free · Fonepay QR · Visa'}
            </div>
            <button
              type="button"
              onClick={() => onNavigateView('courses')}
              className={`self-start text-xs font-semibold inline-flex items-center gap-1 hover:underline cursor-pointer ${
                isDark ? 'text-emerald-300' : 'text-emerald-800'
              }`}
            >
              <span>{isNe ? 'पाठ्यक्रम र शुल्क तालिका' : 'View Curriculum & Fees'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </article>
      </section>
    </div>
  );
};
