import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Clock,
  Layers,
  Loader2,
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

interface AcademyBlueprintExplorerProps {
  theme: ThemeMode;
  language: Language;
  externalSearch?: string;
  onClearExternalSearch?: () => void;
  onOpenInteractiveChapter: (chapterId: string) => void;
  onOpenExam: () => void;
}

export const AcademyBlueprintExplorer: React.FC<AcademyBlueprintExplorerProps> = ({
  theme,
  language,
  externalSearch = '',
  onClearExternalSearch,
  onOpenInteractiveChapter,
  onOpenExam,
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
  });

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

  return (
    <div className="space-y-5">
      {/* Header Summary */}
      <section className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${cardSurface}`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
              {isNe
                ? 'एआई र LLM व्यावसायिक एकेडेमी · पूर्ण पाठ्यक्रम ब्लुप्रिन्ट'
                : 'AI & LLM Professional Academy · Master Curriculum Blueprint'}
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold font-display">
              {isNe ? 'लेभल ० देखि ८ सम्मको पूर्ण पाठ्यक्रम' : 'Complete Level 0 to Level 8 Curriculum'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {isNe
                ? `९ तह · ${TOTAL_BLUEPRINT_WEEKS} हप्ता · ${TOTAL_BLUEPRINT_CHAPTERS} अध्याय · ८ प्रोजेक्ट · ९ प्रमाणपत्र`
                : `9 Levels · ${TOTAL_BLUEPRINT_WEEKS} Weeks · ${TOTAL_BLUEPRINT_CHAPTERS} Chapters · 8 Projects · 9 Certificates`}
            </p>
          </div>

          {/* Search box + Clear */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              type="text"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder={isNe ? 'अध्याय वा विषय खोज्नुहोस् (उदा: RAG, 4.11)...' : 'Search chapter, RAG, Python, 4.11...'}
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
                      const chapterNames = lvl.modules
                        .flatMap((m) => m.chapters)
                        .map((c) => `${c.id} ${isNe ? c.titleNe : c.titleEn}`)
                        .slice(0, 12)
                        .join(isNe ? '। ' : '. ');
                      const script = isNe
                        ? `लेभल ${lvl.level}। ${lvl.titleNe}। उद्देश्य: ${lvl.objectiveNe}। अवधि: ${lvl.durationWeeks} हप्ता। मुख्य अध्यायहरू: ${chapterNames}`
                        : `Level ${lvl.level}. ${lvl.titleEn}. Objective: ${lvl.objectiveEn}. Duration: ${lvl.durationWeeks} weeks. Key chapters: ${chapterNames}`;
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
                          .map((ch) => (
                            <div
                              key={ch.id}
                              className={`rounded-xl border p-3.5 flex flex-col justify-between gap-2 transition-colors ${
                                isDark
                                  ? 'border-blue-300/10 bg-[#0A1830] hover:border-blue-400/35'
                                  : 'border-[#E2ECFA] bg-[#F8FBFF] hover:border-[#9EC4F6] hover:bg-white'
                              }`}
                            >
                              <div className="space-y-1">
                                <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                                  <span className="font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
                                    Ch {ch.id}
                                  </span>
                                  {ch.interactiveChapterId && (
                                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                                      {isNe ? 'अन्तर्क्रियात्मक' : 'Interactive Lab'}
                                    </span>
                                  )}
                                </div>
                                <div className="text-sm font-semibold leading-snug">
                                  {isNe ? ch.titleNe : ch.titleEn}
                                </div>
                                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                                  {ch.subtopics}
                                </p>
                              </div>

                              {ch.interactiveChapterId && (
                                <button
                                  type="button"
                                  onClick={() => onOpenInteractiveChapter(ch.interactiveChapterId!)}
                                  className="self-start inline-flex items-center gap-1 text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA] hover:underline cursor-pointer pt-1"
                                >
                                  <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>{isNe ? 'कक्षा खोल्नुहोस्' : 'Open Lesson'}</span>
                                </button>
                              )}
                            </div>
                          ))}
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
    </div>
  );
};
