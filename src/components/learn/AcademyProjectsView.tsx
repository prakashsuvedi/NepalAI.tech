import React, { useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  FolderKanban,
  ShieldCheck,
} from 'lucide-react';
import { Language, ThemeMode } from '../../types';
import {
  BLUEPRINT_CREDENTIALS,
  BLUEPRINT_PROJECTS,
  COMPREHENSIVE_EXAM_DOMAINS,
  GRADING_SCALE,
  PROJECT_RUBRIC,
  PROJECT_SUBMISSION_ITEMS,
} from '../../data/academyBlueprintCurriculum';
import { ACADEMY_CHAPTERS } from '../../data/aiAcademyCurriculum';

interface AcademyProjectsViewProps {
  theme: ThemeMode;
  language: Language;
  isGuest: boolean;
  completedLessons: string[];
  mergedProjectNotes: Record<string, string>;
  onOpenChapter: (chapterId: string) => void;
  onRequestSignIn: () => void;
}

const SUBMISSION_STORAGE_KEY = 'nepalai_project_submission_checklist';

export const AcademyProjectsView: React.FC<AcademyProjectsViewProps> = ({
  theme,
  language,
  isGuest,
  completedLessons,
  mergedProjectNotes,
  onOpenChapter,
  onRequestSignIn,
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const [checkedItems, setCheckedItems] = useState<number[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(SUBMISSION_STORAGE_KEY) || '[]');
      if (Array.isArray(saved)) {
        return saved.filter((n): n is number => typeof n === 'number' && n >= 0 && n < 10);
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(SUBMISSION_STORAGE_KEY, JSON.stringify(checkedItems));
    } catch {
      // ignore
    }
  }, [checkedItems]);

  const toggleSubmissionItem = (idx: number) => {
    setCheckedItems((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const checklistPct = Math.round((checkedItems.length / PROJECT_SUBMISSION_ITEMS.length) * 100);

  const cardSurface = isDark
    ? 'bg-[#0F2040] border-blue-300/[0.12] text-white'
    : 'bg-white border-[#D9E6F7] text-[#0A254E] shadow-[0_6px_22px_-12px_rgba(10,53,114,0.1)]';

  const recordedCount = Object.values(mergedProjectNotes).filter(
    (v) => typeof v === 'string' && v.trim().length > 0
  ).length;

  return (
    <div className="space-y-5">
      {/* 1. 8 Practical Laboratory Projects */}
      <section className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${cardSurface}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
              {isNe ? 'व्यावहारिक प्रोजेक्ट प्रयोगशाला' : 'PRACTICAL PROJECT LABORATORY'}
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold font-display mt-0.5">
              {isNe ? '८ मुख्य एआई प्रोजेक्टहरू (लेभल ० → ८)' : '8 Progressive AI Projects (Levels 0–8)'}
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            {recordedCount} / 12 {isNe ? 'नोट सुरक्षित' : 'notes saved'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3.5">
          {BLUEPRINT_PROJECTS.map((proj) => (
            <article
              key={proj.number}
              className={`rounded-xl border p-4 flex flex-col justify-between gap-3 ${
                isDark
                  ? 'border-blue-300/12 bg-[#0A1830]'
                  : 'border-[#DCE8F8] bg-[#F8FBFF]'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-[#0E63E5] dark:text-[#60A5FA]">
                    Project {proj.number}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">{proj.levelRange}</span>
                </div>
                <h3 className="text-sm font-bold leading-snug">
                  {isNe ? proj.titleNe : proj.titleEn}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {isNe ? proj.outcomesNe : proj.outcomesEn}
                </p>
              </div>
              <div className="pt-2 border-t border-[#E2ECFA] dark:border-blue-300/10 text-[11px] text-slate-500 dark:text-slate-400">
                <strong className="text-[#0A3572] dark:text-blue-200">
                  {isNe ? 'प्रमाण:' : 'Evidence:'}
                </strong>{' '}
                {isNe ? proj.evidenceNe : proj.evidenceEn}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. Rubric & 10-Item Submission Package */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <article className={`lg:col-span-6 rounded-2xl border p-5 sm:p-6 space-y-4 ${cardSurface}`}>
          <div className="flex items-center gap-2">
            <ClipboardCheck className="h-4 w-4 text-[#0E63E5] dark:text-[#60A5FA]" aria-hidden="true" />
            <h3 className="text-base sm:text-lg font-bold font-display">
              {isNe ? 'प्रोजेक्ट मूल्याङ्कन रुब्रिक (१००%)' : 'Project Assessment Rubric (100%)'}
            </h3>
          </div>
          <div className="space-y-3">
            {PROJECT_RUBRIC.map((item) => (
              <div key={item.criterionEn} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span>{isNe ? item.criterionNe : item.criterionEn}</span>
                  <span className="font-mono font-bold text-[#0E63E5] dark:text-[#60A5FA]">
                    {item.weight}%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-[#E6EFFB] dark:bg-blue-950 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#0E63E5]"
                    style={{ width: `${Math.min(100, (item.weight / 25) * 100)}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isNe ? item.evidenceNe : item.evidenceEn}
                </p>
              </div>
            ))}
          </div>
        </article>

        <article className={`lg:col-span-6 rounded-2xl border p-5 sm:p-6 space-y-4 ${cardSurface}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-500" aria-hidden="true" />
              <h3 className="text-base sm:text-lg font-bold font-display">
                {isNe ? '१०-बुँदे प्रोजेक्ट पेश गर्ने सूची' : '10-Item Submission Package'}
              </h3>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
              {checkedItems.length}/{PROJECT_SUBMISSION_ITEMS.length} ({checklistPct}%)
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-[#E6EFFB] dark:bg-blue-950 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${checklistPct}%` }}
            />
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300">
            {PROJECT_SUBMISSION_ITEMS.map((item, idx) => {
              const checked = checkedItems.includes(idx);
              return (
                <li key={idx}>
                  <button
                    type="button"
                    onClick={() => toggleSubmissionItem(idx)}
                    aria-pressed={checked}
                    className={`w-full text-left flex items-start gap-2 rounded-lg p-2.5 border transition-colors cursor-pointer ${
                      checked
                        ? 'border-emerald-400/70 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                        : isDark
                          ? 'border-blue-300/10 bg-[#0A1830] hover:border-blue-400/35'
                          : 'border-[#E6EFFB] bg-[#F8FBFF] hover:border-[#9EC4F6]'
                    }`}
                  >
                    <span className={`font-mono font-bold shrink-0 ${checked ? 'text-emerald-600 dark:text-emerald-400' : 'text-[#0E63E5] dark:text-[#60A5FA]'}`}>
                      {checked ? '✓' : String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className={checked ? 'line-through opacity-85' : ''}>
                      {isNe ? item.ne : item.en}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </article>
      </section>

      {/* 3. Personal Capstone Milestone Notes (Preserves Existing Firebase Portfolio Logic) */}
      <section className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${cardSurface}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E4EEF9] dark:border-blue-300/10">
          <div className="flex items-center gap-2">
            <FolderKanban className="h-4 w-4 text-[#0E63E5] dark:text-[#60A5FA]" aria-hidden="true" />
            <h3 className="text-base sm:text-lg font-bold font-display">
              {isNe ? 'मेरो निजी प्रोजेक्ट पोर्टफोलियो नोटहरू' : 'My Interactive Classroom Project Notes'}
            </h3>
          </div>
          {isGuest && (
            <button
              type="button"
              onClick={onRequestSignIn}
              className="px-3.5 py-1.5 rounded-lg bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs font-semibold cursor-pointer"
            >
              {isNe ? 'सुरक्षित गर्न साइन इन गर्नुहोस्' : 'Sign In to Save'}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {ACADEMY_CHAPTERS.map((ch) => {
            const note = mergedProjectNotes[ch.id] || '';
            const done = completedLessons.includes(ch.id);
            return (
              <div
                key={ch.id}
                className={`p-4 rounded-xl border space-y-1.5 ${
                  isDark
                    ? 'border-blue-300/10 bg-[#0A1830]'
                    : 'border-[#E2ECFA] bg-[#F8FBFF]'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#0E63E5] dark:text-[#60A5FA] font-bold flex items-center gap-1.5">
                    <span>#{String(ch.number).padStart(2, '0')}</span>
                    {done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenChapter(ch.id)}
                    className="text-[#0E63E5] dark:text-[#60A5FA] hover:underline cursor-pointer"
                  >
                    {isNe ? 'पाठ खोल्नुहोस्' : 'Open Lesson'}
                  </button>
                </div>
                <div className="text-sm font-bold leading-snug">
                  {isNe ? ch.titleNe : ch.titleEn}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {note
                    ? note
                    : isNe
                      ? 'अहिलेसम्म नोट लेखिएको छैन।'
                      : 'No milestone note recorded yet.'}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Exam Blueprint & 9 Credential Tracks */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <article className={`lg:col-span-5 rounded-2xl border p-5 sm:p-6 space-y-3.5 ${cardSurface}`}>
          <h3 className="text-base font-bold font-display">
            {isNe ? '१००-अंकको क्यापस्टोन परीक्षा ढाँचा' : '100-Mark Capstone Exam Domains'}
          </h3>
          <div className="divide-y divide-[#E6EFFB] dark:divide-blue-300/10 text-xs">
            {COMPREHENSIVE_EXAM_DOMAINS.map((d) => (
              <div key={d.domainEn} className="py-2 flex items-center justify-between gap-2">
                <span>{isNe ? d.domainNe : d.domainEn}</span>
                <span className="font-mono font-bold text-[#0E63E5] dark:text-[#60A5FA]">
                  {d.marks} pts
                </span>
              </div>
            ))}
          </div>
          <div className="pt-2 grid grid-cols-2 gap-2 text-[11px]">
            {GRADING_SCALE.map((g) => (
              <div
                key={g.score}
                className={`rounded-lg p-2 border ${
                  isDark ? 'border-blue-300/10 bg-[#0A1830]' : 'border-[#E2ECFA] bg-[#F8FBFF]'
                }`}
              >
                <div className="font-mono font-bold text-[#0E63E5] dark:text-[#60A5FA]">{g.score}</div>
                <div className="font-semibold">{isNe ? g.gradeNe : g.gradeEn}</div>
              </div>
            ))}
          </div>
        </article>

        <article className={`lg:col-span-7 rounded-2xl border p-5 sm:p-6 space-y-3.5 ${cardSurface}`}>
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-amber-500" aria-hidden="true" />
            <h3 className="text-base font-bold font-display">
              {isNe ? '९ प्रमाणित प्रमाणपत्र मार्गहरू' : '9 Verifiable Credential Certificates'}
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {BLUEPRINT_CREDENTIALS.map((c) => (
              <div
                key={c.id}
                className={`rounded-xl border p-3 space-y-1 ${
                  isDark ? 'border-blue-300/10 bg-[#0A1830]' : 'border-[#E2ECFA] bg-[#F8FBFF]'
                }`}
              >
                <div className="text-[11px] font-mono font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
                  {c.levelTag}
                </div>
                <div className="text-xs font-bold leading-snug">
                  {isNe ? c.titleNe : c.titleEn}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                  {isNe ? c.evidenceNe : c.evidenceEn}
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
};
