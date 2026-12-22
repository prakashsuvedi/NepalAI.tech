import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  Layers,
  Loader2,
  Lock,
  PlayCircle,
  Search,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { Language, ThemeMode } from '../../types';
import {
  BLUEPRINT_LEVELS,
  BLUEPRINT_PATHWAYS,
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
  CurriculumLessonRecord,
  EXPANDED_LEVEL_0_4_LESSONS,
} from '../../data/expandedBlueprintLessons';
import { safeFetchJson } from '../../utils/apiClient';
import { BlueprintLessonModal } from './BlueprintLessonModal';

const BLUEPRINT_DONE_STORAGE_KEY = 'nepalai_blueprint_completed_chapters';

interface AcademyBlueprintExplorerProps {
  theme: ThemeMode;
  language: Language;
  externalSearch?: string;
  onClearExternalSearch?: () => void;
  onOpenInteractiveChapter: (chapterId: string) => void;
  onOpenExam: () => void;
  initialBlueprintChapterId?: string;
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
  const [lockedNotice, setLockedNotice] = useState<{
    targetId: string;
    requiredLesson: CurriculumLessonRecord;
  } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(BLUEPRINT_DONE_STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // ignore storage errors
    }
  }, [completedIds]);

  useEffect(() => {
    let active = true;
    const fetchLessons = async () => {
      const res = await safeFetchJson<{ success?: boolean; lessons?: CurriculumLessonRecord[] }>(
        '/api/academy/curriculum'
      );
      if (active && res.ok && Array.isArray(res.data?.lessons)) {
        setAuthoredLessons(res.data.lessons);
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

  // Strict sequential unlock helper: applies to EVERY user (guest & signed-in)
  const getLockInfo = (chapterId: string): { locked: boolean; requiredPrev: CurriculumLessonRecord | null; orderIdx: number } => {
    const idx = orderedPublishedLessons.findIndex((l) => l.chapterId === chapterId);
    if (idx <= 0) {
      return { locked: false, requiredPrev: null, orderIdx: Math.max(0, idx) };
    }
    const prev = orderedPublishedLessons[idx - 1];
    const unlocked = completedIds.includes(prev.chapterId);
    return { locked: !unlocked, requiredPrev: prev, orderIdx: idx };
  };

  // Support deep link /learn?section=courses&blueprintChapter=0.1
  useEffect(() => {
    if (!initialBlueprintChapterId || orderedPublishedLessons.length === 0) return;
    const target = lessonByChapterId[initialBlueprintChapterId];
    if (!target) return;
    const { locked, requiredPrev } = getLockInfo(target.chapterId);
    if (locked && requiredPrev) {
      setLockedNotice({ targetId: target.chapterId, requiredLesson: requiredPrev });
      setExpandedLevels((prev) => Array.from(new Set([...prev, requiredPrev.level])));
      return;
    }
    setActiveLessonModal({ lesson: target });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialBlueprintChapterId, orderedPublishedLessons.length]);

  const handleAttemptOpenLesson = (lesson: CurriculumLessonRecord, interactiveLabId?: string) => {
    const { locked, requiredPrev } = getLockInfo(lesson.chapterId);
    if (locked && requiredPrev) {
      setLockedNotice({ targetId: lesson.chapterId, requiredLesson: requiredPrev });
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
        ? isNe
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

        {/* Friendly Sequential Lock Notice Banner */}
        {lockedNotice && (
          <div className="rounded-xl border border-amber-400/50 bg-amber-50 dark:bg-amber-950/30 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-amber-900 dark:text-amber-200 font-medium">
              <Lock className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>
                {isNe
                  ? `अध्याय ${lockedNotice.targetId} खोल्नुअघि कृपया पहिले अध्याय ${lockedNotice.requiredLesson.chapterId} (${lockedNotice.requiredLesson.titleNe}) पूरा गर्नुहोस्।`
                  : `To keep learning logical step-by-step, please complete Chapter ${lockedNotice.requiredLesson.chapterId} (${lockedNotice.requiredLesson.titleEn}) before opening Chapter ${lockedNotice.targetId}.`}
              </span>
            </div>
            <button
              type="button"
              onClick={() => handleAttemptOpenLesson(lockedNotice.requiredLesson)}
              className="px-3 py-1.5 rounded-lg bg-[#0E63E5] hover:bg-[#1D75F5] text-white font-bold cursor-pointer whitespace-nowrap"
            >
              {isNe
                ? `अध्याय ${lockedNotice.requiredLesson.chapterId} खोल्नुहोस्`
                : `Open Chapter ${lockedNotice.requiredLesson.chapterId}`}
            </button>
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
      </section>

      {/* Expandable Level Cards */}
      <div className="space-y-3.5">
        {visibleLevels.map((lvl) => {
          const isOpen = expandedLevels.includes(lvl.level) || Boolean(query);
          const chapterCount = lvl.modules.reduce((acc, m) => acc + m.chapters.length, 0);

          return (
            <article key={lvl.id} className={`rounded-2xl border overflow-hidden ${cardSurface}`}>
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

              {isOpen && (
                <div className="px-5 pb-5 pt-1 border-t border-[#E6EFFB] dark:border-blue-300/10 space-y-4">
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
                            const lockInfo = fullLesson ? getLockInfo(ch.id) : { locked: false, requiredPrev: null, orderIdx: 0 };
                            const isDone = fullLesson ? completedIds.includes(ch.id) : false;

                            return (
                              <div
                                key={ch.id}
                                className={`rounded-xl border p-3.5 flex flex-col justify-between gap-2 transition-colors ${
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
                                          <span>{isNe ? 'लक' : 'Locked'}</span>
                                        </span>
                                      )}
                                      {fullLesson && !isDone && !lockInfo.locked && (
                                        <span className="text-[#0E63E5] dark:text-[#60A5FA] font-semibold">
                                          {isNe ? 'पूर्ण पाठ' : 'Open'}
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
                                  {fullLesson && lockInfo.locked && lockInfo.requiredPrev && (
                                    <p className="text-[10px] font-medium text-amber-700 dark:text-amber-400 pt-0.5">
                                      {isNe
                                        ? `अध्याय ${lockInfo.requiredPrev.chapterId} पूरा गरेपछि खुल्छ।`
                                        : `Unlocks after completing Ch ${lockInfo.requiredPrev.chapterId}`}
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
                                            ? isNe ? `लक (Ch ${lockInfo.requiredPrev?.chapterId} पछि)` : `Complete Ch ${lockInfo.requiredPrev?.chapterId}`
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

                  {/* Practicals & Assessment Footer */}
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

                    <div className="lg:col-span-5 flex flex-col justify-between gap-2.5">
                      <div className="space-y-1">
                        <div className="font-bold text-[#0A3572] dark:text-blue-200">
                          {isNe ? 'मूल्याङ्कन र प्रमाणपत्र' : 'Assessment & Credential'}
                        </div>
                        <p className="text-slate-600 dark:text-slate-300">
                          {isNe ? lvl.assessmentSummaryNe : lvl.assessmentSummaryEn}
                        </p>
                        <div className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-semibold pt-0.5">
                          <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{isNe ? lvl.credentialNe : lvl.credentialEn}</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={onOpenExam}
                        className="self-start inline-flex items-center gap-1.5 font-semibold text-[#0E63E5] dark:text-[#60A5FA] hover:underline cursor-pointer"
                      >
                        <span>{isNe ? 'परीक्षा र प्रमाणपत्र हेर्नुहोस्' : 'View Exams & Certificates'}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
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
    </div>
  );
};
