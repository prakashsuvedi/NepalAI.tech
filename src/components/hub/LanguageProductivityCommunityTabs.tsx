import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  Download,
  Globe2,
  MessageSquare,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
  Timer,
  Trash2,
  Users,
} from 'lucide-react';
import { AppPage, Language, ThemeMode } from '../../types';
import {
  CHEAT_SHEETS,
  COMMUNITY_QA_FULL,
  EMAIL_TEMPLATES_FULL,
  FLASHCARDS_FULL,
  FlashcardDeck,
} from '../../data/growthHubContent';
import { transliterateRomanToDevanagari } from '../../utils/nepaliTextConverter';
import { LearnerGrowthState } from '../../utils/learnerGrowthStore';

// ============================================================================
// 1. LANGUAGE & COMMUNICATION LAB (24 Cards, 3 Decks, Flip + Quiz, Templates)
// ============================================================================

const DECK_LABELS: Record<FlashcardDeck, { en: string; ne: string }> = {
  tech: { en: 'Tech & AI (8)', ne: 'प्रविधि र AI (८)' },
  workplace: { en: 'Workplace (8)', ne: 'कार्यस्थल (८)' },
  'formal-ne': { en: 'Formal Nepali (8)', ne: 'औपचारिक नेपाली (८)' },
};

const QUICK_ROMAN_PHRASES = [
  'namaste, tapailai kasto chha?',
  'dhanyabad tapai ko sahayog ko lagi',
  'kripaya yo karyalaya ma pathaunu hola',
  'ma aaja naya skill sikdai chhu',
];

export const LanguageLabTab: React.FC<{
  theme: ThemeMode;
  language: Language;
  state: LearnerGrowthState;
  onUpdateState: (updater: (prev: LearnerGrowthState) => LearnerGrowthState) => void;
}> = ({ theme, language, state, onUpdateState }) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const [deck, setDeck] = useState<FlashcardDeck>('tech');
  const [mode, setMode] = useState<'cards' | 'quiz'>('cards');
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [romanText, setRomanText] = useState('namaste nepalai, ma naya kura sikdai chhu');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizPicked, setQuizPicked] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState(0);

  const deckCards = useMemo(() => FLASHCARDS_FULL.filter((c) => c.deck === deck), [deck]);
  const currentCard = deckCards[quizIdx % deckCards.length];

  const quizOptions = useMemo(() => {
    if (!currentCard) return [];
    const others = deckCards.filter((c) => c.id !== currentCard.id);
    const seed = quizIdx;
    const pickedOthers = [
      others[seed % others.length],
      others[(seed + 2) % others.length],
      others[(seed + 4) % others.length],
    ].filter(Boolean);
    const combined = [currentCard, ...pickedOthers];
    return combined.sort((a, b) => a.id.localeCompare(b.id));
  }, [currentCard, deckCards, quizIdx]);

  const deckMasteredCount = deckCards.filter((c) => state.masteredFlashcards.includes(c.id)).length;
  const totalMasteredCount = FLASHCARDS_FULL.filter((c) => state.masteredFlashcards.includes(c.id)).length;

  const surface = isDark
    ? 'bg-[#0F2040] border-blue-300/[0.14] text-white'
    : 'bg-white border-[#D9E6F7] text-[#0A254E]';
  const subSurface = isDark
    ? 'bg-[#08152B] border-blue-300/[0.12]'
    : 'bg-[#F5F9FF] border-[#DCE7F6]';

  const toggleMastered = (id: string) => {
    onUpdateState((prev) => ({
      ...prev,
      masteredFlashcards: prev.masteredFlashcards.includes(id)
        ? prev.masteredFlashcards.filter((x) => x !== id)
        : [...prev.masteredFlashcards, id],
    }));
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handlePickQuiz = (optId: string) => {
    if (quizPicked) return;
    setQuizPicked(optId);
    if (optId === currentCard.id) {
      setQuizScore((s) => s + 1);
      if (!state.masteredFlashcards.includes(currentCard.id)) {
        toggleMastered(currentCard.id);
      }
    }
  };

  const handleNextQuiz = () => {
    setQuizPicked(null);
    setQuizIdx((i) => (i + 1) % deckCards.length);
  };

  return (
    <div className="space-y-6">
      {/* 24-Card 3-Deck Studio */}
      <section className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${surface}`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
              <Globe2 className="h-3.5 w-3.5" />
              <span>{isNe ? 'अंग्रेजी ↔ नेपाली अभ्यास · ३ डेक' : 'English ↔ Nepali Practice · 24 Cards across 3 Decks'}</span>
            </div>
            <h2 className="text-xl font-extrabold font-display mt-0.5">
              {isNe ? 'ल्याङ्ग्वेज ल्याब · शब्दावली र क्विज' : 'Language Lab · Flashcards & Recall Quiz'}
            </h2>
          </div>
          <div className="text-right tabular-nums">
            <div className="text-xs font-bold text-[#0E63E5] dark:text-[#60A5FA]">
              {totalMasteredCount}/{FLASHCARDS_FULL.length} {isNe ? 'कुल अभ्यास भयो' : 'total mastered'}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              {deckMasteredCount}/{deckCards.length} {isNe ? 'यो डेकमा' : 'in this deck'}
            </div>
          </div>
        </div>

        {/* Deck + Mode Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {(['tech', 'workplace', 'formal-ne'] as FlashcardDeck[]).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => {
                  setDeck(d);
                  setQuizIdx(0);
                  setQuizPicked(null);
                  setQuizScore(0);
                }}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                  deck === d
                    ? 'bg-[#0E63E5] border-[#0E63E5] text-white'
                    : isDark
                      ? 'bg-[#08152B] border-blue-300/15 text-slate-300'
                      : 'bg-[#F8FBFF] border-[#D5E2F3] text-slate-700'
                }`}
              >
                {isNe ? DECK_LABELS[d].ne : DECK_LABELS[d].en}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setMode('cards')}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                mode === 'cards' ? 'bg-[#0A3572] text-white border-[#0A3572]' : 'border-[#CBD8EA] dark:border-white/15'
              }`}
            >
              {isNe ? 'फ्लिप कार्ड' : 'Flip Cards'}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('quiz');
                setQuizPicked(null);
                setQuizIdx(0);
                setQuizScore(0);
              }}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                mode === 'quiz' ? 'bg-[#0A3572] text-white border-[#0A3572]' : 'border-[#CBD8EA] dark:border-white/15'
              }`}
            >
              {isNe ? 'क्विज अभ्यास' : 'Recall Quiz'}
            </button>
          </div>
        </div>

        {/* Deck progress bar */}
        <div className="h-1.5 rounded-full bg-[#DCE7F6] dark:bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-[#0E63E5] dark:bg-[#60A5FA] transition-all duration-300"
            style={{ width: `${Math.round((deckMasteredCount / deckCards.length) * 100)}%` }}
          />
        </div>

        {mode === 'cards' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {deckCards.map((card) => {
              const isFlipped = !!flipped[card.id];
              const mastered = state.masteredFlashcards.includes(card.id);
              return (
                <div key={card.id} className={`p-4 rounded-xl border flex flex-col justify-between gap-3 ${subSurface}`}>
                  <button
                    type="button"
                    onClick={() => setFlipped((p) => ({ ...p, [card.id]: !p[card.id] }))}
                    className="text-left space-y-1.5 cursor-pointer"
                  >
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {isFlipped ? (isNe ? 'नेपाली अर्थ' : 'Nepali Meaning') : (isNe ? 'अंग्रेजी शब्द' : 'English Term')}
                    </div>
                    <div className="text-base font-extrabold font-display leading-snug">
                      {isFlipped ? card.ne : card.en}
                    </div>
                    <div className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {isFlipped ? (isNe ? card.exampleNe : card.exampleEn) : (isNe ? 'उल्टाउन क्लिक गर्नुहोस्' : 'Tap to flip & see example')}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleMastered(card.id)}
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer ${
                      mastered ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500 hover:text-[#0E63E5]'
                    }`}
                  >
                    {mastered ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
                    <span>{mastered ? (isNe ? 'अभ्यास भयो' : 'Mastered') : (isNe ? 'सिकियो चिन्ह' : 'Mark mastered')}</span>
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          currentCard && (
            <div className={`p-5 rounded-xl border space-y-4 ${subSurface}`}>
              <div className="flex items-center justify-between text-xs font-semibold tabular-nums">
                <span className="text-[#0E63E5] dark:text-[#60A5FA]">
                  {isNe ? `प्रश्न ${quizIdx + 1}/${deckCards.length}` : `Question ${quizIdx + 1} of ${deckCards.length}`}
                </span>
                <span>{isNe ? `सही उत्तर: ${quizScore}` : `Correct: ${quizScore}`}</span>
              </div>
              <div className="space-y-1">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {isNe ? 'यो शब्दको सही नेपाली अर्थ छान्नुहोस्:' : 'Pick the matching Nepali meaning for:'}
                </div>
                <div className="text-2xl font-extrabold font-display">{currentCard.en}</div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {quizOptions.map((opt) => {
                  const isSelected = quizPicked === opt.id;
                  const isRight = quizPicked !== null && opt.id === currentCard.id;
                  const isWrong = quizPicked !== null && isSelected && opt.id !== currentCard.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={quizPicked !== null}
                      onClick={() => handlePickQuiz(opt.id)}
                      className={`text-left px-4 py-3 rounded-xl border text-sm font-semibold cursor-pointer transition-colors disabled:cursor-default ${
                        isRight
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-200'
                          : isWrong
                            ? 'bg-rose-50 border-rose-400 text-rose-900 dark:bg-rose-500/15 dark:text-rose-200'
                            : isDark
                              ? 'bg-[#0F2040] border-blue-300/15 hover:border-blue-300/40'
                              : 'bg-white border-[#D5E2F3] hover:border-[#0E63E5]'
                      }`}
                    >
                      {opt.ne}
                    </button>
                  );
                })}
              </div>
              {quizPicked && (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#DCE7F6] dark:border-white/10">
                  <span className="text-xs">
                    {isNe ? currentCard.exampleNe : currentCard.exampleEn}
                  </span>
                  <button
                    type="button"
                    onClick={handleNextQuiz}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0E63E5] text-white text-xs font-semibold cursor-pointer"
                  >
                    <span>{isNe ? 'अर्को शब्द' : 'Next Word'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          )
        )}
      </section>

      {/* Roman -> Devanagari + 4 Email Templates */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className={`lg:col-span-5 rounded-2xl border p-5 sm:p-6 space-y-3 ${surface}`}>
          <h3 className="text-lg font-extrabold font-display">
            {isNe ? 'रोमन नेपाली → देवनागरी अभ्यास' : 'Roman Nepali → Devanagari Pad'}
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_ROMAN_PHRASES.map((phrase) => (
              <button
                key={phrase}
                type="button"
                onClick={() => setRomanText(phrase)}
                className={`px-2.5 py-1 rounded-md border text-[11px] cursor-pointer ${
                  isDark ? 'bg-[#08152B] border-blue-300/15 text-slate-300 hover:border-blue-300/40' : 'bg-[#F8FBFF] border-[#DCE7F6] text-slate-700 hover:border-[#0E63E5]'
                }`}
              >
                {phrase.split(',')[0].slice(0, 22)}…
              </button>
            ))}
          </div>
          <textarea
            rows={4}
            value={romanText}
            onChange={(e) => setRomanText(e.target.value)}
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm ${
              isDark ? 'bg-[#08152B] border-blue-300/15 text-white' : 'bg-[#F8FBFF] border-[#D5E2F3] text-slate-900'
            }`}
          />
          <div className={`p-4 rounded-xl border space-y-2 ${subSurface}`}>
            <div className="text-[11px] font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
              {isNe ? 'देवनागरी नतिजा' : 'Devanagari Output'}
            </div>
            <p className="text-base font-medium leading-relaxed">
              {transliterateRomanToDevanagari(romanText)}
            </p>
            <button
              type="button"
              onClick={() => handleCopy('roman', transliterateRomanToDevanagari(romanText))}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA] hover:underline cursor-pointer"
            >
              {copiedId === 'roman' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedId === 'roman' ? (isNe ? 'कपी भयो' : 'Copied') : (isNe ? 'कपी गर्नुहोस्' : 'Copy Devanagari')}</span>
            </button>
          </div>
        </section>

        <section className={`lg:col-span-7 rounded-2xl border p-5 sm:p-6 space-y-3 ${surface}`}>
          <h3 className="text-lg font-extrabold font-display">
            {isNe ? '४ व्यावसायिक इमेल टेम्प्लेट' : '4 Ready Workplace Email Templates'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {EMAIL_TEMPLATES_FULL.map((tpl) => (
              <div key={tpl.id} className={`p-4 rounded-xl border flex flex-col justify-between gap-2 ${subSurface}`}>
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold leading-snug">{isNe ? tpl.titleNe : tpl.titleEn}</span>
                    <button
                      type="button"
                      onClick={() => handleCopy(tpl.id, tpl.body)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA] cursor-pointer shrink-0"
                    >
                      {copiedId === tpl.id ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copiedId === tpl.id ? (isNe ? 'कपी' : 'Copied') : (isNe ? 'कपी' : 'Copy')}</span>
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-[11px] leading-relaxed opacity-85 max-h-40 overflow-y-auto">
                    {tpl.body}
                  </pre>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

// ============================================================================
// 2. PRODUCTIVITY STUDIO (Pomodoro Timer, Search/Filter Tasks, Note Templates)
// ============================================================================

const NOTE_TEMPLATES = [
  {
    id: 'lesson',
    labelEn: 'Lesson Summary',
    body: `\n## Lesson Summary (${new Date().toISOString().slice(0, 10)})\n- **Key concept:** \n- **What surprised me:** \n- **1 practical action:** \n`,
  },
  {
    id: 'meeting',
    labelEn: 'Meeting Notes',
    body: `\n## Meeting Notes (${new Date().toISOString().slice(0, 10)})\n- **Decisions:** \n- **Action items & owners:** \n- **Next check-in:** \n`,
  },
  {
    id: 'spec',
    labelEn: 'Project Spec',
    body: `\n## Mini Project Spec\n- **Problem:** \n- **Users:** \n- **Inputs / Outputs:** \n- **How I will verify it works:** \n`,
  },
];

export const ProductivityStudioTab: React.FC<{
  theme: ThemeMode;
  language: Language;
  state: LearnerGrowthState;
  onUpdateState: (updater: (prev: LearnerGrowthState) => LearnerGrowthState) => void;
}> = ({ theme, language, state, onUpdateState }) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  // Pomodoro timer state
  const [preset, setPreset] = useState<'25' | '50' | '5'>('25');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);

  // Tasks state
  const [taskText, setTaskText] = useState('');
  const [taskDay, setTaskDay] = useState('Today');
  const [taskPriority, setTaskPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [taskFilter, setTaskFilter] = useState<'all' | 'open' | 'done'>('all');
  const [taskSearch, setTaskSearch] = useState('');
  const [notesCopied, setNotesCopied] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (preset !== '5') setSessionsCompleted((s) => s + 1);
          return Number(preset) * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, preset]);

  const switchPreset = (next: '25' | '50' | '5') => {
    setRunning(false);
    setPreset(next);
    setSecondsLeft(Number(next) * 60);
  };

  const totalPresetSeconds = Number(preset) * 60;
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const progressPct = Math.round(((totalPresetSeconds - secondsLeft) / totalPresetSeconds) * 100);

  const surface = isDark
    ? 'bg-[#0F2040] border-blue-300/[0.14] text-white'
    : 'bg-white border-[#D9E6F7] text-[#0A254E]';
  const subSurface = isDark
    ? 'bg-[#08152B] border-blue-300/[0.12]'
    : 'bg-[#F5F9FF] border-[#DCE7F6]';

  const visibleTasks = useMemo(() => {
    const q = taskSearch.trim().toLowerCase();
    return state.tasks.filter((t) => {
      if (taskFilter === 'open' && t.done) return false;
      if (taskFilter === 'done' && !t.done) return false;
      if (q && !t.text.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [state.tasks, taskFilter, taskSearch]);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskText.trim()) return;
    onUpdateState((prev) => ({
      ...prev,
      tasks: [
        { id: `t-${Date.now()}`, text: taskText.trim(), priority: taskPriority, day: taskDay, done: false },
        ...prev.tasks,
      ],
    }));
    setTaskText('');
  };

  const handleClearCompleted = () => {
    onUpdateState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => !t.done),
    }));
  };

  const handleDownloadNotes = () => {
    const blob = new Blob([state.notes || '# NepalAI Study Notes\n'], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nepalai-study-notes.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const wordCount = state.notes.trim() ? state.notes.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-6">
      {/* Top Focus Timer Bar */}
      <section className={`rounded-2xl border p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 ${surface}`}>
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-[#EEF5FF] dark:bg-[#173262] flex items-center justify-center shrink-0">
            <Timer className="h-7 w-7 text-[#0E63E5] dark:text-[#60A5FA]" />
          </div>
          <div className="space-y-0.5">
            <div className="text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
              {isNe ? 'एकाग्र अध्ययन टाइमर (Focus Timer)' : 'Deep Study Focus Timer'}
            </div>
            <div className="text-3xl font-extrabold font-display tabular-nums tracking-tight">
              {mm}:{ss}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
              {isNe
                ? `सम्पन्न सत्र: ${sessionsCompleted} · प्रगति: ${progressPct}%`
                : `Completed focus blocks: ${sessionsCompleted} · ${progressPct}% elapsed`}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {([
            { id: '25', label: '25/5 Classic' },
            { id: '50', label: '50/10 Deep' },
            { id: '5', label: '5m Break' },
          ] as const).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => switchPreset(m.id)}
              className={`px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                preset === m.id
                  ? 'bg-[#0A3572] border-[#0A3572] text-white'
                  : isDark
                    ? 'bg-[#08152B] border-blue-300/15 text-slate-300'
                    : 'bg-[#F8FBFF] border-[#D5E2F3] text-slate-700'
              }`}
            >
              {m.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs font-semibold cursor-pointer"
          >
            {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{running ? (isNe ? 'रोक्नुहोस्' : 'Pause') : (isNe ? 'सुरु' : 'Start')}</span>
          </button>
          <button
            type="button"
            onClick={() => switchPreset(preset)}
            aria-label="Reset timer"
            className="p-2 rounded-lg border border-[#CBD8EA] dark:border-white/15 cursor-pointer hover:bg-slate-100 dark:hover:bg-white/10"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Tasks & Study Planner */}
        <section className={`lg:col-span-7 rounded-2xl border p-5 sm:p-6 space-y-4 ${surface}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-extrabold font-display">
                {isNe ? 'अध्ययन योजना र कार्यसूची' : 'Study Planner & Task Board'}
              </h2>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                {isNe ? 'निजी डिफल्ट — तपाईंको ब्राउजरमै सुरक्षित।' : 'Private by default — saved only on your device.'}
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs font-semibold tabular-nums">
              <span className="text-[#0E63E5] dark:text-[#60A5FA]">
                {state.tasks.filter((t) => t.done).length}/{state.tasks.length} {isNe ? 'पूरा' : 'done'}
              </span>
              {state.tasks.some((t) => t.done) && (
                <button
                  type="button"
                  onClick={handleClearCompleted}
                  className="text-slate-500 hover:text-rose-500 cursor-pointer"
                >
                  {isNe ? 'पूरा हटाउनुहोस्' : 'Clear done'}
                </button>
              )}
            </div>
          </div>

          <form onSubmit={handleAddTask} className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={taskText}
              onChange={(e) => setTaskText(e.target.value)}
              placeholder={isNe ? 'नयाँ कार्य वा अध्ययन लक्ष्य थप्नुहोस्...' : 'Add a study task or daily goal...'}
              className={`flex-1 px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm ${
                isDark ? 'bg-[#08152B] border-blue-300/15 text-white' : 'bg-[#F8FBFF] border-[#D5E2F3] text-slate-900'
              }`}
            />
            <select
              value={taskDay}
              onChange={(e) => setTaskDay(e.target.value)}
              className={`px-3 py-2.5 rounded-xl border text-xs ${
                isDark ? 'bg-[#08152B] border-blue-300/15 text-white' : 'bg-[#F8FBFF] border-[#D5E2F3] text-slate-900'
              }`}
            >
              <option value="Today">Today</option>
              <option value="Tomorrow">Tomorrow</option>
              <option value="This Week">This Week</option>
            </select>
            <select
              value={taskPriority}
              onChange={(e) => setTaskPriority(e.target.value as 'high' | 'medium' | 'low')}
              className={`px-3 py-2.5 rounded-xl border text-xs ${
                isDark ? 'bg-[#08152B] border-blue-300/15 text-white' : 'bg-[#F8FBFF] border-[#D5E2F3] text-slate-900'
              }`}
            >
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1 px-4 py-2.5 rounded-xl bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{isNe ? 'थप्नुहोस्' : 'Add'}</span>
            </button>
          </form>

          {/* Search & Filter */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="relative flex-1 min-w-[160px]">
              <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={taskSearch}
                onChange={(e) => setTaskSearch(e.target.value)}
                placeholder={isNe ? 'कार्य खोज्नुहोस्...' : 'Search tasks...'}
                className={`w-full pl-8 pr-3 py-1.5 rounded-lg border text-xs ${
                  isDark ? 'bg-[#08152B] border-blue-300/15 text-white' : 'bg-[#F8FBFF] border-[#DCE7F6] text-slate-900'
                }`}
              />
            </div>
            <div className="flex items-center gap-1">
              {(['all', 'open', 'done'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setTaskFilter(f)}
                  className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold cursor-pointer ${
                    taskFilter === f
                      ? 'bg-[#0E63E5] border-[#0E63E5] text-white'
                      : isDark
                        ? 'border-white/15 text-slate-300'
                        : 'border-[#CBD8EA] text-slate-700'
                  }`}
                >
                  {f === 'all' ? 'All' : f === 'open' ? 'Open' : 'Done'}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            {visibleTasks.length === 0 ? (
              <div className={`p-5 rounded-xl border text-center text-xs ${subSurface} opacity-70`}>
                {isNe ? 'कुनै कार्य भेटिएन।' : 'No matching tasks in this view.'}
              </div>
            ) : (
              visibleTasks.map((task) => (
                <div key={task.id} className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 ${subSurface}`}>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateState((prev) => ({
                        ...prev,
                        tasks: prev.tasks.map((t) => (t.id === task.id ? { ...t, done: !t.done } : t)),
                      }))
                    }
                    className="flex items-center gap-2.5 text-left min-w-0 cursor-pointer"
                  >
                    {task.done ? (
                      <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                    ) : (
                      <Circle className="h-4.5 w-4.5 text-[#0E63E5] dark:text-[#60A5FA] shrink-0" />
                    )}
                    <div className="min-w-0">
                      <div className={`text-xs sm:text-sm font-medium ${task.done ? 'line-through opacity-60' : ''}`}>
                        {task.text}
                      </div>
                      <div className="flex items-center gap-2 text-[11px] mt-0.5">
                        <span className="text-slate-500 dark:text-slate-400">{task.day}</span>
                        <span
                          className={`px-1.5 py-0.5 rounded font-semibold ${
                            task.priority === 'high'
                              ? 'bg-rose-500/15 text-rose-600 dark:text-rose-300'
                              : task.priority === 'medium'
                                ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                                : 'bg-blue-500/10 text-[#0E63E5] dark:text-[#60A5FA]'
                          }`}
                        >
                          {task.priority}
                        </span>
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateState((prev) => ({
                        ...prev,
                        tasks: prev.tasks.filter((t) => t.id !== task.id),
                      }))
                    }
                    aria-label="Delete task"
                    className="text-slate-400 hover:text-rose-500 cursor-pointer shrink-0"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Private Notes Scratchpad with Templates */}
        <section className={`lg:col-span-5 rounded-2xl border p-5 sm:p-6 flex flex-col gap-3 ${surface}`}>
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-extrabold font-display">
                {isNe ? 'निजी अध्ययन नोट्स' : 'Private Study Notes'}
              </h3>
              <p className={`text-[11px] tabular-nums ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {wordCount} {isNe ? 'शब्द · स्वतः सुरक्षित' : 'words · auto-saved locally'}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(state.notes).catch(() => {});
                  setNotesCopied(true);
                  setTimeout(() => setNotesCopied(false), 1400);
                }}
                className="p-2 rounded-lg border border-[#CBD8EA] dark:border-white/15 cursor-pointer hover:bg-slate-100 dark:hover:bg-white/10"
                title="Copy notes"
              >
                {notesCopied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={handleDownloadNotes}
                className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg border border-[#CBD8EA] dark:border-white/15 text-[11px] font-semibold cursor-pointer hover:bg-slate-100 dark:hover:bg-white/10"
              >
                <Download className="h-3.5 w-3.5" />
                <span>.md</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {NOTE_TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() =>
                  onUpdateState((prev) => ({
                    ...prev,
                    notes: `${prev.notes}${prev.notes ? '\n' : ''}${tpl.body.trimStart()}`,
                  }))
                }
                className={`px-2.5 py-1 rounded-md border text-[11px] font-semibold cursor-pointer ${
                  isDark ? 'bg-[#08152B] border-blue-300/15 text-blue-200 hover:border-blue-300/40' : 'bg-[#EEF5FF] border-[#CFE1F9] text-[#0A3572] hover:border-[#0E63E5]'
                }`}
              >
                + {tpl.labelEn}
              </button>
            ))}
          </div>

          <textarea
            value={state.notes}
            onChange={(e) => onUpdateState((prev) => ({ ...prev, notes: e.target.value }))}
            placeholder={
              isNe
                ? 'पाठ सारांश, प्रम्प्ट विचार वा बैठकका बुँदा लेख्नुहोस्...'
                : 'Capture lesson takeaways, project specs, or study reflections...'
            }
            className={`flex-1 min-h-[260px] w-full p-3.5 rounded-xl border text-xs sm:text-sm font-mono leading-relaxed focus:outline-hidden focus:ring-2 focus:ring-[#0E63E5]/40 ${
              isDark ? 'bg-[#08152B] border-blue-300/15 text-white' : 'bg-[#F8FBFF] border-[#D5E2F3] text-slate-900'
            }`}
          />
        </section>
      </div>
    </div>
  );
};

// ============================================================================
// 3. COMMUNITY & RESOURCES (Cheat Sheets, Filterable 8 Q&A, Drafts)
// ============================================================================

export const CommunityResourcesTab: React.FC<{
  theme: ThemeMode;
  language: Language;
  state: LearnerGrowthState;
  onUpdateState: (updater: (prev: LearnerGrowthState) => LearnerGrowthState) => void;
  onNavigatePage: (page: AppPage) => void;
  onNavigatePath: (path: string) => void;
}> = ({ theme, language, state, onUpdateState, onNavigatePage, onNavigatePath }) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const [topic, setTopic] = useState('AI Learning');
  const [question, setQuestion] = useState('');
  const [qaFilter, setQaFilter] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const qaTopics = useMemo(
    () => ['All', ...Array.from(new Set(COMMUNITY_QA_FULL.map((item) => item.topic)))],
    []
  );

  const visibleQa = useMemo(
    () => (qaFilter === 'All' ? COMMUNITY_QA_FULL : COMMUNITY_QA_FULL.filter((q) => q.topic === qaFilter)),
    [qaFilter]
  );

  const surface = isDark
    ? 'bg-[#0F2040] border-blue-300/[0.14] text-white'
    : 'bg-white border-[#D9E6F7] text-[#0A254E]';
  const subSurface = isDark
    ? 'bg-[#08152B] border-blue-300/[0.12]'
    : 'bg-[#F5F9FF] border-[#DCE7F6]';

  const handleSaveQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    onUpdateState((prev) => ({
      ...prev,
      savedQuestions: [
        {
          id: `q-${Date.now()}`,
          topic,
          question: question.trim(),
          createdAt: new Date().toISOString().slice(0, 10),
          status: 'Saved locally · pending moderation',
        },
        ...prev.savedQuestions,
      ],
    }));
    setQuestion('');
  };

  const handleDeleteQuestion = (id: string) => {
    onUpdateState((prev) => ({
      ...prev,
      savedQuestions: prev.savedQuestions.filter((sq) => sq.id !== id),
    }));
  };

  const handleCopySheet = (id: string, title: string, lines: string[]) => {
    navigator.clipboard?.writeText(`${title}\n${lines.join('\n')}`).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="space-y-6">
      {/* Connected Resources */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            icon: BookOpen,
            titleEn: '11 Bilingual Guides & Glossaries',
            titleNe: '११ द्विभाषिक गाइड र शब्दकोश',
            descEn: 'In-depth articles on LLMs, free AI, tax slabs, NEPSE, EVs & BS dates.',
            descNe: 'LLM, निःशुल्क AI, आयकर, NEPSE, EV र नेपाली मितिका विस्तृत गाइड।',
            action: () => onNavigatePath('/guides'),
          },
          {
            icon: Users,
            titleEn: 'Academy Learning Cohort',
            titleNe: 'एकेडेमी सिकाइ समूह',
            descEn: 'Join learners inside the existing NepalAI Learning Academy.',
            descNe: 'विद्यमान नेपालएआई एकेडेमीभित्र सिकाइ समूह हेर्नुहोस्।',
            action: () => onNavigatePage('learn'),
          },
          {
            icon: ShieldCheck,
            titleEn: 'Safety, Privacy & Editorial Policy',
            titleNe: 'सुरक्षा, गोपनीयता र सम्पादकीय नीति',
            descEn: 'Clear transparency on how NepalAI protects learner data.',
            descNe: 'तपाईंको विवरण कसरी सुरक्षित राखिन्छ भन्ने स्पष्ट जानकारी।',
            action: () => onNavigatePath('/privacy-policy'),
          },
        ].map((res) => {
          const Icon = res.icon;
          return (
            <button
              key={res.titleEn}
              type="button"
              onClick={res.action}
              className={`text-left p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${surface} hover:border-[#0E63E5]/50`}
            >
              <div className="space-y-2">
                <div className="h-9 w-9 rounded-lg icon-tile-soft flex items-center justify-center">
                  <Icon className="h-4.5 w-4.5 text-[#0E63E5] dark:text-[#60A5FA]" />
                </div>
                <h3 className="text-sm font-bold font-display">{isNe ? res.titleNe : res.titleEn}</h3>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {isNe ? res.descNe : res.descEn}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
                <span>{isNe ? 'खोल्नुहोस्' : 'Open'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          );
        })}
      </div>

      {/* 4 Copyable Reference Cheat Sheets */}
      <section className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${surface}`}>
        <div>
          <h2 className="text-xl font-extrabold font-display">
            {isNe ? 'त्वरित सन्दर्भ चिट सिटहरू (४)' : 'Quick Reference Cheat Sheets (4)'}
          </h2>
          <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {isNe ? 'पढाइ वा काममा तुरुन्त कपी गरेर प्रयोग गर्नुहोस्।' : 'Compact, copy-ready formulas for prompting, cyber safety, SQL, and Git.'}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CHEAT_SHEETS.map((sheet) => (
            <div key={sheet.id} className={`p-4 rounded-xl border space-y-2.5 ${subSurface}`}>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs sm:text-sm font-bold font-display">
                  {isNe ? sheet.titleNe : sheet.titleEn}
                </h3>
                <button
                  type="button"
                  onClick={() => handleCopySheet(sheet.id, sheet.titleEn, sheet.lines)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA] cursor-pointer shrink-0"
                >
                  {copiedId === sheet.id ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedId === sheet.id ? (isNe ? 'कपी' : 'Copied') : (isNe ? 'कपी' : 'Copy')}</span>
                </button>
              </div>
              <pre className={`p-3 rounded-lg font-mono text-[11px] leading-relaxed overflow-x-auto ${isDark ? 'bg-[#040C1B] text-blue-100' : 'bg-white border border-[#DCE7F6] text-[#0A254E]'}`}>
                {sheet.lines.join('\n')}
              </pre>
            </div>
          ))}
        </div>
      </section>

      {/* Filterable Q&A Library + Question Drafter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className={`lg:col-span-7 rounded-2xl border p-5 sm:p-6 space-y-4 ${surface}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-extrabold font-display">
              {isNe ? 'सामुदायिक प्रश्नोत्तर पुस्तकालय (८)' : 'Community Q&A Library (8)'}
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {qaTopics.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setQaFilter(t)}
                  className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer ${
                    qaFilter === t
                      ? 'bg-[#0E63E5] border-[#0E63E5] text-white'
                      : isDark
                        ? 'border-white/15 text-slate-300'
                        : 'border-[#CBD8EA] text-slate-700'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {visibleQa.map((item) => (
              <article key={item.id} className={`p-4 rounded-xl border space-y-1.5 ${subSurface}`}>
                <div className="text-[11px] font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
                  {item.topic}
                </div>
                <h3 className="text-sm font-bold">{isNe ? item.qNe : item.qEn}</h3>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {isNe ? item.aNe : item.aEn}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className={`lg:col-span-5 rounded-2xl border p-5 sm:p-6 space-y-4 ${surface}`}>
          <div className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-[#0E63E5] dark:text-[#60A5FA]" />
            <h3 className="text-lg font-extrabold font-display">
              {isNe ? 'प्रश्न मस्यौदा गर्नुहोस्' : 'Draft a Question'}
            </h3>
          </div>
          <p className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {isNe
              ? 'सुरक्षित मोडरेसनका लागि प्रश्न पहिले तपाईंको उपकरणमा सेभ हुन्छ (स्प्याम मुक्त)।'
              : 'Drafts are saved privately on your device pending moderation before any public posting.'}
          </p>
          <form onSubmit={handleSaveQuestion} className="space-y-2.5">
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className={`w-full px-3 py-2 rounded-xl border text-xs ${
                isDark ? 'bg-[#08152B] border-blue-300/15 text-white' : 'bg-[#F8FBFF] border-[#D5E2F3] text-slate-900'
              }`}
            >
              <option>AI Learning</option>
              <option>Cybersecurity</option>
              <option>Coding & Projects</option>
              <option>Career & CV</option>
              <option>Language & Writing</option>
            </select>
            <textarea
              required
              rows={3}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={isNe ? 'आफ्नो प्रश्न स्पष्ट लेख्नुहोस्...' : 'Ask a clear learning question...'}
              className={`w-full px-3 py-2 rounded-xl border text-xs sm:text-sm ${
                isDark ? 'bg-[#08152B] border-blue-300/15 text-white' : 'bg-[#F8FBFF] border-[#D5E2F3] text-slate-900'
              }`}
            />
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs font-semibold cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{isNe ? 'प्रश्न सेभ गर्नुहोस्' : 'Save Question Draft'}</span>
            </button>
          </form>

          {state.savedQuestions.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-[#DCE7F6] dark:border-white/10">
              {state.savedQuestions.map((sq) => (
                <div key={sq.id} className={`p-3 rounded-lg border text-xs flex items-start justify-between gap-2 ${subSurface}`}>
                  <div className="space-y-1 min-w-0">
                    <div className="font-semibold break-words">{sq.question}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {sq.topic} · {sq.createdAt} · {isNe ? 'मोडरेसन प्रतीक्षामा' : 'pending moderation'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteQuestion(sq.id)}
                    aria-label="Delete draft question"
                    className="text-slate-400 hover:text-rose-500 cursor-pointer shrink-0"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
