import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  Copy,
  Download,
  ExternalLink,
  Lightbulb,
  Link2,
  Loader2,
  PlayCircle,
  RotateCcw,
  Sparkles,
  Square,
  UserCheck,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { Language, ThemeMode } from '../../types';
import { CurriculumLessonRecord, CurriculumQuizQuestion } from '../../data/expandedBlueprintLessons';
import {
  getChapterGlossaryTerms,
  LESSON_DEEP_GUIDES,
  PlainGlossaryTerm,
} from '../../data/lessonPlainGlossary';
import {
  NarrationState,
  stopNarration,
  subscribeNarration,
  toggleNarration,
} from '../../utils/academyAudio';
import { buildLessonLanguageTexts } from '../../utils/lessonAudioSegments';
import { LessonVisualDiagram } from './LessonVisualDiagram';
import { PlainLanguageText } from './PlainLanguageText';
import { QuizVocabText } from './QuizVocabText';

interface BlueprintLessonModalProps {
  lesson: CurriculumLessonRecord;
  theme: ThemeMode;
  language: Language;
  onClose: () => void;
  onOpenInteractiveLab?: (chapterId: string) => void;
  interactiveLabId?: string;
  isCompleted?: boolean;
  onMarkComplete?: (chapterId: string) => void;
  previousLesson?: CurriculumLessonRecord | null;
  nextLesson?: CurriculumLessonRecord | null;
  onOpenLesson?: (lesson: CurriculumLessonRecord) => void;
  stepIndex?: number;
  totalSteps?: number;
}

interface ShuffledQuestion {
  source: CurriculumQuizQuestion;
  order: number[];
}

function shuffleIndices(length: number): number[] {
  const arr = Array.from({ length }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const BlueprintLessonModal: React.FC<BlueprintLessonModalProps> = ({
  lesson,
  theme,
  language,
  onClose,
  onOpenInteractiveLab,
  interactiveLabId,
  isCompleted = false,
  onMarkComplete,
  previousLesson = null,
  nextLesson = null,
  onOpenLesson,
  stepIndex,
  totalSteps,
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const storageKey = `nepalai_lesson_chk_${lesson.chapterId}`;
  const checklist = isNe ? lesson.checklistNe : lesson.checklistEn;
  const effectiveChecklist = checklist.length > 0 ? checklist : lesson.checklistEn;

  const [checkedItems, setCheckedItems] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((n) => typeof n === 'number') : [];
    } catch {
      return [];
    }
  });
  const [copiedChecklist, setCopiedChecklist] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [selectedKeyWord, setSelectedKeyWord] = useState<PlainGlossaryTerm | null>(null);

  const [quizSeed, setQuizSeed] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const [narration, setNarration] = useState<NarrationState>({
    activeKey: null,
    status: 'idle',
    chunkIndex: 0,
    totalChunks: 0,
    currentTime: 0,
    duration: 0,
    engine: null,
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) {
        setCheckedItems([]);
        return;
      }
      const parsed = JSON.parse(raw);
      setCheckedItems(Array.isArray(parsed) ? parsed.filter((n) => typeof n === 'number') : []);
    } catch {
      setCheckedItems([]);
    }
    setSelectedAnswers({});
    setQuizSubmitted(false);
    setSelectedKeyWord(null);
    setQuizSeed((s) => s + 1);
  }, [lesson.chapterId, storageKey]);

  const shuffledQuiz: ShuffledQuestion[] = useMemo(() => {
    return (lesson.quiz || []).map((q) => ({
      source: q,
      order: shuffleIndices((isNe ? q.optionsNe : q.optionsEn).length || q.optionsEn.length),
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.chapterId, lesson.quiz, quizSeed, isNe]);

  useEffect(() => {
    const unsub = subscribeNarration(setNarration);
    return () => {
      unsub();
      stopNarration();
    };
  }, []);

  useEffect(() => {
    stopNarration();
  }, [language, lesson.chapterId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        stopNarration();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(checkedItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedItems, storageKey]);

  const toggleCheck = (idx: number) => {
    setCheckedItems((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const langTexts = buildLessonLanguageTexts(lesson, language);
  const title = langTexts.title;
  const subtitle = langTexts.subtitle;
  const simpleText = langTexts.explanation;
  const analogyText = langTexts.analogy;
  const deepDiveText = langTexts.deepDive;
  const exampleText = langTexts.workedExample;

  const deepGuide = LESSON_DEEP_GUIDES[lesson.chapterId];
  const plainSummaryText = langTexts.plainSummary;
  const commonMistakeAudioText = langTexts.commonMistake;

  const keyGlossaryTerms = useMemo(
    () =>
      getChapterGlossaryTerms(
        [lesson.titleEn, lesson.subtitleEn, lesson.simpleExplanationEn, lesson.technicalDeepDiveEn].join(' '),
        6
      ),
    [lesson.titleEn, lesson.subtitleEn, lesson.simpleExplanationEn, lesson.technicalDeepDiveEn]
  );

  const fullLessonAudioKey = `bp-lesson-${lesson.chapterId}-full`;
  const renderSectionListenBtn = (secKey: string, exactText: string, label?: string) => {
    if (!exactText.trim()) return null;
    const key = `bp-lesson-${lesson.chapterId}-${secKey}`;
    const isActive = narration.activeKey === key;
    const isLoading = isActive && narration.status === 'loading';
    const isPlaying = isActive && (narration.status === 'playing' || narration.status === 'paused');

    return (
      <button
        type="button"
        onClick={() => void toggleNarration({ key, text: exactText, language })}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
          isPlaying
            ? 'bg-[#0E63E5] text-white'
            : isDark
              ? 'bg-white/[0.06] hover:bg-white/15 text-blue-100'
              : 'bg-white hover:bg-[#E7F1FE] border border-[#CFE1F9] text-[#0A3572]'
        }`}
        aria-label={isNe ? 'यो खण्ड सुन्नुहोस्' : 'Listen to this exact section'}
      >
        {isLoading ? (
          <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
        ) : isPlaying ? (
          <Square className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
        ) : (
          <Volume2 className="h-3 w-3" aria-hidden="true" />
        )}
        <span>
          {isLoading
            ? isNe ? 'तयार...' : 'Loading...'
            : isPlaying
              ? isNe ? 'रोक्नुहोस्' : 'Stop'
              : label || (isNe ? 'सुन्नुहोस्' : 'Listen')}
        </span>
      </button>
    );
  };

  const handleToggleFullAudio = () => {
    // 100% verbatim visible course text shared with server pre-warmer
    void toggleNarration({
      key: fullLessonAudioKey,
      text: langTexts.fullText,
      language,
    });
  };

  const handleCopyShareLink = async () => {
    const shareUrl = `${window.location.origin}/learn?section=courses&blueprintChapter=${encodeURIComponent(lesson.chapterId)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      // ignore
    }
  };

  const buildChecklistText = () => {
    const header = isNe
      ? `NepalAI Academy — अध्याय ${lesson.chapterId}: ${title}\nप्रशिक्षक: ${lesson.instructorName}\nअभ्यास लिङ्क: https://studio.nepalai.tech\n\nव्यावहारिक अभ्यास सूची:\n`
      : `NepalAI Academy — Chapter ${lesson.chapterId}: ${title}\nInstructor: ${lesson.instructorName}\nPractice Lab: https://studio.nepalai.tech\n\nPractical Checklist:\n`;
    const rows = effectiveChecklist.map(
      (item, idx) => `${checkedItems.includes(idx) ? '[x]' : '[ ]'} ${idx + 1}. ${item}`
    );
    return header + rows.join('\n');
  };

  const handleCopyChecklist = async () => {
    try {
      await navigator.clipboard.writeText(buildChecklistText());
      setCopiedChecklist(true);
      window.setTimeout(() => setCopiedChecklist(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const handleDownloadChecklist = () => {
    const blob = new Blob([buildChecklistText()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nepalai-chapter-${lesson.chapterId}-checklist.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const totalQuestions = shuffledQuiz.length;
  const answeredCount = shuffledQuiz.filter((q) => selectedAnswers[q.source.id] !== undefined).length;
  const correctCount = shuffledQuiz.filter(
    (q) => selectedAnswers[q.source.id] === q.source.correctIndex
  ).length;
  const scorePct = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    if (totalQuestions > 0) {
      const pct = Math.round((correctCount / totalQuestions) * 100);
      if (pct >= 70 && onMarkComplete && !isCompleted) {
        onMarkComplete(lesson.chapterId);
      }
    }
  };

  const gradeBand =
    scorePct >= 90
      ? { label: isNe ? 'विशिष्ट (Distinction)' : 'Distinction', cls: 'text-emerald-600 dark:text-emerald-400' }
      : scorePct >= 80
        ? { label: isNe ? 'उत्कृष्ट (Merit)' : 'Merit', cls: 'text-[#0E63E5] dark:text-[#60A5FA]' }
        : scorePct >= 70
          ? { label: isNe ? 'उत्तीर्ण (Pass)' : 'Pass', cls: 'text-amber-600 dark:text-amber-400' }
          : { label: isNe ? 'पुनः प्रयास आवश्यक' : 'Needs Review', cls: 'text-rose-600 dark:text-rose-400' };

  const difficultyLabel =
    lesson.difficulty === 'advanced'
      ? isNe ? 'उच्च (Advanced)' : 'Advanced'
      : lesson.difficulty === 'intermediate'
        ? isNe ? 'मध्यम (Intermediate)' : 'Intermediate'
        : isNe ? 'सुरुवाती (Beginner)' : 'Beginner';

  const isThisLessonAudioActive = Boolean(
    narration.activeKey && narration.activeKey.startsWith(`bp-lesson-${lesson.chapterId}-`)
  );
  const isFullLoading = narration.activeKey === fullLessonAudioKey && narration.status === 'loading';
  const isFullPlaying =
    narration.activeKey === fullLessonAudioKey &&
    (narration.status === 'playing' || narration.status === 'paused');

  const modalBg = isDark
    ? 'bg-[#0B1A33] text-white border-blue-300/15'
    : 'bg-white text-[#0A254E] border-[#CFE1F9]';
  const sectionCard = isDark
    ? 'bg-[#0F2040] border-blue-300/12'
    : 'bg-[#F5F9FF] border-[#DCE8F8]';

  return (
    <div
      className="modal-backdrop-enter fixed inset-0 z-[110] flex items-center justify-center bg-[#040B1A]/75 backdrop-blur-sm p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="blueprint-lesson-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          stopNarration();
          onClose();
        }
      }}
    >
      <div
        className={`modal-panel-enter relative w-full max-w-4xl max-h-[92vh] rounded-2xl border shadow-2xl flex flex-col overflow-hidden ${modalBg}`}
      >
        {/* Top Header */}
        <div className="px-5 sm:px-7 py-4 bg-[#0A3572] text-white shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-blue-100/90">
                <span className="font-mono font-bold text-white">
                  {isNe ? `अध्याय ${lesson.chapterId}` : `Chapter ${lesson.chapterId}`}
                </span>
                {typeof stepIndex === 'number' && typeof totalSteps === 'number' && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      {isNe ? `पाठ ${stepIndex + 1} / ${totalSteps}` : `Lesson ${stepIndex + 1} of ${totalSteps}`}
                    </span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span>{isNe ? `लेभल ${lesson.level}` : `Level ${lesson.level}`}</span>
                <span aria-hidden="true">·</span>
                <span>{difficultyLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  <span>{lesson.estimatedMinutes} {isNe ? 'मिनेट' : 'min'}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">v{lesson.version}</span>
                {isCompleted && (
                  <span className="px-1.5 py-0.5 rounded bg-emerald-400/25 text-emerald-200 font-semibold text-[10px]">
                    {isNe ? 'पूरा भयो ✓' : 'Completed ✓'}
                  </span>
                )}
                {lesson.status === 'draft' && (
                  <span className="px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-200 font-semibold text-[10px]">
                    {isNe ? 'ड्राफ्ट पूर्वावलोकन' : 'Draft Preview'}
                  </span>
                )}
              </div>

              <h2
                id="blueprint-lesson-title"
                className="text-lg sm:text-2xl font-extrabold font-display leading-snug"
              >
                {title}
              </h2>
              {subtitle && (
                <p className="text-xs sm:text-sm text-blue-100/85 max-w-2xl">{subtitle}</p>
              )}

              <div className="pt-1 flex flex-wrap items-center gap-2.5 text-xs text-blue-100">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <UserCheck className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                  <span>
                    {isNe ? 'प्रशिक्षक:' : 'Instructor:'}{' '}
                    <strong className="text-white">{lesson.instructorName || 'Prakash Suvedi'}</strong>
                  </span>
                </span>

                <button
                  type="button"
                  onClick={handleToggleFullAudio}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg font-semibold transition-colors cursor-pointer ${
                    isFullPlaying
                      ? 'bg-sky-400 text-[#061834]'
                      : 'bg-white/15 hover:bg-white/25 text-white'
                  }`}
                >
                  {isFullLoading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  ) : isFullPlaying ? (
                    <Square className="h-3 w-3 fill-current" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {isFullLoading
                      ? isNe ? 'अडियो तयार हुँदै...' : 'Preparing audio...'
                      : isFullPlaying
                        ? isNe ? 'अडियो रोक्नुहोस्' : 'Stop Audio'
                        : isNe ? 'पूरा पाठ हुबहु सुन्नुहोस्' : 'Listen Exact Full Lesson'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors cursor-pointer"
                  title={isNe ? 'पाठको प्रत्यक्ष लिङ्क कपी गर्नुहोस्' : 'Copy direct lesson link'}
                >
                  {copiedLink ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Link2 className="h-3.5 w-3.5" />}
                  <span>{copiedLink ? (isNe ? 'लिङ्क कपी भयो' : 'Link Copied') : (isNe ? 'लिङ्क कपी' : 'Copy Link')}</span>
                </button>

                {interactiveLabId && onOpenInteractiveLab && (
                  <button
                    type="button"
                    onClick={() => {
                      stopNarration();
                      onClose();
                      onOpenInteractiveLab(interactiveLabId);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#0E63E5] hover:bg-[#1D75F5] text-white font-semibold transition-colors cursor-pointer"
                  >
                    <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isNe ? 'ल्याब खोल्नुहोस्' : 'Open Lab'}</span>
                  </button>
                )}
              </div>

              {/* Honest Audio Status / Quota Message */}
              {isThisLessonAudioActive && (narration.errorMessage || narration.voiceLabel) && (
                <div
                  className={`mt-1 text-[11px] px-2.5 py-1 rounded-lg inline-flex items-center gap-1.5 ${
                    narration.status === 'error'
                      ? 'bg-rose-500/25 text-rose-100'
                      : narration.engine === 'browser'
                        ? 'bg-amber-400/20 text-amber-100'
                        : 'bg-emerald-400/20 text-emerald-100'
                  }`}
                >
                  <span>
                    {narration.errorMessage ||
                      (isNe
                        ? `आवाज: ${narration.voiceLabel}`
                        : `Voice: ${narration.voiceLabel}`)}
                  </span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                stopNarration();
                onClose();
              }}
              aria-label={isNe ? 'बन्द गर्नुहोस्' : 'Close lesson'}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable 5-Step Blueprint Content */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 space-y-5">
          {/* Visual Concept Diagram / Flowchart */}
          <LessonVisualDiagram
            chapterId={lesson.chapterId}
            theme={theme}
            language={language}
          />

          {/* In Simplest Everyday Words + Interactive Key Words Strip */}
          {(plainSummaryText || keyGlossaryTerms.length > 0) && (
            <section
              className={`rounded-xl border p-4 sm:p-5 space-y-3 ${
                isDark
                  ? 'border-sky-400/20 bg-[#0A2044]'
                  : 'border-[#CFE1F9] bg-[#F1F7FE]'
              }`}
            >
              {plainSummaryText && (
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#0E63E5] dark:text-[#60A5FA]">
                      <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        {isNe ? 'सरल शब्दमा मुख्य कुरा (१० सेकेन्ड सारांश)' : 'In Simplest Everyday Words (10-Second Takeaway)'}
                      </span>
                    </div>
                    {renderSectionListenBtn('simplest', plainSummaryText)}
                  </div>
                  <p className="text-sm font-medium leading-relaxed text-[#0A254E] dark:text-sky-50">
                    {plainSummaryText}
                  </p>
                </div>
              )}

              {keyGlossaryTerms.length > 0 && (
                <div className="pt-2 border-t border-[#D8E7FA] dark:border-blue-300/10 space-y-2">
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-300">
                    {isNe
                      ? 'पाठका मुख्य शब्द सरल अर्थमा (हेर्न शब्द थिच्नुहोस्):'
                      : 'Key Words Made Simple (tap any word to see plain meaning):'}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {keyGlossaryTerms.map((term) => {
                      const active = selectedKeyWord?.id === term.id;
                      return (
                        <button
                          key={term.id}
                          type="button"
                          onClick={() =>
                            setSelectedKeyWord((prev) => (prev?.id === term.id ? null : term))
                          }
                          className={`px-2.5 py-1 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                            active
                              ? 'border-[#0E63E5] bg-[#0E63E5] text-white'
                              : isDark
                                ? 'border-blue-300/20 bg-[#071225] text-blue-100 hover:border-blue-400/50'
                                : 'border-[#CFE1F9] bg-white text-[#0A3572] hover:border-[#0E63E5]'
                          }`}
                        >
                          {isNe ? term.termNe : term.termEn}
                        </button>
                      );
                    })}
                  </div>

                  {selectedKeyWord && (
                    <div
                      className={`animate-fadeIn rounded-lg border p-3 text-xs space-y-1 ${
                        isDark
                          ? 'border-blue-300/15 bg-[#071225] text-slate-200'
                          : 'border-[#CFE1F9] bg-white text-[#0A254E]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 font-bold text-[#0E63E5] dark:text-[#60A5FA]">
                        <span>
                          {selectedKeyWord.termEn} · {selectedKeyWord.termNe}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedKeyWord(null)}
                          className="text-[11px] font-medium text-slate-400 hover:text-[#0E63E5] cursor-pointer"
                        >
                          {isNe ? 'बन्द' : 'Close'}
                        </button>
                      </div>
                      <p className="leading-relaxed">
                        {isNe ? selectedKeyWord.simpleNe : selectedKeyWord.simpleEn}
                      </p>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                        <strong>{isNe ? 'उदाहरण: ' : 'Example: '}</strong>
                        {isNe ? selectedKeyWord.dailyExampleNe : selectedKeyWord.dailyExampleEn}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </section>
          )}

          {/* Step 1: Simple Explanation */}
          <section className={`rounded-xl border p-4 sm:p-5 space-y-2.5 ${sectionCard}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0E63E5] dark:text-[#60A5FA]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>{isNe ? 'चरण १ · सरल व्याख्या' : 'Step 1 · Simple Explanation'}</span>
              </div>
              {renderSectionListenBtn('explanation', simpleText)}
            </div>
            <PlainLanguageText
              text={
                simpleText ||
                (isNe
                  ? 'यस पाठको सरल व्याख्या अझै थपिएको छैन।'
                  : 'Simple explanation has not been added yet.')
              }
              language={language}
              theme={theme}
            />
          </section>

          {/* Step 2: Real-World Nepal Analogy */}
          {analogyText && (
            <section className={`rounded-xl border p-4 sm:p-5 space-y-2.5 ${sectionCard}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-600 dark:text-amber-400">
                  <Lightbulb className="h-4 w-4" aria-hidden="true" />
                  <span>{isNe ? 'चरण २ · नेपालकै वास्तविक उदाहरण' : 'Step 2 · Real-World Nepal Analogy'}</span>
                </div>
                {renderSectionListenBtn('analogy', analogyText)}
              </div>
              <PlainLanguageText text={analogyText} language={language} theme={theme} />
            </section>
          )}

          {/* Step 3: Technical Deep Dive, Worked Example & Common Mistake Guide */}
          {(deepDiveText || exampleText || deepGuide) && (
            <section className={`rounded-xl border p-4 sm:p-5 space-y-4 ${sectionCard}`}>
              {deepDiveText && (
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#0A3572] dark:text-blue-200">
                      <Code2 className="h-4 w-4 text-[#0E63E5] dark:text-[#60A5FA]" aria-hidden="true" />
                      <span>{isNe ? 'चरण ३ · प्राविधिक गहिराइ' : 'Step 3 · Technical Deep Dive'}</span>
                    </div>
                    {renderSectionListenBtn('deep-dive', deepDiveText)}
                  </div>
                  <PlainLanguageText text={deepDiveText} language={language} theme={theme} />
                </div>
              )}

              {exampleText && (
                <div
                  className={`rounded-lg border p-3.5 space-y-2 ${
                    isDark ? 'bg-[#071225] border-blue-300/12' : 'bg-white border-[#CFE1F9]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs font-bold text-[#0E63E5] dark:text-[#60A5FA]">
                      {isNe ? 'हल गरिएको उदाहरण' : 'Worked Example'}
                    </div>
                    {renderSectionListenBtn('example', exampleText)}
                  </div>
                  <PlainLanguageText
                    text={exampleText}
                    language={language}
                    theme={theme}
                    className="text-xs sm:text-sm leading-relaxed whitespace-pre-line"
                  />
                </div>
              )}

              {deepGuide && (
                <div
                  className={`rounded-lg border p-3.5 space-y-3 ${
                    isDark ? 'bg-[#071225] border-blue-300/12' : 'bg-white border-[#CFE1F9]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#0A3572] dark:text-blue-200">
                      <AlertTriangle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                      <span>
                        {isNe ? 'सामान्य गल्ती र सही बानी + वास्तविक उपयोग' : 'Common Beginner Trap vs. Smart Practice'}
                      </span>
                    </div>
                    {renderSectionListenBtn('mistakes', commonMistakeAudioText)}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
                    <div
                      className={`rounded-lg border p-3 space-y-1 ${
                        isDark
                          ? 'border-amber-400/20 bg-amber-950/20 text-amber-100'
                          : 'border-amber-200 bg-amber-50/70 text-amber-950'
                      }`}
                    >
                      <div className="font-bold text-amber-700 dark:text-amber-300">
                        {isNe ? 'यस्तो गल्ती नगर्नुहोस्' : 'Avoid This Mistake'}
                      </div>
                      <p>{isNe ? deepGuide.commonMistakeNe : deepGuide.commonMistakeEn}</p>
                    </div>

                    <div
                      className={`rounded-lg border p-3 space-y-1 ${
                        isDark
                          ? 'border-emerald-400/20 bg-emerald-950/20 text-emerald-100'
                          : 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                      }`}
                    >
                      <div className="font-bold text-emerald-700 dark:text-emerald-300">
                        {isNe ? 'बदलामा यसो गर्नुहोस्' : 'Do This Instead'}
                      </div>
                      <p>{isNe ? deepGuide.doInsteadNe : deepGuide.doInsteadEn}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 pt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <Compass className="h-4 w-4 text-[#0E63E5] dark:text-[#60A5FA] shrink-0 mt-0.5" aria-hidden="true" />
                    <p>
                      <strong className="text-[#0A254E] dark:text-white">
                        {isNe ? 'वास्तविक जीवन र करियरमा महत्व: ' : 'Why This Matters in Real Life: '}
                      </strong>
                      {isNe ? deepGuide.whyItMattersNe : deepGuide.whyItMattersEn}
                    </p>
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Hands-on Practice Callout -> studio.nepalai.tech */}
          <section
            className={`rounded-xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              isDark
                ? 'border-sky-400/25 bg-[#0A254E]/70'
                : 'border-[#B9D6FA] bg-[#EAF3FF]'
            }`}
          >
            <div className="space-y-1">
              <div className="text-xs font-bold text-[#0E63E5] dark:text-sky-300">
                {isNe ? 'हाते अभ्यास गर्नुहोस् (Hands-On Practice)' : 'Practice This Lesson Live'}
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 max-w-xl">
                {isNe
                  ? 'यो पाठमा सिकेको कुरा आफैँ प्रयोग गरेर परीक्षण गर्न नेपालएआई स्टुडियोमा जानुहोस्।'
                  : 'Try prompts, experiments, and real Nepal workflows hands-on inside NepalAI Studio.'}
              </p>
            </div>
            <a
              href="https://studio.nepalai.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-[#0E63E5] hover:bg-[#1D75F5] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors"
            >
              <span>{isNe ? 'studio.nepalai.tech खोल्नुहोस्' : 'Open studio.nepalai.tech'}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </section>

          {/* Step 4: Practical Checklist */}
          {effectiveChecklist.length > 0 && (
            <section className={`rounded-xl border p-4 sm:p-5 space-y-3 ${sectionCard}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {isNe ? 'चरण ४ · व्यावहारिक अभ्यास सूची' : 'Step 4 · Practical Checklist'} (
                    {checkedItems.length}/{effectiveChecklist.length})
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {renderSectionListenBtn(
                    'checklist',
                    effectiveChecklist.join(isNe ? '। ' : '. ')
                  )}
                  <button
                    type="button"
                    onClick={handleCopyChecklist}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer transition-colors ${
                      isDark
                        ? 'border-blue-300/15 bg-[#071225] text-blue-100 hover:border-blue-400/40'
                        : 'border-[#CFE1F9] bg-white text-[#0A3572] hover:bg-[#EEF5FE]'
                    }`}
                  >
                    {copiedChecklist ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                    <span>{copiedChecklist ? (isNe ? 'कपी भयो' : 'Copied') : (isNe ? 'कपी' : 'Copy')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadChecklist}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer transition-colors ${
                      isDark
                        ? 'border-blue-300/15 bg-[#071225] text-blue-100 hover:border-blue-400/40'
                        : 'border-[#CFE1F9] bg-white text-[#0A3572] hover:bg-[#EEF5FE]'
                    }`}
                  >
                    <Download className="h-3 w-3" />
                    <span>{isNe ? 'डाउनलोड' : 'Download'}</span>
                  </button>
                </div>
              </div>

              <ul className="space-y-2">
                {effectiveChecklist.map((item, idx) => {
                  const done = checkedItems.includes(idx);
                  return (
                    <li key={idx}>
                      <label className="flex items-start gap-2.5 text-sm cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={done}
                          onChange={() => toggleCheck(idx)}
                          className="mt-1 h-4 w-4 rounded accent-[#0E63E5] cursor-pointer"
                        />
                        <span className={done ? 'line-through opacity-65' : ''}>{item}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {/* Step 5: Knowledge Check Quiz */}
          {totalQuestions > 0 && (
            <section className={`rounded-xl border p-4 sm:p-5 space-y-4 ${sectionCard}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0A3572] dark:text-blue-200">
                    <Award className="h-4 w-4 text-[#0E63E5] dark:text-[#60A5FA]" aria-hidden="true" />
                    <span>
                      {isNe ? 'चरण ५ · ज्ञान परीक्षण क्विज' : 'Step 5 · Knowledge Check Quiz'} ({totalQuestions})
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {isNe
                      ? 'सरल अर्थ र नेपाली उदाहरण हेर्न थोप्ले रेखा (dotted) भएका शब्दमा छुन वा माउस लैजानुहोस्।'
                      : 'Hover or tap dotted-underlined words for Grade-7 plain-language meanings without selecting an answer.'}
                  </p>
                </div>
                {quizSubmitted && (
                  <div className="quiz-feedback-spring flex items-center gap-3 text-xs font-bold">
                    <span className={gradeBand.cls}>
                      {scorePct}% · {gradeBand.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedAnswers({});
                        setQuizSubmitted(false);
                        setQuizSeed((s) => s + 1);
                      }}
                      className="inline-flex items-center gap-1 text-[#0E63E5] dark:text-[#60A5FA] hover:underline cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isNe ? 'फेरि प्रयास' : 'Retry'}</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                {shuffledQuiz.map(({ source: q, order }, qIdx) => {
                  const prompt = isNe ? q.questionNe || q.questionEn : q.questionEn;
                  const opts = isNe && q.optionsNe.length >= 2 ? q.optionsNe : q.optionsEn;
                  const explanation = isNe ? q.explanationNe || q.explanationEn : q.explanationEn;
                  const chosenOriginalIdx = selectedAnswers[q.id];
                  const isCorrect = quizSubmitted && chosenOriginalIdx === q.correctIndex;

                  return (
                    <div
                      key={q.id}
                      style={{ '--quiz-stagger': qIdx } as React.CSSProperties}
                      className={`quiz-spring-enter rounded-xl border p-4 space-y-2.5 ${
                        isDark ? 'bg-[#071225] border-blue-300/12' : 'bg-white border-[#DCE8F8]'
                      }`}
                    >
                      <div className="text-sm font-semibold">
                        {qIdx + 1}. <QuizVocabText text={prompt} language={language} theme={theme} />
                      </div>

                      <div className="grid grid-cols-1 gap-2">
                        {order.map((origIdx) => {
                          const optText = opts[origIdx] ?? q.optionsEn[origIdx] ?? '';
                          const isSelected = chosenOriginalIdx === origIdx;
                          const isAnswerKey = origIdx === q.correctIndex;

                          let btnStyle = isDark
                            ? 'border-blue-300/15 bg-[#0F2040] hover:border-blue-400/40'
                            : 'border-[#DCE8F8] bg-[#F8FBFF] hover:border-[#9EC4F6]';
                          if (quizSubmitted) {
                            if (isAnswerKey) {
                              btnStyle = 'border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 quiz-feedback-spring';
                            } else if (isSelected && !isAnswerKey) {
                              btnStyle = 'border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-200';
                            }
                          } else if (isSelected) {
                            btnStyle = 'border-[#0E63E5] bg-[#0E63E5]/10 text-[#0A3572] dark:text-white quiz-option-selected-pop';
                          }

                          return (
                            <button
                              key={origIdx}
                              type="button"
                              disabled={quizSubmitted}
                              onClick={() =>
                                setSelectedAnswers((prev) => ({ ...prev, [q.id]: origIdx }))
                              }
                              className={`quiz-option-spring w-full text-left px-3 py-2 rounded-lg border text-xs sm:text-sm flex items-center justify-between gap-2 ${
                                quizSubmitted ? 'cursor-default' : 'cursor-pointer'
                              } ${btnStyle}`}
                            >
                              <QuizVocabText text={optText} language={language} theme={theme} />
                              {quizSubmitted && isAnswerKey && (
                                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                              )}
                              {quizSubmitted && isSelected && !isAnswerKey && (
                                <XCircle className="h-4 w-4 text-rose-500 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {quizSubmitted && explanation && (
                        <div
                          className={`quiz-feedback-spring text-xs pt-1 ${
                            isCorrect ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          <strong>{isNe ? 'व्याख्या:' : 'Explanation:'}</strong>{' '}
                          <QuizVocabText text={explanation} language={language} theme={theme} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {!quizSubmitted && (
                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {isNe
                      ? `उत्तर दिइएको: ${answeredCount}/${totalQuestions} · ७०% वा बढीले अर्को पाठ खुल्छ`
                      : `Answered: ${answeredCount}/${totalQuestions} · 70%+ unlocks the next lesson`}
                  </span>
                  <button
                    type="button"
                    disabled={answeredCount < totalQuestions}
                    onClick={handleSubmitQuiz}
                    className="quiz-option-spring px-4 py-2 rounded-xl bg-[#0E63E5] hover:bg-[#1D75F5] disabled:opacity-45 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-bold cursor-pointer"
                  >
                    {isNe ? 'उत्तर जाँच गर्नुहोस्' : 'Check Answers'}
                  </button>
                </div>
              )}
            </section>
          )}
        </div>

        {/* Footer with Sequential Unlock Navigation */}
        <div
          className={`px-5 sm:px-7 py-3 border-t flex flex-wrap items-center justify-between gap-2.5 text-xs shrink-0 ${
            isDark ? 'border-blue-300/12 bg-[#071225]' : 'border-[#DCE8F8] bg-[#F4F9FF]'
          }`}
        >
          <div className="flex items-center gap-2">
            {previousLesson && onOpenLesson && (
              <button
                type="button"
                onClick={() => onOpenLesson(previousLesson)}
                className={`px-3 py-1.5 rounded-lg border font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                  isDark
                    ? 'border-blue-300/20 text-blue-100 hover:bg-white/10'
                    : 'border-[#CFE1F9] bg-white text-[#0A3572] hover:bg-[#EBF4FF]'
                }`}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{isNe ? `अध्याय ${previousLesson.chapterId}` : `Ch ${previousLesson.chapterId}`}</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onMarkComplete && (
              <button
                type="button"
                onClick={() => onMarkComplete(lesson.chapterId)}
                className={`px-3.5 py-1.5 rounded-lg font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isCompleted
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#0E63E5] hover:bg-[#1D75F5] text-white'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>
                  {isCompleted
                    ? isNe ? 'पूरा भयो ✓' : 'Completed ✓'
                    : nextLesson
                      ? isNe ? 'पूरा गरी अर्को पाठ खोल्नुहोस्' : 'Complete & Unlock Next'
                      : isNe ? 'पाठ पूरा चिन्ह लगाउनुहोस्' : 'Mark Lesson Complete'}
                </span>
              </button>
            )}

            {nextLesson && isCompleted && onOpenLesson && (
              <button
                type="button"
                onClick={() => onOpenLesson(nextLesson)}
                className="px-3.5 py-1.5 rounded-lg bg-[#0A3572] hover:bg-[#0E4A9E] text-white font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
              >
                <span>{isNe ? `अध्याय ${nextLesson.chapterId}` : `Next: Ch ${nextLesson.chapterId}`}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                stopNarration();
                onClose();
              }}
              className={`px-3.5 py-1.5 rounded-lg border font-semibold cursor-pointer transition-colors ${
                isDark
                  ? 'border-blue-300/20 text-slate-200 hover:bg-white/10'
                  : 'border-[#CFE1F9] bg-white text-[#0A3572] hover:bg-[#EBF4FF]'
              }`}
            >
              {isNe ? 'बन्द गर्नुहोस्' : 'Close'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
