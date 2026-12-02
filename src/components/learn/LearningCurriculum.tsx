import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  FolderKanban,
  HelpCircle,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Award,
  Layers,
  PlusCircle,
} from 'lucide-react';
import { ThemeMode, Language } from '../../types';
import {
  ACADEMY_CHAPTERS,
  ACADEMY_LEVELS,
  AcademyLevelId,
} from '../../data/aiAcademyCurriculum';
import { ACADEMY_VISUAL_ASSETS } from '../academy/academyImages';
import { AcademyInteractiveLab } from '../academy/InteractiveLabs';
import {
  ACADEMY_COURSES,
  LmsCourseCatalogItem,
  LmsCourseEnrollment,
} from '../../services/academyFirestoreService';
import { CollapsibleSection } from '../ui/CollapsibleSection';

interface LearningCurriculumProps {
  theme: ThemeMode;
  language: Language;
  enrollments: LmsCourseEnrollment[];
  activeCourseId: string;
  activeChapterId: string;
  syncingProgress: boolean;
  onSelectCourse: (courseId: string) => void;
  onEnrollCourse: (course: LmsCourseCatalogItem) => void;
  onSelectChapter: (chapterId: string) => void;
  onToggleLessonComplete: (chapterId: string) => void;
  onSaveQuizScore: (chapterId: string, score: number, passCompleted: boolean) => void;
  onSaveProjectNote: (chapterId: string, note: string) => void;
  onOpenExam: () => void;
  onNotify?: (message: string, variant?: 'info' | 'success') => void;
}

export const LearningCurriculum: React.FC<LearningCurriculumProps> = ({
  theme,
  language,
  enrollments,
  activeCourseId,
  activeChapterId,
  syncingProgress,
  onSelectCourse,
  onEnrollCourse,
  onSelectChapter,
  onToggleLessonComplete,
  onSaveQuizScore,
  onSaveProjectNote,
  onOpenExam,
  onNotify,
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const [levelFilter, setLevelFilter] = useState<'all' | AcademyLevelId>('all');
  const [activeFlowIndex, setActiveFlowIndex] = useState<number>(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [noteDraft, setNoteDraft] = useState<string>('');
  const [forceOpenMilestone, setForceOpenMilestone] = useState<boolean>(false);

  const activeCourse =
    ACADEMY_COURSES.find((c) => c.id === activeCourseId) || ACADEMY_COURSES[0];

  const activeEnrollment =
    enrollments.find((e) => e.courseId === activeCourse.id) ||
    enrollments.find((e) => e.courseId === 'course-mastery-all') ||
    enrollments[0];

  // Aggregate completed lessons/notes/scores across all user enrollments so switching course filters keeps full continuity
  const allCompletedLessons = Array.from(
    new Set(enrollments.flatMap((e) => e.completedLessons || []))
  );
  const combinedQuizScores: Record<string, number> = Object.assign(
    {},
    ...enrollments.map((e) => e.quizScores || {})
  );
  const combinedProjectNotes: Record<string, string> = Object.assign(
    {},
    ...enrollments.map((e) => e.projectNotes || {})
  );

  // Filter chapters belonging to the active course + optional stage filter
  const courseChapters = ACADEMY_CHAPTERS.filter((ch) =>
    activeCourse.chapterIds.includes(ch.id)
  );
  const visibleChapters =
    levelFilter === 'all'
      ? courseChapters
      : courseChapters.filter((ch) => ch.level === levelFilter);

  const activeChapter =
    courseChapters.find((c) => c.id === activeChapterId) ||
    visibleChapters[0] ||
    ACADEMY_CHAPTERS[0];

  const activeIdxInCourse = courseChapters.findIndex((c) => c.id === activeChapter.id);
  const prevChapter = activeIdxInCourse > 0 ? courseChapters[activeIdxInCourse - 1] : null;
  const nextChapter =
    activeIdxInCourse >= 0 && activeIdxInCourse < courseChapters.length - 1
      ? courseChapters[activeIdxInCourse + 1]
      : null;

  const doneInActiveCourse = courseChapters.filter((ch) =>
    allCompletedLessons.includes(ch.id)
  ).length;
  const coursePct =
    courseChapters.length > 0
      ? Math.round((doneInActiveCourse / courseChapters.length) * 100)
      : 0;

  useEffect(() => {
    setNoteDraft(combinedProjectNotes[activeChapter.id] || '');
    setActiveFlowIndex(0);
    setQuizAnswers({});
    setQuizSubmitted(false);
    setForceOpenMilestone(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeChapter.id]);

  // Sync noteDraft when remote snapshot updates note for current chapter and local is untouched empty
  useEffect(() => {
    const savedNote = combinedProjectNotes[activeChapter.id];
    if (savedNote && noteDraft === '') {
      setNoteDraft(savedNote);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeChapter.id, enrollments]);

  const surfaceCard = isDark
    ? 'border-white/10 bg-[#0F131C] text-slate-100'
    : 'border-stone-200 bg-white text-slate-950';

  const subtlePanel = isDark
    ? 'border-white/10 bg-[#080A0F] text-slate-200'
    : 'border-stone-200 bg-[#FAF9F6] text-slate-800';

  const subtleDivider = 'border-stone-200 dark:border-white/10';
  const activeVisual = activeChapter.visualKey
    ? ACADEMY_VISUAL_ASSETS[activeChapter.visualKey]
    : null;

  const isLessonCompleted = allCompletedLessons.includes(activeChapter.id);
  const isCourseLocked = activeEnrollment?.status === 'completed';
  const savedChapterNote = combinedProjectNotes[activeChapter.id]?.trim();
  const savedQuizScore = combinedQuizScores[activeChapter.id];

  const handleCheckQuiz = () => {
    let correct = 0;
    activeChapter.quiz.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) correct += 1;
    });
    const scorePct = Math.round((correct / activeChapter.quiz.length) * 100);
    setQuizSubmitted(true);
    onSaveQuizScore(activeChapter.id, scorePct, scorePct >= 50);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      {/* COLLAPSIBLE NAVIGATION & COURSE DECK (Default Collapsed to Keep Study View Calm) */}
      <section aria-label="LMS Controls & Navigation" className="space-y-2.5">
        {/* 1. Collapsible Enrolled Courses Shelf */}
        <CollapsibleSection
          defaultOpen={false}
          isDark={isDark}
          tone="neutral"
          icon={<Layers className="h-4 w-4 text-sky-700 dark:text-sky-400" />}
          title={isNe ? 'मेरा नामांकित कोर्सहरू (कोर्स छनोट)' : 'My Enrolled Courses & Tracks'}
          meta={
            isNe
              ? `${activeCourse.code} · ${enrollments.length}/${ACADEMY_COURSES.length} नामांकित`
              : `${activeCourse.code} · ${enrollments.length}/${ACADEMY_COURSES.length} Enrolled`
          }
        >
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3.5">
            {ACADEMY_COURSES.map((course) => {
              const enrolledDoc = enrollments.find((e) => e.courseId === course.id);
              const doneInCourse = course.chapterIds.filter((id) =>
                allCompletedLessons.includes(id)
              ).length;
              const pct = Math.round((doneInCourse / course.chapterIds.length) * 100);
              const isSelected = activeCourse.id === course.id;

              return (
                <div
                  key={course.id}
                  className={`rounded-xl border p-4 flex flex-col justify-between gap-3 transition-colors ${
                    isSelected
                      ? isDark
                        ? 'border-sky-400/50 bg-sky-500/10'
                        : 'border-slate-950 bg-stone-100/70'
                      : surfaceCard
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                      <span className="font-bold text-sky-700 dark:text-sky-400">
                        {course.code} · {isNe ? course.badgeNe : course.badgeEn}
                      </span>
                      <span className="tabular-nums text-slate-500 dark:text-slate-400">
                        {course.estimatedHours}h
                      </span>
                    </div>

                    <h3 className="text-sm font-bold font-display leading-snug">
                      {isNe ? course.titleNe : course.titleEn}
                    </h3>

                    <p
                      className={`text-xs line-clamp-2 ${
                        isDark ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {isNe ? course.subtitleNe : course.subtitleEn}
                    </p>
                  </div>

                  <div className="space-y-2 pt-1">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px] font-mono tabular-nums">
                        <span>
                          {doneInCourse}/{course.chapterIds.length}{' '}
                          {isNe ? 'पाठ' : 'lessons'}
                        </span>
                        <span className="font-bold">{pct}%</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-stone-200 dark:bg-white/10 overflow-hidden">
                        <div
                          className="h-full bg-slate-950 dark:bg-sky-400 transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    {enrolledDoc ? (
                      <button
                        type="button"
                        onClick={() => {
                          onSelectCourse(course.id);
                          setLevelFilter('all');
                          if (!course.chapterIds.includes(activeChapter.id)) {
                            onSelectChapter(course.chapterIds[0]);
                          }
                        }}
                        className={`w-full py-2 px-3 rounded-lg text-xs font-semibold cursor-pointer transition-colors flex items-center justify-center gap-1.5 ${
                          isSelected
                            ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                            : isDark
                              ? 'bg-white/10 hover:bg-white/15 text-slate-100'
                              : 'bg-stone-200 hover:bg-stone-300 text-slate-950'
                        }`}
                      >
                        <span>
                          {isSelected
                            ? isNe
                              ? 'सक्रिय कोर्स ✓'
                              : 'Active Course ✓'
                            : isNe
                              ? 'कोर्स खोल्नुहोस्'
                              : 'Open Course'}
                        </span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          onEnrollCourse(course);
                          setLevelFilter('all');
                        }}
                        className="w-full py-2 px-3 rounded-lg border border-slate-950 dark:border-white/30 text-slate-950 dark:text-white hover:bg-slate-950 hover:text-white dark:hover:bg-white dark:hover:text-slate-950 text-xs font-semibold cursor-pointer transition-colors flex items-center justify-center gap-1.5"
                      >
                        <PlusCircle className="h-3.5 w-3.5" />
                        <span>{isNe ? 'निःशुल्क नामांकन (Enroll)' : 'Enroll Free'}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CollapsibleSection>

        {/* 2. Collapsible Step-by-Step Progress Tracker */}
        <CollapsibleSection
          defaultOpen={false}
          isDark={isDark}
          tone="neutral"
          icon={<CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />}
          title={isNe ? 'चरणबद्ध सिकाइ ट्र्याकर (Progress Tracker)' : 'Step-by-Step Progress Tracker'}
          meta={`${doneInActiveCourse}/${courseChapters.length} (${coursePct}%)`}
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs sm:text-sm font-bold font-display">
                {isNe ? activeCourse.titleNe : activeCourse.titleEn}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(['all', ...ACADEMY_LEVELS.map((l) => l.id)] as const).map((lvl) => {
                  const label =
                    lvl === 'all'
                      ? isNe
                        ? 'सबै'
                        : 'All'
                      : lvl === 'beginner'
                        ? isNe
                          ? 'शुरुवाती'
                          : 'Beginner'
                        : lvl === 'intermediate'
                          ? isNe
                            ? 'मध्यम'
                            : 'Intermediate'
                          : isNe
                            ? 'उन्नत'
                            : 'Advanced';

                  if (
                    activeCourse.levelId !== 'all' &&
                    lvl !== 'all' &&
                    lvl !== activeCourse.levelId
                  ) {
                    return null;
                  }

                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setLevelFilter(lvl)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                        levelFilter === lvl
                          ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                          : isDark
                            ? 'bg-white/5 text-slate-300 hover:bg-white/10'
                            : 'bg-stone-100 text-slate-700 hover:bg-stone-200'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-12 gap-2">
              {courseChapters.map((ch) => {
                const done = allCompletedLessons.includes(ch.id);
                const current = ch.id === activeChapter.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => onSelectChapter(ch.id)}
                    title={isNe ? ch.titleNe : ch.titleEn}
                    className={`p-2 rounded-xl border text-left cursor-pointer transition-colors flex flex-col justify-between gap-1 ${
                      current
                        ? 'border-slate-950 bg-slate-950 text-white dark:border-white dark:bg-white dark:text-slate-950'
                        : done
                          ? isDark
                            ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                            : 'border-emerald-300 bg-emerald-50 text-emerald-900'
                          : subtlePanel
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono tabular-nums font-bold">
                      <span>{String(ch.number).padStart(2, '0')}</span>
                      {done && (
                        <CheckCircle2
                          className={`h-3.5 w-3.5 ${current ? 'text-emerald-400 dark:text-emerald-600' : 'text-emerald-500'}`}
                        />
                      )}
                    </div>
                    <div className="text-[11px] font-semibold truncate">
                      {ch.level === 'beginner'
                        ? isNe
                          ? 'तह १'
                          : 'L1'
                        : ch.level === 'intermediate'
                          ? isNe
                            ? 'तह २'
                            : 'L2'
                          : isNe
                            ? 'तह ३'
                            : 'L3'}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </CollapsibleSection>

        {/* 3. Collapsible Interactive Lesson Index */}
        <CollapsibleSection
          defaultOpen={false}
          isDark={isDark}
          tone="neutral"
          icon={<BookOpen className="h-4 w-4 text-sky-700 dark:text-sky-400" />}
          title={
            isNe
              ? `पाठ्यक्रम पाठहरू (${visibleChapters.length})`
              : `Lesson Directory (${visibleChapters.length})`
          }
          meta={
            syncingProgress
              ? isNe
                ? 'सिङ्क हुँदै...'
                : 'Syncing...'
              : `#${String(activeChapter.number).padStart(2, '0')} · ${
                  isNe ? activeChapter.titleNe : activeChapter.titleEn
                }`
          }
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-[52vh] overflow-y-auto pr-1">
            {visibleChapters.map((ch) => {
              const current = ch.id === activeChapter.id;
              const done = allCompletedLessons.includes(ch.id);
              const qScore = combinedQuizScores[ch.id];
              const hasNote = Boolean(combinedProjectNotes[ch.id]?.trim());

              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onSelectChapter(ch.id)}
                  className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer space-y-1 ${
                    current
                      ? 'bg-slate-950 border-slate-950 text-white dark:bg-white dark:border-white dark:text-slate-950'
                      : isDark
                        ? 'border-white/10 bg-[#080A0F] hover:border-white/25 text-slate-200'
                        : 'border-stone-200 bg-[#FAF9F6] hover:bg-stone-100 text-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="tabular-nums font-bold opacity-85">
                      #{String(ch.number).padStart(2, '0')} ·{' '}
                      {isNe ? ch.readingTimeNe : ch.readingTimeEn}
                    </span>
                    {done ? (
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 ${
                          current ? 'text-emerald-400 dark:text-emerald-600' : 'text-emerald-500'
                        }`}
                      />
                    ) : (
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
                    )}
                  </div>

                  <div className="text-xs font-bold leading-snug line-clamp-2">
                    {isNe ? ch.titleNe : ch.titleEn}
                  </div>

                  {(qScore !== undefined || hasNote) && (
                    <div
                      className={`flex items-center gap-3 text-[10px] font-mono tabular-nums pt-0.5 ${
                        current ? 'opacity-80' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {qScore !== undefined && (
                        <span>{isNe ? `क्विज: ${qScore}%` : `Quiz: ${qScore}%`}</span>
                      )}
                      {hasNote && <span>{isNe ? 'नोट ✓' : 'Note ✓'}</span>}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </CollapsibleSection>
      </section>

      {/* MAIN STUDY CONTENT (ALWAYS OPEN & CENTERED FOR DISTRACTION-FREE LEARNING) */}
      <article className={`rounded-2xl border p-5 sm:p-8 space-y-6 ${surfaceCard}`}>
        {/* Lesson Title Header */}
        <div className={`pb-5 border-b ${subtleDivider} space-y-3`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-rose-700 dark:text-rose-400">
              <span>{isNe ? activeChapter.levelNe : activeChapter.levelEn}</span>
              <span aria-hidden="true">·</span>
              <span>
                {isNe
                  ? `अध्याय ${activeChapter.number} / १२`
                  : `Module ${activeChapter.number} of 12`}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {isNe ? activeChapter.readingTimeNe : activeChapter.readingTimeEn}
              </span>
            </div>

            <button
              type="button"
              disabled={isCourseLocked}
              onClick={() => onToggleLessonComplete(activeChapter.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                isCourseLocked ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
              } ${
                isLessonCompleted
                  ? 'bg-emerald-600 text-white'
                  : isDark
                    ? 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>
                {isLessonCompleted
                  ? isNe
                    ? 'पाठ पूरा भयो ✓'
                    : 'Lesson Completed ✓'
                  : isNe
                    ? 'पूरा भएको चिन्ह लगाउनुहोस्'
                    : 'Mark Lesson Complete'}
              </span>
            </button>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold font-display leading-snug">
            {isNe ? activeChapter.titleNe : activeChapter.titleEn}
          </h2>
          <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {isNe ? activeChapter.subtitleNe : activeChapter.subtitleEn}
          </p>
        </div>

        {/* 1. Layman Analogy Hook */}
        <div
          className={`p-4 sm:p-5 rounded-xl border space-y-2 ${
            isDark ? 'border-sky-500/25 bg-[#080A0F]' : 'border-stone-200 bg-[#FAF9F6]'
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-sky-700 dark:text-sky-400">
            <BookOpen className="h-4 w-4" />
            <span>
              {isNe
                ? 'सरल भाषामा बुझाइ (Everyday Analogy)'
                : 'Simple Everyday Mental Model'}
            </span>
          </div>
          <p className="text-sm leading-relaxed">
            {isNe ? activeChapter.laymanHookNe : activeChapter.laymanHookEn}
          </p>
        </div>

        {/* 2. Educational Picture (when mapped) */}
        {activeVisual && activeChapter.visualKey !== 'hero' && (
          <figure className={`rounded-xl border overflow-hidden ${subtleDivider}`}>
            <img
              src={activeVisual.src}
              alt={isNe ? activeVisual.captionNe : activeVisual.captionEn}
              referrerPolicy="no-referrer"
              className="w-full max-h-80 object-cover"
            />
            <figcaption
              className={`px-4 py-2.5 text-xs border-t ${subtleDivider} ${
                isDark ? 'bg-[#080A0F] text-slate-300' : 'bg-[#FAF9F6] text-slate-600'
              }`}
            >
              {isNe ? activeVisual.captionNe : activeVisual.captionEn}
            </figcaption>
          </figure>
        )}

        {/* 3. Clickable Interactive Flowchart */}
        <section className={`rounded-xl border p-4 sm:p-5 space-y-4 ${subtlePanel}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold font-display">
              {isNe ? activeChapter.flowchartTitleNe : activeChapter.flowchartTitleEn}
            </h3>
            <span className="text-[11px] font-mono text-slate-500">
              {isNe ? 'चरणमा क्लिक गर्नुहोस्' : 'Click step to inspect'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {activeChapter.flowchart.map((step, idx) => {
              const isActiveStep = activeFlowIndex === idx;
              return (
                <button
                  key={step.stepNum}
                  type="button"
                  onClick={() => setActiveFlowIndex(idx)}
                  className={`p-3 rounded-xl border text-left transition-colors cursor-pointer flex flex-col justify-between gap-1.5 ${
                    isActiveStep
                      ? 'bg-slate-950 border-slate-950 text-white dark:bg-white dark:border-white dark:text-slate-950'
                      : isDark
                        ? 'border-white/10 bg-[#0F131C] text-slate-200 hover:border-white/25'
                        : 'border-stone-200 bg-white text-slate-800 hover:border-stone-300'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActiveStep ? 'opacity-80' : 'text-sky-700 dark:text-sky-400'
                    }`}
                  >
                    {isNe ? `चरण ${step.stepNum}` : `Step ${step.stepNum}`}
                  </span>
                  <span className="text-xs font-bold leading-snug">
                    {isNe ? step.titleNe : step.titleEn}
                  </span>
                </button>
              );
            })}
          </div>

          {activeChapter.flowchart[activeFlowIndex] && (
            <div
              className={`p-4 rounded-xl border text-xs sm:text-sm space-y-1.5 ${
                isDark ? 'border-white/10 bg-[#0F131C]' : 'border-stone-200 bg-white'
              }`}
            >
              <div className="font-bold text-sky-700 dark:text-sky-400">
                {isNe
                  ? activeChapter.flowchart[activeFlowIndex].titleNe
                  : activeChapter.flowchart[activeFlowIndex].titleEn}
              </div>
              <p className="leading-relaxed">
                {isNe
                  ? activeChapter.flowchart[activeFlowIndex].detailNe
                  : activeChapter.flowchart[activeFlowIndex].detailEn}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isNe
                  ? activeChapter.flowchart[activeFlowIndex].exampleNe
                  : activeChapter.flowchart[activeFlowIndex].exampleEn}
              </p>
            </div>
          )}
        </section>

        {/* 4. Deep Concept Breakdowns & Warnings */}
        <div className="space-y-4">
          {activeChapter.sections.map((sec, idx) => (
            <div
              key={idx}
              className={`p-4 sm:p-5 rounded-xl border space-y-2 ${
                sec.isWarning
                  ? isDark
                    ? 'border-rose-500/35 bg-rose-500/10'
                    : 'border-rose-200 bg-rose-50/70'
                  : subtlePanel
              }`}
            >
              <h3
                className={`text-sm sm:text-base font-bold font-display flex items-center gap-2 ${
                  sec.isWarning ? 'text-rose-700 dark:text-rose-300' : ''
                }`}
              >
                {sec.isWarning && <ShieldAlert className="h-4 w-4 shrink-0" />}
                <span>{isNe ? sec.headingNe : sec.headingEn}</span>
              </h3>
              <p
                className={`text-xs sm:text-sm whitespace-pre-line leading-relaxed ${
                  isDark ? 'text-slate-200' : 'text-slate-700'
                }`}
              >
                {isNe ? sec.bodyNe : sec.bodyEn}
              </p>
              {(sec.exampleEn || sec.exampleNe) && (
                <p className="text-xs font-medium text-sky-700 dark:text-sky-400 pt-1">
                  {isNe ? sec.exampleNe : sec.exampleEn}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* 5. Data Comparison Table */}
        <section className={`rounded-xl border overflow-hidden ${subtleDivider}`}>
          <div
            className={`px-4 py-3 border-b ${subtleDivider} ${
              isDark ? 'bg-[#080A0F]' : 'bg-[#FAF9F6]'
            }`}
          >
            <h3 className="text-xs sm:text-sm font-bold font-display">
              {isNe ? activeChapter.dataTable.titleNe : activeChapter.dataTable.titleEn}
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr
                  className={`border-b ${subtleDivider} ${
                    isDark ? 'bg-[#080A0F] text-slate-300' : 'bg-white text-slate-600'
                  }`}
                >
                  {(isNe
                    ? activeChapter.dataTable.headersNe
                    : activeChapter.dataTable.headersEn
                  ).map((h, i) => (
                    <th key={i} className="px-3.5 py-2.5 font-semibold whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 dark:divide-white/10">
                {(isNe
                  ? activeChapter.dataTable.rowsNe
                  : activeChapter.dataTable.rowsEn
                ).map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className={isDark ? 'hover:bg-white/[0.02]' : 'hover:bg-stone-50'}
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-3.5 py-2.5 ${
                          cIdx === 0
                            ? 'font-semibold'
                            : 'font-mono tabular-nums text-xs'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 6. Interactive Chapter Mini-Lab */}
        <AcademyInteractiveLab
          labId={activeChapter.labId}
          theme={theme}
          language={language}
          onApplyToProject={(snippet) => {
            setNoteDraft((prev) => (prev ? `${prev}\n\n${snippet}` : snippet));
            setForceOpenMilestone(true);
            onNotify?.(
              isNe
                ? 'नोट बक्समा थपियो — तल "सुरक्षित गर्नुहोस्" थिच्नुहोस्।'
                : 'Added to Milestone Notes below — click Save!',
              'info'
            );
          }}
        />

        {/* Footer Prev / Next Lesson Bar */}
        <div className={`pt-4 border-t ${subtleDivider} flex flex-wrap items-center justify-between gap-3`}>
          {prevChapter ? (
            <button
              type="button"
              onClick={() => onSelectChapter(prevChapter.id)}
              className={`px-3.5 py-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                isDark
                  ? 'border-white/15 text-slate-200 hover:bg-white/5'
                  : 'border-stone-300 text-slate-800 hover:bg-stone-100'
              }`}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>
                {isNe
                  ? `अघिल्लो (${prevChapter.number})`
                  : `Prev: Module ${prevChapter.number}`}
              </span>
            </button>
          ) : (
            <div />
          )}

          {nextChapter ? (
            <button
              type="button"
              onClick={() => onSelectChapter(nextChapter.id)}
              className="px-4 py-2 rounded-lg bg-slate-950 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-stone-100 dark:text-slate-950 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <span>
                {isNe
                  ? `अर्को अध्याय (${nextChapter.number})`
                  : `Next: Module ${nextChapter.number}`}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenExam}
              className="px-4 py-2 rounded-lg bg-rose-700 hover:bg-rose-600 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Award className="h-3.5 w-3.5" />
              <span>{isNe ? 'अन्तिम परीक्षा र प्रमाणपत्र' : 'Take Final Exam & Earn Certificate'}</span>
            </button>
          )}
        </div>
      </article>

      {/* COLLAPSIBLE COMPANION TOOLS BELOW STUDY CONTENT (Default Collapsed) */}
      <section aria-label="Study Companions & Assessments" className="space-y-2.5">
        {/* 1. Key Takeaways */}
        <CollapsibleSection
          defaultOpen={false}
          isDark={isDark}
          tone="neutral"
          icon={<Sparkles className="h-4 w-4 text-sky-700 dark:text-sky-400" />}
          title={isNe ? 'मुख्य सार (Key Takeaways)' : 'Key Takeaways'}
          meta={
            isNe
              ? `${activeChapter.keyTakeawaysNe.length} बुँदा`
              : `${activeChapter.keyTakeawaysEn.length} points`
          }
        >
          <ul className="space-y-2.5 text-xs sm:text-sm leading-relaxed">
            {(isNe ? activeChapter.keyTakeawaysNe : activeChapter.keyTakeawaysEn).map(
              (tk, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-mono font-bold text-sky-700 dark:text-sky-400 shrink-0">
                    0{i + 1}
                  </span>
                  <span>{tk}</span>
                </li>
              )
            )}
          </ul>
        </CollapsibleSection>

        {/* 2. Private Per-User Project Milestone */}
        <CollapsibleSection
          defaultOpen={false}
          forceOpen={forceOpenMilestone}
          isDark={isDark}
          tone="rose"
          icon={<FolderKanban className="h-4 w-4 text-rose-600 dark:text-rose-400" />}
          title={isNe ? 'मेरो प्रोजेक्ट कार्य (Private Project Note)' : 'Private Project Milestone'}
          meta={
            savedChapterNote
              ? isNe
                ? 'सुरक्षित ✓ · Firebase'
                : 'Saved ✓ · Firebase'
              : isNe
                ? '+३५ XP · निजी'
                : '+35 XP · Firebase'
          }
        >
          <div className="space-y-3">
            <p className="text-xs sm:text-sm leading-relaxed font-medium">
              {isNe ? activeChapter.projectMilestoneNe : activeChapter.projectMilestoneEn}
            </p>

            <textarea
              rows={4}
              value={noteDraft}
              disabled={isCourseLocked}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder={
                isNe ? activeChapter.projectPromptHintNe : activeChapter.projectPromptHintEn
              }
              className={`w-full rounded-lg border p-3 text-xs sm:text-sm ${
                isDark
                  ? 'border-white/15 bg-[#080A0F] text-white placeholder:text-slate-500'
                  : 'border-stone-300 bg-white text-slate-950 placeholder:text-slate-400'
              }`}
            />

            <div className="flex justify-end">
              <button
                type="button"
                disabled={isCourseLocked}
                onClick={() => onSaveProjectNote(activeChapter.id, noteDraft)}
                className="py-2 px-4 rounded-lg bg-slate-950 hover:bg-slate-800 dark:bg-white dark:hover:bg-stone-100 dark:text-slate-950 text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
              >
                {isNe ? 'नोट सुरक्षित गर्नुहोस् (+३५ XP)' : 'Save Project Note (+35 XP)'}
              </button>
            </div>
          </div>
        </CollapsibleSection>

        {/* 3. Knowledge Check Quiz */}
        <CollapsibleSection
          defaultOpen={false}
          isDark={isDark}
          tone="neutral"
          icon={<HelpCircle className="h-4 w-4 text-sky-700 dark:text-sky-400" />}
          title={isNe ? 'अध्याय क्विज (Knowledge Check)' : 'Module Quiz (Knowledge Check)'}
          meta={
            savedQuizScore !== undefined
              ? `${savedQuizScore}%`
              : isNe
                ? `${activeChapter.quiz.length} प्रश्न`
                : `${activeChapter.quiz.length} Qs`
          }
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeChapter.quiz.map((q, qIdx) => {
                const chosen = quizAnswers[q.id];
                const isCorrect = chosen === q.correctIndex;
                return (
                  <div key={q.id} className="space-y-2">
                    <div className="text-xs sm:text-sm font-bold leading-snug">
                      {qIdx + 1}. {isNe ? q.questionNe : q.questionEn}
                    </div>
                    <div className="space-y-1.5">
                      {(isNe ? q.optionsNe : q.optionsEn).map((opt, optIdx) => (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                          }
                          className={`w-full text-left p-2.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                            chosen === optIdx
                              ? 'bg-slate-950 border-slate-950 text-white dark:bg-white dark:border-white dark:text-slate-950 font-semibold'
                              : isDark
                                ? 'border-white/10 bg-[#080A0F] text-slate-200 hover:border-white/25'
                                : 'border-stone-200 bg-[#FAF9F6] text-slate-800 hover:border-stone-300'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {quizSubmitted && (
                      <div
                        className={`p-2.5 rounded-lg border text-xs leading-relaxed ${
                          isCorrect
                            ? isDark
                              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                              : 'border-emerald-200 bg-emerald-50 text-emerald-900'
                            : isDark
                              ? 'border-rose-500/40 bg-rose-500/10 text-rose-300'
                              : 'border-rose-200 bg-rose-50 text-rose-900'
                        }`}
                      >
                        <strong>{isCorrect ? (isNe ? 'सही!' : 'Correct!') : isNe ? 'व्याख्या:' : 'Tip:'}</strong>{' '}
                        {isNe ? q.explanationNe : q.explanationEn}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-stone-200 dark:border-white/10">
              <button
                type="button"
                onClick={() => {
                  setQuizAnswers({});
                  setQuizSubmitted(false);
                }}
                className="text-xs font-semibold text-slate-500 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{isNe ? 'रिसेट' : 'Reset'}</span>
              </button>

              <button
                type="button"
                disabled={isCourseLocked}
                onClick={handleCheckQuiz}
                className="px-4 py-2 rounded-lg bg-slate-950 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-stone-100 dark:text-slate-950 text-xs font-semibold cursor-pointer disabled:opacity-50"
              >
                {isNe ? 'उत्तर जाँच गर्नुहोस्' : 'Check Quiz'}
              </button>
            </div>
          </div>
        </CollapsibleSection>
      </section>
    </div>
  );
};
