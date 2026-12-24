import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  FolderKanban,
  HelpCircle,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Layers,
  PlusCircle,
  Volume2,
  Pause,
  Play,
  Square,
  MonitorPlay,
  FileText,
  Trophy,
  Lock,
  LogIn,
  Copy,
  Check,
  PanelLeftClose,
  PanelLeftOpen,
  Loader2,
  Send,
  ChevronDown,
  ExternalLink,
  Link2,
  Zap,
  Languages,
  XCircle,
} from 'lucide-react';
import { ThemeMode, Language } from '../../types';
import {
  ACADEMY_CHAPTERS,
  ACADEMY_LEVELS,
  AcademyQuizQuestion,
} from '../../data/aiAcademyCurriculum';
import { ACADEMY_DEEP_CONTENT } from '../../data/academyDeepContent';
import { ACADEMY_VISUAL_ASSETS } from '../academy/academyImages';
import { AcademyInteractiveLab } from '../academy/InteractiveLabs';
import { QuizVocabText } from './QuizVocabText';
import { HorizontalScrollStrip } from '../ui/HorizontalScrollStrip';
import {
  ACADEMY_COURSES,
  LmsCourseCatalogItem,
  LmsCourseEnrollment,
} from '../../services/academyFirestoreService';
import {
  NarrationState,
  seekNarration,
  setNarrationRate,
  stopNarration,
  subscribeNarration,
  toggleNarration,
} from '../../utils/academyAudio';
import { CollapsibleSection } from '../ui/CollapsibleSection';
import { apiFetch } from '../../utils/apiClient';
import { buildStudioUrl } from '../../utils/studioLink';
import { FREE_PREVIEW_CHAPTER_IDS } from '../../services/academyFirestoreService';
import { LessonVisualDiagram } from './LessonVisualDiagram';

export interface LearningCurriculumProps {
  theme: ThemeMode;
  language: Language;
  enrollments: LmsCourseEnrollment[];
  activeCourseId: string;
  activeChapterId: string;
  syncingProgress: boolean;
  isGuest?: boolean;
  guestCompletedLessons?: string[];
  onRequestSignIn?: () => void;
  onSelectCourse: (courseId: string) => void;
  onEnrollCourse: (course: LmsCourseCatalogItem) => void;
  onSelectChapter: (chapterId: string) => void;
  onToggleLessonComplete: (chapterId: string) => void;
  onSaveQuizScore: (chapterId: string, score: number, passCompleted: boolean) => void;
  onSaveProjectNote: (chapterId: string, note: string) => void;
  onOpenExam: () => void;
  onNotify?: (message: string, variant?: 'info' | 'success') => void;
}

interface ContestEvaluationResult {
  score: number;
  passed: boolean;
  feedback: string;
  improvementTip: string;
}

function formatAudioSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function base64ToAudioBlobUrl(base64: string, mimeType = 'audio/wav'): string {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType });
  return URL.createObjectURL(blob);
}

export const LearningCurriculum: React.FC<LearningCurriculumProps> = ({
  theme,
  language,
  enrollments,
  activeCourseId,
  activeChapterId,
  syncingProgress,
  isGuest = false,
  guestCompletedLessons = [],
  onRequestSignIn,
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

  const [isSyllabusOpen, setIsSyllabusOpen] = useState<boolean>(true);
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0); // 0..5 (6 slides)
  const [activeFlowIndex, setActiveFlowIndex] = useState<number>(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizInstantMode, setQuizInstantMode] = useState<boolean>(true);
  const [quizLangOverride, setQuizLangOverride] = useState<'en' | 'ne' | 'both' | null>(null);
  const [quizAutoSaved, setQuizAutoSaved] = useState<boolean>(false);
  const [noteDraft, setNoteDraft] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Practical Contest State
  const [contestDraft, setContestDraft] = useState<string>('');
  const [contestEvaluating, setContestEvaluating] = useState<boolean>(false);
  const [contestResult, setContestResult] = useState<ContestEvaluationResult | null>(null);
  const [showContestRefSolution, setShowContestRefSolution] = useState<boolean>(false);

  // Unified Chunked Gemini Neural TTS Audio Player State
  const [audioRate, setAudioRate] = useState<number>(1.0);
  const [showTranscript, setShowTranscript] = useState<boolean>(false);
  const [narrationMode, setNarrationMode] = useState<'slide' | 'full'>('slide');
  const [narration, setNarration] = useState<NarrationState>({
    activeKey: null,
    status: 'idle',
    chunkIndex: 0,
    totalChunks: 0,
    currentTime: 0,
    duration: 0,
  });

  const currentSlideAudioKey = `lesson:${activeChapterId}:s${activeSlideIndex}:${language}`;
  const fullLessonAudioKey = `lesson:${activeChapterId}:full:${language}`;
  const activeLessonKey = narrationMode === 'full' ? fullLessonAudioKey : currentSlideAudioKey;
  const audioLoading = narration.activeKey === activeLessonKey && narration.status === 'loading';
  const isPlayingAudio = narration.activeKey === activeLessonKey && narration.status === 'playing';
  const audioCurrentTime = narration.activeKey === activeLessonKey ? narration.currentTime : 0;
  const audioDuration = narration.activeKey === activeLessonKey ? narration.duration : 0;
  const audioUnavailable = narration.activeKey === activeLessonKey && narration.status === 'error';

  const activeCourse =
    ACADEMY_COURSES.find((c) => c.id === activeCourseId) || ACADEMY_COURSES[0];

  const activeEnrollment =
    enrollments.find((e) => e.courseId === activeCourse.id) ||
    enrollments.find((e) => e.courseId === 'course-mastery-all') ||
    enrollments[0];

  const allCompletedLessons = Array.from(
    new Set([
      ...enrollments.flatMap((e) => e.completedLessons || []),
      ...guestCompletedLessons,
    ])
  );
  const combinedQuizScores: Record<string, number> = Object.assign(
    {},
    ...enrollments.map((e) => e.quizScores || {})
  );
  const combinedProjectNotes: Record<string, string> = Object.assign(
    {},
    ...enrollments.map((e) => e.projectNotes || {})
  );

  const courseChapters = ACADEMY_CHAPTERS.filter((ch) =>
    activeCourse.chapterIds.includes(ch.id)
  );

  const activeChapter =
    courseChapters.find((c) => c.id === activeChapterId) || ACADEMY_CHAPTERS[0];
  const deepContent = ACADEMY_DEEP_CONTENT[activeChapter.id];

  const activeIdxInCourse = courseChapters.findIndex((c) => c.id === activeChapter.id);
  const prevChapter = activeIdxInCourse > 0 ? courseChapters[activeIdxInCourse - 1] : null;
  const nextChapter =
    activeIdxInCourse >= 0 && activeIdxInCourse < courseChapters.length - 1
      ? courseChapters[activeIdxInCourse + 1]
      : null;

  // Strict sequential unlock helper — applies identically to BOTH guests and signed-in users
  const isChapterSeqLocked = (chapterId: string): { locked: boolean; requiredPrev: typeof activeChapter | null } => {
    const idx = courseChapters.findIndex((c) => c.id === chapterId);
    if (idx <= 0) return { locked: false, requiredPrev: null };
    const prev = courseChapters[idx - 1];
    return { locked: !allCompletedLessons.includes(prev.id), requiredPrev: prev };
  };

  const activeLockInfo = isChapterSeqLocked(activeChapter.id);
  const isChapterLockedForGuest = activeLockInfo.locked;

  const stopCurrentAudio = () => {
    stopNarration();
  };

  useEffect(() => {
    const unsub = subscribeNarration(setNarration);
    return () => {
      unsub();
      stopNarration();
    };
  }, []);

  useEffect(() => {
    setNoteDraft(combinedProjectNotes[activeChapter.id] || '');
    setActiveSlideIndex(0);
    setActiveFlowIndex(0);
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizAutoSaved(false);
    setContestDraft('');
    setContestResult(null);
    setShowContestRefSolution(false);
    stopCurrentAudio();
  }, [activeChapter.id]);

  useEffect(() => {
    stopCurrentAudio();
  }, [activeSlideIndex, language]);

  useEffect(() => {
    const savedNote = combinedProjectNotes[activeChapter.id];
    if (savedNote && noteDraft === '') {
      setNoteDraft(savedNote);
    }
  }, [activeChapter.id, enrollments]);

  // Adjust playback rate dynamically
  useEffect(() => {
    setNarrationRate(audioRate);
  }, [audioRate]);

  // Exact spoken text matching the ACTUAL visible slide content word-for-word (no off-course narration)
  const buildExactSlideText = (slideIdx: number): string => {
    const sep = isNe ? '। ' : '. ';
    if (slideIdx === 0) {
      const takeaways = isNe ? activeChapter.keyTakeawaysNe : activeChapter.keyTakeawaysEn;
      return [
        isNe ? activeChapter.titleNe : activeChapter.titleEn,
        isNe ? activeChapter.subtitleNe : activeChapter.subtitleEn,
        isNe ? activeChapter.laymanHookNe : activeChapter.laymanHookEn,
        ...takeaways,
      ]
        .filter(Boolean)
        .join(sep);
    }
    if (slideIdx === 1) {
      const flowParts = activeChapter.flowchart.map((s) =>
        isNe
          ? `${s.titleNe}। ${s.detailNe}। ${s.exampleNe}`
          : `${s.titleEn}. ${s.detailEn}. ${s.exampleEn}`
      );
      return [
        isNe ? activeChapter.flowchartTitleNe : activeChapter.flowchartTitleEn,
        ...flowParts,
      ]
        .filter(Boolean)
        .join(sep);
    }
    if (slideIdx === 2) {
      const secParts = activeChapter.sections.map((sec) =>
        isNe
          ? `${sec.headingNe}। ${sec.bodyNe}`
          : `${sec.headingEn}. ${sec.bodyEn}`
      );
      return secParts.filter(Boolean).join(sep);
    }
    if (slideIdx === 3) {
      return isNe
        ? `${activeChapter.titleNe}। यो प्रयोगात्मक मिनी-ल्याब चलाएर प्रम्प्ट, टोकन वा अटोमेसन आफैँ परीक्षण गर्नुहोस्।`
        : `${activeChapter.titleEn}. Test this concept live in the interactive workbench below and copy results into your project note.`;
    }
    if (slideIdx === 4 && deepContent) {
      return [
        isNe ? deepContent.contestChallenge.titleNe : deepContent.contestChallenge.titleEn,
        isNe ? deepContent.contestChallenge.briefNe : deepContent.contestChallenge.briefEn,
        ...(isNe ? deepContent.contestChallenge.criteriaNe : deepContent.contestChallenge.criteriaEn),
      ]
        .filter(Boolean)
        .join(sep);
    }
    if (slideIdx === 5) {
      return [
        ...activeChapter.quiz.map((q) => (isNe ? q.questionNe : q.questionEn)),
        isNe ? activeChapter.projectMilestoneNe : activeChapter.projectMilestoneEn,
      ]
        .filter(Boolean)
        .join(sep);
    }
    return isNe
      ? `${activeChapter.titleNe}। ${activeChapter.subtitleNe}। ${activeChapter.laymanHookNe}`
      : `${activeChapter.titleEn}. ${activeChapter.subtitleEn}. ${activeChapter.laymanHookEn}`;
  };

  const spokenScriptText = buildExactSlideText(activeSlideIndex);

  const fullLessonScriptText = [
    buildExactSlideText(0),
    buildExactSlideText(1),
    buildExactSlideText(2),
  ]
    .filter(Boolean)
    .join(isNe ? '। ' : '. ');

  const handleToggleGeminiAudio = async (mode: 'slide' | 'full' = 'slide') => {
    setNarrationMode(mode);
    const key = mode === 'full' ? fullLessonAudioKey : currentSlideAudioKey;
    const text = mode === 'full' ? fullLessonScriptText : spokenScriptText;
    await toggleNarration({ key, text, language, rate: audioRate });
  };

  const handleSeekAudio = (e: React.ChangeEvent<HTMLInputElement>) => {
    const targetSec = Number(e.target.value);
    seekNarration(targetSec);
  };

  const handleCopyPrompt = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
    onNotify?.(isNe ? 'प्रम्प्ट कपी गरियो!' : 'Template copied!', 'success');
  };

  const handleEvaluateContest = async () => {
    if (contestDraft.trim().length < 15) {
      onNotify?.(
        isNe
          ? 'मूल्यांकनको लागि कम्तीमा १५ अक्षरको समाधान लेख्नुहोस्।'
          : 'Please write at least 15 characters for your solution.',
        'info'
      );
      return;
    }
    setContestEvaluating(true);
    try {
      const challengeBrief = deepContent
        ? isNe
          ? deepContent.contestChallenge.briefNe
          : deepContent.contestChallenge.briefEn
        : activeChapter.projectMilestoneEn;

      const res = await apiFetch('/api/academy/evaluate-challenge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chapterTitle: isNe ? activeChapter.titleNe : activeChapter.titleEn,
          challengeBrief,
          submission: contestDraft,
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        onNotify?.(data.error || 'Evaluation failed', 'info');
        return;
      }
      setContestResult({
        score: Number(data.score) || 82,
        passed: Boolean(data.passed),
        feedback: String(data.feedback || ''),
        improvementTip: String(data.improvementTip || ''),
      });
      if (data.passed) {
        onNotify?.(
          isNe
            ? `उत्कृष्ट! तपाईंले ${data.score}% अंक प्राप्त गर्नुभयो।`
            : `Great work! Scored ${data.score}% on practical challenge.`,
          'success'
        );
      }
    } catch {
      onNotify?.(
        isNe ? 'मूल्यांकन सर्भरसँग जडान हुन सकेन।' : 'Unable to reach evaluation service.',
        'info'
      );
    } finally {
      setContestEvaluating(false);
    }
  };

  const surfaceCard = isDark
    ? 'border-blue-300/[0.12] bg-[#0F2040] text-slate-100'
    : 'border-[#D9E6F7] bg-white text-slate-950 shadow-[0_14px_36px_-14px_rgba(15,23,42,0.06)]';

  const subtlePanel = isDark
    ? 'border-blue-300/[0.12] bg-[#071225] text-slate-200'
    : 'border-[#D9E6F7] bg-[#F3F8FE] text-slate-800';

  const subtleDivider = isDark ? 'border-blue-300/[0.12]' : 'border-[#D9E6F7]';
  const activeVisual = activeChapter.visualKey
    ? ACADEMY_VISUAL_ASSETS[activeChapter.visualKey]
    : null;

  const isLessonCompleted = allCompletedLessons.includes(activeChapter.id);
  const isCourseLocked = activeEnrollment?.status === 'completed';
  const savedQuizScore = combinedQuizScores[activeChapter.id];

  // Combine core 2 quiz questions + 2 applied scenario questions from ACADEMY_DEEP_CONTENT
  const allModuleQuizQuestions: AcademyQuizQuestion[] = [
    ...activeChapter.quiz,
    ...(deepContent?.extraScenarios || []),
  ];

  const handleCheckQuiz = () => {
    const answered = allModuleQuizQuestions.filter((q) => quizAnswers[q.id] !== undefined).length;
    if (answered < allModuleQuizQuestions.length) {
      onNotify?.(
        isNe
          ? `कृपया नतिजा हेर्नुअघि सबै ${allModuleQuizQuestions.length} प्रश्नको उत्तर छान्नुहोस्।`
          : `Please answer all ${allModuleQuizQuestions.length} questions before checking answers.`,
        'info'
      );
      return;
    }
    let correct = 0;
    allModuleQuizQuestions.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) correct += 1;
    });
    const scorePct = Math.round((correct / allModuleQuizQuestions.length) * 100);
    setQuizSubmitted(true);
    onSaveQuizScore(activeChapter.id, scorePct, scorePct >= 50);
  };

  const masterclassSlides = [
    {
      id: 'story',
      title: isNe ? '०१. कथा र मानसिक चित्र' : '01. Story & Visual',
      icon: Sparkles,
    },
    {
      id: 'workflow',
      title: isNe ? '०२. कार्यप्रवाह र तर्क' : '02. Mechanics Flow',
      icon: MonitorPlay,
    },
    {
      id: 'deep-dive',
      title: isNe ? '०३. गहिरो मास्टरक्लास' : '03. Complete Mastery',
      icon: FileText,
    },
    {
      id: 'sandbox',
      title: isNe ? '०४. प्रत्यक्ष मिनी-ल्याब' : '04. Interactive Mini-Lab',
      icon: BookOpen,
    },
    {
      id: 'contest',
      title: isNe ? '०५. व्यावहारिक चुनौती' : '05. Practical Contest',
      icon: Trophy,
    },
    {
      id: 'quiz',
      title: isNe ? '०६. क्विज र प्रोजेक्ट' : '06. Quiz & Capstone',
      icon: HelpCircle,
    },
  ];

  return (
    <div className="w-full space-y-5">
      {/* Enrolled Course Tracks (only expandable when signed in or inspecting tracks) */}
      {!isGuest && (
        <CollapsibleSection
          defaultOpen={false}
          isDark={isDark}
          tone="neutral"
          icon={<Layers className="h-4 w-4 text-sky-700 dark:text-sky-400" />}
          title={isNe ? 'मेरा नामांकित कोर्स ट्र्याकहरू' : 'My Enrolled Course Tracks'}
          meta={
            isNe
              ? `${activeCourse.code} · ${enrollments.length}/${ACADEMY_COURSES.length} नामांकित`
              : `${activeCourse.code} · ${enrollments.length}/${ACADEMY_COURSES.length} Enrolled`
          }
        >
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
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
                  className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                    isSelected
                      ? isDark
                        ? 'border-sky-400/50 bg-sky-500/10'
                        : 'border-slate-950 bg-stone-100/80 shadow-sm'
                      : surfaceCard
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono">
                      <span className="font-bold text-sky-700 dark:text-sky-400">
                        {course.code} · {isNe ? course.badgeNe : course.badgeEn}
                      </span>
                      <span className="tabular-nums text-slate-500">
                        {course.estimatedHours}h
                      </span>
                    </div>
                    <h3 className="text-base font-bold font-display leading-snug">
                      {isNe ? course.titleNe : course.titleEn}
                    </h3>
                    <p className={`text-xs line-clamp-2 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {isNe ? course.subtitleNe : course.subtitleEn}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                        <span>{doneInCourse}/{course.chapterIds.length} {isNe ? 'पाठ' : 'lessons'}</span>
                        <span className="font-bold">{pct}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-stone-200 dark:bg-white/10 overflow-hidden">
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
                          if (!course.chapterIds.includes(activeChapter.id)) {
                            onSelectChapter(course.chapterIds[0]);
                          }
                        }}
                        className={`w-full py-2 px-3 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                            : isDark
                              ? 'bg-white/10 hover:bg-white/15 text-slate-100'
                              : 'bg-stone-200 hover:bg-stone-300 text-slate-950'
                        }`}
                      >
                        {isSelected ? (isNe ? 'सक्रिय कोर्स ✓' : 'Active Course ✓') : (isNe ? 'कोर्स खोल्नुहोस्' : 'Open Course')}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onEnrollCourse(course)}
                        className="w-full py-2 px-3 rounded-xl border border-slate-950 dark:border-white/30 text-slate-950 dark:text-white hover:bg-slate-950 hover:text-white dark:hover:bg-white dark:hover:text-slate-950 text-xs font-semibold cursor-pointer transition-colors flex items-center justify-center gap-1.5"
                      >
                        <PlusCircle className="h-4 w-4" />
                        <span>{isNe ? 'निःशुल्क नामांकन' : 'Enroll Free'}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CollapsibleSection>
      )}

      {/* =========================================================================
          MAIN FULL-VIEWPORT STUDIO SHELL: LEFT SYLLABUS RAIL + CENTER STAGE
         ========================================================================= */}
      <div className="flex flex-col lg:flex-row items-start gap-6">
        {/* LEFT SYLLABUS RAIL (290px Desktop / Collapsible) */}
        {isSyllabusOpen && (
          <aside
            className={`w-full lg:w-[295px] xl:w-[310px] shrink-0 rounded-2xl border overflow-hidden ${surfaceCard}`}
            aria-label="Course Syllabus Navigation"
          >
            <div className={`px-4 py-3.5 border-b ${subtleDivider} flex items-center justify-between`}>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-sky-700 dark:text-sky-400 font-bold">
                  {isNe ? '१२-अध्याय पाठ्यक्रम' : '12-MODULE SYLLABUS'}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {isGuest
                    ? isNe ? 'अध्याय १–२ निःशुल्क खुला' : 'Modules 1–2 Open Free'
                    : `${allCompletedLessons.length}/12 ${isNe ? 'पूरा' : 'Completed'}`}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsSyllabusOpen(false)}
                className={`p-1.5 rounded-lg border text-slate-500 hover:text-slate-950 dark:hover:text-white cursor-pointer ${subtleDivider}`}
                title={isNe ? 'पाठ्यक्रम प्यानल बन्द गर्नुहोस्' : 'Collapse Syllabus Rail'}
              >
                <PanelLeftClose className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[68vh] lg:max-h-[780px] overflow-y-auto divide-y divide-[#D9E6F7] dark:divide-white/[0.09]">
              {ACADEMY_LEVELS.map((stage) => {
                const stageChapters = courseChapters.filter((ch) => ch.level === stage.id);
                if (stageChapters.length === 0) return null;
                return (
                  <div key={stage.id} className="p-3 space-y-1.5">
                    <div className="px-2 py-1 text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                      {stage.stepNum} · {isNe ? stage.titleNe.split('·')[1]?.trim() || stage.titleNe : stage.titleEn.split('·')[1]?.trim() || stage.titleEn}
                    </div>
                    {stageChapters.map((ch) => {
                      const isActive = ch.id === activeChapter.id;
                      const done = allCompletedLessons.includes(ch.id);
                      const seq = isChapterSeqLocked(ch.id);
                      const locked = seq.locked;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => onSelectChapter(ch.id)}
                          className={`w-full text-left px-3 py-2.5 rounded-xl transition-all flex items-start justify-between gap-2.5 cursor-pointer ${
                            isActive
                              ? 'bg-slate-950 text-white dark:bg-sky-500/20 dark:text-white dark:border dark:border-sky-400/40'
                              : locked
                                ? isDark
                                  ? 'opacity-65 hover:bg-white/[0.03] text-slate-400'
                                  : 'opacity-70 hover:bg-slate-100 text-slate-600'
                                : isDark
                                  ? 'hover:bg-white/[0.04] text-slate-300'
                                  : 'hover:bg-[#F3F8FE] text-slate-800'
                          }`}
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <span
                              className={`font-mono text-[11px] font-bold pt-0.5 shrink-0 ${
                                isActive ? 'text-sky-300' : 'text-sky-700 dark:text-sky-400'
                              }`}
                            >
                              {String(ch.number).padStart(2, '0')}
                            </span>
                            <div className="min-w-0">
                              <div className="text-xs font-semibold leading-snug line-clamp-2">
                                {isNe
                                  ? ch.titleNe.replace(/^अध्याय\s*[\d१२३४५६७८९०]+:\s*/, '')
                                  : ch.titleEn.replace(/^Chapter\s*\d+:\s*/, '')}
                              </div>
                              <div
                                className={`mt-0.5 text-[10px] font-mono ${
                                  isActive ? 'text-slate-300' : 'text-slate-400'
                                }`}
                              >
                                {isNe ? ch.readingTimeNe : ch.readingTimeEn}
                                {locked && seq.requiredPrev
                                  ? isNe
                                    ? ` · पहिले ${seq.requiredPrev.number}`
                                    : ` · After M${seq.requiredPrev.number}`
                                  : ''}
                              </div>
                            </div>
                          </div>

                          <div className="shrink-0 pt-0.5">
                            {done ? (
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                            ) : locked ? (
                              <Lock className="h-3.5 w-3.5 text-slate-400" />
                            ) : null}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </aside>
        )}

        {/* RIGHT / CENTERED MASTERCLASS STAGE */}
        <article className={`flex-1 min-w-0 w-full rounded-2xl border p-5 sm:p-8 space-y-6 ${surfaceCard}`}>
          {/* Top Bar: Collapse Syllabus Toggle + Chapter Meta + Mark Complete */}
          <div className={`pb-5 border-b ${subtleDivider} space-y-4`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-sky-700 dark:text-sky-400 font-semibold">
                {!isSyllabusOpen && (
                  <button
                    type="button"
                    onClick={() => setIsSyllabusOpen(true)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-sans text-xs cursor-pointer ${
                      isDark ? 'border-white/15 bg-[#071225] text-slate-200' : 'border-[#D9E6F7] bg-[#F3F8FE] text-slate-900'
                    }`}
                  >
                    <PanelLeftOpen className="h-3.5 w-3.5" />
                    <span>{isNe ? 'अध्याय सूची' : 'Syllabus'}</span>
                  </button>
                )}
                <span>{isNe ? activeChapter.levelNe : activeChapter.levelEn}</span>
                <span>·</span>
                <span>{isNe ? `अध्याय ${activeChapter.number} / १२` : `Module ${activeChapter.number} of 12`}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {isNe ? activeChapter.readingTimeNe : activeChapter.readingTimeEn}
                </span>
              </div>

              {!isChapterLockedForGuest && (
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const shareUrl = `${window.location.origin}/learn?section=classroom&chapter=${encodeURIComponent(activeChapter.id)}`;
                      navigator.clipboard?.writeText(shareUrl).catch(() => {});
                      onNotify?.(isNe ? 'पाठको प्रत्यक्ष लिङ्क कपी भयो!' : 'Lesson link copied!', 'success');
                    }}
                    className={`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                      isDark ? 'border-blue-300/20 text-blue-100 hover:bg-white/10' : 'border-[#CFE1F9] bg-[#F3F8FE] text-[#0A3572] hover:bg-[#E4F0FD]'
                    }`}
                  >
                    <Link2 className="h-3.5 w-3.5" />
                    <span>{isNe ? 'लिङ्क' : 'Copy Link'}</span>
                  </button>
                  <button
                    type="button"
                    disabled={isCourseLocked || syncingProgress}
                    onClick={() => onToggleLessonComplete(activeChapter.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
                      isCourseLocked ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
                    } ${
                      isLessonCompleted
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#0E63E5] hover:bg-[#1D75F5] text-white'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>
                      {isLessonCompleted
                        ? isNe ? 'पाठ पूरा भयो ✓' : 'Completed ✓'
                        : nextChapter
                          ? isNe ? 'पूरा गरी अर्को अध्याय खोल्नुहोस्' : 'Complete & Unlock Next'
                          : isNe ? 'पाठ पूरा चिन्ह लगाउनुहोस्' : 'Mark Complete'}
                    </span>
                  </button>
                </div>
              )}
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold font-display leading-snug">
                {isNe ? activeChapter.titleNe : activeChapter.titleEn}
              </h2>
              <p className={`mt-1.5 text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                {isNe ? activeChapter.subtitleNe : activeChapter.subtitleEn}
              </p>
            </div>

            {/* GEMINI NEURAL AUDIO STUDIO BAR (Only when Chapter is unlocked) */}
            {!isChapterLockedForGuest && (
              <div className={`rounded-xl border p-3.5 space-y-2.5 ${subtlePanel}`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void handleToggleGeminiAudio('slide')}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                        narration.activeKey === currentSlideAudioKey && narration.status === 'playing'
                          ? 'bg-[#0E63E5] text-white'
                          : 'bg-[#0A3572] hover:bg-[#0E4A9E] text-white'
                      }`}
                    >
                      {narration.activeKey === currentSlideAudioKey && narration.status === 'loading' ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : narration.activeKey === currentSlideAudioKey && narration.status === 'playing' ? (
                        <Pause className="h-3.5 w-3.5" />
                      ) : (
                        <Play className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {narration.activeKey === currentSlideAudioKey && narration.status === 'loading'
                          ? isNe ? 'अडियो तयार हुँदै...' : 'Generating Voice...'
                          : narration.activeKey === currentSlideAudioKey && narration.status === 'playing'
                            ? isNe ? 'वाचन रोक्नुहोस्' : 'Pause Slide'
                            : isNe ? 'यो स्लाइड सुन्नुहोस्' : 'Read Current Slide'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => void handleToggleGeminiAudio('full')}
                      className={`px-3 py-2 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                        narration.activeKey === fullLessonAudioKey && (narration.status === 'playing' || narration.status === 'loading')
                          ? 'border-[#0E63E5] bg-[#0E63E5] text-white'
                          : isDark
                            ? 'border-blue-300/20 bg-[#0F2040] text-blue-100 hover:border-blue-300/40'
                            : 'border-[#CFE1F9] bg-white text-[#0A3572] hover:bg-[#EBF4FF]'
                      }`}
                    >
                      {narration.activeKey === fullLessonAudioKey && narration.status === 'loading' ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : narration.activeKey === fullLessonAudioKey && narration.status === 'playing' ? (
                        <Pause className="h-3.5 w-3.5" />
                      ) : (
                        <Volume2 className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {narration.activeKey === fullLessonAudioKey && narration.status === 'playing'
                          ? isNe
                            ? `पूरा पाठ (${narration.chunkIndex + 1}/${narration.totalChunks})`
                            : `Full Lesson (${narration.chunkIndex + 1}/${narration.totalChunks})`
                          : isNe
                            ? 'पूरा पाठ सुन्नुहोस्'
                            : 'Read Full Lesson'}
                      </span>
                    </button>

                    {narration.activeKey && (
                      <button
                        type="button"
                        onClick={stopCurrentAudio}
                        className="p-2 rounded-lg border border-rose-300/40 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                        aria-label={isNe ? 'वाचन बन्द गर्नुहोस्' : 'Stop narration'}
                      >
                        <Square className="h-3.5 w-3.5 fill-current" />
                      </button>
                    )}

                    <div className="flex items-center gap-1 text-[11px] font-mono">
                      {[0.9, 1.0, 1.15].map((rate) => (
                        <button
                          key={rate}
                          type="button"
                          onClick={() => setAudioRate(rate)}
                          className={`px-2 py-1 rounded border cursor-pointer ${
                            audioRate === rate
                              ? 'border-[#0E63E5] bg-[#0E63E5] text-white font-bold'
                              : `${subtleDivider} text-slate-500 hover:text-[#0A254E] dark:hover:text-white`
                          }`}
                        >
                          {rate}x
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-xs">
                    {audioDuration > 0 && (
                      <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        {formatAudioSeconds(audioCurrentTime)} / {formatAudioSeconds(audioDuration)}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => setShowTranscript((prev) => !prev)}
                      className="inline-flex items-center gap-1 text-[#0E63E5] dark:text-[#60A5FA] font-semibold hover:underline cursor-pointer whitespace-nowrap"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      <span>{showTranscript ? (isNe ? 'पाठ लुकाउनुहोस्' : 'Hide Script') : (isNe ? 'वाचन पाठ हेर्नुहोस्' : 'Read Script')}</span>
                    </button>
                  </div>
                </div>

                {audioDuration > 0 && (
                  <input
                    type="range"
                    min={0}
                    max={audioDuration}
                    step={0.1}
                    value={audioCurrentTime}
                    onChange={handleSeekAudio}
                    aria-label="Audio narration progress"
                    className="w-full accent-[#0E63E5] cursor-pointer h-1.5"
                  />
                )}

                {narration.activeKey === activeLessonKey && (narration.errorMessage || narration.voiceLabel) && (
                  <p
                    className={`text-xs ${
                      audioUnavailable
                        ? 'text-rose-700 dark:text-rose-400'
                        : narration.engine === 'browser'
                          ? 'text-amber-700 dark:text-amber-400'
                          : 'text-emerald-700 dark:text-emerald-400'
                    }`}
                  >
                    {narration.errorMessage ||
                      (isNe ? `आवाज: ${narration.voiceLabel}` : `Voice: ${narration.voiceLabel}`)}
                  </p>
                )}

                {showTranscript && (
                  <div className={`pt-2 border-t ${subtleDivider} text-xs sm:text-[13px] leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    {narrationMode === 'full' ? fullLessonScriptText : spokenScriptText}
                  </div>
                )}
              </div>
            )}

            {/* 6-Slide Navigation Tabs */}
            {!isChapterLockedForGuest && (
              <HorizontalScrollStrip
                className="pt-1 pb-1"
                contentClassName="gap-1.5"
                ariaLabel={isNe ? 'पाठ स्लाइडहरू' : 'Lesson slides'}
                tone={isDark ? 'dark' : 'light'}
              >
                {masterclassSlides.map((slide, sIdx) => {
                  const SlideIcon = slide.icon;
                  const isActive = activeSlideIndex === sIdx;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlideIndex(sIdx)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer border ${
                        isActive
                          ? 'bg-sky-700 border-sky-700 text-white dark:bg-sky-500 dark:border-sky-500 dark:text-slate-950 shadow-sm'
                          : isDark
                            ? 'bg-[#071225] hover:bg-white/[0.04] text-slate-300 border-blue-300/[0.12]'
                            : 'bg-[#F3F8FE] hover:bg-stone-100 text-slate-700 border-[#D9E6F7]'
                      }`}
                    >
                      <SlideIcon className="h-3.5 w-3.5" />
                      <span>{slide.title}</span>
                    </button>
                  );
                })}
              </HorizontalScrollStrip>
            )}
          </div>

          {/* STRICT SEQUENTIAL CHAPTER LOCK OVERLAY (Applies to BOTH guests and signed-in learners) */}
          {isChapterLockedForGuest ? (
            <div className={`rounded-2xl border p-8 sm:p-12 text-center space-y-5 ${subtlePanel}`}>
              <Lock className="h-10 w-10 text-[#0E63E5] dark:text-sky-400 mx-auto" />
              <div className="space-y-2 max-w-xl mx-auto">
                <h3 className="text-xl font-bold font-display">
                  {isNe
                    ? `अध्याय ${activeChapter.number} खोल्न पहिले अध्याय ${activeLockInfo.requiredPrev?.number || activeChapter.number - 1} पूरा गर्नुहोस्`
                    : `Complete Module ${activeLockInfo.requiredPrev?.number || activeChapter.number - 1} First to Unlock Module ${activeChapter.number}`}
                </h3>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {isNe
                    ? 'विषयलाई सजिलो र क्रमबद्ध तरिकाले बुझ्न हरेक अर्को अध्याय अघिल्लो अध्याय पूरा गरेपछि मात्र खुल्छ। पहिले अघिल्लो पाठ पूरा गरी अर्को अध्यायमा अघि बढ्नुहोस्।'
                    : 'To keep your learning logical and easy to follow, every chapter unlocks automatically after you finish the preceding chapter. Finish the previous lesson to unlock this one.'}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {activeLockInfo.requiredPrev && (
                  <button
                    type="button"
                    onClick={() => onSelectChapter(activeLockInfo.requiredPrev!.id)}
                    className="px-6 py-2.5 rounded-xl bg-[#0E63E5] hover:bg-[#1D75F5] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>
                      {isNe
                        ? `अध्याय ${activeLockInfo.requiredPrev.number} मा जानुहोस्`
                        : `Go to Module ${activeLockInfo.requiredPrev.number}`}
                    </span>
                  </button>
                )}
                {isGuest && (
                  <button
                    type="button"
                    onClick={() => onRequestSignIn?.()}
                    className={`px-5 py-2.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                      isDark
                        ? 'border-white/15 text-slate-200 hover:bg-white/5'
                        : 'border-[#D9E6F7] text-slate-800 hover:bg-white'
                    }`}
                  >
                    <LogIn className="h-4 w-4" />
                    <span>{isNe ? 'हाम्रो डाटाबेसमा प्रगति सिङ्क गर्न साइन इन' : 'Sign In to Sync to Our Database'}</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* UNLOCKED 6-SLIDE MASTERCLASS STAGE */
            <>
              <div className="min-h-[420px]">
                {/* SLIDE 0: STORY, VISUAL & MENTAL MODEL */}
                {activeSlideIndex === 0 && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className={`p-6 sm:p-7 rounded-2xl border space-y-3 ${subtlePanel}`}>
                      <div className="flex items-center gap-2 text-xs font-mono font-bold text-sky-700 dark:text-sky-400 uppercase tracking-wider">
                        <Sparkles className="h-4 w-4" />
                        <span>{isNe ? 'मानसिक रूपरेखा (Mental Model)' : 'Everyday Mental Model'}</span>
                      </div>
                      <p className="text-base sm:text-lg leading-relaxed font-medium">
                        {isNe ? activeChapter.laymanHookNe : activeChapter.laymanHookEn}
                      </p>
                    </div>

                    {activeVisual && (
                      <figure className={`rounded-2xl border overflow-hidden ${subtleDivider}`}>
                        <img
                          src={activeVisual.src}
                          alt={isNe ? activeVisual.captionNe : activeVisual.captionEn}
                          referrerPolicy="no-referrer"
                          className="w-full max-h-88 object-cover"
                        />
                        <figcaption
                          className={`px-5 py-3 text-xs border-t ${subtleDivider} ${
                            isDark ? 'bg-[#071225] text-slate-300' : 'bg-[#F3F8FE] text-slate-600'
                          }`}
                        >
                          {isNe ? activeVisual.captionNe : activeVisual.captionEn}
                        </figcaption>
                      </figure>
                    )}

                    <div className={`p-5 rounded-2xl border space-y-3 ${subtlePanel}`}>
                      <div className="text-xs font-mono font-bold text-sky-700 dark:text-sky-400 uppercase tracking-wider">
                        {isNe ? 'यो अध्यायपछि तपाईंले सिक्ने मुख्य ३ सीप' : '3 Core Takeaways You Will Master'}
                      </div>
                      <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm leading-relaxed">
                        {(isNe ? activeChapter.keyTakeawaysNe : activeChapter.keyTakeawaysEn).map((tk, i) => (
                          <li key={i} className={`p-3.5 rounded-xl border ${isDark ? 'border-blue-300/[0.12] bg-[#0F2040]' : 'border-[#D9E6F7] bg-white'}`}>
                            <span className="block font-mono text-[11px] font-bold text-sky-700 dark:text-sky-400 mb-1">
                              0{i + 1}
                            </span>
                            <span>{tk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* SLIDE 1: MECHANICS FLOW */}
                {activeSlideIndex === 1 && (
                  <div className="space-y-6 animate-fadeIn">
                    <LessonVisualDiagram
                      chapterId={activeChapter.id}
                      theme={theme}
                      language={language}
                      titleEn={activeChapter.flowchartTitleEn}
                      titleNe={activeChapter.flowchartTitleNe}
                      customSteps={activeChapter.flowchart.slice(0, 4).map((s, idx) => ({
                        badge: String(s.stepNum),
                        labelEn: s.titleEn,
                        labelNe: s.titleNe,
                        subEn: s.detailEn.slice(0, 56) + (s.detailEn.length > 56 ? '…' : ''),
                        subNe: s.detailNe.slice(0, 56) + (s.detailNe.length > 56 ? '…' : ''),
                        accent: ['#0E63E5', '#0A3572', '#7C3AED', '#059669'][idx % 4],
                      }))}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-bold font-display">
                        {isNe ? activeChapter.flowchartTitleNe : activeChapter.flowchartTitleEn}
                      </h3>
                      <span className="text-xs font-mono text-slate-500">
                        {isNe ? 'प्रत्येक चरणमा क्लिक गरी विस्तृत बुझ्नुहोस्' : 'Click each step to inspect architecture details'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {activeChapter.flowchart.map((step, idx) => {
                        const isActiveStep = activeFlowIndex === idx;
                        return (
                          <button
                            key={step.stepNum}
                            type="button"
                            onClick={() => setActiveFlowIndex(idx)}
                            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                              isActiveStep
                                ? 'bg-slate-950 border-slate-950 text-white dark:bg-sky-500 dark:border-sky-500 dark:text-slate-950'
                                : isDark
                                  ? 'border-blue-300/[0.12] bg-[#071225] text-slate-200 hover:border-white/25'
                                  : 'border-[#D9E6F7] bg-[#F3F8FE] text-slate-800 hover:border-slate-400'
                            }`}
                          >
                            <span
                              className={`font-mono text-xs tabular-nums font-bold ${
                                isActiveStep ? 'opacity-85' : 'text-sky-700 dark:text-sky-400'
                              }`}
                            >
                              {isNe ? `चरण ${step.stepNum}` : `Step ${step.stepNum}`}
                            </span>
                            <span className="text-sm font-bold leading-snug">
                              {isNe ? step.titleNe : step.titleEn}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {activeChapter.flowchart[activeFlowIndex] && (
                      <div className={`p-6 rounded-2xl border text-sm sm:text-base space-y-3 ${subtlePanel}`}>
                        <div className="font-bold text-sky-700 dark:text-sky-400 text-base">
                          {isNe
                            ? activeChapter.flowchart[activeFlowIndex].titleNe
                            : activeChapter.flowchart[activeFlowIndex].titleEn}
                        </div>
                        <p className="leading-relaxed">
                          {isNe
                            ? activeChapter.flowchart[activeFlowIndex].detailNe
                            : activeChapter.flowchart[activeFlowIndex].detailEn}
                        </p>
                        <p className={`text-xs sm:text-sm font-medium pt-3 border-t ${subtleDivider} text-sky-700 dark:text-sky-400`}>
                          {isNe
                            ? activeChapter.flowchart[activeFlowIndex].exampleNe
                            : activeChapter.flowchart[activeFlowIndex].exampleEn}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* SLIDE 2: COMPLETE MASTERY DEEP DIVE */}
                {activeSlideIndex === 2 && (
                  <div className="space-y-6 animate-fadeIn">
                    {/* Core Technical Sections */}
                    <div className="space-y-4">
                      {activeChapter.sections.map((sec, idx) => (
                        <div
                          key={idx}
                          className={`p-6 rounded-2xl border space-y-2.5 ${
                            sec.isWarning
                              ? isDark
                                ? 'border-rose-500/40 bg-rose-500/10'
                                : 'border-rose-200 bg-rose-50/70'
                              : subtlePanel
                          }`}
                        >
                          <h3
                            className={`text-base font-bold font-display flex items-center gap-2 ${
                              sec.isWarning ? 'text-rose-700 dark:text-rose-300' : ''
                            }`}
                          >
                            {sec.isWarning && <ShieldAlert className="h-5 w-5 shrink-0" />}
                            <span>{isNe ? sec.headingNe : sec.headingEn}</span>
                          </h3>
                          <p className={`text-sm sm:text-base whitespace-pre-line leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                            {isNe ? sec.bodyNe : sec.bodyEn}
                          </p>
                          {(sec.exampleEn || sec.exampleNe) && (
                            <p className="text-xs sm:text-sm font-semibold text-sky-700 dark:text-sky-400 pt-1">
                              {isNe ? sec.exampleNe : sec.exampleEn}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Expanded Architectural Playbooks & Copyable Nepal Templates */}
                    {deepContent && (
                      <div className="space-y-4">
                        <div className="text-xs font-mono font-bold text-sky-700 dark:text-sky-400 uppercase tracking-wider">
                          {isNe ? 'गहिरो प्रविधि र नेपाल अभ्यास (Mastery Playbooks)' : 'Deep Engineering & Nepal Field Playbooks'}
                        </div>
                        <div className="grid grid-cols-1 gap-4">
                          {deepContent.deepDives.map((dive, dIdx) => {
                            const promptText = isNe ? dive.promptTemplateNe : dive.promptTemplateEn;
                            const copyKey = `dive_${activeChapter.id}_${dIdx}`;
                            return (
                              <div key={dIdx} className={`p-5 sm:p-6 rounded-2xl border space-y-3 ${subtlePanel}`}>
                                <h4 className="text-base font-bold font-display">
                                  {dIdx + 1}. {isNe ? dive.titleNe : dive.titleEn}
                                </h4>
                                <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                                  {isNe ? dive.architectureNe : dive.architectureEn}
                                </p>
                                <div className={`p-3.5 rounded-xl border text-xs sm:text-sm leading-relaxed ${isDark ? 'border-sky-500/25 bg-[#0F2040] text-sky-200' : 'border-sky-200 bg-sky-50/60 text-slate-900'}`}>
                                  <strong className="text-sky-700 dark:text-sky-400">
                                    {isNe ? 'नेपाल कार्यक्षेत्र प्रयोग: ' : 'Nepal Field Playbook: '}
                                  </strong>
                                  {isNe ? dive.nepalPlaybookNe : dive.nepalPlaybookEn}
                                </div>
                                <div className={`rounded-xl border p-3.5 space-y-2 ${isDark ? 'border-blue-300/[0.12] bg-[#0F2040]' : 'border-[#D9E6F7] bg-white'}`}>
                                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
                                    <span>{isNe ? 'कपी-रेडी प्रम्प्ट / टेम्प्लेट' : 'Ready-to-Use Prompt / Config'}</span>
                                    <div className="flex items-center gap-3">
                                      <a
                                        href={buildStudioUrl({
                                          source: 'academy_playbook',
                                          tool: activeChapter.id,
                                          title: isNe ? dive.titleNe : dive.titleEn,
                                          prompt: promptText,
                                          lang: language,
                                        })}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 font-semibold text-sky-700 dark:text-sky-400 hover:underline whitespace-nowrap"
                                      >
                                        <span>{isNe ? 'Studio मा चलाउनुहोस्' : 'Test in Studio'}</span>
                                        <ExternalLink className="h-3 w-3" />
                                      </a>
                                      <button
                                        type="button"
                                        onClick={() => handleCopyPrompt(copyKey, promptText)}
                                        className="inline-flex items-center gap-1 font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer whitespace-nowrap"
                                      >
                                        {copiedId === copyKey ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                                        <span>{copiedId === copyKey ? (isNe ? 'कपी भयो' : 'Copied') : (isNe ? 'कपी गर्नुहोस्' : 'Copy')}</span>
                                      </button>
                                    </div>
                                  </div>
                                  <pre className="text-xs font-mono whitespace-pre-wrap leading-relaxed text-slate-700 dark:text-slate-200">
                                    {promptText}
                                  </pre>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Reference Comparison Matrix */}
                    <div className={`rounded-2xl border overflow-hidden ${subtleDivider}`}>
                      <div className={`px-5 py-3.5 border-b ${subtleDivider} ${isDark ? 'bg-[#071225]' : 'bg-[#F3F8FE]'}`}>
                        <h3 className="text-sm font-bold font-display">
                          {isNe ? activeChapter.dataTable.titleNe : activeChapter.dataTable.titleEn}
                        </h3>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs sm:text-sm border-collapse">
                          <thead>
                            <tr className={`border-b ${subtleDivider} ${isDark ? 'bg-[#071225]' : 'bg-white'}`}>
                              {(isNe ? activeChapter.dataTable.headersNe : activeChapter.dataTable.headersEn).map((h, i) => (
                                <th key={i} className="px-4 py-3 font-semibold whitespace-nowrap">{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#D9E6F7] dark:divide-white/[0.09]">
                            {(isNe ? activeChapter.dataTable.rowsNe : activeChapter.dataTable.rowsEn).map((row, rIdx) => (
                              <tr key={rIdx} className={isDark ? 'hover:bg-white/[0.02]' : 'hover:bg-stone-50'}>
                                {row.map((cell, cIdx) => (
                                  <td key={cIdx} className={`px-4 py-3 ${cIdx === 0 ? 'font-semibold' : 'font-mono tabular-nums text-xs'}`}>
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* SLIDE 3: LIVE INTERACTIVE MINI-LAB */}
                {activeSlideIndex === 3 && (
                  <div className="space-y-5 animate-fadeIn">
                    <div className={`p-4 rounded-xl border text-xs sm:text-sm font-medium flex flex-wrap items-center justify-between gap-3 ${isDark ? 'border-sky-500/30 bg-sky-500/10 text-sky-200' : 'border-sky-200 bg-sky-50 text-slate-900'}`}>
                      <span>
                        {isNe
                          ? 'यो प्रयोगात्मक मिनी-ल्याब चलाएर प्रम्प्ट, टोकन वा अटोमेसन आफैँ परीक्षण गर्नुहोस्।'
                          : 'Test this concept live in the interactive workbench below and copy results into your project note.'}
                      </span>
                      <a
                        href={buildStudioUrl({
                          source: 'academy_lab',
                          tool: activeChapter.labId,
                          title: isNe ? activeChapter.titleNe : activeChapter.titleEn,
                          prompt: isNe ? activeChapter.projectPromptHintNe : activeChapter.projectPromptHintEn,
                          lang: language,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono font-bold text-sky-700 dark:text-sky-300 hover:underline whitespace-nowrap shrink-0"
                      >
                        <span>{isNe ? 'Studio मा प्रयोग गर्नुहोस्' : 'Open Full Lab in Studio'}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>

                    <AcademyInteractiveLab
                      labId={activeChapter.labId}
                      theme={theme}
                      language={language}
                      onApplyToProject={(snippet) => {
                        setNoteDraft((prev) => (prev ? `${prev}\n\n${snippet}` : snippet));
                        onNotify?.(isNe ? 'प्रोजेक्ट नोटमा थपियो!' : 'Added to Project Note!', 'success');
                      }}
                    />
                  </div>
                )}

                {/* SLIDE 4: PRACTICAL CONTEST & AI MENTOR EVALUATOR */}
                {activeSlideIndex === 4 && deepContent && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className={`p-6 rounded-2xl border space-y-4 ${subtlePanel}`}>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-rose-700 dark:text-rose-400">
                          <Trophy className="h-4 w-4" />
                          <span>{isNe ? 'व्यावहारिक प्रतिस्पर्धा चुनौती' : 'PRACTICAL SKILLS CONTEST'}</span>
                        </div>
                        <span className="text-xs font-mono font-bold text-sky-700 dark:text-sky-400">
                          +{deepContent.contestChallenge.xpReward} XP
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold font-display">
                        {isNe ? deepContent.contestChallenge.titleNe : deepContent.contestChallenge.titleEn}
                      </h3>
                      <p className="text-sm leading-relaxed">
                        {isNe ? deepContent.contestChallenge.briefNe : deepContent.contestChallenge.briefEn}
                      </p>

                      <div className={`pt-3 border-t ${subtleDivider}`}>
                        <div className="text-xs font-semibold mb-2 text-slate-500 dark:text-slate-400">
                          {isNe ? 'मूल्यांकन आधारहरू:' : 'Grading Criteria:'}
                        </div>
                        <ul className="space-y-1.5 text-xs sm:text-sm">
                          {(isNe ? deepContent.contestChallenge.criteriaNe : deepContent.contestChallenge.criteriaEn).map((cr, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                              <span>{cr}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label htmlFor="contest-submission" className="text-xs font-bold font-display">
                          {isNe ? 'तपाईंको समाधान यहाँ लेख्नुहोस्:' : 'Write Your Solution Below:'}
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            setContestDraft(
                              isNe
                                ? deepContent.contestChallenge.starterTemplateNe
                                : deepContent.contestChallenge.starterTemplateEn
                            )
                          }
                          className="text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
                        >
                          {isNe ? 'सुरुवाती ढाँचा लोड गर्नुहोस्' : 'Load Starter Template'}
                        </button>
                      </div>

                      <textarea
                        id="contest-submission"
                        rows={6}
                        value={contestDraft}
                        onChange={(e) => setContestDraft(e.target.value)}
                        placeholder={
                          isNe
                            ? 'प्रम्प्ट, कार्यप्रवाह वा समाधान स्पष्ट रूपमा लेख्नुहोस्...'
                            : 'Type your workflow, prompt, or architecture solution clearly...'
                        }
                        className={`w-full rounded-xl border p-4 text-xs sm:text-sm font-sans ${
                          isDark
                            ? 'border-white/15 bg-[#071225] text-white placeholder:text-slate-500'
                            : 'border-[#D9E6F7] bg-white text-slate-950 placeholder:text-slate-400'
                        }`}
                      />

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setShowContestRefSolution((prev) => !prev)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:underline cursor-pointer"
                          >
                            <ChevronDown className={`h-4 w-4 transition-transform ${showContestRefSolution ? 'rotate-180' : ''}`} />
                            <span>
                              {showContestRefSolution
                                ? isNe ? 'नमूना उत्तर लुकाउनुहोस्' : 'Hide Model Solution'
                                : isNe ? 'नमूना उत्तर हेर्नुहोस्' : 'View Reference Solution'}
                            </span>
                          </button>

                          <a
                            href={buildStudioUrl({
                              source: 'academy_contest',
                              tool: activeChapter.id,
                              title: isNe ? deepContent.contestChallenge.titleNe : deepContent.contestChallenge.titleEn,
                              prompt: contestDraft.trim() || (isNe ? deepContent.contestChallenge.briefNe : deepContent.contestChallenge.briefEn),
                              lang: language,
                            })}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-sky-700 dark:text-sky-400 hover:underline whitespace-nowrap"
                          >
                            <span>{isNe ? 'Studio मा विस्तार गर्नुहोस्' : 'Prototype in Studio'}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>

                        <button
                          type="button"
                          disabled={contestEvaluating}
                          onClick={handleEvaluateContest}
                          className="px-5 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 text-xs font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors disabled:opacity-60"
                        >
                          {contestEvaluating ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Send className="h-4 w-4" />
                          )}
                          <span>
                            {contestEvaluating
                              ? isNe ? 'जाँच हुँदैछ...' : 'Evaluating...'
                              : isNe ? 'AI मूल्यांकन जाँच गर्नुहोस्' : 'Evaluate Solution'}
                          </span>
                        </button>
                      </div>

                      {contestResult && (
                        <div
                          className={`p-5 rounded-2xl border space-y-2.5 ${
                            contestResult.passed
                              ? isDark ? 'border-emerald-500/40 bg-emerald-500/10' : 'border-emerald-200 bg-emerald-50'
                              : isDark ? 'border-amber-500/40 bg-amber-500/10' : 'border-amber-200 bg-amber-50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-mono font-bold uppercase tracking-wider">
                              {contestResult.passed
                                ? isNe ? 'चुनौती सफल!' : 'CHALLENGE PASSED'
                                : isNe ? 'थप सुधार आवश्यक' : 'NEEDS REFINEMENT'}
                            </span>
                            <span className="text-lg font-mono font-extrabold tabular-nums">
                              {contestResult.score}%
                            </span>
                          </div>
                          <p className="text-sm leading-relaxed">{contestResult.feedback}</p>
                          {contestResult.improvementTip && (
                            <p className="text-xs opacity-90 pt-1">
                              <strong>{isNe ? 'सुधार सुझाव: ' : 'Next-Level Tip: '}</strong>
                              {contestResult.improvementTip}
                            </p>
                          )}
                          {contestResult.passed && (
                            <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-emerald-500/20">
                              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                                {isNe
                                  ? 'तपाईंको उत्कृष्ट समाधान क्यापस्टोन पोर्टफोलियोमा सुरक्षित गर्न सक्नुहुन्छ।'
                                  : 'Save this passing submission into your capstone portfolio.'}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  if (isGuest) {
                                    onRequestSignIn?.();
                                    return;
                                  }
                                  const portfolioEntry = `[Contest Passed · ${contestResult.score}%]\n${contestDraft.trim()}`;
                                  setNoteDraft(portfolioEntry);
                                  onSaveProjectNote(activeChapter.id, portfolioEntry);
                                  onNotify?.(
                                    isNe ? 'प्रतिस्पर्धा समाधान पोर्टफोलियोमा सुरक्षित भयो!' : 'Contest submission saved to your portfolio!',
                                    'success'
                                  );
                                }}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                <span>{isNe ? 'पोर्टफोलियोमा सुरक्षित गर्नुहोस्' : 'Save Submission to Portfolio'}</span>
                              </button>
                            </div>
                          )}
                        </div>
                      )}

                      {showContestRefSolution && (
                        <div className={`p-4 rounded-xl border text-xs sm:text-sm leading-relaxed ${subtlePanel}`}>
                          <div className="font-bold text-sky-700 dark:text-sky-400 mb-1">
                            {isNe ? 'आदर्श नमूना समाधान:' : 'Reference Architect Solution:'}
                          </div>
                          <p>{isNe ? deepContent.contestChallenge.referenceSolutionNe : deepContent.contestChallenge.referenceSolutionEn}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* SLIDE 5: 4-QUESTION KNOWLEDGE CHECK + CAPSTONE NOTE */}
                {activeSlideIndex === 5 && (() => {
                  const effectiveQuizLang: 'en' | 'ne' | 'both' = quizLangOverride ?? (isNe ? 'ne' : 'en');
                  const quizShowEn = effectiveQuizLang === 'en' || effectiveQuizLang === 'both';
                  const quizShowNe = effectiveQuizLang === 'ne' || effectiveQuizLang === 'both';
                  const answeredCount = allModuleQuizQuestions.filter((q) => quizAnswers[q.id] !== undefined).length;
                  const correctCount = allModuleQuizQuestions.filter((q) => quizAnswers[q.id] === q.correctIndex).length;
                  const liveAccuracyPct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
                  const totalScorePct = allModuleQuizQuestions.length > 0 ? Math.round((correctCount / allModuleQuizQuestions.length) * 100) : 0;
                  const showInstantResults = quizInstantMode || quizSubmitted;

                  const handleSelectOption = (questionId: string, optIdx: number) => {
                    if (quizInstantMode && quizAnswers[questionId] !== undefined) return;
                    const nextAnswers = { ...quizAnswers, [questionId]: optIdx };
                    setQuizAnswers(nextAnswers);

                    if (quizInstantMode) {
                      const nextAnswered = allModuleQuizQuestions.filter((q) => nextAnswers[q.id] !== undefined).length;
                      if (nextAnswered === allModuleQuizQuestions.length && !quizAutoSaved) {
                        const nextCorrect = allModuleQuizQuestions.filter((q) => nextAnswers[q.id] === q.correctIndex).length;
                        const nextPct = Math.round((nextCorrect / allModuleQuizQuestions.length) * 100);
                        setQuizSubmitted(true);
                        setQuizAutoSaved(true);
                        onSaveQuizScore(activeChapter.id, nextPct, nextPct >= 50);
                      }
                    }
                  };

                  return (
                    <div className="space-y-5 animate-fadeIn">
                      {/* Header + Translation Switcher + Instant Score Toggle */}
                      <div className={`flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b ${subtleDivider}`}>
                        <div className="space-y-0.5">
                          <h3 className="text-base font-bold font-display">
                            {effectiveQuizLang === 'ne'
                              ? 'अभ्यास क्विज (४ परिस्थितिजन्य प्रश्न)'
                              : effectiveQuizLang === 'both'
                                ? 'Module Knowledge Check · अभ्यास क्विज'
                                : 'Module Knowledge Check (4 Applied Scenarios)'}
                          </h3>
                          {savedQuizScore !== undefined && (
                            <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                              {effectiveQuizLang === 'ne' ? `उत्कृष्ट स्कोर: ${savedQuizScore}%` : `Best Saved Score: ${savedQuizScore}%`}
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {/* Inline Translation Switcher */}
                          <div
                            className={`inline-flex items-center rounded-xl border p-0.5 text-[11px] font-bold ${
                              isDark ? 'border-blue-300/15 bg-[#071225]' : 'border-[#CFE1F9] bg-[#F3F8FE]'
                            }`}
                            role="group"
                            aria-label="Quiz language"
                          >
                            <span className="px-1.5 text-slate-400" aria-hidden="true">
                              <Languages className="h-3.5 w-3.5" />
                            </span>
                            {([
                              { id: 'en', label: 'EN' },
                              { id: 'ne', label: 'नेपाली' },
                              { id: 'both', label: 'EN + ने' },
                            ] as const).map((opt) => (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => setQuizLangOverride(opt.id)}
                                className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                                  effectiveQuizLang === opt.id
                                    ? 'bg-[#0E63E5] text-white shadow-xs'
                                    : isDark
                                      ? 'text-blue-100/80 hover:text-white'
                                      : 'text-[#2D4F7C] hover:text-[#0A254E]'
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>

                          {/* Instant Score Mode Toggle */}
                          <button
                            type="button"
                            onClick={() => {
                              setQuizInstantMode((prev) => !prev);
                              if (!quizInstantMode && answeredCount === allModuleQuizQuestions.length) {
                                setQuizSubmitted(true);
                              }
                            }}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[11px] font-bold transition-colors cursor-pointer ${
                              quizInstantMode
                                ? isDark
                                  ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                                  : 'border-emerald-300 bg-emerald-50 text-emerald-800'
                                : isDark
                                  ? 'border-blue-300/15 bg-[#071225] text-blue-100/75'
                                  : 'border-[#CFE1F9] bg-white text-[#2D4F7C]'
                            }`}
                          >
                            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>
                              {quizInstantMode
                                ? effectiveQuizLang === 'ne' ? 'तुरुन्त स्कोर: चालु' : 'Instant Score: ON'
                                : effectiveQuizLang === 'ne' ? 'अन्त्यमा जाँच' : 'Classic Submit'}
                            </span>
                          </button>
                        </div>
                      </div>

                      {/* Live Accuracy & Progress Meter */}
                      <div className={`rounded-2xl border p-3.5 sm:p-4 space-y-2 ${subtlePanel}`}>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-semibold">
                            {effectiveQuizLang === 'ne'
                              ? `प्रगति: ${answeredCount}/${allModuleQuizQuestions.length} उत्तर दिइएको`
                              : `Progress: ${answeredCount}/${allModuleQuizQuestions.length} answered`}
                          </span>
                          <div className="flex items-center gap-3 font-numeric font-bold">
                            {showInstantResults && answeredCount > 0 ? (
                              <>
                                <span className="text-emerald-600 dark:text-emerald-400">
                                  {effectiveQuizLang === 'ne' ? `सही: ${correctCount}` : `Correct: ${correctCount}`}
                                </span>
                                <span className="text-sky-700 dark:text-sky-400">
                                  {answeredCount === allModuleQuizQuestions.length
                                    ? `${totalScorePct}% ${effectiveQuizLang === 'ne' ? 'अन्तिम स्कोर' : 'Final Score'}`
                                    : `${liveAccuracyPct}% ${effectiveQuizLang === 'ne' ? 'सटीकता' : 'Accuracy'}`}
                                </span>
                              </>
                            ) : (
                              <span className="text-slate-500 dark:text-slate-400">
                                {effectiveQuizLang === 'ne' ? 'उत्तर छान्नुहोस्' : 'Select an answer to begin'}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className={`h-2 w-full rounded-full overflow-hidden ${isDark ? 'bg-blue-950' : 'bg-[#DDE9F8]'}`}>
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              showInstantResults && answeredCount > 0
                                ? (answeredCount === allModuleQuizQuestions.length ? totalScorePct : liveAccuracyPct) >= 75
                                  ? 'bg-emerald-500'
                                  : (answeredCount === allModuleQuizQuestions.length ? totalScorePct : liveAccuracyPct) >= 50
                                    ? 'bg-[#0E63E5]'
                                    : 'bg-amber-500'
                                : 'bg-[#0E63E5]'
                            }`}
                            style={{ width: `${Math.round((answeredCount / Math.max(1, allModuleQuizQuestions.length)) * 100)}%` }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {allModuleQuizQuestions.map((q, qIdx) => {
                          const chosen = quizAnswers[q.id];
                          const hasChosen = chosen !== undefined;
                          const isCorrect = chosen === q.correctIndex;
                          const revealThis = showInstantResults && (quizSubmitted || hasChosen);
                          const optionsLength = Math.max(q.optionsEn.length, q.optionsNe.length);

                          return (
                            <div
                              key={q.id}
                              style={{ '--quiz-stagger': qIdx } as React.CSSProperties}
                              className={`quiz-spring-enter p-5 rounded-2xl border space-y-3 ${subtlePanel}`}
                            >
                              <div className="space-y-1">
                                {quizShowEn && (
                                  <div className="text-sm font-bold leading-snug">
                                    Q{qIdx + 1}.{' '}
                                    <QuizVocabText text={q.questionEn} language="en" theme={theme} />
                                  </div>
                                )}
                                {quizShowNe && (
                                  <div
                                    className={`leading-snug ${
                                      quizShowEn
                                        ? isDark ? 'text-xs font-medium text-sky-200/90' : 'text-xs font-medium text-[#2D4F7C]'
                                        : 'text-sm font-bold'
                                    }`}
                                  >
                                    {!quizShowEn && `प्र${qIdx + 1}. `}
                                    <QuizVocabText text={q.questionNe} language="ne" theme={theme} />
                                  </div>
                                )}
                              </div>

                              <div className="space-y-2">
                                {Array.from({ length: optionsLength }).map((_, optIdx) => {
                                  const isSelected = chosen === optIdx;
                                  const isRightOption = optIdx === q.correctIndex;
                                  const optEn = q.optionsEn[optIdx] || '';
                                  const optNe = q.optionsNe[optIdx] || optEn;

                                  let optionClass = isDark
                                    ? 'border-white/10 bg-[#0F2040] text-slate-200 hover:border-sky-400/50'
                                    : 'border-[#D9E6F7] bg-white text-slate-800 hover:border-[#0E63E5]/50';

                                  if (revealThis) {
                                    if (isRightOption) {
                                      optionClass = isDark
                                        ? 'border-emerald-400/70 bg-emerald-500/20 text-emerald-100 font-semibold'
                                        : 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                                    } else if (isSelected && !isRightOption) {
                                      optionClass = isDark
                                        ? 'border-rose-400/70 bg-rose-500/20 text-rose-100 font-semibold'
                                        : 'border-rose-500 bg-rose-50 text-rose-950 font-semibold';
                                    } else {
                                      optionClass = isDark
                                        ? 'border-white/5 bg-[#0F2040]/50 text-slate-400 opacity-75'
                                        : 'border-[#E6EFFA] bg-white/70 text-slate-500 opacity-75';
                                    }
                                  } else if (isSelected) {
                                    optionClass = 'quiz-option-selected-pop bg-[#0E63E5] border-[#0E63E5] text-white font-semibold';
                                  }

                                  return (
                                    <button
                                      key={optIdx}
                                      type="button"
                                      disabled={quizInstantMode && hasChosen}
                                      onClick={() => handleSelectOption(q.id, optIdx)}
                                      className={`quiz-option-spring w-full text-left p-3 rounded-xl border text-xs sm:text-sm flex items-start justify-between gap-2.5 transition-all ${
                                        quizInstantMode && hasChosen ? 'cursor-default' : 'cursor-pointer'
                                      } ${optionClass}`}
                                    >
                                      <div className="space-y-0.5 min-w-0">
                                        {quizShowEn && (
                                          <div>
                                            <QuizVocabText text={optEn} language="en" theme={theme} />
                                          </div>
                                        )}
                                        {quizShowNe && (
                                          <div className={quizShowEn ? 'text-[11px] opacity-85' : ''}>
                                            <QuizVocabText text={optNe} language="ne" theme={theme} />
                                          </div>
                                        )}
                                      </div>
                                      {revealThis && isRightOption && (
                                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                                      )}
                                      {revealThis && isSelected && !isRightOption && (
                                        <XCircle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" aria-hidden="true" />
                                      )}
                                    </button>
                                  );
                                })}
                              </div>

                              {revealThis && (
                                <div
                                  className={`quiz-feedback-spring p-3 rounded-xl border text-xs leading-relaxed space-y-1 ${
                                    isCorrect
                                      ? isDark
                                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                                        : 'border-emerald-200 bg-emerald-50 text-emerald-900'
                                      : isDark
                                        ? 'border-rose-500/40 bg-rose-500/10 text-rose-200'
                                        : 'border-rose-200 bg-rose-50 text-rose-900'
                                  }`}
                                >
                                  {quizShowEn && (
                                    <div>
                                      <strong>{isCorrect ? 'Correct! ' : 'Explanation: '}</strong>
                                      <QuizVocabText text={q.explanationEn} language="en" theme={theme} />
                                    </div>
                                  )}
                                  {quizShowNe && (
                                    <div className={quizShowEn ? 'opacity-90 border-t border-current/15 pt-1' : ''}>
                                      <strong>{isCorrect ? 'सही! ' : 'व्याख्या: '}</strong>
                                      <QuizVocabText text={q.explanationNe} language="ne" theme={theme} />
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      <div className={`flex flex-wrap items-center justify-between gap-3 pt-3 border-t ${subtleDivider}`}>
                        <button
                          type="button"
                          onClick={() => {
                            setQuizAnswers({});
                            setQuizSubmitted(false);
                            setQuizAutoSaved(false);
                          }}
                          className="text-xs font-semibold text-slate-500 hover:underline flex items-center gap-1.5 cursor-pointer"
                        >
                          <RotateCcw className="h-4 w-4" />
                          <span>{effectiveQuizLang === 'ne' ? 'फेरि प्रयास गर्नुहोस्' : 'Reset Quiz'}</span>
                        </button>

                        {!quizInstantMode && (
                          <button
                            type="button"
                            disabled={isCourseLocked}
                            onClick={handleCheckQuiz}
                            className="px-6 py-2.5 rounded-xl bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs font-bold cursor-pointer transition-colors"
                          >
                            {effectiveQuizLang === 'ne' ? 'नतिजा जाँच गर्नुहोस्' : 'Check Answers'}
                          </button>
                        )}
                        {quizInstantMode && answeredCount === allModuleQuizQuestions.length && (
                          <div
                            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold ${
                              totalScorePct >= 50
                                ? isDark ? 'bg-emerald-500/20 text-emerald-300' : 'bg-emerald-50 text-emerald-800'
                                : isDark ? 'bg-amber-500/20 text-amber-300' : 'bg-amber-50 text-amber-800'
                            }`}
                          >
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            <span>
                              {effectiveQuizLang === 'ne'
                                ? `स्कोर सुरक्षित भयो: ${totalScorePct}% (${correctCount}/${allModuleQuizQuestions.length})`
                                : `Score saved: ${totalScorePct}% (${correctCount}/${allModuleQuizQuestions.length})`}
                            </span>
                          </div>
                        )}
                      </div>

                    {/* Capstone Project Milestone Note */}
                    <div className={`p-5 rounded-2xl border space-y-3 ${isDark ? 'border-rose-500/30 bg-[#071225]' : 'border-[#D9E6F7] bg-[#F3F8FE]'}`}>
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-sm sm:text-base font-bold font-display flex items-center gap-2 text-rose-700 dark:text-rose-400">
                          <FolderKanban className="h-4 w-4" />
                          <span>{isNe ? 'निजी प्रोजेक्ट कार्य (+३५ XP)' : 'Private Project Milestone Note (+35 XP)'}</span>
                        </h4>
                        <span className="text-[11px] font-mono text-slate-500">
                          {isGuest
                            ? isNe ? 'अभ्यासका लागि साइन इन' : 'Sign In Required'
                            : isNe ? 'हाम्रो डाटाबेसमा सुरक्षित' : 'Saved to our database'}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm leading-relaxed">
                        {isNe ? activeChapter.projectMilestoneNe : activeChapter.projectMilestoneEn}
                      </p>

                      <textarea
                        rows={3}
                        value={noteDraft}
                        disabled={isCourseLocked}
                        onChange={(e) => setNoteDraft(e.target.value)}
                        placeholder={isNe ? activeChapter.projectPromptHintNe : activeChapter.projectPromptHintEn}
                        className={`w-full rounded-xl border p-3.5 text-xs sm:text-sm ${
                          isDark
                            ? 'border-white/15 bg-[#0F2040] text-white placeholder:text-slate-500'
                            : 'border-[#D9E6F7] bg-white text-slate-950 placeholder:text-slate-400'
                        }`}
                      />

                      <div className="flex justify-end">
                        <button
                          type="button"
                          disabled={isCourseLocked || syncingProgress}
                          onClick={() => onSaveProjectNote(activeChapter.id, noteDraft)}
                          className="py-2 px-5 rounded-xl bg-slate-950 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 dark:text-slate-950 text-white text-xs font-semibold cursor-pointer transition-colors"
                        >
                          {isGuest
                            ? isNe ? 'साइन इन गरी सुरक्षित गर्नुहोस्' : 'Sign In to Save Note'
                            : isNe ? 'प्रोजेक्ट नोट सुरक्षित गर्नुहोस्' : 'Save Project Note'}
                        </button>
                      </div>
                    </div>
                    </div>
                  );
                })()}
              </div>

              {/* Slide Footer Navigation */}
              <div className={`pt-5 border-t ${subtleDivider} flex flex-wrap items-center justify-between gap-4`}>
                <button
                  type="button"
                  disabled={activeSlideIndex === 0 && !prevChapter}
                  onClick={() => {
                    if (activeSlideIndex > 0) {
                      setActiveSlideIndex((p) => p - 1);
                    } else if (prevChapter) {
                      onSelectChapter(prevChapter.id);
                      setActiveSlideIndex(5);
                    }
                  }}
                  className={`px-4 py-2 rounded-xl border text-xs font-semibold flex items-center gap-2 cursor-pointer transition-colors ${
                    activeSlideIndex === 0 && !prevChapter ? 'opacity-40 cursor-not-allowed' : ''
                  } ${
                    isDark ? 'border-white/15 text-slate-200 hover:bg-white/5' : 'border-[#D9E6F7] text-slate-800 hover:bg-[#F3F8FE]'
                  }`}
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>{isNe ? 'अघिल्लो' : 'Previous'}</span>
                </button>

                <div className="text-xs font-mono font-bold text-slate-500">
                  {isNe ? `स्लाइड ${activeSlideIndex + 1} / ${masterclassSlides.length}` : `Slide ${activeSlideIndex + 1} of ${masterclassSlides.length}`}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (activeSlideIndex < masterclassSlides.length - 1) {
                      setActiveSlideIndex((p) => p + 1);
                    } else if (nextChapter) {
                      onSelectChapter(nextChapter.id);
                      setActiveSlideIndex(0);
                    } else {
                      onOpenExam();
                    }
                  }}
                  className="px-5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-slate-100 dark:text-slate-950 text-xs font-semibold flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <span>
                    {activeSlideIndex < masterclassSlides.length - 1
                      ? isNe ? 'अर्को स्लाइड' : 'Next Slide'
                      : nextChapter
                        ? isNe ? 'अर्को अध्याय' : 'Next Module'
                        : isNe ? 'अन्तिम परीक्षा र प्रमाणपत्र' : 'Final Exam & Cert'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </>
          )}
        </article>
      </div>
    </div>
  );
};
