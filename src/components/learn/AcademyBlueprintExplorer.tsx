import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  CreditCard,
  Download,
  ExternalLink,
  Layers,
  Loader2,
  Lock,
  LogIn,
  PlayCircle,
  QrCode,
  Search,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { Language, ThemeMode } from '../../types';
import {
  BLUEPRINT_LEVELS,
  BLUEPRINT_PATHWAYS,
  BlueprintLevel,
  STUDY_MODES,
  TOTAL_BLUEPRINT_CHAPTERS,
  TOTAL_BLUEPRINT_WEEKS,
} from '../../data/academyBlueprintCurriculum';
import {
  NarrationState,
  stopNarration,
  subscribeNarration,
  toggleNarration,
} from '../../utils/academyAudio';
import {
  AcademyPricingConfig,
  CurriculumLessonRecord,
  CurriculumSettings,
  DEFAULT_ACADEMY_PRICING,
  EXPANDED_LEVEL_0_4_LESSONS,
} from '../../data/expandedBlueprintLessons';
import { safeFetchJson } from '../../utils/apiClient';
import {
  downloadLevelStudyPack,
  StudyPackCoverageEntry,
} from '../../utils/offlineStudyPack';
import { BlueprintLessonModal } from './BlueprintLessonModal';
import { LevelExamModal, LevelExamResult } from './LevelExamModal';

const BLUEPRINT_DONE_STORAGE_KEY = 'nepalai_blueprint_completed_chapters';
const LEVEL_EXAM_STORAGE_KEY = 'nepalai_level_exam_results';

interface AcademyBlueprintExplorerProps {
  theme: ThemeMode;
  language: Language;
  externalSearch?: string;
  onClearExternalSearch?: () => void;
  onOpenInteractiveChapter: (chapterId: string) => void;
  onOpenExam: () => void;
  initialBlueprintChapterId?: string;
  isGuest?: boolean;
  learnerName?: string;
  onRequestSignIn?: () => void;
  onNotify?: (message: string, variant?: 'info' | 'success') => void;
}

export const AcademyBlueprintExplorer: React.FC<AcademyBlueprintExplorerProps> = ({
  theme,
  language,
  externalSearch = '',
  onClearExternalSearch,
  onOpenInteractiveChapter,
  onOpenExam,
  initialBlueprintChapterId,
  isGuest = false,
  learnerName = '',
  onRequestSignIn,
  onNotify,
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const [selectedPathwayId, setSelectedPathwayId] = useState<string>('all');
  const [studyMode, setStudyMode] = useState<'foundation' | 'professional' | 'intensive'>('professional');
  const [expandedLevels, setExpandedLevels] = useState<number[]>([0, 1, 4]);
  const [localQuery, setLocalQuery] = useState<string>(externalSearch);
  const [narration, setNarration] = useState<NarrationState>({
    activeKey: null,
    status: 'idle',
    chunkIndex: 0,
    totalChunks: 0,
    currentTime: 0,
    duration: 0,
    engine: null,
  });
  const [authoredLessons, setAuthoredLessons] = useState<CurriculumLessonRecord[]>(
    EXPANDED_LEVEL_0_4_LESSONS
  );
  const [pricingConfig, setPricingConfig] = useState<AcademyPricingConfig>(DEFAULT_ACADEMY_PRICING);
  const [showFeeSchedule, setShowFeeSchedule] = useState(false);
  const [studyPackCoverage, setStudyPackCoverage] = useState<Record<number, StudyPackCoverageEntry>>({});
  const [downloadingLevel, setDownloadingLevel] = useState<number | null>(null);
  const [activeLessonModal, setActiveLessonModal] = useState<{
    lesson: CurriculumLessonRecord;
    interactiveLabId?: string;
  } | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(BLUEPRINT_DONE_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
    } catch {
      return [];
    }
  });
  const [levelExamResults, setLevelExamResults] = useState<Record<number, LevelExamResult>>(() => {
    try {
      const raw = localStorage.getItem(LEVEL_EXAM_STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? (parsed as Record<number, LevelExamResult>) : {};
    } catch {
      return {};
    }
  });
  const [activeExamModal, setActiveExamModal] = useState<{
    levelInfo: BlueprintLevel;
    lessons: CurriculumLessonRecord[];
  } | null>(null);
  const [lockedNotice, setLockedNotice] = useState<{
    targetId: string;
    reason: 'auth' | 'sequence';
    requiredLesson: CurriculumLessonRecord | null;
  } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(BLUEPRINT_DONE_STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // ignore storage errors
    }
  }, [completedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(LEVEL_EXAM_STORAGE_KEY, JSON.stringify(levelExamResults));
    } catch {
      // ignore storage errors
    }
  }, [levelExamResults]);

  useEffect(() => {
    let active = true;
    const fetchLessons = async () => {
      const [currRes, covRes] = await Promise.all([
        safeFetchJson<{
          success?: boolean;
          lessons?: CurriculumLessonRecord[];
          settings?: CurriculumSettings;
        }>('/api/academy/curriculum'),
        safeFetchJson<{
          success?: boolean;
          levels?: StudyPackCoverageEntry[];
        }>('/api/academy/study-pack/coverage'),
      ]);
      if (active && currRes.ok) {
        if (Array.isArray(currRes.data?.lessons)) {
          setAuthoredLessons(currRes.data.lessons);
        }
        if (currRes.data?.settings?.pricing) {
          setPricingConfig(currRes.data.settings.pricing);
        }
      }
      if (active && covRes.ok && Array.isArray(covRes.data?.levels)) {
        const covMap: Record<number, StudyPackCoverageEntry> = {};
        for (const row of covRes.data.levels) {
          covMap[row.level] = row;
        }
        setStudyPackCoverage(covMap);
      }
    };
    void fetchLessons();
    const onCurriculumUpdated = () => {
      void fetchLessons();
    };
    window.addEventListener('nepalai:curriculum-updated', onCurriculumUpdated);
    return () => {
      active = false;
      window.removeEventListener('nepalai:curriculum-updated', onCurriculumUpdated);
    };
  }, []);

  const orderedPublishedLessons = useMemo(() => {
    return authoredLessons
      .filter((l) => l.status === 'published')
      .slice()
      .sort((a, b) => {
        if (a.level !== b.level) return a.level - b.level;
        const [am, an] = a.chapterId.split('.').map(Number);
        const [bm, bn] = b.chapterId.split('.').map(Number);
        return am === bm ? an - bn : am - bm;
      });
  }, [authoredLessons]);

  const lessonByChapterId = useMemo(() => {
    const map: Record<string, CurriculumLessonRecord> = {};
    for (const lesson of orderedPublishedLessons) {
      map[lesson.chapterId] = lesson;
    }
    return map;
  }, [orderedPublishedLessons]);

  // Access + strict sequential unlock helper:
  // Level 0 orientation is open sequentially to guests; Levels 1+ require sign-in + sequential completion.
  const getLockInfo = (
    chapterId: string
  ): {
    locked: boolean;
    reason: 'auth' | 'sequence' | null;
    requiredPrev: CurriculumLessonRecord | null;
    orderIdx: number;
  } => {
    const idx = orderedPublishedLessons.findIndex((l) => l.chapterId === chapterId);
    const lesson = idx >= 0 ? orderedPublishedLessons[idx] : undefined;
    const prev = idx > 0 ? orderedPublishedLessons[idx - 1] : null;
    if (isGuest && lesson && lesson.level >= 1) {
      return { locked: true, reason: 'auth', requiredPrev: prev, orderIdx: Math.max(0, idx) };
    }
    if (idx <= 0 || !prev) {
      return { locked: false, reason: null, requiredPrev: null, orderIdx: Math.max(0, idx) };
    }
    const unlocked = completedIds.includes(prev.chapterId);
    return {
      locked: !unlocked,
      reason: unlocked ? null : 'sequence',
      requiredPrev: prev,
      orderIdx: idx,
    };
  };

  // Support deep link /learn?section=courses&blueprintChapter=0.1
  useEffect(() => {
    if (!initialBlueprintChapterId || orderedPublishedLessons.length === 0) return;
    const target = lessonByChapterId[initialBlueprintChapterId];
    if (!target) return;
    const { locked, reason, requiredPrev } = getLockInfo(target.chapterId);
    if (locked && reason) {
      setLockedNotice({ targetId: target.chapterId, reason, requiredLesson: requiredPrev });
      setExpandedLevels((prev) =>
        Array.from(new Set([...prev, requiredPrev ? requiredPrev.level : target.level]))
      );
      return;
    }
    setActiveLessonModal({ lesson: target });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialBlueprintChapterId, orderedPublishedLessons.length, isGuest]);

  const handleAttemptOpenLesson = (lesson: CurriculumLessonRecord, interactiveLabId?: string) => {
    const { locked, reason, requiredPrev } = getLockInfo(lesson.chapterId);
    if (locked && reason === 'auth') {
      setLockedNotice({ targetId: lesson.chapterId, reason: 'auth', requiredLesson: requiredPrev });
      onNotify?.(
        isNe
          ? `अध्याय ${lesson.chapterId} (लेभल ${lesson.level}) खोल्न कृपया निःशुल्क साइन इन गर्नुहोस्। लेभल ० का सबै पाठ साइन इन बिना खुला छन्।`
          : `Level ${lesson.level} lessons require a free account. Level 0 orientation is open to everyone — sign in free to continue to Chapter ${lesson.chapterId}.`,
        'info'
      );
      return;
    }
    if (locked && reason === 'sequence' && requiredPrev) {
      setLockedNotice({ targetId: lesson.chapterId, reason: 'sequence', requiredLesson: requiredPrev });
      onNotify?.(
        isNe
          ? `यो पाठ खोल्न पहिले अध्याय ${requiredPrev.chapterId} पूरा गर्नुहोस्।`
          : `Complete Chapter ${requiredPrev.chapterId} first to unlock Chapter ${lesson.chapterId}.`,
        'info'
      );
      return;
    }
    setLockedNotice(null);
    setActiveLessonModal({ lesson, interactiveLabId });
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('section', 'courses');
      url.searchParams.set('blueprintChapter', lesson.chapterId);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore
    }
  };

  const handleMarkLessonComplete = (chapterId: string) => {
    setCompletedIds((prev) => (prev.includes(chapterId) ? prev : [...prev, chapterId]));
    const idx = orderedPublishedLessons.findIndex((l) => l.chapterId === chapterId);
    const next = idx >= 0 && idx < orderedPublishedLessons.length - 1 ? orderedPublishedLessons[idx + 1] : null;
    onNotify?.(
      next
        ? isGuest && next.level >= 1
          ? isNe
            ? `बधाई छ! अध्याय ${chapterId} पूरा भयो। अब लेभल ${next.level} खोल्न निःशुल्क साइन इन गर्नुहोस्।`
            : `Great job! Chapter ${chapterId} completed. Sign in free to unlock Level ${next.level}.`
          : isNe
            ? `बधाई छ! अध्याय ${chapterId} पूरा भयो — अब अध्याय ${next.chapterId} खुल्यो।`
            : `Great job! Chapter ${chapterId} completed — Chapter ${next.chapterId} is now unlocked.`
        : isNe
          ? `उत्कृष्ट! अध्याय ${chapterId} पूरा भयो।`
          : `Well done! Chapter ${chapterId} marked complete.`,
      'success'
    );
  };

  const handleCloseModal = () => {
    setActiveLessonModal(null);
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('blueprintChapter');
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    setLocalQuery(externalSearch);
  }, [externalSearch]);

  useEffect(() => {
    const unsub = subscribeNarration(setNarration);
    return () => {
      unsub();
      stopNarration();
    };
  }, []);

  useEffect(() => {
    stopNarration();
  }, [language]);

  const query = localQuery.trim().toLowerCase();

  const toggleLevel = (lvl: number) => {
    setExpandedLevels((prev) =>
      prev.includes(lvl) ? prev.filter((item) => item !== lvl) : [...prev, lvl]
    );
  };

  const handleDownloadStudyPack = async (lvl: BlueprintLevel) => {
    if (isGuest && lvl.level >= 1) {
      onNotify?.(
        isNe
          ? `लेभल ${lvl.level} को अफलाइन अध्ययन प्याक डाउनलोड गर्न कृपया निःशुल्क साइन इन गर्नुहोस्। लेभल ० को प्याक साइन इन बिना डाउनलोड गर्न सकिन्छ।`
          : `Sign in free to download the Level ${lvl.level} Offline Study Pack. Level 0 orientation pack is open without signing in.`,
        'info'
      );
      onRequestSignIn?.();
      return;
    }

    setDownloadingLevel(lvl.level);
    try {
      const result = await downloadLevelStudyPack(lvl.level, language);
      if (result.requiresAuth) {
        onNotify?.(
          result.error ||
            (isNe
              ? 'यो तहको अफलाइन प्याक डाउनलोड गर्न निःशुल्क साइन इन गर्नुहोस्।'
              : 'Sign in free to download this level offline pack.'),
          'info'
        );
        onRequestSignIn?.();
        return;
      }
      if (!result.ok) {
        onNotify?.(
          result.error ||
            (isNe
              ? `लेभल ${lvl.level} अध्ययन प्याक डाउनलोड गर्न सकिएन।`
              : `Could not download Level ${lvl.level} study pack right now.`),
          'info'
        );
        return;
      }

      onNotify?.(
        isNe
          ? `लेभल ${lvl.level} अफलाइन प्याक डाउनलोड भयो (${result.lessonCount} पाठ, ${result.audioClipCount} अडियो क्लिप${result.usedOfflineCache ? ' · अफलाइन क्यासबाट' : ''})।`
          : `Downloaded Level ${lvl.level} Offline Study Pack (${result.lessonCount} lessons, ${result.audioClipCount} audio clips${result.usedOfflineCache ? ' · from device cache' : ''}).`,
        'success'
      );
    } finally {
      setDownloadingLevel(null);
    }
  };

  const activePathway = BLUEPRINT_PATHWAYS.find((p) => p.id === selectedPathwayId);

  const visibleLevels = useMemo(() => {
    return BLUEPRINT_LEVELS.filter((lvl) => {
      if (activePathway && !activePathway.levels.includes(lvl.level)) {
        return false;
      }
      if (!query) return true;
      const inLevel =
        lvl.titleEn.toLowerCase().includes(query) ||
        lvl.titleNe.toLowerCase().includes(query) ||
        lvl.objectiveEn.toLowerCase().includes(query) ||
        `level ${lvl.level}`.includes(query);
      if (inLevel) return true;
      return lvl.modules.some((m) =>
        m.chapters.some(
          (ch) =>
            ch.id.includes(query) ||
            ch.titleEn.toLowerCase().includes(query) ||
            ch.titleNe.toLowerCase().includes(query) ||
            ch.subtopics.toLowerCase().includes(query)
        )
      );
    });
  }, [activePathway, query]);

  const cardSurface = isDark
    ? 'bg-[#0F2040] border-blue-300/[0.12] text-white'
    : 'bg-white border-[#D9E6F7] text-[#0A254E] shadow-[0_6px_22px_-12px_rgba(10,53,114,0.1)]';

  const currentModeObj = STUDY_MODES.find((m) => m.id === studyMode) || STUDY_MODES[1];
  const blueprintCompletedCount = orderedPublishedLessons.filter((l) => completedIds.includes(l.chapterId)).length;

  const activeModalOrderIdx = activeLessonModal
    ? orderedPublishedLessons.findIndex((l) => l.chapterId === activeLessonModal.lesson.chapterId)
    : -1;
  const activeModalPrev =
    activeModalOrderIdx > 0 ? orderedPublishedLessons[activeModalOrderIdx - 1] : null;
  const activeModalNext =
    activeModalOrderIdx >= 0 && activeModalOrderIdx < orderedPublishedLessons.length - 1
      ? orderedPublishedLessons[activeModalOrderIdx + 1]
      : null;

  return (
    <div className="space-y-5">
      {/* Header Summary */}
      <section className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${cardSurface}`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
              {isNe
                ? 'एआई र LLM व्यावसायिक एकेडेमी · क्रमिक सिकाइ पाठ्यक्रम'
                : 'AI & LLM Professional Academy · Sequential Learning Blueprint'}
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold font-display">
              {isNe ? 'लेभल ० देखि ८ सम्मको पूर्ण पाठ्यक्रम' : 'Complete Level 0 to Level 8 Curriculum'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {isNe
                ? `९ तह · ${TOTAL_BLUEPRINT_WEEKS} हप्ता · ${TOTAL_BLUEPRINT_CHAPTERS} अध्याय · क्रमशः पूरा गरी अर्को पाठ खोल्नुहोस् (${blueprintCompletedCount}/${orderedPublishedLessons.length} पूर्ण पाठ पूरा)`
                : `9 Levels · ${TOTAL_BLUEPRINT_WEEKS} Weeks · ${TOTAL_BLUEPRINT_CHAPTERS} Chapters · Sequential unlock (${blueprintCompletedCount}/${orderedPublishedLessons.length} full lessons completed)`}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <a
              href="https://studio.nepalai.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-[#EEF5FE] hover:bg-[#DCEBFF] dark:bg-white/[0.08] dark:hover:bg-white/[0.14] text-[#0A3572] dark:text-sky-200 text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <span>{isNe ? 'अभ्यास: studio.nepalai.tech' : 'Practice at Studio'}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            {/* Search box + Clear */}
            <div className="relative w-full lg:w-64 shrink-0">
              <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              <input
                type="text"
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
                placeholder={isNe ? 'अध्याय वा विषय खोज्नुहोस्...' : 'Search chapter, RAG, 4.11...'}
                className={`w-full rounded-xl border pl-9 pr-9 py-2 text-xs sm:text-sm focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0E63E5] ${
                  isDark
                    ? 'border-blue-300/15 bg-[#071225] text-white placeholder-slate-400'
                    : 'border-[#CFE1F9] bg-[#F4F9FF] text-[#0A254E] placeholder-slate-500'
                }`}
              />
              {localQuery.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setLocalQuery('');
                    onClearExternalSearch?.();
                  }}
                  aria-label={isNe ? 'खोज हटाउनुहोस्' : 'Clear search'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-[#0E63E5] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Friendly Sequential & Account Lock Notice Banner */}
        {lockedNotice && (
          <div className="rounded-xl border border-amber-400/50 bg-amber-50 dark:bg-amber-950/30 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-amber-900 dark:text-amber-200 font-medium">
              <Lock className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>
                {lockedNotice.reason === 'auth'
                  ? isNe
                    ? `लेभल ० अभिमुखीकरण सबैका लागि खुला छ। अध्याय ${lockedNotice.targetId} र लेभल १+ का सबै पाठ तथा प्रमाणपत्र खोल्न कृपया निःशुल्क साइन इन गर्नुहोस्।`
                    : `Level 0 orientation is open free to everyone. Sign in free to unlock Chapter ${lockedNotice.targetId} and save your Level 1+ progress to our database.`
                  : lockedNotice.requiredLesson
                    ? isNe
                      ? `अध्याय ${lockedNotice.targetId} खोल्नुअघि कृपया पहिले अध्याय ${lockedNotice.requiredLesson.chapterId} (${lockedNotice.requiredLesson.titleNe}) पूरा गर्नुहोस्।`
                      : `To keep learning logical step-by-step, please complete Chapter ${lockedNotice.requiredLesson.chapterId} (${lockedNotice.requiredLesson.titleEn}) before opening Chapter ${lockedNotice.targetId}.`
                    : isNe
                      ? 'अर्को पाठ खोल्नुअघि अघिल्लो अध्याय पूरा गर्नुहोस्।'
                      : 'Complete the preceding chapter first to unlock this lesson.'}
              </span>
            </div>
            {lockedNotice.reason === 'auth' && onRequestSignIn ? (
              <button
                type="button"
                onClick={onRequestSignIn}
                className="px-3.5 py-1.5 rounded-lg bg-[#0E63E5] hover:bg-[#1D75F5] text-white font-bold cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>{isNe ? 'निःशुल्क साइन इन गर्नुहोस्' : 'Sign In Free'}</span>
              </button>
            ) : (
              lockedNotice.requiredLesson && (
                <button
                  type="button"
                  onClick={() => handleAttemptOpenLesson(lockedNotice.requiredLesson!)}
                  className="px-3 py-1.5 rounded-lg bg-[#0E63E5] hover:bg-[#1D75F5] text-white font-bold cursor-pointer whitespace-nowrap"
                >
                  {isNe
                    ? `अध्याय ${lockedNotice.requiredLesson.chapterId} खोल्नुहोस्`
                    : `Open Chapter ${lockedNotice.requiredLesson.chapterId}`}
                </button>
              )
            )}
          </div>
        )}

        {/* Learning Pathways Filter */}
        <div className="space-y-2">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {isNe ? 'सिकाइ मार्ग (Learning Pathway) छान्नुहोस्' : 'Recommended Learning Pathways'}
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedPathwayId('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                selectedPathwayId === 'all'
                  ? 'bg-[#0E63E5] text-white'
                  : isDark
                    ? 'bg-white/[0.06] text-slate-200 hover:bg-white/10'
                    : 'bg-[#EEF5FE] text-[#0A3572] hover:bg-[#DCEBFF]'
              }`}
            >
              {isNe ? 'सबै ९ तह' : 'All Levels (0–8)'}
            </button>
            {BLUEPRINT_PATHWAYS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setSelectedPathwayId(p.id);
                  setExpandedLevels(p.levels.slice(0, 2));
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  selectedPathwayId === p.id
                    ? 'bg-[#0E63E5] text-white'
                    : isDark
                      ? 'bg-white/[0.06] text-slate-200 hover:bg-white/10'
                      : 'bg-[#EEF5FE] text-[#0A3572] hover:bg-[#DCEBFF]'
                }`}
              >
                {isNe ? p.titleNe : p.titleEn}
              </button>
            ))}
          </div>
          {activePathway && (
            <p className="text-xs text-[#0E63E5] dark:text-[#60A5FA] pt-0.5">
              {isNe ? 'क्रम:' : 'Sequence:'} <span className="font-mono">{activePathway.sequence}</span> ·{' '}
              {isNe ? activePathway.outcomeNe : activePathway.outcomeEn}
            </p>
          )}
        </div>

        {/* Study Pace & Expand/Collapse All */}
        <div className="pt-3 border-t border-[#E4EEF9] dark:border-blue-300/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isNe ? 'अध्ययन गति:' : 'Study Pace:'}</span>
            </span>
            {STUDY_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setStudyMode(m.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  studyMode === m.id
                    ? 'bg-[#0A3572] text-white dark:bg-blue-500 dark:text-white'
                    : isDark
                      ? 'text-slate-300 hover:bg-white/[0.06]'
                      : 'text-[#31517B] hover:bg-[#EEF5FE]'
                }`}
              >
                {isNe ? m.labelNe : m.labelEn}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="text-slate-600 dark:text-slate-300">
              <span className="font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
                {isNe ? currentModeObj.hoursNe : currentModeObj.hoursEn}
              </span>{' '}
              · {isNe ? currentModeObj.descNe : currentModeObj.descEn}
            </span>
            <button
              type="button"
              onClick={() => setShowFeeSchedule((p) => !p)}
              className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer whitespace-nowrap"
            >
              {showFeeSchedule
                ? isNe ? 'शुल्क तालिका लुकाउनुहोस्' : 'Hide Fee Schedule'
                : isNe ? 'निःशुल्क र भविष्यको शुल्क हेर्नुहोस्' : 'Launch Access & Fee Schedule'}
            </button>
            <button
              type="button"
              onClick={() =>
                setExpandedLevels((prev) =>
                  prev.length === visibleLevels.length
                    ? []
                    : visibleLevels.map((l) => l.level)
                )
              }
              className="font-semibold text-[#0E63E5] dark:text-[#60A5FA] hover:underline cursor-pointer whitespace-nowrap"
            >
              {expandedLevels.length === visibleLevels.length
                ? isNe ? 'सबै बन्द गर्नुहोस्' : 'Collapse All'
                : isNe ? 'सबै खोल्नुहोस्' : 'Expand All'}
            </button>
          </div>
        </div>

        {/* Clean Unboxed Access & Future Fonepay QR / Visa Fee Schedule */}
        {showFeeSchedule && (
          <div
            className={`animate-fadeIn rounded-xl border p-4 space-y-3 text-xs ${
              isDark
                ? 'border-emerald-400/20 bg-[#081730]'
                : 'border-[#CFE1F9] bg-[#F5FAFF]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-bold text-[#0A3572] dark:text-sky-200">
                {pricingConfig.accessMode === 'free_launch'
                  ? isNe
                    ? 'अहिले सुरुवाती पहुँच: लेभल ०–८ सबै पूर्ण निःशुल्क'
                    : 'Current Status: 100% Free Launch Access Across Levels 0–8'
                  : isNe
                    ? 'सस्तो सदस्यता शुल्क लागू (Fonepay QR / Visa Card)'
                    : 'Nominal Access Fee Schedule (Fonepay QR & Visa Card)'}
              </div>
              <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-600 dark:text-slate-300">
                {pricingConfig.supportedGateways.fonepayQr && (
                  <span className="inline-flex items-center gap-1">
                    <QrCode className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>{isNe ? 'Fonepay QR (नेपाल)' : 'Fonepay Dynamic QR (NPR)'}</span>
                  </span>
                )}
                {pricingConfig.supportedGateways.visaCard && (
                  <span className="inline-flex items-center gap-1">
                    <CreditCard className="h-3.5 w-3.5 text-[#0E63E5] dark:text-[#60A5FA]" aria-hidden="true" />
                    <span>{isNe ? 'Visa Card (अन्तर्राष्ट्रिय)' : 'Visa Card (USD)'}</span>
                  </span>
                )}
              </div>
            </div>

            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {isNe
                ? `${pricingConfig.launchNoticeNe}। लेभल ० अभिमुखीकरण सधैं सबैका लागि निःशुल्क रहनेछ।`
                : `${pricingConfig.launchNoticeEn}. Level 0 orientation remains permanently free for every learner.`}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-2">
              {BLUEPRINT_LEVELS.map((lvl) => {
                const feeNpr = pricingConfig.levelFeesNpr[String(lvl.level)] ?? 0;
                const feeUsd = pricingConfig.levelFeesUsd[String(lvl.level)] ?? 0;
                return (
                  <div
                    key={lvl.level}
                    className={`rounded-lg border px-3 py-2 flex items-center justify-between gap-2 ${
                      isDark ? 'border-blue-300/12 bg-[#0F2040]' : 'border-[#DCE8F8] bg-white'
                    }`}
                  >
                    <span className="font-mono font-bold text-[#0A3572] dark:text-sky-200 tabular-nums">
                      LVL {lvl.level}
                    </span>
                    <span className="text-right tabular-nums">
                      {lvl.level === 0 ? (
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                          {isNe ? 'सधैं निःशुल्क' : 'Free Always'}
                        </span>
                      ) : pricingConfig.accessMode === 'free_launch' ? (
                        <span>
                          <strong className="text-emerald-600 dark:text-emerald-400">
                            {isNe ? 'आज निःशुल्क' : 'Free Now'}
                          </strong>
                          <span className="block text-[10px] text-slate-400">
                            {isNe ? `पछि: रु ${feeNpr} / $${feeUsd}` : `Later: Rs. ${feeNpr} / $${feeUsd}`}
                          </span>
                        </span>
                      ) : (
                        <span className="font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
                          {isNe ? `रु ${feeNpr} / $${feeUsd}` : `Rs. ${feeNpr} · $${feeUsd}`}
                        </span>
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Expandable Level Cards */}
      <div className="space-y-3.5">
        {visibleLevels.map((lvl, lvlIdx) => {
          const isOpen = expandedLevels.includes(lvl.level) || Boolean(query);
          const chapterCount = lvl.modules.reduce((acc, m) => acc + m.chapters.length, 0);
          const levelPublishedLessons = orderedPublishedLessons.filter((l) => l.level === lvl.level);
          const levelCompletedCount = levelPublishedLessons.filter((l) =>
            completedIds.includes(l.chapterId)
          ).length;
          const levelProgressRatio =
            levelPublishedLessons.length > 0
              ? levelCompletedCount / levelPublishedLessons.length
              : 0;
          const allLevelLessonsDone =
            levelPublishedLessons.length > 0 &&
            levelCompletedCount === levelPublishedLessons.length;
          const levelExamResult = levelExamResults[lvl.level];
          const levelRequiresAuth = isGuest && lvl.level >= 1;

          return (
            <article
              key={lvl.id}
              style={{ '--stagger': lvlIdx } as React.CSSProperties}
              className={`course-card-stagger rounded-2xl border overflow-hidden ${cardSurface}`}
            >
              <button
                type="button"
                onClick={() => toggleLevel(lvl.level)}
                className="w-full p-5 flex items-start sm:items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#F7FAFF] dark:hover:bg-white/[0.025] transition-colors"
                aria-expanded={isOpen}
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="h-11 w-11 rounded-xl bg-[#0A3572] dark:bg-[#1D75F5] text-white flex flex-col items-center justify-center shrink-0 font-display">
                    <span className="text-[10px] leading-none opacity-80">LVL</span>
                    <span className="text-base font-extrabold leading-tight">{lvl.level}</span>
                  </div>
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
                        {isNe ? lvl.stageNe : lvl.stageEn}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{lvl.durationWeeks} {isNe ? 'हप्ता' : lvl.durationWeeks === 1 ? 'week' : 'weeks'}</span>
                      <span aria-hidden="true">·</span>
                      <span>{chapterCount} {isNe ? 'अध्याय' : 'chapters'}</span>
                      {levelPublishedLessons.length > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#0A3572] dark:text-sky-300">
                            {levelCompletedCount}/{levelPublishedLessons.length}{' '}
                            {isNe ? 'पूर्ण' : 'done'}
                          </span>
                        </>
                      )}
                      {levelExamResult?.passed && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                            {isNe
                              ? `प्रमाणित (${levelExamResult.scorePct}%)`
                              : `Certified (${levelExamResult.scorePct}%)`}
                          </span>
                        </>
                      )}
                      {levelRequiresAuth && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-amber-700 dark:text-amber-400 inline-flex items-center gap-1">
                            <Lock className="h-3 w-3" />
                            <span>{isNe ? 'साइन इन आवश्यक' : 'Sign-in Required'}</span>
                          </span>
                        </>
                      )}
                      {(() => {
                        const feeNpr = pricingConfig.levelFeesNpr[String(lvl.level)] ?? 0;
                        const feeUsd = pricingConfig.levelFeesUsd[String(lvl.level)] ?? 0;
                        return (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums text-emerald-700 dark:text-emerald-400 font-medium">
                              {lvl.level === 0
                                ? isNe ? 'सधैं निःशुल्क' : 'Free Always'
                                : pricingConfig.accessMode === 'free_launch'
                                  ? isNe
                                    ? `आज निःशुल्क (पछि: रु ${feeNpr} / $${feeUsd})`
                                    : `Free Today (Future: Rs. ${feeNpr} / $${feeUsd})`
                                  : isNe
                                    ? `रु ${feeNpr} (Fonepay) · $${feeUsd} (Visa)`
                                    : `Rs. ${feeNpr} Fonepay · $${feeUsd} Visa`}
                            </span>
                          </>
                        );
                      })()}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold font-display leading-snug">
                      {isNe ? lvl.titleNe : lvl.titleEn}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                      {isNe ? lvl.objectiveNe : lvl.objectiveEn}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Verbatim level title + objective shown on screen (no extra off-course words)
                      const script = isNe
                        ? `${lvl.titleNe}। ${lvl.objectiveNe}`
                        : `${lvl.titleEn}. ${lvl.objectiveEn}`;
                      void toggleNarration({
                        key: `bp-lvl-${lvl.level}`,
                        text: script,
                        language,
                      });
                    }}
                    className={`h-8 px-2.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                      narration.activeKey === `bp-lvl-${lvl.level}`
                        ? 'bg-[#0E63E5] text-white'
                        : isDark
                          ? 'bg-white/[0.06] text-blue-200 hover:bg-white/10'
                          : 'bg-[#EEF5FE] text-[#0E63E5] hover:bg-[#DFECFE]'
                    }`}
                    aria-label={isNe ? `लेभल ${lvl.level} सुन्नुहोस्` : `Listen to Level ${lvl.level}`}
                  >
                    {narration.activeKey === `bp-lvl-${lvl.level}` && narration.status === 'loading' ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : narration.activeKey === `bp-lvl-${lvl.level}` && (narration.status === 'playing' || narration.status === 'paused') ? (
                      <Square className="h-3 w-3 fill-current" aria-hidden="true" />
                    ) : (
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span className="hidden sm:inline">
                      {narration.activeKey === `bp-lvl-${lvl.level}` && narration.status === 'loading'
                        ? isNe ? 'लोड...' : 'Loading...'
                        : narration.activeKey === `bp-lvl-${lvl.level}` && narration.status === 'playing'
                          ? isNe ? 'रोक्नुहोस्' : 'Stop'
                          : isNe ? 'सुन्नुहोस्' : 'Listen'}
                    </span>
                  </button>
                  <span className="h-8 w-8 rounded-lg bg-[#EEF5FE] dark:bg-white/[0.06] flex items-center justify-center text-[#0A3572] dark:text-blue-200 shrink-0">
                    {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </span>
                </div>
              </button>

              {levelPublishedLessons.length > 0 && (
                <div className="h-1 w-full bg-[#E6EFFB] dark:bg-blue-950 overflow-hidden" aria-hidden="true">
                  <div
                    className={`h-full w-full diagram-step-progress ${
                      allLevelLessonsDone ? 'bg-emerald-500' : 'bg-[#0E63E5] dark:bg-[#60A5FA]'
                    }`}
                    style={{ transform: `scaleX(${levelProgressRatio})` }}
                  />
                </div>
              )}

              {isOpen && (
                <div className="animate-fadeIn px-5 pb-5 pt-1 border-t border-[#E6EFFB] dark:border-blue-300/10 space-y-4">
                  {levelRequiresAuth && onRequestSignIn && (
                    <div className="mt-3 rounded-xl border border-[#CFE1F9] dark:border-blue-400/25 bg-[#F1F7FE] dark:bg-[#081730] p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2 text-[#0A3572] dark:text-blue-100 font-medium">
                        <Lock className="h-4 w-4 text-[#0E63E5] shrink-0" />
                        <span>
                          {isNe
                            ? `लेभल ${lvl.level} का पाठ र परीक्षा खोल्न निःशुल्क साइन इन गर्नुहोस् — तपाईंको प्रगति हाम्रो डाटाबेसमा सुरक्षित हुनेछ।`
                            : `Level ${lvl.level} unlocks after signing in free — your progress and level certificates save to our database.`}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={onRequestSignIn}
                        className="px-3.5 py-1.5 rounded-lg bg-[#0E63E5] hover:bg-[#1D75F5] text-white font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                      >
                        <LogIn className="h-3.5 w-3.5" />
                        <span>{isNe ? 'निःशुल्क साइन इन' : 'Sign In Free'}</span>
                      </button>
                    </div>
                  )}

                  {/* Modules & Chapter Grid */}
                  {lvl.modules.map((mod) => (
                    <div key={mod.code} className="space-y-2.5 pt-3">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#0A3572] dark:text-blue-200">
                        <Layers className="h-3.5 w-3.5 text-[#0E63E5] dark:text-[#60A5FA]" aria-hidden="true" />
                        <span>
                          {mod.code} — {isNe ? mod.titleNe : mod.titleEn}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5">
                        {mod.chapters
                          .filter((ch) => {
                            if (!query) return true;
                            return (
                              ch.id.includes(query) ||
                              ch.titleEn.toLowerCase().includes(query) ||
                              ch.titleNe.toLowerCase().includes(query) ||
                              ch.subtopics.toLowerCase().includes(query)
                            );
                          })
                          .map((ch) => {
                            const fullLesson = lessonByChapterId[ch.id];
                            const lockInfo = fullLesson
                              ? getLockInfo(ch.id)
                              : { locked: levelRequiresAuth, reason: levelRequiresAuth ? ('auth' as const) : null, requiredPrev: null, orderIdx: 0 };
                            const isDone = fullLesson ? completedIds.includes(ch.id) : false;

                            return (
                              <div
                                key={ch.id}
                                className={`course-tile-motion rounded-xl border p-3.5 flex flex-col justify-between gap-2 ${
                                  lockInfo.locked
                                    ? isDark
                                      ? 'border-blue-300/10 bg-[#081226]/70 opacity-75'
                                      : 'border-[#E2ECFA] bg-slate-50/90 opacity-85'
                                    : isDone
                                      ? isDark
                                        ? 'border-emerald-500/35 bg-[#0A1D33]'
                                        : 'border-emerald-200 bg-emerald-50/35'
                                      : isDark
                                        ? 'border-blue-300/10 bg-[#0A1830] hover:border-blue-400/35'
                                        : 'border-[#E2ECFA] bg-[#F8FBFF] hover:border-[#9EC4F6] hover:bg-white'
                                }`}
                              >
                                <div className="space-y-1">
                                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                                    <span className="font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
                                      Ch {ch.id}
                                    </span>
                                    <div className="flex items-center gap-1.5 font-sans">
                                      {fullLesson && isDone && (
                                        <span className="text-emerald-600 dark:text-emerald-400 font-semibold inline-flex items-center gap-1">
                                          <CheckCircle2 className="h-3 w-3" />
                                          <span>{isNe ? 'पूरा' : 'Done'}</span>
                                        </span>
                                      )}
                                      {fullLesson && lockInfo.locked && (
                                        <span className="text-amber-700 dark:text-amber-400 font-semibold inline-flex items-center gap-1">
                                          <Lock className="h-3 w-3" />
                                          <span>
                                            {lockInfo.reason === 'auth'
                                              ? isNe ? 'साइन इन' : 'Sign In'
                                              : isNe ? 'लक' : 'Locked'}
                                          </span>
                                        </span>
                                      )}
                                      {fullLesson && !isDone && !lockInfo.locked && (
                                        <span className="text-[#0E63E5] dark:text-[#60A5FA] font-semibold">
                                          {isNe ? 'खुला पाठ' : 'Open'}
                                        </span>
                                      )}
                                      {ch.interactiveChapterId && (
                                        <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                                          {isNe ? 'ल्याब' : 'Lab'}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                  <div className="text-sm font-semibold leading-snug">
                                    {isNe
                                      ? fullLesson?.titleNe || ch.titleNe
                                      : fullLesson?.titleEn || ch.titleEn}
                                  </div>
                                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                                    {ch.subtopics}
                                  </p>
                                  {fullLesson && (
                                    <div className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-2 pt-0.5">
                                      <span>
                                        {fullLesson.estimatedMinutes} {isNe ? 'मिनेट' : 'min'}
                                      </span>
                                      <span aria-hidden="true">·</span>
                                      <span>
                                        {fullLesson.quiz?.length || 0} {isNe ? 'क्विज' : 'quiz Qs'}
                                      </span>
                                      <span aria-hidden="true">·</span>
                                      <span className="font-mono">v{fullLesson.version}</span>
                                    </div>
                                  )}
                                  {fullLesson && lockInfo.locked && (
                                    <p className="text-[10px] font-medium text-amber-700 dark:text-amber-400 pt-0.5">
                                      {lockInfo.reason === 'auth'
                                        ? isNe
                                          ? 'लेभल १+ खोल्न निःशुल्क साइन इन गर्नुहोस्।'
                                          : 'Sign in free after Level 0 to unlock.'
                                        : lockInfo.requiredPrev
                                          ? isNe
                                            ? `अध्याय ${lockInfo.requiredPrev.chapterId} पूरा गरेपछि खुल्छ।`
                                            : `Unlocks after completing Ch ${lockInfo.requiredPrev.chapterId}`
                                          : null}
                                    </p>
                                  )}
                                </div>

                                {(fullLesson || ch.interactiveChapterId) && (
                                  <div className="flex flex-wrap items-center gap-3 pt-1">
                                    {fullLesson && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleAttemptOpenLesson(fullLesson, ch.interactiveChapterId)
                                        }
                                        className={`inline-flex items-center gap-1 text-xs font-semibold hover:underline cursor-pointer ${
                                          lockInfo.locked
                                            ? 'text-slate-500 dark:text-slate-400'
                                            : 'text-[#0E63E5] dark:text-[#60A5FA]'
                                        }`}
                                      >
                                        {lockInfo.locked ? (
                                          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                                        ) : (
                                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                                        )}
                                        <span>
                                          {lockInfo.locked
                                            ? lockInfo.reason === 'auth'
                                              ? isNe ? 'साइन इन गरी खोल्नुहोस्' : 'Sign in to Unlock'
                                              : isNe ? `लक (Ch ${lockInfo.requiredPrev?.chapterId} पछि)` : `Complete Ch ${lockInfo.requiredPrev?.chapterId}`
                                            : isNe ? 'पाठ पढ्नुहोस्' : 'Read Lesson'}
                                        </span>
                                      </button>
                                    )}
                                    {ch.interactiveChapterId && (
                                      <button
                                        type="button"
                                        onClick={() => onOpenInteractiveChapter(ch.interactiveChapterId!)}
                                        className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                                      >
                                        <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                        <span>{isNe ? 'ल्याब खोल्नुहोस्' : 'Open Lab'}</span>
                                      </button>
                                    )}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                      </div>
                    </div>
                  ))}

                  {/* Practicals & Timed 70% Level Exam / Certificate Footer */}
                  <div
                    className={`rounded-xl border p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs ${
                      isDark
                        ? 'border-blue-300/12 bg-[#071225]'
                        : 'border-[#DCE8F8] bg-[#F1F7FE]'
                    }`}
                  >
                    <div className="lg:col-span-7 space-y-1.5">
                      <div className="font-bold text-[#0A3572] dark:text-blue-200 flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5 text-[#0E63E5] dark:text-[#60A5FA]" aria-hidden="true" />
                        <span>{isNe ? 'व्यावहारिक अभ्यास र प्रोजेक्ट' : 'Practical Work & Mini-Projects'}</span>
                      </div>
                      <ul className="space-y-1 text-slate-700 dark:text-slate-300 list-disc pl-4">
                        {(isNe ? lvl.practicalsNe : lvl.practicalsEn).map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                      <a
                        href="https://studio.nepalai.tech"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 pt-1 font-semibold text-[#0E63E5] dark:text-sky-300 hover:underline"
                      >
                        <span>
                          {isNe
                            ? 'प्रत्यक्ष अभ्यासका लागि studio.nepalai.tech जानुहोस्'
                            : 'Practice these exercises live on studio.nepalai.tech'}
                        </span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>

                    <div className="lg:col-span-5 flex flex-col justify-between gap-3">
                      <div className="space-y-1">
                        <div className="font-bold text-[#0A3572] dark:text-blue-200">
                          {isNe ? 'मूल्याङ्कन र प्रमाणपत्र (७०% उत्तीर्ण सीमा)' : 'Timed Level Exam & Certificate (70% Pass)'}
                        </div>
                        <p className="text-slate-600 dark:text-slate-300">
                          {isNe ? lvl.assessmentSummaryNe : lvl.assessmentSummaryEn}
                        </p>
                        <div className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-semibold pt-0.5">
                          <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{isNe ? lvl.credentialNe : lvl.credentialEn}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        {levelPublishedLessons.length > 0 ? (
                          levelRequiresAuth ? (
                            <button
                              type="button"
                              onClick={() => onRequestSignIn?.()}
                              className="px-3.5 py-2 rounded-lg bg-[#0E63E5] hover:bg-[#1D75F5] text-white font-bold inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>
                                {isNe
                                  ? `लेभल ${lvl.level} परीक्षा र पाठ खोल्न साइन इन`
                                  : `Sign In Free for Level ${lvl.level} Exam`}
                              </span>
                            </button>
                          ) : levelExamResult?.passed ? (
                            <button
                              type="button"
                              onClick={() =>
                                setActiveExamModal({
                                  levelInfo: lvl,
                                  lessons: levelPublishedLessons,
                                })
                              }
                              className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              <Award className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>
                                {isNe
                                  ? `लेभल ${lvl.level} प्रमाणपत्र हेर्नुहोस् (${levelExamResult.scorePct}%)`
                                  : `View Level ${lvl.level} Certificate (${levelExamResult.scorePct}%)`}
                              </span>
                            </button>
                          ) : allLevelLessonsDone ? (
                            <button
                              type="button"
                              onClick={() =>
                                setActiveExamModal({
                                  levelInfo: lvl,
                                  lessons: levelPublishedLessons,
                                })
                              }
                              className="px-3.5 py-2 rounded-lg bg-[#0E63E5] hover:bg-[#1D75F5] text-white font-bold inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>
                                {isNe
                                  ? `लेभल ${lvl.level} समयबद्ध परीक्षा दिनुहोस् (७०% उत्तीर्ण)`
                                  : `Take Level ${lvl.level} Exam (70% to Certify)`}
                              </span>
                            </button>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-400/40 bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-200 font-semibold">
                              <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>
                                {isNe
                                  ? `परीक्षा खोल्न लेभल ${lvl.level} का सबै ${levelPublishedLessons.length} पाठ पूरा गर्नुहोस् (${levelCompletedCount}/${levelPublishedLessons.length})`
                                  : `Complete all ${levelPublishedLessons.length} Level ${lvl.level} lessons (${levelCompletedCount}/${levelPublishedLessons.length}) to unlock Exam`}
                              </span>
                            </span>
                          )
                        ) : null}

                        <button
                          type="button"
                          onClick={() => handleDownloadStudyPack(lvl)}
                          disabled={downloadingLevel === lvl.level || levelPublishedLessons.length === 0}
                          className={`px-3 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors disabled:opacity-50 ${
                            isDark
                              ? 'border-blue-300/20 bg-white/[0.05] hover:bg-white/[0.1] text-sky-200'
                              : 'border-[#BFD8FA] bg-white hover:bg-[#E7F1FE] text-[#0A3572]'
                          }`}
                        >
                          {downloadingLevel === lvl.level ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                          ) : (
                            <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>
                            {downloadingLevel === lvl.level
                              ? isNe ? 'प्याक बन्दै...' : 'Packing...'
                              : (() => {
                                  const cov = studyPackCoverage[lvl.level];
                                  if (cov && cov.cachedAudioSegments > 0) {
                                    return isNe
                                      ? `अफलाइन प्याक (${cov.cachedAudioSegments} अडियो)`
                                      : `Offline Pack · ${cov.cachedAudioSegments} audio`;
                                  }
                                  return isNe ? 'अफलाइन अध्ययन प्याक डाउनलोड' : 'Download Offline Pack';
                                })()}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={onOpenExam}
                          className="inline-flex items-center gap-1 font-semibold text-[#0E63E5] dark:text-[#60A5FA] hover:underline cursor-pointer"
                        >
                          <span>{isNe ? 'प्रमाणपत्र प्रमाणिकरण केन्द्र' : 'Certificate Verifier'}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      {lvl.level >= 1 && (
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {pricingConfig.accessMode === 'free_launch'
                            ? isNe
                              ? `अहिले पूर्ण निःशुल्क · भविष्यमा सस्तो शुल्क: रु ${pricingConfig.levelFeesNpr[String(lvl.level)] ?? 199} (Fonepay QR) वा $${pricingConfig.levelFeesUsd[String(lvl.level)] ?? 2} (Visa Card)`
                              : `100% Free during launch · Future nominal fee: Rs. ${pricingConfig.levelFeesNpr[String(lvl.level)] ?? 199} (Fonepay QR) or $${pricingConfig.levelFeesUsd[String(lvl.level)] ?? 2} (Visa Card)`
                            : isNe
                              ? `सदस्यता शुल्क: रु ${pricingConfig.levelFeesNpr[String(lvl.level)] ?? 199} (Fonepay QR) / $${pricingConfig.levelFeesUsd[String(lvl.level)] ?? 2} (Visa Card)`
                              : `Nominal fee: Rs. ${pricingConfig.levelFeesNpr[String(lvl.level)] ?? 199} (Fonepay QR) or $${pricingConfig.levelFeesUsd[String(lvl.level)] ?? 2} (Visa Card)`}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </article>
          );
        })}

        {visibleLevels.length === 0 && (
          <div className={`rounded-2xl border p-8 text-center text-sm text-slate-500 dark:text-slate-400 ${cardSurface}`}>
            {isNe
              ? 'खोजिएको शब्दसँग मिल्ने अध्याय भेटिएन।'
              : 'No blueprint chapters match your search.'}
          </div>
        )}
      </div>

      {activeLessonModal && (
        <BlueprintLessonModal
          lesson={activeLessonModal.lesson}
          theme={theme}
          language={language}
          interactiveLabId={activeLessonModal.interactiveLabId}
          onOpenInteractiveLab={onOpenInteractiveChapter}
          isCompleted={completedIds.includes(activeLessonModal.lesson.chapterId)}
          onMarkComplete={handleMarkLessonComplete}
          previousLesson={activeModalPrev}
          nextLesson={activeModalNext}
          onOpenLesson={(next) => handleAttemptOpenLesson(next)}
          stepIndex={activeModalOrderIdx >= 0 ? activeModalOrderIdx : undefined}
          totalSteps={orderedPublishedLessons.length}
          onClose={handleCloseModal}
        />
      )}

      {activeExamModal && (
        <LevelExamModal
          levelInfo={activeExamModal.levelInfo}
          lessons={activeExamModal.lessons}
          theme={theme}
          language={language}
          isGuest={isGuest}
          learnerName={learnerName}
          existingResult={levelExamResults[activeExamModal.levelInfo.level]}
          onRequestSignIn={onRequestSignIn}
          onExamPassed={(res) => {
            setLevelExamResults((prev) => ({
              ...prev,
              [res.level]: res,
            }));
            onNotify?.(
              isNe
                ? `बधाई छ! लेभल ${res.level} परीक्षा ${res.scorePct}% का साथ उत्तीर्ण भयो।`
                : `Congratulations! Passed Level ${res.level} exam with ${res.scorePct}%.`,
              'success'
            );
          }}
          onClose={() => setActiveExamModal(null)}
        />
      )}
    </div>
  );
};
