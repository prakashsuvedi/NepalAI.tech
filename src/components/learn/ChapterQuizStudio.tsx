import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Flame,
  Languages,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Target,
  XCircle,
  Zap,
} from 'lucide-react';
import { Language, ThemeMode } from '../../types';
import { ACADEMY_CHAPTERS } from '../../data/aiAcademyCurriculum';
import { ACADEMY_DEEP_CONTENT } from '../../data/academyDeepContent';
import { BLUEPRINT_LEVELS } from '../../data/academyBlueprintCurriculum';
import { EXPANDED_LEVEL_0_4_LESSONS } from '../../data/expandedBlueprintLessons';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { QuizVocabText } from './QuizVocabText';

const CHAPTER_QUIZ_RESULTS_KEY = 'nepalai_chapter_quiz_results_v1';

export interface ChapterQuizResult {
  chapterKey: string;
  bestPct: number;
  lastPct: number;
  correctCount: number;
  totalQuestions: number;
  attempts: number;
  updatedAt: string;
}

interface UnifiedQuizQuestion {
  id: string;
  questionEn: string;
  questionNe: string;
  optionsEn: string[];
  optionsNe: string[];
  correctIndex: number;
  explanationEn: string;
  explanationNe: string;
}

interface UnifiedQuizChapter {
  key: string; // 'bp:0.1' or 'core:ch-01-what-is-ai-history'
  source: 'blueprint' | 'core';
  sourceId: string;
  levelNumber: number;
  badge: string;
  titleEn: string;
  titleNe: string;
  subtitleEn: string;
  subtitleNe: string;
  questions: UnifiedQuizQuestion[];
}

function loadSavedResults(): Record<string, ChapterQuizResult> {
  try {
    const raw = localStorage.getItem(CHAPTER_QUIZ_RESULTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, ChapterQuizResult>) : {};
  } catch {
    return {};
  }
}

function saveResultsMap(map: Record<string, ChapterQuizResult>): void {
  try {
    localStorage.setItem(CHAPTER_QUIZ_RESULTS_KEY, JSON.stringify(map));
  } catch {
    // ignore quota errors
  }
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export interface ChapterQuizStudioProps {
  theme: ThemeMode;
  language: Language;
  onSelectLanguage?: (lang: Language) => void;
  onOpenInteractiveChapter?: (chapterId: string) => void;
  onSaveCoreQuizScore?: (chapterId: string, score: number, passCompleted: boolean) => void;
  coreSavedScores?: Record<string, number>;
  onNotify?: (message: string, variant?: 'info' | 'success') => void;
}

type QuizLangMode = 'en' | 'ne' | 'both';

export const ChapterQuizStudio: React.FC<ChapterQuizStudioProps> = ({
  theme,
  language,
  onSelectLanguage,
  onOpenInteractiveChapter,
  onSaveCoreQuizScore,
  coreSavedScores = {},
  onNotify,
}) => {
  const isDark = theme === 'dark';
  const isNeUi = language === 'ne';

  // Build unified catalog of 60 Blueprint chapters (180 Qs) + 12 Masterclass modules (48 Qs)
  const allChapters = useMemo<UnifiedQuizChapter[]>(() => {
    const bp: UnifiedQuizChapter[] = EXPANDED_LEVEL_0_4_LESSONS
      .filter((l) => Array.isArray(l.quiz) && l.quiz.length > 0)
      .slice()
      .sort((a, b) => {
        if (a.level !== b.level) return a.level - b.level;
        const [am, an] = a.chapterId.split('.').map(Number);
        const [bm, bn] = b.chapterId.split('.').map(Number);
        return am === bm ? an - bn : am - bm;
      })
      .map((lesson) => ({
        key: `bp:${lesson.chapterId}`,
        source: 'blueprint',
        sourceId: lesson.chapterId,
        levelNumber: lesson.level,
        badge: `L${lesson.level} · Ch ${lesson.chapterId}`,
        titleEn: lesson.titleEn,
        titleNe: lesson.titleNe || lesson.titleEn,
        subtitleEn: lesson.subtitleEn,
        subtitleNe: lesson.subtitleNe || lesson.subtitleEn,
        questions: lesson.quiz.map((q) => ({
          id: q.id,
          questionEn: q.questionEn,
          questionNe: q.questionNe || q.questionEn,
          optionsEn: q.optionsEn,
          optionsNe: q.optionsNe && q.optionsNe.length >= 2 ? q.optionsNe : q.optionsEn,
          correctIndex: q.correctIndex,
          explanationEn: q.explanationEn,
          explanationNe: q.explanationNe || q.explanationEn,
        })),
      }));

    const coreLevelMap: Record<string, number> = {
      beginner: 1,
      intermediate: 4,
      advanced: 7,
    };

    const core: UnifiedQuizChapter[] = ACADEMY_CHAPTERS.map((ch) => {
      const deep = ACADEMY_DEEP_CONTENT[ch.id];
      const merged = [...ch.quiz, ...(deep?.extraScenarios || [])];
      return {
        key: `core:${ch.id}`,
        source: 'core',
        sourceId: ch.id,
        levelNumber: coreLevelMap[ch.level] ?? 0,
        badge: `Masterclass #${ch.number}`,
        titleEn: ch.titleEn,
        titleNe: ch.titleNe || ch.titleEn,
        subtitleEn: ch.subtitleEn,
        subtitleNe: ch.subtitleNe || ch.subtitleEn,
        questions: merged.map((q) => ({
          id: q.id,
          questionEn: q.questionEn,
          questionNe: q.questionNe || q.questionEn,
          optionsEn: q.optionsEn,
          optionsNe: q.optionsNe && q.optionsNe.length >= 2 ? q.optionsNe : q.optionsEn,
          correctIndex: q.correctIndex,
          explanationEn: q.explanationEn,
          explanationNe: q.explanationNe || q.explanationEn,
        })),
      };
    });

    return [...core, ...bp];
  }, []);

  const [trackFilter, setTrackFilter] = useState<'all' | 'core' | 'blueprint'>('all');
  const [levelFilter, setLevelFilter] = useState<number | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'passed' | 'review' | 'unstarted'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [resultsMap, setResultsMap] = useState<Record<string, ChapterQuizResult>>(() =>
    loadSavedResults()
  );

  const [selectedChapterKey, setSelectedChapterKey] = useState<string>(() => allChapters[0]?.key || '');
  const [quizLangMode, setQuizLangMode] = useState<QuizLangMode>(isNeUi ? 'ne' : 'en');
  const [instantMode, setInstantMode] = useState<boolean>(true);
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);

  const [pickedAnswers, setPickedAnswers] = useState<Record<string, number>>({});
  const [submittedClassic, setSubmittedClassic] = useState<boolean>(false);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);
  const [sessionStreak, setSessionStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);

  // Sync default quiz display language when user flips global Academy language
  React.useEffect(() => {
    setQuizLangMode((prev) => (prev === 'both' ? 'both' : language === 'ne' ? 'ne' : 'en'));
  }, [language]);

  const getEffectiveBestScore = (ch: UnifiedQuizChapter): number | null => {
    const local = resultsMap[ch.key]?.bestPct;
    const synced = ch.source === 'core' ? coreSavedScores[ch.sourceId] : undefined;
    if (local === undefined && synced === undefined) return null;
    return Math.max(local ?? 0, synced ?? 0);
  };

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allChapters.filter((ch) => {
      if (trackFilter !== 'all' && ch.source !== trackFilter) return false;
      if (trackFilter !== 'core' && levelFilter !== 'all' && ch.levelNumber !== levelFilter) return false;
      const best = getEffectiveBestScore(ch);
      if (statusFilter === 'passed' && (best === null || best < 70)) return false;
      if (statusFilter === 'review' && (best === null || best >= 70)) return false;
      if (statusFilter === 'unstarted' && best !== null) return false;
      if (q) {
        const hay = `${ch.sourceId} ${ch.badge} ${ch.titleEn} ${ch.titleNe} ${ch.subtitleEn}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allChapters, trackFilter, levelFilter, statusFilter, searchQuery, resultsMap, coreSavedScores]);

  const activeChapter =
    allChapters.find((c) => c.key === selectedChapterKey) || filteredChapters[0] || allChapters[0];

  const activeIdxInFiltered = filteredChapters.findIndex((c) => c.key === activeChapter?.key);
  const prevChapter = activeIdxInFiltered > 0 ? filteredChapters[activeIdxInFiltered - 1] : null;
  const nextChapter =
    activeIdxInFiltered >= 0 && activeIdxInFiltered < filteredChapters.length - 1
      ? filteredChapters[activeIdxInFiltered + 1]
      : null;

  // Deterministic per-seed option order for clean retries
  const shuffledQuestions = useMemo(() => {
    if (!activeChapter) return [];
    return activeChapter.questions.map((q) => {
      const indices = q.optionsEn.map((_, i) => i);
      return {
        question: q,
        order: shuffleSeed === 0 ? indices : shuffleArray(indices),
      };
    });
  }, [activeChapter, shuffleSeed]);

  // Global mastery summary stats
  const masteryStats = useMemo(() => {
    let passed = 0;
    let attempted = 0;
    let sumPct = 0;
    let totalQ = 0;
    allChapters.forEach((ch) => {
      totalQ += ch.questions.length;
      const best = getEffectiveBestScore(ch);
      if (best !== null) {
        attempted += 1;
        sumPct += best;
        if (best >= 70) passed += 1;
      }
    });
    return {
      passed,
      attempted,
      avgPct: attempted > 0 ? Math.round(sumPct / attempted) : 0,
      totalChapters: allChapters.length,
      totalQuestions: totalQ,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allChapters, resultsMap, coreSavedScores]);

  // Live scoring for the currently open chapter quiz
  const totalQ = activeChapter?.questions.length || 0;
  const answeredCount = activeChapter
    ? activeChapter.questions.filter((q) => pickedAnswers[q.id] !== undefined).length
    : 0;
  const correctCount = activeChapter
    ? activeChapter.questions.filter((q) => pickedAnswers[q.id] === q.correctIndex).length
    : 0;
  const liveAccuracyPct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
  const finalPct = totalQ > 0 ? Math.round((correctCount / totalQ) * 100) : 0;
  const isChapterComplete = instantMode ? answeredCount === totalQ && totalQ > 0 : submittedClassic;

  const persistChapterScore = (chapter: UnifiedQuizChapter, correct: number, total: number) => {
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    setResultsMap((prev) => {
      const prevEntry = prev[chapter.key];
      const next: Record<string, ChapterQuizResult> = {
        ...prev,
        [chapter.key]: {
          chapterKey: chapter.key,
          bestPct: Math.max(prevEntry?.bestPct ?? 0, pct),
          lastPct: pct,
          correctCount: correct,
          totalQuestions: total,
          attempts: (prevEntry?.attempts ?? 0) + 1,
          updatedAt: new Date().toISOString(),
        },
      };
      saveResultsMap(next);
      return next;
    });

    if (chapter.source === 'core' && onSaveCoreQuizScore) {
      onSaveCoreQuizScore(chapter.sourceId, pct, pct >= 50);
    }
  };

  const resetActiveQuiz = (reshuffle = false) => {
    setPickedAnswers({});
    setSubmittedClassic(false);
    if (reshuffle) {
      setShuffleSeed((s) => s + 1);
    }
  };

  const handleOpenChapter = (ch: UnifiedQuizChapter) => {
    setSelectedChapterKey(ch.key);
    setPickedAnswers({});
    setSubmittedClassic(false);
    setShuffleSeed(0);
  };

  const handleSelectOption = (q: UnifiedQuizQuestion, origIdx: number) => {
    if (!activeChapter) return;
    if (instantMode) {
      // Lock choice once answered in instant scoring mode so score stays accurate
      if (pickedAnswers[q.id] !== undefined) return;
      const updated = { ...pickedAnswers, [q.id]: origIdx };
      setPickedAnswers(updated);

      const isRight = origIdx === q.correctIndex;
      if (isRight) {
        setSessionStreak((s) => {
          const ns = s + 1;
          setBestStreak((b) => Math.max(b, ns));
          return ns;
        });
      } else {
        setSessionStreak(0);
      }

      const nowAnswered = activeChapter.questions.filter((item) => updated[item.id] !== undefined).length;
      if (nowAnswered === activeChapter.questions.length) {
        const nowCorrect = activeChapter.questions.filter(
          (item) => updated[item.id] === item.correctIndex
        ).length;
        persistChapterScore(activeChapter, nowCorrect, activeChapter.questions.length);
        const pct = Math.round((nowCorrect / activeChapter.questions.length) * 100);
        onNotify?.(
          isNeUi
            ? `${activeChapter.titleNe}: ${pct}% (${nowCorrect}/${activeChapter.questions.length})`
            : `Quiz scored ${pct}% (${nowCorrect}/${activeChapter.questions.length})!`,
          pct >= 70 ? 'success' : 'info'
        );
      }
    } else {
      if (submittedClassic) return;
      setPickedAnswers((prev) => ({ ...prev, [q.id]: origIdx }));
    }
  };

  const handleClassicSubmit = () => {
    if (!activeChapter) return;
    if (answeredCount < totalQ) {
      onNotify?.(
        isNeUi
          ? `कृपया सबै ${totalQ} प्रश्नको उत्तर छान्नुहोस्।`
          : `Please answer all ${totalQ} questions first.`,
        'info'
      );
      return;
    }
    setSubmittedClassic(true);
    persistChapterScore(activeChapter, correctCount, totalQ);
  };

  const handleCopyScoreSummary = () => {
    if (!activeChapter) return;
    const text = `NepalAI Academy Quiz — ${activeChapter.titleEn} (${activeChapter.badge})\nScore: ${correctCount}/${totalQ} (${finalPct}%) — ${finalPct >= 70 ? 'Passed ✓' : 'Keep Practicing'}`;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 1800);
  };

  const handleSwitchQuizLang = (mode: QuizLangMode) => {
    setQuizLangMode(mode);
    if (mode === 'en' || mode === 'ne') {
      onSelectLanguage?.(mode);
    }
  };

  const surface = isDark
    ? 'bg-[#0F2040] border-blue-300/[0.14] text-white'
    : 'bg-white border-[#D9E6F7] text-[#0A254E] shadow-[0_10px_28px_-14px_rgba(10,53,114,0.14)]';
  const subPanel = isDark
    ? 'bg-[#08152B] border-blue-300/[0.12] text-slate-100'
    : 'bg-[#F5F9FF] border-[#DCE7F6] text-[#0A254E]';

  const getGradeBanner = (pct: number) => {
    if (pct >= 85) {
      return {
        labelEn: 'Excellent Mastery',
        labelNe: 'उत्कृष्ट निपुणता',
        cls: 'text-emerald-600 dark:text-emerald-400',
        bar: 'bg-emerald-500',
      };
    }
    if (pct >= 70) {
      return {
        labelEn: 'Passed · Ready for Next',
        labelNe: 'उत्तीर्ण · अर्को पाठ तयार',
        cls: 'text-[#0E63E5] dark:text-[#60A5FA]',
        bar: 'bg-[#0E63E5]',
      };
    }
    return {
      labelEn: 'Keep Practising',
      labelNe: 'थप अभ्यास गर्नुहोस्',
      cls: 'text-amber-600 dark:text-amber-400',
      bar: 'bg-amber-500',
    };
  };

  const activeGrade = getGradeBanner(isChapterComplete ? finalPct : liveAccuracyPct);

  return (
    <div className="space-y-5">
      {/* Header & Animated Mastery Stats */}
      <section className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${surface}`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
              <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
              <span>
                {isNeUi
                  ? 'अध्याय अनुसार AI ज्ञान क्विज · तत्काल अङ्क र नेपाली अनुवाद'
                  : 'Chapter-by-Chapter AI Knowledge Quizzes · Instant Scoring & Bilingual'}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold font-display tracking-tight">
              {isNeUi ? 'अध्याय क्विज स्टुडियो' : 'Interactive AI Quiz Studio'}
            </h1>
            <p className={`text-xs sm:text-sm max-w-2xl ${isDark ? 'text-blue-100/80' : 'text-[#31517B]'}`}>
              {isNeUi
                ? `${masteryStats.totalChapters} अध्याय र ${masteryStats.totalQuestions} द्विभाषिक प्रश्न — प्रत्येक उत्तरसँगै तत्काल व्याख्या, अङ्क र नेपाली/अंग्रेजी तुलना उपलब्ध।`
                : `Practise ${masteryStats.totalChapters} chapters and ${masteryStats.totalQuestions} bilingual AI questions with instant per-question scoring, Nepali translation toggles, and saved mastery progress.`}
            </p>
          </div>

          <div
            className={`inline-flex items-center rounded-xl border p-1 text-xs ${
              isDark ? 'bg-[#08152B] border-blue-300/15' : 'bg-[#F3F8FE] border-[#CFE1F9]'
            }`}
            role="group"
            aria-label={isNeUi ? 'क्विज भाषा' : 'Quiz translation mode'}
          >
            {(
              [
                { id: 'en', label: 'EN' },
                { id: 'ne', label: 'नेपाली' },
                { id: 'both', label: 'EN + ने' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSwitchQuizLang(opt.id)}
                className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                  quizLangMode === opt.id
                    ? 'bg-[#0E63E5] text-white'
                    : isDark
                      ? 'text-blue-100/80 hover:text-white'
                      : 'text-[#0A3572] hover:bg-white/70'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Animated Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              icon: CheckCircle2,
              labelEn: 'Chapters Passed (70%+)',
              labelNe: 'उत्तीर्ण अध्याय (७०%+)',
              value: masteryStats.passed,
              suffix: `/${masteryStats.totalChapters}`,
              color: 'text-emerald-600 dark:text-emerald-400',
              glow: 'hover:border-emerald-400/55 hover:shadow-[0_0_24px_-8px_rgba(16,185,129,0.45)]',
            },
            {
              icon: Target,
              labelEn: 'Average Best Score',
              labelNe: 'औसत उत्कृष्ट स्कोर',
              value: masteryStats.avgPct,
              suffix: '%',
              color: 'text-[#0E63E5] dark:text-[#60A5FA]',
              glow: 'hover:border-[#0E63E5]/55 hover:shadow-[0_0_24px_-8px_rgba(14,99,229,0.45)]',
            },
            {
              icon: Sparkles,
              labelEn: 'Bilingual Questions',
              labelNe: 'द्विभाषिक प्रश्नहरू',
              value: masteryStats.totalQuestions,
              suffix: '',
              color: 'text-indigo-600 dark:text-indigo-400',
              glow: 'hover:border-indigo-400/55 hover:shadow-[0_0_24px_-8px_rgba(99,102,241,0.45)]',
            },
            {
              icon: Flame,
              labelEn: 'Best Live Streak',
              labelNe: 'उत्कृष्ट लगातार सही',
              value: bestStreak,
              suffix: sessionStreak > 0 ? ` (now ${sessionStreak})` : '',
              color: 'text-amber-600 dark:text-amber-400',
              glow: 'hover:border-amber-400/55 hover:shadow-[0_0_24px_-8px_rgba(245,158,11,0.45)]',
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.labelEn}
                className={`rounded-xl border p-3.5 flex items-center gap-3 transition-all duration-300 hover:-translate-y-0.5 ${subPanel} ${stat.glow}`}
              >
                <Icon className={`h-5 w-5 shrink-0 ${stat.color}`} aria-hidden="true" />
                <div className="min-w-0">
                  <div className="text-lg sm:text-xl font-extrabold font-numeric leading-none">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} durationMs={750} />
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-1">
                    {isNeUi ? stat.labelNe : stat.labelEn}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Split: Chapter Picker (left) + Active Interactive Quiz Runner (right) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left: Searchable Chapter List */}
        <aside className={`xl:col-span-4 rounded-2xl border p-4 space-y-3 xl:sticky xl:top-20 ${surface}`}>
          <div className="relative">
            <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isNeUi ? 'अध्याय वा विषय खोज्नुहोस्...' : 'Search chapter or topic...'}
              className={`w-full pl-8 pr-3 py-2 rounded-xl border text-xs ${
                isDark
                  ? 'bg-[#08152B] border-blue-300/15 text-white placeholder:text-slate-400'
                  : 'bg-[#F8FBFF] border-[#D5E2F3] text-[#0A254E] placeholder:text-slate-400'
              }`}
            />
          </div>

          {/* Track Toggle */}
          <div className="grid grid-cols-3 gap-1.5 text-[11px] font-semibold">
            {(
              [
                { id: 'all', labelEn: 'All (72)', labelNe: 'सबै (७२)' },
                { id: 'core', labelEn: 'Core (12)', labelNe: 'मुख्य (१२)' },
                { id: 'blueprint', labelEn: '9 Levels (60)', labelNe: '९ तह (६०)' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTrackFilter(t.id);
                  if (t.id === 'core') setLevelFilter('all');
                }}
                className={`py-1.5 rounded-lg border cursor-pointer transition-colors ${
                  trackFilter === t.id
                    ? 'bg-[#0E63E5] border-[#0E63E5] text-white'
                    : isDark
                      ? 'bg-[#08152B] border-blue-300/12 text-slate-300'
                      : 'bg-[#F8FBFF] border-[#D5E2F3] text-slate-700'
                }`}
              >
                {isNeUi ? t.labelNe : t.labelEn}
              </button>
            ))}
          </div>

          {/* Level Filter Chips (for blueprint chapters) */}
          {trackFilter !== 'core' && (
            <div className="flex flex-wrap gap-1">
              <button
                type="button"
                onClick={() => setLevelFilter('all')}
                className={`px-2 py-1 rounded-md text-[10.5px] font-semibold border cursor-pointer ${
                  levelFilter === 'all'
                    ? 'bg-[#0A3572] border-[#0A3572] text-white'
                    : isDark
                      ? 'border-blue-300/15 text-slate-300'
                      : 'border-[#D5E2F3] text-slate-600'
                }`}
              >
                All L0–8
              </button>
              {BLUEPRINT_LEVELS.map((lvl) => (
                <button
                  key={lvl.level}
                  type="button"
                  onClick={() => setLevelFilter(lvl.level)}
                  className={`px-2 py-1 rounded-md text-[10.5px] font-semibold border cursor-pointer tabular-nums ${
                    levelFilter === lvl.level
                      ? 'bg-[#0A3572] border-[#0A3572] text-white'
                      : isDark
                        ? 'border-blue-300/15 text-slate-300'
                        : 'border-[#D5E2F3] text-slate-600'
                  }`}
                >
                  L{lvl.level}
                </button>
              ))}
            </div>
          )}

          {/* Status filter */}
          <div className="flex flex-wrap gap-1 text-[10.5px] font-semibold">
            {(
              [
                { id: 'all', labelEn: 'All', labelNe: 'सबै' },
                { id: 'passed', labelEn: 'Passed', labelNe: 'उत्तीर्ण' },
                { id: 'review', labelEn: 'Review', labelNe: 'दोहोर्याउने' },
                { id: 'unstarted', labelEn: 'New', labelNe: 'नयाँ' },
              ] as const
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStatusFilter(s.id)}
                className={`px-2 py-1 rounded-md border cursor-pointer ${
                  statusFilter === s.id
                    ? 'border-[#0E63E5] text-[#0E63E5] dark:text-[#60A5FA] bg-[#0E63E5]/10'
                    : isDark
                      ? 'border-white/10 text-slate-400'
                      : 'border-[#DCE7F6] text-slate-500'
                }`}
              >
                {isNeUi ? s.labelNe : s.labelEn}
              </button>
            ))}
          </div>

          {/* Scrollable Chapter List */}
          <div className="max-h-[470px] overflow-y-auto space-y-1.5 pr-1">
            {filteredChapters.length === 0 ? (
              <div className={`p-4 rounded-xl border text-center text-xs opacity-75 ${subPanel}`}>
                {isNeUi ? 'कुनै अध्याय भेटिएन।' : 'No chapters match your filters.'}
              </div>
            ) : (
              filteredChapters.map((ch) => {
                const isSelected = activeChapter?.key === ch.key;
                const best = getEffectiveBestScore(ch);
                return (
                  <button
                    key={ch.key}
                    type="button"
                    onClick={() => handleOpenChapter(ch)}
                    className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer space-y-1 ${
                      isSelected
                        ? isDark
                          ? 'bg-[#173262] border-[#60A5FA] text-white'
                          : 'bg-[#EEF5FF] border-[#0E63E5] text-[#0A3572]'
                        : isDark
                          ? 'bg-[#08152B] border-blue-300/[0.1] text-slate-200 hover:border-blue-300/35'
                          : 'bg-[#F8FBFF] border-[#DCE7F6] text-[#0A254E] hover:border-[#9EC0EE]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[10.5px] font-semibold">
                      <span className="text-[#0E63E5] dark:text-[#60A5FA] tabular-nums">{ch.badge}</span>
                      {best !== null ? (
                        <span
                          className={`tabular-nums ${
                            best >= 70
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-amber-600 dark:text-amber-400'
                          }`}
                        >
                          {best}% {best >= 70 ? '✓' : ''}
                        </span>
                      ) : (
                        <span className="text-slate-400 tabular-nums">{ch.questions.length}Q</span>
                      )}
                    </div>
                    <div className="text-xs font-bold leading-snug line-clamp-2">
                      {quizLangMode === 'ne' ? ch.titleNe : ch.titleEn}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        {/* Right: Active Interactive Quiz Runner */}
        <section className={`xl:col-span-8 rounded-2xl border p-5 sm:p-6 space-y-5 ${surface}`}>
          {activeChapter && (
            <>
              {/* Active Chapter Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#DCE7F6] dark:border-white/10">
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                    <span className="text-[#0E63E5] dark:text-[#60A5FA]">{activeChapter.badge}</span>
                    <span className="text-slate-400">·</span>
                    <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                      {totalQ} {isNeUi ? 'प्रश्नहरू' : 'questions'}
                    </span>
                    {activeChapter.source === 'core' && onOpenInteractiveChapter && (
                      <button
                        type="button"
                        onClick={() => onOpenInteractiveChapter(activeChapter.sourceId)}
                        className="text-[#0E63E5] dark:text-[#60A5FA] hover:underline cursor-pointer"
                      >
                        {isNeUi ? '· पाठ खोल्नुहोस् →' : '· Open Lesson →'}
                      </button>
                    )}
                  </div>
                  <h2 className="text-lg sm:text-xl font-extrabold font-display leading-snug">
                    {quizLangMode === 'ne' ? activeChapter.titleNe : activeChapter.titleEn}
                  </h2>
                  {quizLangMode === 'both' && (
                    <div className="text-sm font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
                      {activeChapter.titleNe}
                    </div>
                  )}
                </div>

                {/* Instant Scoring vs Classic Submit Toggle */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setInstantMode((v) => !v);
                      resetActiveQuiz(false);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                      instantMode
                        ? 'bg-emerald-500/12 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                        : isDark
                          ? 'bg-[#08152B] border-blue-300/15 text-slate-300'
                          : 'bg-[#F8FBFF] border-[#D5E2F3] text-slate-700'
                    }`}
                  >
                    <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {instantMode
                        ? isNeUi ? 'तत्काल अङ्क: चालु' : 'Instant Score: ON'
                        : isNeUi ? 'अन्त्यमा जाँच मोड' : 'Submit Mode'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => resetActiveQuiz(true)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                      isDark
                        ? 'border-blue-300/15 text-blue-100 hover:bg-white/10'
                        : 'border-[#CFE1F9] bg-white text-[#0A3572] hover:bg-[#EEF5FE]'
                    }`}
                    title={isNeUi ? 'क्रम फेरि मिलाएर पुनः सुरु' : 'Shuffle options & retry'}
                  >
                    <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isNeUi ? 'पुनः अभ्यास' : 'Shuffle'}</span>
                  </button>
                </div>
              </div>

              {/* Live Score & Progress Meter */}
              <div className={`p-4 rounded-xl border space-y-2 ${subPanel}`}>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <Award className={`h-4 w-4 ${activeGrade.cls}`} aria-hidden="true" />
                    <span>
                      {isNeUi
                        ? `उत्तर: ${answeredCount}/${totalQ} · सही: ${correctCount}`
                        : `Answered: ${answeredCount}/${totalQ} · Correct: ${correctCount}`}
                    </span>
                  </span>
                  <span className={`font-extrabold ${answeredCount > 0 ? activeGrade.cls : ''}`}>
                    {isChapterComplete
                      ? `${finalPct}% · ${isNeUi ? activeGrade.labelNe : activeGrade.labelEn}`
                      : instantMode && answeredCount > 0
                        ? `${liveAccuracyPct}% ${isNeUi ? 'सटीकता' : 'live accuracy'}`
                        : isNeUi ? 'विकल्प छानेर सुरु गर्नुहोस्' : 'Select an answer to begin'}
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-[#DCE7F6] dark:bg-white/10 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      answeredCount === 0 ? 'bg-[#0E63E5]' : activeGrade.bar
                    }`}
                    style={{ width: `${totalQ > 0 ? Math.round((answeredCount / totalQ) * 100) : 0}%` }}
                  />
                </div>
              </div>

              {/* Questions List */}
              <div className="space-y-4">
                {shuffledQuestions.map(({ question: q, order }, qIdx) => {
                  const chosenOrig = pickedAnswers[q.id];
                  const isAnswered = chosenOrig !== undefined;
                  const reveal = instantMode ? isAnswered : submittedClassic;
                  const isRight = reveal && chosenOrig === q.correctIndex;

                  return (
                    <article
                      key={`${q.id}-${shuffleSeed}`}
                      style={{ '--quiz-stagger': qIdx } as React.CSSProperties}
                      className={`quiz-spring-enter rounded-xl border p-4 sm:p-5 space-y-3 ${subPanel}`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm sm:text-[15px] font-bold leading-snug">
                            <span className="text-[#0E63E5] dark:text-[#60A5FA] mr-1.5 font-numeric">
                              Q{qIdx + 1}.
                            </span>
                            <QuizVocabText
                              text={quizLangMode === 'ne' ? q.questionNe : q.questionEn}
                              language={quizLangMode === 'ne' ? 'ne' : 'en'}
                              theme={theme}
                            />
                          </h3>
                          {reveal && (
                            <span
                              className={`text-[11px] font-bold px-2 py-0.5 rounded-md shrink-0 ${
                                isRight
                                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                  : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                              }`}
                            >
                              {isRight ? (isNeUi ? 'सही +१' : 'Correct +1') : (isNeUi ? 'गलत' : 'Review')}
                            </span>
                          )}
                        </div>
                        {quizLangMode === 'both' && (
                          <p className="text-xs font-medium text-[#0E63E5] dark:text-blue-200 pl-6 flex items-start gap-1.5">
                            <Languages className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{q.questionNe}</span>
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-2">
                        {order.map((origIdx, dispIdx) => {
                          const optEn = q.optionsEn[origIdx] ?? '';
                          const optNe = q.optionsNe[origIdx] ?? optEn;
                          const isSelected = chosenOrig === origIdx;
                          const isAnswerKey = origIdx === q.correctIndex;

                          let btnCls = isDark
                            ? 'border-blue-300/15 bg-[#0F2040] text-slate-100 hover:border-[#60A5FA]/50'
                            : 'border-[#DCE8F8] bg-white text-[#0A254E] hover:border-[#0E63E5]/55';

                          if (reveal) {
                            if (isAnswerKey) {
                              btnCls = 'border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200 font-semibold quiz-feedback-spring';
                            } else if (isSelected && !isAnswerKey) {
                              btnCls = 'border-rose-500 bg-rose-500/15 text-rose-900 dark:text-rose-200';
                            }
                          } else if (isSelected) {
                            btnCls = 'border-[#0E63E5] bg-[#0E63E5]/10 text-[#0A3572] dark:text-white font-semibold quiz-option-selected-pop';
                          }

                          return (
                            <button
                              key={origIdx}
                              type="button"
                              disabled={reveal}
                              onClick={() => handleSelectOption(q, origIdx)}
                              className={`quiz-option-spring w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm flex items-center justify-between gap-3 ${
                                reveal ? 'cursor-default' : 'cursor-pointer'
                              } ${btnCls}`}
                            >
                              <div className="flex items-start gap-2.5 min-w-0">
                                <span className="font-mono text-[11px] font-bold opacity-70 mt-0.5 shrink-0">
                                  {String.fromCharCode(65 + dispIdx)}.
                                </span>
                                <div className="min-w-0 space-y-0.5">
                                  <div className="leading-snug">
                                    <QuizVocabText
                                      text={quizLangMode === 'ne' ? optNe : optEn}
                                      language={quizLangMode === 'ne' ? 'ne' : 'en'}
                                      theme={theme}
                                    />
                                  </div>
                                  {quizLangMode === 'both' && optNe !== optEn && (
                                    <div className="text-[11px] opacity-80 leading-snug">{optNe}</div>
                                  )}
                                </div>
                              </div>
                              {reveal && isAnswerKey && (
                                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" aria-hidden="true" />
                              )}
                              {reveal && isSelected && !isAnswerKey && (
                                <XCircle className="h-4 w-4 text-rose-500 shrink-0" aria-hidden="true" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {reveal && (
                        <div
                          className={`quiz-feedback-spring p-3 rounded-xl border text-xs leading-relaxed space-y-1 ${
                            isRight
                              ? isDark
                                ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                                : 'border-emerald-200 bg-emerald-50 text-emerald-900'
                              : isDark
                                ? 'border-blue-400/25 bg-[#0F2040] text-blue-100'
                                : 'border-[#CFE1F9] bg-[#EEF5FF] text-[#1A3B6A]'
                          }`}
                        >
                          <div>
                            <strong>{isNeUi ? 'व्याख्या: ' : 'Explanation: '}</strong>
                            <QuizVocabText
                              text={quizLangMode === 'ne' ? q.explanationNe : q.explanationEn}
                              language={quizLangMode === 'ne' ? 'ne' : 'en'}
                              theme={theme}
                            />
                          </div>
                          {quizLangMode === 'both' && (
                            <div className="opacity-90 pt-0.5 border-t border-current/15">
                              <strong>नेपाली: </strong>
                              {q.explanationNe}
                            </div>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>

              {/* Completion / Submit Banner */}
              {!instantMode && !submittedClassic && (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#DCE7F6] dark:border-white/10">
                  <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {isNeUi
                      ? `${answeredCount}/${totalQ} उत्तर दिइयो`
                      : `${answeredCount}/${totalQ} answered`}
                  </span>
                  <button
                    type="button"
                    disabled={answeredCount < totalQ}
                    onClick={handleClassicSubmit}
                    className="px-5 py-2.5 rounded-xl bg-[#0E63E5] hover:bg-[#0B52C0] disabled:opacity-45 text-white text-xs font-bold cursor-pointer"
                  >
                    {isNeUi ? 'नतिजा जाँच गर्नुहोस्' : 'Submit & Score Quiz'}
                  </button>
                </div>
              )}

              {isChapterComplete && (
                <div
                  className={`quiz-feedback-spring p-4 sm:p-5 rounded-xl border flex flex-wrap items-center justify-between gap-4 ${
                    finalPct >= 70
                      ? isDark
                        ? 'border-emerald-500/40 bg-emerald-500/10'
                        : 'border-emerald-300 bg-emerald-50'
                      : isDark
                        ? 'border-amber-500/40 bg-amber-500/10'
                        : 'border-amber-300 bg-amber-50'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className={`text-sm sm:text-base font-extrabold font-display ${activeGrade.cls}`}>
                      {correctCount}/{totalQ} ({finalPct}%) ·{' '}
                      {isNeUi ? activeGrade.labelNe : activeGrade.labelEn}
                    </div>
                    <p className="text-xs opacity-85">
                      {isNeUi
                        ? 'तपाईंको उत्कृष्ट अङ्क यस उपकरणमा सुरक्षित गरिएको छ।'
                        : 'Your best chapter score is saved automatically on this device.'}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyScoreSummary}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                        isDark ? 'border-white/20 text-white hover:bg-white/10' : 'border-slate-300 bg-white text-slate-800'
                      }`}
                    >
                      {copiedSummary ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copiedSummary ? (isNeUi ? 'कपी भयो' : 'Copied') : (isNeUi ? 'स्कोर कपी' : 'Copy Score')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => resetActiveQuiz(true)}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                        isDark ? 'border-white/20 text-white hover:bg-white/10' : 'border-slate-300 bg-white text-slate-800'
                      }`}
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>{isNeUi ? 'पुनः प्रयास' : 'Retry'}</span>
                    </button>
                    {nextChapter && (
                      <button
                        type="button"
                        onClick={() => handleOpenChapter(nextChapter)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs font-bold cursor-pointer"
                      >
                        <span>{isNeUi ? 'अर्को अध्याय' : 'Next Chapter'}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Footer Chapter Navigation */}
              <div className="pt-3 border-t border-[#DCE7F6] dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                <button
                  type="button"
                  disabled={!prevChapter}
                  onClick={() => prevChapter && handleOpenChapter(prevChapter)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                    isDark ? 'border-blue-300/15 hover:bg-white/5' : 'border-[#CFE1F9] bg-white text-[#0A3572] hover:bg-[#EEF5FE]'
                  }`}
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{prevChapter ? prevChapter.badge : isNeUi ? 'सुरुवात' : 'Start'}</span>
                </button>
                <span className="text-slate-500 dark:text-slate-400 font-numeric">
                  {activeIdxInFiltered >= 0
                    ? `${activeIdxInFiltered + 1} / ${filteredChapters.length}`
                    : `${allChapters.length}`}
                </span>
                <button
                  type="button"
                  disabled={!nextChapter}
                  onClick={() => nextChapter && handleOpenChapter(nextChapter)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0A3572] hover:bg-[#0E4A9E] disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold cursor-pointer"
                >
                  <span>{nextChapter ? nextChapter.badge : isNeUi ? 'अन्त्य' : 'End'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
};
