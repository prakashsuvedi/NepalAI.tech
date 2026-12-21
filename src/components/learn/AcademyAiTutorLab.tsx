import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  Loader2,
  MessageSquare,
  RotateCcw,
  Search,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { Language, ThemeMode } from '../../types';
import {
  AI_GLOSSARY_ITEMS,
  BLUEPRINT_SAMPLE_QUESTIONS,
  TEACHING_METHODOLOGY_STEPS,
} from '../../data/academyBlueprintCurriculum';
import { HamroAIAvatar } from '../HamroAIAvatar';
import { buildStudioUrl } from '../../utils/studioLink';
import {
  NarrationState,
  stopNarration,
  subscribeNarration,
  toggleNarration,
} from '../../utils/academyAudio';

interface AcademyAiTutorLabProps {
  theme: ThemeMode;
  language: Language;
  mode: 'tutor' | 'glossary';
  onOpenInteractiveChapter: (chapterId: string) => void;
}

export const AcademyAiTutorLab: React.FC<AcademyAiTutorLabProps> = ({
  theme,
  language,
  mode,
  onOpenInteractiveChapter,
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [narration, setNarration] = useState<NarrationState>({
    activeKey: null,
    status: 'idle',
    chunkIndex: 0,
    totalChunks: 0,
    currentTime: 0,
    duration: 0,
  });

  useEffect(() => {
    const unsub = subscribeNarration(setNarration);
    return () => {
      unsub();
      stopNarration();
    };
  }, []);

  useEffect(() => {
    stopNarration();
  }, [language, mode]);

  const cardSurface = isDark
    ? 'bg-[#0F2040] border-blue-300/[0.12] text-white'
    : 'bg-white border-[#D9E6F7] text-[#0A254E] shadow-[0_6px_22px_-12px_rgba(10,53,114,0.1)]';

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return AI_GLOSSARY_ITEMS;
    return AI_GLOSSARY_ITEMS.filter(
      (g) =>
        g.termEn.toLowerCase().includes(q) ||
        g.termNe.toLowerCase().includes(q) ||
        g.definitionEn.toLowerCase().includes(q) ||
        g.definitionNe.toLowerCase().includes(q) ||
        g.levelTag.toLowerCase().includes(q)
    );
  }, [glossaryQuery]);

  const correctCount = BLUEPRINT_SAMPLE_QUESTIONS.reduce(
    (sum, q) => sum + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const handleSpeak = (text: string, key: string) => {
    void toggleNarration({ key, text, language });
  };

  const speakingTerm = narration.activeKey;
  const isAudioLoading = (key: string) =>
    narration.activeKey === key && narration.status === 'loading';
  const isAudioPlaying = (key: string) =>
    narration.activeKey === key &&
    (narration.status === 'playing' || narration.status === 'paused');

  const quizPct = Math.round((correctCount / BLUEPRINT_SAMPLE_QUESTIONS.length) * 100);
  const quizGradeBand =
    quizPct >= 90
      ? { en: 'Distinction', ne: 'विशिष्ट श्रेणी (Distinction)', cls: 'text-emerald-600 dark:text-emerald-400' }
      : quizPct >= 80
        ? { en: 'Merit', ne: 'उत्कृष्ट (Merit)', cls: 'text-[#0E63E5] dark:text-[#60A5FA]' }
        : quizPct >= 70
          ? { en: 'Pass', ne: 'उत्तीर्ण (Pass)', cls: 'text-amber-600 dark:text-amber-400' }
          : { en: 'Needs Review', ne: 'पुनरावलोकन आवश्यक', cls: 'text-rose-600 dark:text-rose-400' };
  const allQuizAnswered =
    Object.keys(selectedAnswers).length === BLUEPRINT_SAMPLE_QUESTIONS.length;

  if (mode === 'glossary') {
    return (
      <div className="space-y-5">
        <section className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${cardSurface}`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
                {isNe ? 'द्विभाषिक शब्दावली' : 'BILINGUAL AI GLOSSARY'}
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold font-display mt-0.5">
                {isNe ? 'मुख्य एआई र LLM शब्दावली' : 'Core AI & LLM Vocabulary'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                {isNe
                  ? 'सरल नेपाली र अंग्रेजी व्याख्या सहित अडियो उच्चारण सुन्नुहोस्।'
                  : 'Plain-language English and Nepali definitions with audio pronunciation.'}
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              <input
                type="text"
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                placeholder={isNe ? 'शब्द खोज्नुहोस्...' : 'Filter terms...'}
                className={`w-full rounded-xl border pl-9 pr-3 py-2 text-xs sm:text-sm focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0E63E5] ${
                  isDark
                    ? 'border-blue-300/15 bg-[#071225] text-white placeholder-slate-400'
                    : 'border-[#CFE1F9] bg-[#F4F9FF] text-[#0A254E] placeholder-slate-500'
                }`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5 pt-2">
            {filteredGlossary.map((item) => (
              <article
                key={item.termEn}
                className={`rounded-xl border p-4 flex flex-col justify-between gap-2.5 ${
                  isDark
                    ? 'border-blue-300/12 bg-[#0A1830]'
                    : 'border-[#DCE8F8] bg-[#F8FBFF]'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-mono font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
                        {item.levelTag}
                      </div>
                      <h3 className="text-base font-bold leading-snug">
                        {isNe ? item.termNe : item.termEn}
                      </h3>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {isNe ? item.termEn : item.termNe}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleSpeak(
                          isNe
                            ? `${item.termNe}। ${item.definitionNe}`
                            : `${item.termEn}. ${item.definitionEn}`,
                          item.termEn
                        )
                      }
                      className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                        speakingTerm === item.termEn
                          ? 'bg-[#0E63E5] text-white'
                          : isDark
                            ? 'bg-white/[0.06] text-blue-200 hover:bg-white/10'
                            : 'bg-white border border-[#CFE1F9] text-[#0E63E5] hover:bg-[#EBF4FF]'
                      }`}
                      aria-label={isAudioPlaying(item.termEn) ? `Stop ${item.termEn}` : `Pronounce ${item.termEn}`}
                    >
                      {isAudioLoading(item.termEn) ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      ) : isAudioPlaying(item.termEn) ? (
                        <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      ) : (
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    {isNe ? item.definitionNe : item.definitionEn}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {filteredGlossary.length === 0 && (
            <div className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              {isNe
                ? 'खोजिएको शब्द शब्दकोशमा भेटिएन।'
                : 'No glossary terms match your search.'}
            </div>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* AI Tutor Hero */}
      <section
        className={`rounded-2xl border p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 ${
          isDark
            ? 'border-blue-300/15 bg-gradient-to-r from-[#0B2A59] to-[#0F3978] text-white'
            : 'border-[#CFE1F9] bg-gradient-to-r from-[#EBF4FF] to-[#F7FBFF] text-[#0A254E]'
        }`}
      >
        <div className="flex items-start gap-4">
          <HamroAIAvatar size="lg" className="ring-2 ring-[#0E63E5]/40 shrink-0" />
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-[#0E63E5] dark:text-blue-200">
              {isNe ? 'पाठ्यक्रममा आधारित एआई शिक्षक' : 'CURRICULUM-GROUNDED AI TUTOR'}
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold font-display">
              {isNe
                ? 'हाम्रोAI शिक्षकसँग चरणबद्ध अभ्यास गर्नुहोस्'
                : 'Learn Step-by-Step with HamroAI Tutor'}
            </h2>
            <p className="text-xs sm:text-sm max-w-2xl text-slate-600 dark:text-blue-100/85 leading-relaxed">
              {isNe
                ? 'प्रत्येक पाठ सरल व्याख्या, वास्तविक उदाहरण, प्राविधिक विवरण, व्यावहारिक प्रयोग र मूल्याङ्कन गरी ५ चरणमा सिकाइन्छ।'
                : 'Guided by the academy 5-step teaching methodology: simple intuition first, real-world analogy, technical rigor, hands-on experiment, and diagnostic quiz.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={buildStudioUrl({
              source: 'academy_tutor',
              tool: 'ai_tutor',
              title: isNe ? 'NepalAI शिक्षक' : 'NepalAI Tutor Session',
              lang: language,
              prompt: isNe
                ? 'मलाई सरल नेपालीमा Embeddings र RAG कसरी काम गर्छ उदाहरण सहित सिकाउनुहोस् र अन्त्यमा ३ वटा क्विज प्रश्न सोध्नुहोस्।'
                : 'Explain Embeddings and RAG step-by-step using a simple real-world analogy, then ask me 3 diagnostic quiz questions.',
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>{isNe ? 'AI Tutor खोल्नुहोस्' : 'Launch AI Tutor'}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => onOpenInteractiveChapter('ch-02-llm-tokens-context')}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap ${
              isDark
                ? 'border-white/25 bg-white/10 text-white hover:bg-white/15'
                : 'border-[#0E63E5]/25 bg-white text-[#0A3572] hover:bg-[#EEF5FE]'
            }`}
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>{isNe ? 'कक्षाकोठा खोल्नुहोस्' : 'Open Classroom'}</span>
          </button>
        </div>
      </section>

      {/* 5-Step Blueprint Teaching Methodology */}
      <section className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${cardSurface}`}>
        <div className="space-y-1">
          <h3 className="text-lg font-bold font-display">
            {isNe ? '५-चरणीय सिकाइ पद्धति (Blueprint Section 3)' : '5-Step Lesson Teaching Methodology'}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            {isNe
              ? 'शून्य अनुभवबाट प्राविधिक दक्षतासम्म पुग्न हरेक अध्यायले अपनाउने मानक ढाँचा।'
              : 'Every lesson follows this repeatable progression from plain intuition to verified competence.'}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {TEACHING_METHODOLOGY_STEPS.map((s) => (
            <div
              key={s.step}
              className={`rounded-xl border p-4 flex flex-col justify-between gap-2.5 ${
                isDark
                  ? 'border-blue-300/12 bg-[#0A1830]'
                  : 'border-[#DCE8F8] bg-[#F8FBFF]'
              }`}
            >
              <div className="space-y-1.5">
                <span className="h-7 w-7 rounded-lg bg-[#0E63E5] text-white text-xs font-bold font-mono inline-flex items-center justify-center">
                  {s.step}
                </span>
                <div className="text-sm font-bold leading-snug">
                  {isNe ? s.titleNe : s.titleEn}
                </div>
                <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                  {isNe ? s.approachNe : s.approachEn}
                </p>
              </div>
              <p className="text-[11px] pt-2 border-t border-[#E2ECFA] dark:border-blue-300/10 text-[#0E63E5] dark:text-[#60A5FA]">
                {isNe ? s.exampleNe : s.exampleEn}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive 8-Question Knowledge Check (From PDF Pages 40–41) */}
      <section className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${cardSurface}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E4EEF9] dark:border-blue-300/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
              <HelpCircle className="h-4 w-4" aria-hidden="true" />
              <span>{isNe ? 'त्वरित अभ्यास क्विज' : 'BLUEPRINT DIAGNOSTIC QUIZ'}</span>
            </div>
            <h3 className="text-lg font-bold font-display mt-0.5">
              {isNe
                ? '८ आधिकारिक नमुना ज्ञान-परीक्षण प्रश्नहरू'
                : '8 Official Knowledge-Check Questions'}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {quizSubmitted && (
              <span className={`text-xs sm:text-sm font-bold font-mono ${quizGradeBand.cls}`}>
                {correctCount}/{BLUEPRINT_SAMPLE_QUESTIONS.length} ({quizPct}%) ·{' '}
                <span className="font-sans">{isNe ? quizGradeBand.ne : quizGradeBand.en}</span>
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                setSelectedAnswers({});
                setQuizSubmitted(false);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                isDark
                  ? 'border-blue-300/20 text-slate-200 hover:bg-white/[0.06]'
                  : 'border-[#CFE1F9] text-[#0A3572] hover:bg-[#EEF5FE]'
              }`}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isNe ? 'पुनः प्रयास' : 'Reset'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BLUEPRINT_SAMPLE_QUESTIONS.map((q, qIdx) => {
            const chosen = selectedAnswers[q.id];
            const isCorrect = chosen === q.correctIndex;
            const opts = isNe ? q.optionsNe : q.optionsEn;

            return (
              <article
                key={q.id}
                className={`rounded-xl border p-4 space-y-3 ${
                  isDark
                    ? 'border-blue-300/12 bg-[#0A1830]'
                    : 'border-[#DCE8F8] bg-[#F8FBFF]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1 min-w-0">
                    <div className="text-[11px] font-mono text-[#0E63E5] dark:text-[#60A5FA] font-semibold">
                      Q{qIdx + 1} · {q.topicTag}
                    </div>
                    <div className="text-sm font-bold leading-snug">
                      {isNe ? q.questionNe : q.questionEn}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const qText = isNe
                        ? `प्रश्न ${qIdx + 1}। ${q.questionNe}। विकल्पहरू: ${opts.map((o, i) => `${String.fromCharCode(65 + i)}: ${o}`).join('। ')}${quizSubmitted ? `। व्याख्या: ${q.explanationNe}` : ''}`
                        : `Question ${qIdx + 1}. ${q.questionEn}. Options: ${opts.map((o, i) => `${String.fromCharCode(65 + i)}: ${o}`).join('. ')}${quizSubmitted ? `. Explanation: ${q.explanationEn}` : ''}`;
                      handleSpeak(qText, `quiz-${q.id}`);
                    }}
                    className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                      narration.activeKey === `quiz-${q.id}`
                        ? 'bg-[#0E63E5] text-white'
                        : isDark
                          ? 'bg-white/[0.06] text-blue-200 hover:bg-white/10'
                          : 'bg-white border border-[#CFE1F9] text-[#0E63E5] hover:bg-[#EBF4FF]'
                    }`}
                    aria-label={isNe ? 'प्रश्न सुन्नुहोस्' : 'Listen to question'}
                  >
                    {isAudioLoading(`quiz-${q.id}`) ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : isAudioPlaying(`quiz-${q.id}`) ? (
                      <Square className="h-3 w-3 fill-current" aria-hidden="true" />
                    ) : (
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div className="space-y-1.5">
                  {opts.map((opt, idx) => {
                    const selected = chosen === idx;
                    let stateClass = isDark
                      ? 'border-blue-300/12 bg-[#0F2040] hover:border-blue-400/40'
                      : 'border-[#DCE8F8] bg-white hover:border-[#0E63E5]/45';
                    if (quizSubmitted) {
                      if (idx === q.correctIndex) {
                        stateClass =
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
                      } else if (selected && !isCorrect) {
                        stateClass =
                          'border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                      }
                    } else if (selected) {
                      stateClass =
                        'border-[#0E63E5] bg-[#EBF4FF] dark:bg-blue-500/20 text-[#0A3572] dark:text-white';
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={quizSubmitted}
                        onClick={() =>
                          setSelectedAnswers((prev) => ({ ...prev, [q.id]: idx }))
                        }
                        className={`w-full text-left px-3 py-2 rounded-lg border text-xs font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer disabled:cursor-default ${stateClass}`}
                      >
                        <span>
                          <strong className="font-mono mr-1.5">
                            {String.fromCharCode(65 + idx)}.
                          </strong>
                          {opt}
                        </span>
                        {quizSubmitted && idx === q.correctIndex && (
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" aria-hidden="true" />
                        )}
                        {quizSubmitted && selected && !isCorrect && (
                          <XCircle className="h-4 w-4 text-rose-500 shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {quizSubmitted && (
                  <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300 pt-1">
                    <strong>{isNe ? 'व्याख्या:' : 'Explanation:'}</strong>{' '}
                    {isNe ? q.explanationNe : q.explanationEn}
                  </p>
                )}
              </article>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {Object.keys(selectedAnswers).length} / {BLUEPRINT_SAMPLE_QUESTIONS.length}{' '}
            {isNe ? 'प्रश्न उत्तरित' : 'questions answered'}
            {!allQuizAnswered && !quizSubmitted && (
              <span className="ml-2 text-[#0E63E5] dark:text-[#60A5FA] font-medium">
                {isNe
                  ? '· नतिजा हेर्न सबै ८ प्रश्नको उत्तर छान्नुहोस्'
                  : '· Answer all 8 to unlock official grade band'}
              </span>
            )}
          </span>
          <button
            type="button"
            onClick={() => setQuizSubmitted(true)}
            disabled={!allQuizAnswered || quizSubmitted}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0E63E5] hover:bg-[#0B52C0] disabled:opacity-50 text-white text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
          >
            <span>
              {quizSubmitted
                ? isNe ? 'नतिजा देखाइएको छ' : 'Graded'
                : isNe ? 'नतिजा जाँच्नुहोस्' : 'Check Answers'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
