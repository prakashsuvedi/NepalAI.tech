import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  Compass,
  Download,
  Plus,
  Printer,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
  Trash2,
} from 'lucide-react';
import { AppPage, Language, ThemeMode } from '../../types';
import {
  AssessmentPillar,
  DIAGNOSTIC_QUESTIONS,
  PILLAR_META,
} from '../../data/growthHubContent';
import {
  GrowthHubTab,
  LEARNER_GOALS,
  LearnerGoalId,
  LearnerGrowthState,
  RoadmapStep,
  getGoalDefinition,
} from '../../utils/learnerGrowthStore';

interface SkillsRoadmapTabProps {
  theme: ThemeMode;
  language: Language;
  state: LearnerGrowthState;
  onUpdateState: (updater: (prev: LearnerGrowthState) => LearnerGrowthState) => void;
  onNavigateAcademyChapter: (chapterId: string) => void;
  onNavigateHubTab: (tab: GrowthHubTab) => void;
  onNavigateDailyTab: (tab: string) => void;
  onNavigatePage: (page: AppPage) => void;
  onNavigatePath: (path: string) => void;
}

const DIAG_STORAGE_KEY = 'nepalai_diag_breakdown_v1';

interface SavedDiagBreakdown {
  totalCorrect: number;
  totalQuestions: number;
  pillars: Record<AssessmentPillar, { correct: number; total: number }>;
  completedAt: string;
}

function loadDiagBreakdown(): SavedDiagBreakdown | null {
  try {
    const raw = localStorage.getItem(DIAG_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedDiagBreakdown;
    if (typeof parsed?.totalCorrect !== 'number' || !parsed?.pillars) return null;
    return parsed;
  } catch {
    return null;
  }
}

function parseEffortMinutes(effort: string): number {
  const m = effort.match(/(\d+)\s*(h|hr|hour|m|min)/i);
  if (!m) return 25;
  const val = parseInt(m[1], 10);
  if (Number.isNaN(val)) return 25;
  return m[2].toLowerCase().startsWith('h') ? val * 60 : val;
}

const PILLAR_ORDER: AssessmentPillar[] = ['ai', 'safety', 'logic', 'comm'];

export const SkillsRoadmapTab: React.FC<SkillsRoadmapTabProps> = ({
  theme,
  language,
  state,
  onUpdateState,
  onNavigateAcademyChapter,
  onNavigateHubTab,
  onNavigateDailyTab,
  onNavigatePage,
  onNavigatePath,
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const [showQuiz, setShowQuiz] = useState(false);
  const [activePillarFilter, setActivePillarFilter] = useState<'all' | AssessmentPillar>('all');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [breakdown, setBreakdown] = useState<SavedDiagBreakdown | null>(() => loadDiagBreakdown());
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(4);

  const [newStepTitle, setNewStepTitle] = useState('');
  const [newStepEffort, setNewStepEffort] = useState('30 min');

  const activeGoal = getGoalDefinition(state.goalId);
  const completedCount = state.roadmapSteps.filter((s) => s.completed).length;
  const pct = state.roadmapSteps.length
    ? Math.round((completedCount / state.roadmapSteps.length) * 100)
    : 0;

  const remainingMinutes = useMemo(
    () =>
      state.roadmapSteps
        .filter((s) => !s.completed)
        .reduce((sum, s) => sum + parseEffortMinutes(s.effort), 0),
    [state.roadmapSteps]
  );

  const totalMinutes = useMemo(
    () => state.roadmapSteps.reduce((sum, s) => sum + parseEffortMinutes(s.effort), 0),
    [state.roadmapSteps]
  );

  const estimatedWeeks = useMemo(() => {
    if (remainingMinutes === 0) return 0;
    const weeklyMins = Math.max(60, hoursPerWeek * 60);
    return Math.max(1, Math.ceil(remainingMinutes / weeklyMins));
  }, [remainingMinutes, hoursPerWeek]);

  const visibleQuestions = useMemo(
    () =>
      activePillarFilter === 'all'
        ? DIAGNOSTIC_QUESTIONS
        : DIAGNOSTIC_QUESTIONS.filter((q) => q.pillar === activePillarFilter),
    [activePillarFilter]
  );

  const weakestPillar = useMemo((): AssessmentPillar | null => {
    if (!breakdown) return null;
    let lowest: AssessmentPillar = 'ai';
    let lowestRatio = 2;
    PILLAR_ORDER.forEach((p) => {
      const entry = breakdown.pillars[p];
      if (!entry || entry.total === 0) return;
      const ratio = entry.correct / entry.total;
      if (ratio < lowestRatio) {
        lowestRatio = ratio;
        lowest = p;
      }
    });
    return lowest;
  }, [breakdown]);

  const surface = isDark
    ? 'bg-[#0F2040] border-blue-300/[0.14] text-white'
    : 'bg-white border-[#D9E6F7] text-[#0A254E]';

  const subSurface = isDark
    ? 'bg-[#08152B] border-blue-300/[0.12] text-slate-100'
    : 'bg-[#F5F9FF] border-[#DCE7F6] text-[#0A254E]';

  const handleSelectGoal = (goalId: LearnerGoalId) => {
    const def = getGoalDefinition(goalId);
    onUpdateState((prev) => ({
      ...prev,
      goalId,
      roadmapSteps: def.defaultSteps.map((s) => ({ ...s, completed: false })),
    }));
  };

  const handleToggleStep = (stepId: string) => {
    onUpdateState((prev) => ({
      ...prev,
      roadmapSteps: prev.roadmapSteps.map((s) =>
        s.id === stepId ? { ...s, completed: !s.completed } : s
      ),
    }));
  };

  const handleAddCustomStep = (e: React.FormEvent) => {
    e.preventDefault();
    const text = newStepTitle.trim();
    if (!text) return;
    const customStep: RoadmapStep = {
      id: `custom-${Date.now()}`,
      titleEn: text,
      titleNe: text,
      reasonEn: 'Custom milestone added to your personal plan.',
      reasonNe: 'तपाईंको व्यक्तिगत योजनामा थपिएको लक्ष्य।',
      effort: newStepEffort.trim() || '30 min',
      targetType: 'hub',
      targetId: 'productivity',
      completed: false,
    };
    onUpdateState((prev) => ({
      ...prev,
      roadmapSteps: [...prev.roadmapSteps, customStep],
    }));
    setNewStepTitle('');
    setNewStepEffort('30 min');
  };

  const handleDeleteCustomStep = (stepId: string) => {
    onUpdateState((prev) => ({
      ...prev,
      roadmapSteps: prev.roadmapSteps.filter((s) => s.id !== stepId),
    }));
  };

  const handleOpenStep = (step: RoadmapStep) => {
    if (step.targetType === 'academy') {
      onNavigateAcademyChapter(step.targetId);
    } else if (step.targetType === 'hub') {
      onNavigateHubTab(step.targetId as GrowthHubTab);
    } else if (step.targetType === 'daily') {
      onNavigateDailyTab(step.targetId);
    } else if (step.targetType === 'free') {
      onNavigatePage('free');
    } else if (step.targetType === 'guides') {
      onNavigatePath(step.targetId);
    }
  };

  const handleSubmitQuiz = () => {
    const pillars: Record<AssessmentPillar, { correct: number; total: number }> = {
      ai: { correct: 0, total: 0 },
      safety: { correct: 0, total: 0 },
      logic: { correct: 0, total: 0 },
      comm: { correct: 0, total: 0 },
    };
    let totalCorrect = 0;
    DIAGNOSTIC_QUESTIONS.forEach((q) => {
      pillars[q.pillar].total += 1;
      const picked = answers[q.id];
      if (picked !== undefined && q.options[picked]?.correct) {
        totalCorrect += 1;
        pillars[q.pillar].correct += 1;
      }
    });

    const nextBreakdown: SavedDiagBreakdown = {
      totalCorrect,
      totalQuestions: DIAGNOSTIC_QUESTIONS.length,
      pillars,
      completedAt: new Date().toISOString(),
    };
    setBreakdown(nextBreakdown);
    setQuizSubmitted(true);
    setActivePillarFilter('all');

    try {
      localStorage.setItem(DIAG_STORAGE_KEY, JSON.stringify(nextBreakdown));
    } catch {
      // ignore storage errors
    }

    const normalizedFive = Math.round((totalCorrect / DIAGNOSTIC_QUESTIONS.length) * 5);
    onUpdateState((prev) => ({
      ...prev,
      assessmentScore: normalizedFive,
      assessmentCompletedAt: nextBreakdown.completedAt,
    }));
  };

  const getTierLabel = (correct: number, total: number) => {
    const ratio = total > 0 ? correct / total : 0;
    if (ratio >= 0.8) {
      return isNe
        ? { level: 'आत्मविश्वासी निर्माणकर्ता', note: 'राम्रो आधार छ। अब प्रोजेक्ट ल्याब, SQL र अटोमेसन अभ्यासमा अघि बढ्नुहोस्।' }
        : { level: 'Confident Builder', note: 'Strong foundations across pillars. Ready for end-to-end projects, SQL audits, and workflow automation.' };
    }
    if (ratio >= 0.5) {
      return isNe
        ? { level: 'बढ्दो तह', note: 'राम्रो सुरुवात! कमजोर देखिएको खण्ड (pillar) मा ३० मिनेट अभ्यास गर्नुहोस्।' }
        : { level: 'Growing Practitioner', note: 'Solid progress. Spend 30 focused minutes inside your lowest-scoring pillar below to close gaps quickly.' };
    }
    return isNe
      ? { level: 'शुरुवाती तह', note: 'बिल्कुल ठीक छ! पाठ ०१ र सुरक्षा ल्याबबाट सरल नेपालीमा सुरु गर्नुहोस्।' }
      : { level: 'Fresh Explorer', note: 'Great place to begin. Start gently with Lesson 01 and our defensive Safety Lab—every module is free.' };
  };

  const handleExportRoadmapMd = () => {
    const lines = [
      `# NepalAI Personal Learning Roadmap`,
      ``,
      `**Goal:** ${activeGoal.labelEn}`,
      `**Progress:** ${completedCount}/${state.roadmapSteps.length} (${pct}%)`,
      `**Weekly Pace:** ${hoursPerWeek} hrs/week (~${estimatedWeeks} week(s) remaining)`,
      breakdown
        ? `**Diagnostic Starting Estimate:** ${breakdown.totalCorrect}/${breakdown.totalQuestions} (self-check only, not a formal credential)`
        : `**Diagnostic Starting Estimate:** Not taken yet`,
      ``,
      `## Milestones`,
      ...state.roadmapSteps.map(
        (s, i) => `- [${s.completed ? 'x' : ' '}] ${i + 1}. **${s.titleEn}** (${s.effort}) — ${s.reasonEn}`
      ),
      ``,
      `Generated privately on your device by NepalAI Growth Hub.`,
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nepalai-roadmap-${state.goalId}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const answeredCount = Object.keys(answers).length;
  const activeTier = breakdown ? getTierLabel(breakdown.totalCorrect, breakdown.totalQuestions) : null;

  return (
    <div className="space-y-6">
      {/* 1. Goal Selector */}
      <section className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${surface}`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isNe ? 'चरण १ · आफ्नो मुख्य लक्ष्य छान्नुहोस्' : 'Step 1 · Choose Your Primary Learning Goal'}</span>
            </div>
            <h2 className="mt-1 text-xl font-extrabold font-display">
              {isNe ? 'तपाईं अहिले के सिक्न वा हासिल गर्न चाहनुहुन्छ?' : 'What would you like to learn or achieve next?'}
            </h2>
            <p className={`text-xs mt-1 max-w-2xl ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {isNe
                ? 'लक्ष्य छान्नासाथ तपाईंको रोडम्याप र सिफारिस चरणहरू स्वतः अपडेट हुन्छन्।'
                : 'Selecting a goal updates your personal roadmap instantly with linked lessons, labs, and projects.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowQuiz((v) => !v);
              setQuizSubmitted(false);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs font-semibold cursor-pointer transition-colors"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {showQuiz
                ? isNe ? 'सीप जाँच लुकाउनुहोस्' : 'Hide Diagnostic Check'
                : breakdown
                  ? isNe ? '१२-प्रश्न सीप जाँच पुनः दिनुहोस्' : 'Retake 12-Question Diagnostic'
                  : isNe ? '१२-प्रश्न ४-स्तम्भ सीप जाँच' : 'Start 12-Question Diagnostic'}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {LEARNER_GOALS.map((goal) => {
            const selected = state.goalId === goal.id;
            return (
              <button
                key={goal.id}
                type="button"
                onClick={() => handleSelectGoal(goal.id)}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col gap-1.5 ${
                  selected
                    ? isDark
                      ? 'bg-[#173262] border-[#60A5FA] text-white shadow-sm'
                      : 'bg-[#EEF5FF] border-[#0E63E5] text-[#0A3572] shadow-sm'
                    : isDark
                      ? 'bg-[#08152B] border-blue-300/[0.1] text-slate-200 hover:border-blue-300/30'
                      : 'bg-[#F8FBFF] border-[#DCE7F6] text-slate-800 hover:border-[#9EC0EE]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold font-display leading-snug">
                    {isNe ? goal.labelNe : goal.labelEn}
                  </span>
                  {selected && (
                    <CheckCircle2 className="h-4 w-4 text-[#0E63E5] dark:text-[#60A5FA] shrink-0" aria-hidden="true" />
                  )}
                </div>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {isNe ? goal.descNe : goal.descEn}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Saved 4-Pillar Diagnostic Breakdown Summary */}
      {breakdown && !showQuiz && (
        <section className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${surface}`}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA] tabular-nums">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {isNe
                    ? `पछिल्लो सीप जाँच अनुमान: ${breakdown.totalCorrect}/${breakdown.totalQuestions} · ${activeTier?.level}`
                    : `Latest Starting Estimate: ${breakdown.totalCorrect}/${breakdown.totalQuestions} · ${activeTier?.level}`}
                </span>
              </div>
              <p className={`text-xs max-w-2xl ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                {activeTier?.note}{' '}
                {isNe
                  ? '(यो औपचारिक प्रमाणपत्र होइन, निजी सिकाइ मार्गदर्शन मात्र हो।)'
                  : '(Starting estimate only — not a formal qualification or credential.)'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {weakestPillar && (
                <button
                  type="button"
                  onClick={() => onNavigateHubTab(PILLAR_META[weakestPillar].hubTab)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0A3572] hover:bg-[#0D4491] text-white text-xs font-semibold cursor-pointer"
                >
                  <span>
                    {isNe
                      ? `कमजोर खण्ड सुधार: ${PILLAR_META[weakestPillar].labelNe}`
                      : `Practise Weakest: ${PILLAR_META[weakestPillar].labelEn}`}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setShowQuiz(true);
                  setQuizSubmitted(false);
                }}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-[#CBD8EA] dark:border-white/15 text-xs font-semibold cursor-pointer hover:bg-slate-100 dark:hover:bg-white/10"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isNe ? 'पुनः जाँच' : 'Retake'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {PILLAR_ORDER.map((pillar) => {
              const stat = breakdown.pillars[pillar] || { correct: 0, total: 3 };
              const pPct = stat.total ? Math.round((stat.correct / stat.total) * 100) : 0;
              const isWeakest = weakestPillar === pillar && pPct < 100;
              return (
                <div key={pillar} className={`p-3.5 rounded-xl border space-y-2 ${subSurface}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold leading-snug">
                      {isNe ? PILLAR_META[pillar].labelNe : PILLAR_META[pillar].labelEn}
                    </span>
                    <span className="text-xs font-extrabold text-[#0E63E5] dark:text-[#60A5FA] tabular-nums">
                      {stat.correct}/{stat.total}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#DCE7F6] dark:bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        pPct >= 80
                          ? 'bg-emerald-500'
                          : pPct >= 50
                            ? 'bg-[#0E63E5] dark:bg-[#60A5FA]'
                            : 'bg-amber-500'
                      }`}
                      style={{ width: `${pPct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className={isWeakest ? 'text-amber-600 dark:text-amber-400 font-semibold' : 'text-slate-500 dark:text-slate-400'}>
                      {isWeakest ? (isNe ? 'प्राथमिकता खण्ड' : 'Focus priority') : `${pPct}%`}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigateHubTab(PILLAR_META[pillar].hubTab)}
                      className="font-semibold text-[#0E63E5] dark:text-[#60A5FA] hover:underline cursor-pointer"
                    >
                      {isNe ? 'ल्याब खोल्नुहोस्' : 'Open Lab'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. Full 12-Question 4-Pillar Diagnostic Check */}
      {showQuiz && (
        <section className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${surface}`}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold font-display">
                {isNe
                  ? '४-स्तम्भ द्विभाषिक सीप जाँच (१२ प्रश्न)'
                  : '4-Pillar Bilingual Skills Diagnostic (12 Questions)'}
              </h3>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                {isNe
                  ? 'इमान्दार सुरुवाती अनुमान मात्र — कुनै औपचारिक परीक्षा वा पास/फेल होइन।'
                  : 'Honest starting estimate saved privately on your device — never a formal credential.'}
              </p>
            </div>
            <span className="text-xs font-bold text-[#0E63E5] dark:text-[#60A5FA] tabular-nums">
              {answeredCount}/{DIAGNOSTIC_QUESTIONS.length} {isNe ? 'उत्तर दिइयो' : 'answered'}
            </span>
          </div>

          {/* Pillar filter chips */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActivePillarFilter('all')}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                activePillarFilter === 'all'
                  ? 'bg-[#0E63E5] border-[#0E63E5] text-white'
                  : isDark
                    ? 'bg-[#08152B] border-blue-300/15 text-slate-300'
                    : 'bg-[#F8FBFF] border-[#D5E2F3] text-slate-700'
              }`}
            >
              {isNe ? 'सबै (१२)' : 'All Pillars (12)'}
            </button>
            {PILLAR_ORDER.map((pillar) => (
              <button
                key={pillar}
                type="button"
                onClick={() => setActivePillarFilter(pillar)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                  activePillarFilter === pillar
                    ? 'bg-[#0E63E5] border-[#0E63E5] text-white'
                    : isDark
                      ? 'bg-[#08152B] border-blue-300/15 text-slate-300'
                      : 'bg-[#F8FBFF] border-[#D5E2F3] text-slate-700'
                }`}
              >
                {isNe ? PILLAR_META[pillar].labelNe : PILLAR_META[pillar].labelEn}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {visibleQuestions.map((q) => {
              const globalIdx = DIAGNOSTIC_QUESTIONS.findIndex((item) => item.id === q.id);
              const selectedOpt = answers[q.id];
              return (
                <div key={q.id} className={`p-4 rounded-xl border space-y-3 ${subSurface}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
                      {isNe ? PILLAR_META[q.pillar].labelNe : PILLAR_META[q.pillar].labelEn}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md font-semibold ${
                        q.level === 'Applied'
                          ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                          : 'bg-blue-500/10 text-[#0A3572] dark:text-blue-200'
                      }`}
                    >
                      {q.level}
                    </span>
                  </div>
                  <p className="text-sm font-semibold">
                    <span className="text-[#0E63E5] dark:text-[#60A5FA] mr-1.5 tabular-nums">
                      {globalIdx + 1}.
                    </span>
                    {isNe ? q.qNe : q.qEn}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    {q.options.map((opt, optIdx) => {
                      const picked = selectedOpt === optIdx;
                      const showRight = quizSubmitted && opt.correct;
                      const showWrong = quizSubmitted && picked && !opt.correct;
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={quizSubmitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                          className={`text-left px-3 py-2.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer disabled:cursor-default ${
                            showRight
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-200'
                              : showWrong
                                ? 'bg-rose-50 border-rose-400 text-rose-900 dark:bg-rose-500/15 dark:text-rose-200'
                                : picked
                                  ? 'bg-[#0E63E5] border-[#0E63E5] text-white'
                                  : isDark
                                    ? 'bg-[#0F2040] border-blue-300/15 text-slate-200 hover:border-blue-300/40'
                                    : 'bg-white border-[#D5E2F3] text-slate-800 hover:border-[#0E63E5]/50'
                          }`}
                        >
                          {isNe ? opt.labelNe : opt.labelEn}
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <p className={`text-xs leading-relaxed ${isDark ? 'text-blue-200' : 'text-[#2D4F7C]'}`}>
                      {isNe ? q.explainNe : q.explainEn}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#DCE7F6] dark:border-white/10">
            {quizSubmitted && breakdown ? (
              <div className="space-y-0.5">
                <div className="text-sm font-bold text-[#0E63E5] dark:text-[#60A5FA] tabular-nums">
                  {isNe
                    ? `नतिजा: ${breakdown.totalCorrect}/${breakdown.totalQuestions} — ${activeTier?.level}`
                    : `Result: ${breakdown.totalCorrect}/${breakdown.totalQuestions} — ${activeTier?.level}`}
                </div>
                <p className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {activeTier?.note}
                </p>
              </div>
            ) : (
              <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {isNe
                  ? 'सबै प्रश्न छानेर परिणाम र ४-स्तम्भ विश्लेषण हेर्नुहोस्।'
                  : 'Answer as many as you know, then view your 4-pillar breakdown and recommended next lab.'}
              </span>
            )}

            <div className="flex flex-wrap items-center gap-2">
              {quizSubmitted ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setAnswers({});
                      setQuizSubmitted(false);
                    }}
                    className="px-4 py-2 rounded-xl border border-[#CBD8EA] dark:border-white/15 text-xs font-semibold cursor-pointer hover:bg-slate-100 dark:hover:bg-white/10"
                  >
                    {isNe ? 'फेरि अभ्यास' : 'Try Again'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowQuiz(false)}
                    className="px-4 py-2 rounded-xl bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs font-semibold cursor-pointer"
                  >
                    {isNe ? 'सारांश हेर्नुहोस्' : 'View Pillar Summary'}
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmitQuiz}
                  className="px-5 py-2.5 rounded-xl bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs font-semibold cursor-pointer transition-colors"
                >
                  {isNe ? '४-स्तम्भ नतिजा हेर्नुहोस्' : 'Score My 4-Pillar Diagnostic'}
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 4. Personal Learning Roadmap + Weekly Study Pace Calculator */}
      <section className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${surface}`}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
              <Target className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isNe ? 'चरण २ · तपाईंको व्यक्तिगत रोडम्याप' : 'Step 2 · Your Personal Learning Roadmap'}</span>
            </div>
            <h2 className="text-xl font-extrabold font-display">
              {isNe ? activeGoal.labelNe : activeGoal.labelEn}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportRoadmapMd}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#CBD8EA] dark:border-white/15 text-xs font-semibold cursor-pointer hover:bg-slate-100 dark:hover:bg-white/10"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{isNe ? '.md डाउनलोड' : 'Export .md'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#CBD8EA] dark:border-white/15 text-xs font-semibold cursor-pointer hover:bg-slate-100 dark:hover:bg-white/10"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>{isNe ? 'प्रिन्ट' : 'Print'}</span>
            </button>
          </div>
        </div>

        {/* Pace Calculator & Overall Progress Strip */}
        <div className={`p-4 rounded-xl border grid grid-cols-1 md:grid-cols-12 gap-4 items-center ${subSurface}`}>
          <div className="md:col-span-5 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold tabular-nums">
              <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                {isNe ? 'प्रगति स्थिति' : 'Overall Completion'}
              </span>
              <span className="text-[#0E63E5] dark:text-[#60A5FA]">
                {completedCount}/{state.roadmapSteps.length} ({pct}%)
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#DCE7F6] dark:bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#0E63E5] dark:bg-[#60A5FA] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          <div className="md:col-span-4 space-y-1">
            <div className="flex items-center justify-between text-xs font-semibold">
              <label htmlFor="pace-slider" className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#0E63E5] dark:text-[#60A5FA]" />
                <span>{isNe ? 'साप्ताहिक अध्ययन समय' : 'Weekly Study Pace'}</span>
              </label>
              <span className="text-[#0E63E5] dark:text-[#60A5FA] tabular-nums">
                {hoursPerWeek} {isNe ? 'घण्टा/हप्ता' : 'hrs/wk'}
              </span>
            </div>
            <input
              id="pace-slider"
              type="range"
              min={1}
              max={15}
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(Number(e.target.value))}
              className="w-full accent-[#0E63E5] cursor-pointer"
            />
          </div>

          <div className="md:col-span-3 md:text-right space-y-0.5 tabular-nums">
            <div className="text-lg font-extrabold font-display text-[#0E63E5] dark:text-[#60A5FA]">
              {remainingMinutes === 0
                ? isNe ? 'सबै पूरा!' : 'Complete!'
                : `~${estimatedWeeks} ${isNe ? 'हप्ता' : estimatedWeeks === 1 ? 'week' : 'weeks'}`}
            </div>
            <div className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {isNe
                ? `बाँकी: ${remainingMinutes} मिनेट (कुल ${totalMinutes} मिनेट)`
                : `${remainingMinutes} min left of ${totalMinutes} min total`}
            </div>
          </div>
        </div>

        {/* Milestones */}
        <div className="space-y-2.5">
          {state.roadmapSteps.map((step, idx) => (
            <div
              key={step.id}
              className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${subSurface}`}
            >
              <div className="flex items-start gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => handleToggleStep(step.id)}
                  aria-label={step.completed ? 'Mark incomplete' : 'Mark complete'}
                  className="mt-0.5 shrink-0 cursor-pointer text-[#0E63E5] dark:text-[#60A5FA]"
                >
                  {step.completed ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <Circle className="h-5 w-5 opacity-60 hover:opacity-100" />
                  )}
                </button>
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className={`text-sm font-bold ${step.completed ? 'line-through opacity-65' : ''}`}>
                      {idx + 1}. {isNe ? step.titleNe : step.titleEn}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                      · {step.effort}
                    </span>
                  </div>
                  <p className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {isNe ? step.reasonNe : step.reasonEn}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 pl-8 sm:pl-0">
                <button
                  type="button"
                  onClick={() => handleOpenStep(step)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors"
                >
                  <span>{isNe ? 'खोल्नुहोस्' : 'Open'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                {step.id.startsWith('custom-') && (
                  <button
                    type="button"
                    onClick={() => handleDeleteCustomStep(step.id)}
                    aria-label="Remove custom step"
                    className="p-2 rounded-lg text-slate-400 hover:text-rose-500 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Add Custom Milestone */}
        <form onSubmit={handleAddCustomStep} className="pt-2 flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={newStepTitle}
            onChange={(e) => setNewStepTitle(e.target.value)}
            placeholder={
              isNe
                ? 'आफ्नै व्यक्तिगत लक्ष्य वा चरण थप्नुहोस्...'
                : 'Add your own custom learning milestone...'
            }
            className={`flex-1 px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-[#0E63E5]/40 ${
              isDark
                ? 'bg-[#08152B] border-blue-300/15 text-white placeholder:text-slate-400'
                : 'bg-white border-[#CBD8EA] text-slate-900 placeholder:text-slate-400'
            }`}
          />
          <select
            value={newStepEffort}
            onChange={(e) => setNewStepEffort(e.target.value)}
            aria-label="Estimated effort"
            className={`px-3 py-2.5 rounded-xl border text-xs ${
              isDark ? 'bg-[#08152B] border-blue-300/15 text-white' : 'bg-white border-[#CBD8EA] text-slate-900'
            }`}
          >
            <option value="15 min">15 min</option>
            <option value="30 min">30 min</option>
            <option value="45 min">45 min</option>
            <option value="1 hr">1 hr</option>
            <option value="2 hr">2 hr</option>
          </select>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0A3572] hover:bg-[#0D4491] text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isNe ? 'चरण थप्नुहोस्' : 'Add Milestone'}</span>
          </button>
        </form>
      </section>
    </div>
  );
};
