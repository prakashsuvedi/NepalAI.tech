import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Clock,
  Lock,
  Printer,
  RotateCcw,
  ShieldCheck,
  Share2,
  X,
  XCircle,
} from 'lucide-react';
import { Language, ThemeMode } from '../../types';
import { BlueprintLevel } from '../../data/academyBlueprintCurriculum';
import { CurriculumLessonRecord, CurriculumQuizQuestion } from '../../data/expandedBlueprintLessons';
import { AcademyCertificateCard } from './AcademyCertificateCard';
import { QuizVocabText } from './QuizVocabText';
import { getAuthHeaders } from '../../services/studioAdminService';
import { safeFetchJson } from '../../utils/apiClient';
import { ShareResultModal } from '../ui/ShareResultModal';
import { getPublicOrigin, ViralSharePayload } from '../../utils/shareResultCards';

export interface LevelExamResult {
  level: number;
  scorePct: number;
  passed: boolean;
  correctCount: number;
  totalQuestions: number;
  certificateId?: string;
  issuedAt: string;
}

interface LevelExamModalProps {
  levelInfo: BlueprintLevel;
  lessons: CurriculumLessonRecord[];
  theme: ThemeMode;
  language: Language;
  isGuest: boolean;
  learnerName?: string;
  existingResult?: LevelExamResult;
  onRequestSignIn?: () => void;
  onExamPassed: (result: LevelExamResult) => void;
  onClose: () => void;
}

interface ExamQuestionItem {
  chapterId: string;
  source: CurriculumQuizQuestion;
  optionOrder: number[];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTimer(totalSeconds: number): string {
  const s = Math.max(0, totalSeconds);
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const LevelExamModal: React.FC<LevelExamModalProps> = ({
  levelInfo,
  lessons,
  theme,
  language,
  isGuest,
  learnerName,
  existingResult,
  onRequestSignIn,
  onExamPassed,
  onClose,
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const [mode, setMode] = useState<'intro' | 'running' | 'result' | 'certificate'>(
    existingResult?.passed ? 'certificate' : 'intro'
  );
  const [seed, setSeed] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<LevelExamResult | null>(existingResult || null);
  const [registering, setRegistering] = useState(false);
  const [registerStatus, setRegisterStatus] = useState<string | null>(null);
  const [activeSharePayload, setActiveSharePayload] = useState<ViralSharePayload | null>(null);

  const examQuestions: ExamQuestionItem[] = useMemo(() => {
    const collected: ExamQuestionItem[] = [];
    for (const lesson of lessons) {
      for (const q of lesson.quiz || []) {
        const optLen = Math.max(q.optionsEn.length, q.optionsNe.length);
        collected.push({
          chapterId: lesson.chapterId,
          source: q,
          optionOrder: shuffle(Array.from({ length: optLen }, (_, i) => i)),
        });
      }
    }
    return shuffle(collected);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessons, seed]);

  const totalQuestions = examQuestions.length;
  const durationSeconds = Math.max(600, totalQuestions * 90); // 1.5 min/question, minimum 10 min
  const [remainingSeconds, setRemainingSeconds] = useState(durationSeconds);
  const submittedRef = useRef(false);

  const handleSubmit = useCallback(async () => {
    if (submittedRef.current) return;
    submittedRef.current = true;

    const correctCount = examQuestions.filter(
      (q) => answers[q.source.id] === q.source.correctIndex
    ).length;
    const scorePct = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    const passed = scorePct >= 70;
    const issuedAt = new Date().toISOString();
    const certificateId = passed
      ? `NAI-L${levelInfo.level}-${Date.now().toString(36).toUpperCase()}`
      : undefined;

    const nextResult: LevelExamResult = {
      level: levelInfo.level,
      scorePct,
      passed,
      correctCount,
      totalQuestions,
      certificateId,
      issuedAt,
    };

    setResult(nextResult);
    setMode('result');

    if (passed) {
      onExamPassed(nextResult);
      if (!isGuest && certificateId) {
        setRegistering(true);
        try {
          const headers = await getAuthHeaders();
          const res = await safeFetchJson<{ success?: boolean; error?: string }>(
            '/api/academy/certificates/register',
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', ...headers },
              body: JSON.stringify({
                certificateId,
                recipientName: learnerName || 'NepalAI Learner',
                courseId: `blueprint-level-${levelInfo.level}`,
                courseTitle: `${levelInfo.credentialEn} (Level ${levelInfo.level})`,
                examScore: scorePct,
                totalModules: lessons.length,
                issuedAt,
              }),
            }
          );
          if (res.ok) {
            setRegisterStatus(
              isNe
                ? 'प्रमाणपत्र हाम्रो डाटाबेसमा सुरक्षित र प्रमाणित गरियो।'
                : 'Certificate verified and saved to our database.'
            );
          } else {
            setRegisterStatus(
              res.data?.error ||
                (isNe
                  ? 'प्रमाणपत्र अस्थायी रूपमा सुरक्षित भयो।'
                  : 'Certificate saved locally; online registration will retry later.')
            );
          }
        } catch {
          setRegisterStatus(
            isNe
              ? 'प्रमाणपत्र स्थानीय रूपमा सुरक्षित भयो।'
              : 'Certificate saved locally.'
          );
        } finally {
          setRegistering(false);
        }
      }
    }
  }, [answers, examQuestions, isGuest, isNe, learnerName, lessons.length, levelInfo.credentialEn, levelInfo.level, onExamPassed, totalQuestions]);

  useEffect(() => {
    if (mode !== 'running') return;
    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          void handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [mode, handleSubmit]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const startNewAttempt = () => {
    submittedRef.current = false;
    setAnswers({});
    setSeed((s) => s + 1);
    setRemainingSeconds(durationSeconds);
    setRegisterStatus(null);
    setMode('running');
  };

  const answeredCount = examQuestions.filter((q) => answers[q.source.id] !== undefined).length;
  const activeScore = result?.scorePct ?? 0;
  const gradeLabel =
    activeScore >= 90
      ? isNe ? 'विशिष्ट (Distinction)' : 'Distinction'
      : activeScore >= 80
        ? isNe ? 'उत्कृष्ट (Merit)' : 'Merit'
        : activeScore >= 70
          ? isNe ? 'उत्तीर्ण (Pass)' : 'Pass'
          : isNe ? 'अनुत्तीर्ण — ७०% आवश्यक' : 'Not Passed — 70% Required';

  const modalBg = isDark
    ? 'bg-[#0B1A33] text-white border-blue-300/15'
    : 'bg-white text-[#0A254E] border-[#CFE1F9]';
  const cardBg = isDark
    ? 'bg-[#0F2040] border-blue-300/12'
    : 'bg-[#F5F9FF] border-[#DCE8F8]';

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#040B1A]/80 backdrop-blur-sm p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="level-exam-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && mode !== 'running') onClose();
      }}
    >
      <div className={`relative w-full max-w-4xl max-h-[92vh] rounded-2xl border shadow-2xl flex flex-col overflow-hidden ${modalBg}`}>
        {/* Header */}
        <div className="px-5 sm:px-7 py-4 bg-[#0A3572] text-white shrink-0 flex items-start justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-blue-100">
              <span className="font-mono font-bold text-white">
                {isNe ? `लेभल ${levelInfo.level} प्रमाणपत्र परीक्षा` : `Level ${levelInfo.level} Certification Exam`}
              </span>
              <span aria-hidden="true">·</span>
              <span>{isNe ? 'उत्तीर्ण अंक: ७०%' : 'Pass Mark: 70%'}</span>
              <span aria-hidden="true">·</span>
              <span>{totalQuestions} {isNe ? 'प्रश्न' : 'Questions'}</span>
            </div>
            <h2 id="level-exam-title" className="text-lg sm:text-xl font-extrabold font-display leading-snug">
              {isNe ? levelInfo.titleNe : levelInfo.titleEn}
            </h2>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {mode === 'running' && (
              <div
                className={`px-3 py-1.5 rounded-lg font-mono text-sm font-bold inline-flex items-center gap-1.5 transition-colors ${
                  remainingSeconds <= 120
                    ? 'bg-amber-400 text-[#061834] ring-2 ring-amber-200/70'
                    : 'bg-white/15 text-white'
                }`}
              >
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>{formatTimer(remainingSeconds)}</span>
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={isNe ? 'बन्द गर्नुहोस्' : 'Close exam'}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-6 space-y-5">
          {mode === 'intro' && (
            <div className="space-y-5 max-w-2xl mx-auto text-center py-4">
              <div className="h-14 w-14 rounded-2xl bg-[#EEF5FE] dark:bg-white/10 text-[#0E63E5] dark:text-sky-300 mx-auto flex items-center justify-center">
                <Award className="h-7 w-7" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-extrabold font-display">
                  {isNe ? levelInfo.credentialNe : levelInfo.credentialEn}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {isNe
                    ? `यो समयबद्ध परीक्षामा लेभल ${levelInfo.level} का सबै ${lessons.length} पूरा पाठहरूबाट ${totalQuestions} प्रश्न सोधिनेछन्। प्रमाणपत्र प्राप्त गर्न ७०% वा बढी अंक अनिवार्य छ।`
                    : `This timed exam covers all ${lessons.length} completed lessons in Level ${levelInfo.level} (${totalQuestions} randomized questions). Score 70% or higher to earn your verifiable certificate signed by Prakash Suvedi.`}
                </p>
              </div>

              <div className={`rounded-xl border p-4 grid grid-cols-3 gap-3 text-xs ${cardBg}`}>
                <div>
                  <div className="font-bold text-base font-mono text-[#0E63E5] dark:text-sky-300">
                    {totalQuestions}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400">{isNe ? 'प्रश्नहरू' : 'Questions'}</div>
                </div>
                <div>
                  <div className="font-bold text-base font-mono text-[#0E63E5] dark:text-sky-300">
                    {Math.round(durationSeconds / 60)} {isNe ? 'मि.' : 'min'}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400">{isNe ? 'समय सीमा' : 'Time Limit'}</div>
                </div>
                <div>
                  <div className="font-bold text-base font-mono text-emerald-600 dark:text-emerald-400">
                    70%
                  </div>
                  <div className="text-slate-500 dark:text-slate-400">{isNe ? 'उत्तीर्ण अंक' : 'Pass Mark'}</div>
                </div>
              </div>

              {isGuest && (
                <div className="rounded-xl border border-amber-400/50 bg-amber-50 dark:bg-amber-950/30 p-3.5 text-xs text-amber-900 dark:text-amber-200 flex items-center justify-center gap-2">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>
                    {isNe
                      ? 'तपाईं लेभल ० परीक्षा दिन सक्नुहुन्छ। प्रमाणपत्रमा आफ्नो नाम राख्न र डाटाबेसमा सुरक्षित गर्न पछि साइन इन गर्नुहोला।'
                      : 'You can take this Level 0 exam now. Sign in afterward to bind your verified name and save your certificate to our database.'}
                  </span>
                </div>
              )}

              <button
                type="button"
                disabled={totalQuestions === 0}
                onClick={startNewAttempt}
                className="px-6 py-3 rounded-xl bg-[#0E63E5] hover:bg-[#1D75F5] disabled:opacity-40 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Clock className="h-4 w-4" />
                <span>{isNe ? 'समयबद्ध परीक्षा सुरु गर्नुहोस्' : 'Start Timed Exam'}</span>
              </button>
            </div>
          )}

          {mode === 'running' && (
            <div className="space-y-4">
              <div className={`rounded-xl border px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs ${cardBg}`}>
                <span className="font-semibold">
                  {isNe
                    ? `उत्तर दिइएको: ${answeredCount} / ${totalQuestions}`
                    : `Answered: ${answeredCount} of ${totalQuestions}`}
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  {isNe
                    ? 'समय सकिएपछि उत्तर स्वतः बुझाइनेछ।'
                    : 'Auto-submits when the timer reaches 00:00.'}
                </span>
              </div>

              {examQuestions.map((item, idx) => {
                const q = item.source;
                const prompt = isNe ? q.questionNe || q.questionEn : q.questionEn;
                const opts = isNe && q.optionsNe.length >= 2 ? q.optionsNe : q.optionsEn;
                const chosen = answers[q.id];

                return (
                  <div
                    key={q.id}
                    style={{ '--quiz-stagger': idx } as React.CSSProperties}
                    className={`quiz-spring-enter rounded-xl border p-4 space-y-2.5 ${cardBg}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-sm font-semibold">
                        {idx + 1}. <QuizVocabText text={prompt} language={language} theme={theme} />
                      </div>
                      <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 shrink-0">
                        Ch {item.chapterId}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      {item.optionOrder.map((origIdx) => {
                        const text = opts[origIdx] ?? q.optionsEn[origIdx] ?? '';
                        const selected = chosen === origIdx;
                        return (
                          <button
                            key={origIdx}
                            type="button"
                            onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: origIdx }))}
                            className={`quiz-option-spring w-full text-left px-3.5 py-2 rounded-lg border text-xs sm:text-sm cursor-pointer ${
                              selected
                                ? 'quiz-option-selected-pop border-[#0E63E5] bg-[#0E63E5]/12 text-[#0A3572] dark:text-white font-semibold'
                                : isDark
                                  ? 'border-blue-300/15 bg-[#071225] hover:border-blue-400/40'
                                  : 'border-[#DCE8F8] bg-white hover:border-[#9EC4F6]'
                            }`}
                          >
                            <QuizVocabText text={text} language={language} theme={theme} />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => void handleSubmit()}
                  className="quiz-option-spring px-5 py-2.5 rounded-xl bg-[#0E63E5] hover:bg-[#1D75F5] text-white text-sm font-bold cursor-pointer"
                >
                  {isNe
                    ? `परीक्षा बुझाउनुहोस् (${answeredCount}/${totalQuestions})`
                    : `Submit Exam (${answeredCount}/${totalQuestions})`}
                </button>
              </div>
            </div>
          )}

          {mode === 'result' && result && (
            <div className="space-y-5">
              <div
                className={`quiz-feedback-spring rounded-2xl border p-6 text-center space-y-3 ${
                  result.passed
                    ? isDark
                      ? 'border-emerald-500/40 bg-emerald-950/25'
                      : 'border-emerald-200 bg-emerald-50/70'
                    : isDark
                      ? 'border-rose-500/40 bg-rose-950/25'
                      : 'border-rose-200 bg-rose-50/70'
                }`}
              >
                <div className="mx-auto w-fit">
                  {result.passed ? (
                    <CheckCircle2 className="h-12 w-12 text-emerald-500" />
                  ) : (
                    <XCircle className="h-12 w-12 text-rose-500" />
                  )}
                </div>
                <div className="text-3xl font-extrabold font-mono">
                  {result.scorePct}%
                </div>
                <div className="text-sm font-bold">
                  {gradeLabel} · {result.correctCount}/{result.totalQuestions}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto">
                  {result.passed
                    ? isNe
                      ? 'बधाई छ! तपाईंले ७०% को उत्तीर्ण सीमा पार गर्नुभयो। अब तपाईंको प्रमाणपत्र तयार छ।'
                      : 'Congratulations! You cleared the 70% pass gate. Your verifiable level certificate is unlocked.'
                    : isNe
                      ? 'प्रमाणपत्र खोल्न ७०% आवश्यक छ। तलका व्याख्या समीक्षा गरी फेरि प्रयास गर्नुहोस्।'
                      : '70% is required to unlock the certificate. Review the explanations below and retake the exam anytime.'}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  {result.passed ? (
                    <button
                      type="button"
                      onClick={() => setMode('certificate')}
                      className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Award className="h-4 w-4" />
                      <span>{isNe ? 'प्रमाणपत्र हेर्नुहोस्' : 'View Certificate'}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={startNewAttempt}
                      className="px-5 py-2.5 rounded-xl bg-[#0E63E5] hover:bg-[#1D75F5] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>{isNe ? 'फेरि परीक्षा दिनुहोस्' : 'Retake Exam'}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Answer Review */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold">
                  {isNe ? 'उत्तर समीक्षा र व्याख्या' : 'Answer Review & Explanations'}
                </h4>
                {examQuestions.map((item, idx) => {
                  const q = item.source;
                  const chosen = answers[q.id];
                  const isOk = chosen === q.correctIndex;
                  const opts = isNe && q.optionsNe.length >= 2 ? q.optionsNe : q.optionsEn;
                  return (
                    <div
                      key={q.id}
                      style={{ '--quiz-stagger': idx } as React.CSSProperties}
                      className={`quiz-spring-enter rounded-xl border p-3.5 text-xs space-y-1.5 ${
                        isOk
                          ? 'border-emerald-500/35 bg-emerald-500/5'
                          : 'border-rose-500/35 bg-rose-500/5'
                      }`}
                    >
                      <div className="font-semibold flex items-start gap-2">
                        {isOk ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                        )}
                        <span>
                          {idx + 1}.{' '}
                          <QuizVocabText
                            text={isNe ? q.questionNe || q.questionEn : q.questionEn}
                            language={language}
                            theme={theme}
                          />
                        </span>
                      </div>
                      <div className="pl-6 text-slate-600 dark:text-slate-300">
                        <strong className="text-emerald-700 dark:text-emerald-300">
                          {isNe ? 'सही उत्तर:' : 'Correct:'}
                        </strong>{' '}
                        <QuizVocabText
                          text={opts[q.correctIndex] ?? q.optionsEn[q.correctIndex] ?? ''}
                          language={language}
                          theme={theme}
                        />
                      </div>
                      {(q.explanationEn || q.explanationNe) && (
                        <div className="pl-6 text-slate-500 dark:text-slate-400">
                          <QuizVocabText
                            text={isNe ? q.explanationNe || q.explanationEn : q.explanationEn}
                            language={language}
                            theme={theme}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {mode === 'certificate' && result && result.passed && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <ShieldCheck className="h-4 w-4" />
                  <span>
                    {registering
                      ? isNe ? 'डाटाबेसमा प्रमाणित गरिँदै...' : 'Saving to our database...'
                      : registerStatus ||
                        (isNe
                          ? `उत्तीर्ण स्कोर: ${result.scorePct}% · प्रमाणित`
                          : `Verified Pass Score: ${result.scorePct}%`)}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const certId = result.certificateId || `NAI-L${levelInfo.level}-PREVIEW`;
                      const holder = learnerName || (isNe ? 'नेपालएआई विद्यार्थी' : 'NepalAI Graduate');
                      const credential = isNe ? levelInfo.credentialNe : levelInfo.credentialEn;
                      const verifyUrl = `${getPublicOrigin()}/learn?cert=${encodeURIComponent(certId)}`;
                      setActiveSharePayload({
                        toolSlug: 'learn',
                        kicker: `NepalAI Academy · Level ${levelInfo.level} Credential`,
                        title: credential,
                        subtitle: `Awarded to ${holder} · Level ${levelInfo.level}: ${levelInfo.titleEn}`,
                        heroLabel: 'VERIFIED LEVEL GRADUATE',
                        heroValue: holder,
                        heroBadge: `Final Exam Score ${result.scorePct}% · ${lessons.length} Chapters`,
                        metrics: [
                          { label: 'Certificate ID', value: certId, accent: 'positive' },
                          { label: 'Exam Score', value: `${result.scorePct}%` },
                          { label: 'Chapters Mastered', value: `${lessons.length}` },
                          { label: 'Level Completed', value: `Level ${levelInfo.level}` },
                        ],
                        footnote: 'Verified by NepalAI Academy · Scan QR to inspect record',
                        shareUrl: verifyUrl,
                        fileNameBase: `nepalai-level-${levelInfo.level}-certificate`,
                        embedTitle: `${holder} — NepalAI Level ${levelInfo.level} Certificate`,
                        captionEn: `I just passed Level ${levelInfo.level} (${credential}) on NepalAI Academy with a ${result.scorePct}% score!\n\nVerify certificate (${certId}):\n${verifyUrl}\n\n#NepalAI #AIEducation #LLMEngineering #NepalTech`,
                        captionNe: `नेपालएआई एकेडेमीको लेभल ${levelInfo.level} (${credential}) परीक्षामा ${result.scorePct}% अंक ल्याई उत्तीर्ण भएकोमा खुशी लागेको छ!\n\nप्रमाणपत्र (${certId}):\n${verifyUrl}\n\n#NepalAI #AILearning`,
                      });
                    }}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                      isDark
                        ? 'border-blue-400/40 bg-blue-500/15 text-blue-200 hover:bg-blue-500/25'
                        : 'border-blue-300 bg-blue-50 text-blue-900 hover:bg-blue-100'
                    }`}
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    <span>{isNe ? 'कार्ड सेयर' : 'Share PNG'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-3 py-1.5 rounded-lg bg-[#0E63E5] hover:bg-[#1D75F5] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>{isNe ? 'प्रिन्ट / PDF' : 'Print / PDF'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={startNewAttempt}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                      isDark ? 'border-blue-300/20 text-blue-100 hover:bg-white/10' : 'border-[#CFE1F9] text-[#0A3572] hover:bg-[#EEF5FE]'
                    }`}
                  >
                    {isNe ? 'फेरि परीक्षा' : 'Retake'}
                  </button>
                </div>
              </div>

              {isGuest && onRequestSignIn && (
                <div className="rounded-xl border border-amber-400/50 bg-amber-50 dark:bg-amber-950/30 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 text-amber-900 dark:text-amber-200 font-medium">
                    <Lock className="h-4 w-4 shrink-0" />
                    <span>
                      {isNe
                        ? 'आफ्नो आधिकारिक नाम राख्न र प्रमाणपत्र हाम्रो डाटाबेसमा सुरक्षित गर्न निःशुल्क साइन इन गर्नुहोस्।'
                        : 'Sign in free to place your verified name on this certificate and save it permanently to our database.'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onRequestSignIn();
                    }}
                    className="px-3.5 py-1.5 rounded-lg bg-[#0E63E5] hover:bg-[#1D75F5] text-white font-bold cursor-pointer"
                  >
                    {isNe ? 'साइन इन गर्नुहोस्' : 'Sign In Free'}
                  </button>
                </div>
              )}

              <AcademyCertificateCard
                certificateId={result.certificateId || `NAI-L${levelInfo.level}-PREVIEW`}
                recipientName={learnerName || (isNe ? 'नेपालएआई विद्यार्थी' : 'NepalAI Graduate')}
                courseTitle={isNe ? levelInfo.credentialNe : levelInfo.credentialEn}
                courseSubtitle={
                  isNe
                    ? `लेभल ${levelInfo.level}: ${levelInfo.titleNe}`
                    : `Level ${levelInfo.level}: ${levelInfo.titleEn}`
                }
                examScore={result.scorePct}
                totalModules={lessons.length}
                issuedAt={result.issuedAt}
                isSample={isGuest}
                instructorName="Prakash Suvedi"
                language={language}
              />
            </div>
          )}
        </div>
      </div>

      <ShareResultModal
        isOpen={Boolean(activeSharePayload)}
        onClose={() => setActiveSharePayload(null)}
        payload={activeSharePayload}
        theme={theme}
        language={language}
      />
    </div>
  );
};
