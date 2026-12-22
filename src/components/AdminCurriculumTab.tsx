import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  Eye,
  FileEdit,
  Loader2,
  Plus,
  RotateCcw,
  Save,
  Search,
  Trash2,
  UserCheck,
  X,
} from 'lucide-react';
import { BLUEPRINT_LEVELS } from '../data/academyBlueprintCurriculum';
import {
  CurriculumLessonRecord,
  CurriculumQuizQuestion,
  CurriculumSettings,
  DEFAULT_CURRICULUM_SETTINGS,
  EXPANDED_LEVEL_0_4_LESSONS,
  createEmptyLessonDraft,
} from '../data/expandedBlueprintLessons';
import { getAuthHeaders } from '../services/studioAdminService';
import { safeFetchJson } from '../utils/apiClient';
import { BlueprintLessonModal } from './learn/BlueprintLessonModal';
import { Language } from '../types';

interface AdminCurriculumTabProps {
  isSuperAdmin: boolean;
}

interface CurriculumApiPayload {
  success?: boolean;
  lessons?: CurriculumLessonRecord[];
  settings?: CurriculumSettings;
  seededCount?: number;
  customCount?: number;
  error?: string;
}

const INPUT_CLS =
  'w-full rounded-lg border border-white/10 bg-slate-950/70 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-sky-400/60 focus:outline-hidden';
const LABEL_CLS = 'block text-[11px] font-semibold text-slate-300 mb-1';

export const AdminCurriculumTab: React.FC<AdminCurriculumTabProps> = ({ isSuperAdmin }) => {
  const [lessons, setLessons] = useState<CurriculumLessonRecord[]>(EXPANDED_LEVEL_0_4_LESSONS);
  const [settings, setSettings] = useState<CurriculumSettings>(DEFAULT_CURRICULUM_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);
  const [notice, setNotice] = useState<{ kind: 'success' | 'error' | 'info'; text: string } | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [showChapterPicker, setShowChapterPicker] = useState(false);
  const [pickerSearch, setPickerSearch] = useState('');

  const [selectedChapterId, setSelectedChapterId] = useState<string>(
    EXPANDED_LEVEL_0_4_LESSONS[0]?.chapterId || '0.1'
  );
  const [draft, setDraft] = useState<CurriculumLessonRecord>(EXPANDED_LEVEL_0_4_LESSONS[0]);
  const [isDirty, setIsDirty] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [previewLang, setPreviewLang] = useState<Language | null>(null);

  const showNotice = useCallback((kind: 'success' | 'error' | 'info', text: string) => {
    setNotice({ kind, text });
    if (kind === 'success') {
      window.setTimeout(() => {
        setNotice((prev) => (prev?.text === text ? null : prev));
      }, 3500);
    }
  }, []);

  const loadCurriculum = useCallback(async () => {
    setLoading(true);
    try {
      const endpoint = isSuperAdmin ? '/api/admin/academy/curriculum' : '/api/academy/curriculum';
      const headers = isSuperAdmin ? await getAuthHeaders() : undefined;
      const res = await safeFetchJson<CurriculumApiPayload>(endpoint, { headers });
      if (res.ok && res.data?.lessons) {
        setLessons(res.data.lessons);
        if (res.data.settings) setSettings(res.data.settings);
        const match =
          res.data.lessons.find((l) => l.chapterId === selectedChapterId) || res.data.lessons[0];
        if (match && !isDirty) {
          setSelectedChapterId(match.chapterId);
          setDraft(match);
        }
      } else if (!isSuperAdmin) {
        showNotice('info', 'Read-only preview. Sign in as Super Admin to edit and publish lessons.');
      } else {
        showNotice('error', res.data?.error || 'Could not load curriculum from server.');
      }
    } finally {
      setLoading(false);
    }
  }, [isSuperAdmin, isDirty, selectedChapterId, showNotice]);

  useEffect(() => {
    void loadCurriculum();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuperAdmin]);

  const authoredIds = useMemo(() => new Set(lessons.map((l) => l.chapterId)), [lessons]);
  const seededIds = useMemo(
    () => new Set(EXPANDED_LEVEL_0_4_LESSONS.map((l) => l.chapterId)),
    []
  );

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return lessons.filter((l) => {
      if (levelFilter !== 'all' && l.level !== Number(levelFilter)) return false;
      if (statusFilter !== 'all' && l.status !== statusFilter) return false;
      if (!q) return true;
      return (
        l.chapterId.toLowerCase().includes(q) ||
        l.titleEn.toLowerCase().includes(q) ||
        l.titleNe.toLowerCase().includes(q)
      );
    });
  }, [lessons, searchQuery, levelFilter, statusFilter]);

  const unauthoredBlueprintChapters = useMemo(() => {
    const q = pickerSearch.trim().toLowerCase();
    const list: Array<{ id: string; level: number; titleEn: string; titleNe: string; subtopics: string }> = [];
    for (const lvl of BLUEPRINT_LEVELS) {
      for (const mod of lvl.modules) {
        for (const ch of mod.chapters) {
          if (authoredIds.has(ch.id)) continue;
          if (
            q &&
            !ch.id.toLowerCase().includes(q) &&
            !ch.titleEn.toLowerCase().includes(q) &&
            !ch.titleNe.toLowerCase().includes(q) &&
            !ch.subtopics.toLowerCase().includes(q)
          ) {
            continue;
          }
          list.push({
            id: ch.id,
            level: lvl.level,
            titleEn: ch.titleEn,
            titleNe: ch.titleNe,
            subtopics: ch.subtopics,
          });
        }
      }
    }
    return list;
  }, [authoredIds, pickerSearch]);

  const selectLesson = (lesson: CurriculumLessonRecord) => {
    setSelectedChapterId(lesson.chapterId);
    setDraft(structuredClone(lesson));
    setIsDirty(false);
    setConfirmDeleteId(null);
  };

  const startNewChapter = (ch: { id: string; level: number; titleEn: string; titleNe: string }) => {
    const fresh = createEmptyLessonDraft(
      ch.id,
      ch.level,
      ch.titleEn,
      ch.titleNe,
      settings.defaultInstructorName || 'Prakash Suvedi'
    );
    setSelectedChapterId(ch.id);
    setDraft(fresh);
    setIsDirty(true);
    setShowChapterPicker(false);
    setPickerSearch('');
    showNotice('info', `Authoring new lesson for Blueprint Chapter ${ch.id}. Save Draft or Publish when ready.`);
  };

  const updateField = <K extends keyof CurriculumLessonRecord>(
    field: K,
    value: CurriculumLessonRecord[K]
  ) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
    setIsDirty(true);
  };

  const updateChecklistItem = (lang: 'en' | 'ne', idx: number, val: string) => {
    const key = lang === 'en' ? 'checklistEn' : 'checklistNe';
    setDraft((prev) => {
      const next = [...prev[key]];
      next[idx] = val;
      return { ...prev, [key]: next };
    });
    setIsDirty(true);
  };

  const addChecklistRow = () => {
    setDraft((prev) => ({
      ...prev,
      checklistEn: [...prev.checklistEn, ''],
      checklistNe: [...prev.checklistNe, ''],
    }));
    setIsDirty(true);
  };

  const removeChecklistRow = (idx: number) => {
    setDraft((prev) => ({
      ...prev,
      checklistEn: prev.checklistEn.filter((_, i) => i !== idx),
      checklistNe: prev.checklistNe.filter((_, i) => i !== idx),
    }));
    setIsDirty(true);
  };

  const addQuizQuestion = () => {
    const newQ: CurriculumQuizQuestion = {
      id: `q-${draft.chapterId}-${Date.now()}`,
      questionEn: '',
      questionNe: '',
      optionsEn: ['', '', '', ''],
      optionsNe: ['', '', '', ''],
      correctIndex: 0,
      explanationEn: '',
      explanationNe: '',
    };
    setDraft((prev) => ({ ...prev, quiz: [...prev.quiz, newQ] }));
    setIsDirty(true);
  };

  const updateQuizQuestion = (
    idx: number,
    updater: (q: CurriculumQuizQuestion) => CurriculumQuizQuestion
  ) => {
    setDraft((prev) => ({
      ...prev,
      quiz: prev.quiz.map((q, i) => (i === idx ? updater(q) : q)),
    }));
    setIsDirty(true);
  };

  const removeQuizQuestion = (idx: number) => {
    setDraft((prev) => ({ ...prev, quiz: prev.quiz.filter((_, i) => i !== idx) }));
    setIsDirty(true);
  };

  const broadcastUpdate = () => {
    window.dispatchEvent(new CustomEvent('nepalai:curriculum-updated'));
  };

  const handleSaveLesson = async (statusOverride: 'published' | 'draft') => {
    if (!isSuperAdmin) {
      showNotice('error', 'Only Super Admin can save curriculum changes.');
      return;
    }
    if (!draft.titleEn.trim()) {
      showNotice('error', 'English lesson title is required.');
      return;
    }
    setSaving(true);
    try {
      const headers = await getAuthHeaders();
      const payload: CurriculumLessonRecord = {
        ...draft,
        status: statusOverride,
        checklistEn: draft.checklistEn.map((s) => s.trim()).filter(Boolean),
        checklistNe: draft.checklistNe.map((s) => s.trim()).filter(Boolean),
        quiz: draft.quiz
          .filter((q) => q.questionEn.trim() && q.optionsEn.filter((o) => o.trim()).length >= 2)
          .map((q) => {
            const cleanEn = q.optionsEn.map((o) => o.trim()).filter(Boolean);
            const cleanNe = q.optionsNe.map((o) => o.trim()).filter(Boolean);
            return {
              ...q,
              questionEn: q.questionEn.trim(),
              questionNe: q.questionNe.trim() || q.questionEn.trim(),
              optionsEn: cleanEn,
              optionsNe: cleanNe.length === cleanEn.length ? cleanNe : cleanEn,
              correctIndex: Math.min(q.correctIndex, Math.max(0, cleanEn.length - 1)),
            };
          }),
      };

      const res = await safeFetchJson<{ success?: boolean; lesson?: CurriculumLessonRecord; error?: string }>(
        `/api/academy/curriculum/lessons/${encodeURIComponent(draft.chapterId)}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', ...headers },
          body: JSON.stringify(payload),
        }
      );

      if (res.ok && res.data?.lesson) {
        const saved = res.data.lesson;
        setLessons((prev) => {
          const exists = prev.some((l) => l.chapterId === saved.chapterId);
          const next = exists
            ? prev.map((l) => (l.chapterId === saved.chapterId ? saved : l))
            : [...prev, saved];
          return next.sort((a, b) => {
            if (a.level !== b.level) return a.level - b.level;
            const [am, an] = a.chapterId.split('.').map(Number);
            const [bm, bn] = b.chapterId.split('.').map(Number);
            return am === bm ? an - bn : am - bm;
          });
        });
        setDraft(saved);
        setIsDirty(false);
        broadcastUpdate();
        showNotice(
          'success',
          statusOverride === 'published'
            ? `Chapter ${saved.chapterId} published live (v${saved.version}).`
            : `Chapter ${saved.chapterId} saved as draft (v${saved.version}).`
        );
      } else {
        showNotice('error', res.data?.error || 'Failed to save lesson.');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteOrReset = async (chapterId: string) => {
    if (!isSuperAdmin) return;
    setSaving(true);
    try {
      const headers = await getAuthHeaders();
      const res = await safeFetchJson<{ success?: boolean; mode?: string; error?: string }>(
        `/api/academy/curriculum/lessons/${encodeURIComponent(chapterId)}`,
        { method: 'DELETE', headers }
      );
      if (res.ok) {
        setConfirmDeleteId(null);
        setIsDirty(false);
        broadcastUpdate();
        await loadCurriculum();
        showNotice(
          'success',
          res.data?.mode === 'reset_to_default'
            ? `Chapter ${chapterId} reset to default Blueprint lesson.`
            : `Chapter ${chapterId} removed.`
        );
      } else {
        showNotice('error', res.data?.error || 'Failed to remove lesson.');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSettings = async () => {
    if (!isSuperAdmin) return;
    setSavingSettings(true);
    try {
      const headers = await getAuthHeaders();
      const res = await safeFetchJson<{ success?: boolean; settings?: CurriculumSettings; error?: string }>(
        '/api/academy/curriculum/settings',
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', ...headers },
          body: JSON.stringify(settings),
        }
      );
      if (res.ok && res.data?.settings) {
        setSettings(res.data.settings);
        broadcastUpdate();
        showNotice('success', 'Default instructor settings saved.');
      } else {
        showNotice('error', res.data?.error || 'Failed to save settings.');
      }
    } finally {
      setSavingSettings(false);
    }
  };

  const totalQuizQuestions = lessons.reduce((acc, l) => acc + (l.quiz?.length || 0), 0);
  const publishedCount = lessons.filter((l) => l.status === 'published').length;
  const draftCount = lessons.length - publishedCount;
  const isSeededCurrent = seededIds.has(draft.chapterId);

  return (
    <div className="space-y-4">
      {/* Notice Banner */}
      {notice && (
        <div
          className={`px-3.5 py-2.5 rounded-xl border text-xs flex items-center justify-between gap-2 ${
            notice.kind === 'success'
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
              : notice.kind === 'error'
                ? 'border-rose-500/40 bg-rose-500/10 text-rose-200'
                : 'border-sky-400/40 bg-sky-500/10 text-sky-200'
          }`}
        >
          <span>{notice.text}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="text-current opacity-70 hover:opacity-100 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Default Instructor Settings Bar */}
      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold text-white">
            <UserCheck className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <span>Default Academy Instructor & Curriculum Stats</span>
          </div>
          <div className="text-[11px] text-slate-400">
            {publishedCount} Published · {draftCount} Draft · {totalQuizQuestions} Quiz Questions
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-end">
          <div>
            <label className={LABEL_CLS}>Default Instructor Name</label>
            <input
              type="text"
              value={settings.defaultInstructorName}
              disabled={!isSuperAdmin}
              onChange={(e) => setSettings((s) => ({ ...s, defaultInstructorName: e.target.value }))}
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className={LABEL_CLS}>Role (English)</label>
            <input
              type="text"
              value={settings.defaultInstructorRoleEn}
              disabled={!isSuperAdmin}
              onChange={(e) => setSettings((s) => ({ ...s, defaultInstructorRoleEn: e.target.value }))}
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className={LABEL_CLS}>Role (Nepali)</label>
            <input
              type="text"
              value={settings.defaultInstructorRoleNe}
              disabled={!isSuperAdmin}
              onChange={(e) => setSettings((s) => ({ ...s, defaultInstructorRoleNe: e.target.value }))}
              className={INPUT_CLS}
            />
          </div>
          <button
            type="button"
            disabled={!isSuperAdmin || savingSettings}
            onClick={handleSaveSettings}
            className="h-[34px] px-3 rounded-lg bg-sky-500 hover:bg-sky-400 disabled:opacity-45 text-slate-950 font-bold text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
          >
            {savingSettings ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
            <span>Save Instructor</span>
          </button>
        </div>
      </div>

      {/* Filter & Author Bar */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[180px]">
          <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search authored lessons (e.g. 4.11, Tokenization)..."
            className={`${INPUT_CLS} pl-8`}
          />
        </div>
        <select
          value={levelFilter}
          onChange={(e) => setLevelFilter(e.target.value)}
          className="rounded-lg border border-white/10 bg-slate-950/70 px-2.5 py-2 text-xs text-white focus:border-sky-400/60 focus:outline-hidden"
        >
          <option value="all">All Levels</option>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((lvl) => (
            <option key={lvl} value={String(lvl)}>
              Level {lvl}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | 'published' | 'draft')}
          className="rounded-lg border border-white/10 bg-slate-950/70 px-2.5 py-2 text-xs text-white focus:border-sky-400/60 focus:outline-hidden"
        >
          <option value="all">All Status</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </select>
        <button
          type="button"
          disabled={!isSuperAdmin}
          onClick={() => setShowChapterPicker((p) => !p)}
          className="px-3 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-45 text-slate-950 font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Author Blueprint Chapter</span>
        </button>
      </div>

      {/* Blueprint Chapter Picker Drawer */}
      {showChapterPicker && (
        <div className="rounded-xl border border-emerald-500/30 bg-slate-950/90 p-3.5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-emerald-300">
              Select any unauthored Blueprint Chapter ({unauthoredBlueprintChapters.length} available)
            </span>
            <button
              type="button"
              onClick={() => setShowChapterPicker(false)}
              className="text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <input
            type="text"
            value={pickerSearch}
            onChange={(e) => setPickerSearch(e.target.value)}
            placeholder="Filter by chapter ID or topic (e.g. 0.2, 5.1, RAG, Agents)..."
            className={INPUT_CLS}
          />
          <div className="max-h-48 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-1.5 pr-1">
            {unauthoredBlueprintChapters.slice(0, 60).map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => startNewChapter(ch)}
                className="text-left p-2 rounded-lg border border-white/10 bg-white/[0.03] hover:border-emerald-400/50 hover:bg-emerald-500/10 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-sky-300">
                  <span>Ch {ch.id}</span>
                  <span>Level {ch.level}</span>
                </div>
                <div className="text-xs font-semibold text-white truncate">{ch.titleEn}</div>
                <div className="text-[10px] text-slate-400 truncate">{ch.subtopics}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Split Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: Lesson List */}
        <div className="lg:col-span-4 rounded-xl border border-white/10 bg-white/[0.03] p-2.5 space-y-1.5 max-h-[600px] overflow-y-auto">
          {loading ? (
            <div className="py-10 flex items-center justify-center gap-2 text-slate-400 text-xs">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Loading curriculum...</span>
            </div>
          ) : filteredLessons.length === 0 ? (
            <div className="py-8 text-center text-slate-400 text-xs">No matching lessons.</div>
          ) : (
            filteredLessons.map((lesson) => {
              const active = lesson.chapterId === selectedChapterId;
              return (
                <button
                  key={lesson.chapterId}
                  type="button"
                  onClick={() => selectLesson(lesson)}
                  className={`w-full text-left p-2.5 rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? 'border-sky-400/60 bg-sky-500/15 text-white'
                      : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.05] text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                    <span className="font-bold text-sky-300">
                      Ch {lesson.chapterId} · L{lesson.level}
                    </span>
                    <span
                      className={`font-sans font-semibold ${
                        lesson.status === 'published' ? 'text-emerald-400' : 'text-amber-300'
                      }`}
                    >
                      {lesson.status === 'published' ? 'Published' : 'Draft'} · v{lesson.version}
                    </span>
                  </div>
                  <div className="text-xs font-semibold truncate mt-0.5">{lesson.titleEn}</div>
                  <div className="text-[10px] text-slate-400 flex items-center gap-2 mt-0.5">
                    <span>{lesson.estimatedMinutes}m</span>
                    <span>·</span>
                    <span>{lesson.quiz?.length || 0} Qs</span>
                    {lesson.isCustomOverride && (
                      <>
                        <span>·</span>
                        <span className="text-emerald-300">Edited</span>
                      </>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right: Bilingual Lesson Editor */}
        <div className="lg:col-span-8 rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-4">
          {/* Editor Header & Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <FileEdit className="h-4 w-4 text-sky-400" />
              <span className="text-sm font-bold text-white">
                Chapter {draft.chapterId} · Level {draft.level}
              </span>
              {isDirty && (
                <span className="text-[10px] font-semibold text-amber-300">• Unsaved changes</span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPreviewLang('en')}
                className="px-2.5 py-1.5 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/10 text-white text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>Preview EN</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewLang('ne')}
                className="px-2.5 py-1.5 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/10 text-white text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Preview ने</span>
              </button>
              <button
                type="button"
                disabled={!isSuperAdmin || saving}
                onClick={() => handleSaveLesson('draft')}
                className="px-2.5 py-1.5 rounded-lg border border-amber-400/40 bg-amber-500/15 hover:bg-amber-500/25 disabled:opacity-45 text-amber-200 text-[11px] font-semibold cursor-pointer"
              >
                Save Draft
              </button>
              <button
                type="button"
                disabled={!isSuperAdmin || saving}
                onClick={() => handleSaveLesson('published')}
                className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-45 text-slate-950 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
                <span>Save & Publish</span>
              </button>
            </div>
          </div>

          {/* Core Metadata */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div>
              <label className={LABEL_CLS}>Difficulty</label>
              <select
                value={draft.difficulty}
                onChange={(e) =>
                  updateField('difficulty', e.target.value as CurriculumLessonRecord['difficulty'])
                }
                className={INPUT_CLS}
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label className={LABEL_CLS}>Study Minutes</label>
              <input
                type="number"
                min={5}
                max={180}
                value={draft.estimatedMinutes}
                onChange={(e) => updateField('estimatedMinutes', Number(e.target.value) || 15)}
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Version</label>
              <input
                type="text"
                value={draft.version}
                onChange={(e) => updateField('version', e.target.value)}
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Instructor Name</label>
              <input
                type="text"
                value={draft.instructorName}
                onChange={(e) => updateField('instructorName', e.target.value)}
                className={INPUT_CLS}
              />
            </div>
          </div>

          {/* Bilingual Titles & Subtitles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className={LABEL_CLS}>Title (English)</label>
              <input
                type="text"
                value={draft.titleEn}
                onChange={(e) => updateField('titleEn', e.target.value)}
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Title (Nepali)</label>
              <input
                type="text"
                value={draft.titleNe}
                onChange={(e) => updateField('titleNe', e.target.value)}
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Subtitle (English)</label>
              <input
                type="text"
                value={draft.subtitleEn}
                onChange={(e) => updateField('subtitleEn', e.target.value)}
                className={INPUT_CLS}
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Subtitle (Nepali)</label>
              <input
                type="text"
                value={draft.subtitleNe}
                onChange={(e) => updateField('subtitleNe', e.target.value)}
                className={INPUT_CLS}
              />
            </div>
          </div>

          {/* 5-Step Bilingual Body Fields */}
          {(
            [
              ['Step 1 · Simple Explanation', 'simpleExplanationEn', 'simpleExplanationNe', 3],
              ['Step 2 · Nepal Real-World Analogy', 'analogyEn', 'analogyNe', 3],
              ['Step 3 · Technical Deep Dive', 'technicalDeepDiveEn', 'technicalDeepDiveNe', 3],
              ['Worked Example', 'workedExampleEn', 'workedExampleNe', 2],
            ] as const
          ).map(([heading, enKey, neKey, rows]) => (
            <div key={enKey} className="space-y-1.5">
              <div className="text-[11px] font-bold text-sky-300">{heading}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <textarea
                  rows={rows}
                  value={draft[enKey]}
                  placeholder="English..."
                  onChange={(e) => updateField(enKey, e.target.value)}
                  className={INPUT_CLS}
                />
                <textarea
                  rows={rows}
                  value={draft[neKey]}
                  placeholder="नेपाली..."
                  onChange={(e) => updateField(neKey, e.target.value)}
                  className={INPUT_CLS}
                />
              </div>
            </div>
          ))}

          {/* Step 4: Practical Checklist Rows */}
          <div className="space-y-2 pt-2 border-t border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-emerald-300">
                Step 4 · Practical Checklist ({Math.max(draft.checklistEn.length, draft.checklistNe.length)})
              </span>
              <button
                type="button"
                onClick={addChecklistRow}
                className="text-[11px] font-semibold text-emerald-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="h-3 w-3" />
                <span>Add item</span>
              </button>
            </div>
            <div className="space-y-2">
              {Array.from({ length: Math.max(draft.checklistEn.length, draft.checklistNe.length) }).map(
                (_, idx) => (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-2 items-center">
                    <input
                      type="text"
                      value={draft.checklistEn[idx] || ''}
                      placeholder={`Checklist #${idx + 1} (English)`}
                      onChange={(e) => updateChecklistItem('en', idx, e.target.value)}
                      className={INPUT_CLS}
                    />
                    <input
                      type="text"
                      value={draft.checklistNe[idx] || ''}
                      placeholder={`अभ्यास #${idx + 1} (नेपाली)`}
                      onChange={(e) => updateChecklistItem('ne', idx, e.target.value)}
                      className={INPUT_CLS}
                    />
                    <button
                      type="button"
                      onClick={() => removeChecklistRow(idx)}
                      aria-label="Remove checklist row"
                      className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Step 5: Quiz Question Bank */}
          <div className="space-y-3 pt-2 border-t border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-amber-300">
                Step 5 · Bilingual Quiz Question Bank ({draft.quiz.length})
              </span>
              <button
                type="button"
                onClick={addQuizQuestion}
                className="text-[11px] font-semibold text-amber-300 hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="h-3 w-3" />
                <span>Add question</span>
              </button>
            </div>

            {draft.quiz.map((q, qIdx) => (
              <div
                key={q.id}
                className="rounded-lg border border-white/10 bg-slate-950/50 p-3 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-white">Question {qIdx + 1}</span>
                  <div className="flex items-center gap-3">
                    <label className="text-[10px] text-slate-300 flex items-center gap-1.5">
                      <span>Correct Option:</span>
                      <select
                        value={q.correctIndex}
                        onChange={(e) =>
                          updateQuizQuestion(qIdx, (prev) => ({
                            ...prev,
                            correctIndex: Number(e.target.value),
                          }))
                        }
                        className="rounded border border-white/15 bg-slate-900 px-1.5 py-0.5 text-white"
                      >
                        {q.optionsEn.map((_, optIdx) => (
                          <option key={optIdx} value={optIdx}>
                            Option {optIdx + 1}
                          </option>
                        ))}
                      </select>
                    </label>
                    <button
                      type="button"
                      onClick={() => removeQuizQuestion(qIdx)}
                      className="text-rose-400 hover:text-rose-300 cursor-pointer"
                      aria-label="Delete question"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={q.questionEn}
                    placeholder="Question (English)"
                    onChange={(e) =>
                      updateQuizQuestion(qIdx, (prev) => ({ ...prev, questionEn: e.target.value }))
                    }
                    className={INPUT_CLS}
                  />
                  <input
                    type="text"
                    value={q.questionNe}
                    placeholder="प्रश्न (नेपाली)"
                    onChange={(e) =>
                      updateQuizQuestion(qIdx, (prev) => ({ ...prev, questionNe: e.target.value }))
                    }
                    className={INPUT_CLS}
                  />
                </div>

                <div className="space-y-1.5">
                  {Array.from({ length: Math.max(4, q.optionsEn.length) }).map((_, optIdx) => (
                    <div key={optIdx} className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={q.optionsEn[optIdx] || ''}
                        placeholder={`Option ${optIdx + 1} (EN)${optIdx === q.correctIndex ? ' ✓' : ''}`}
                        onChange={(e) =>
                          updateQuizQuestion(qIdx, (prev) => {
                            const next = [...prev.optionsEn];
                            next[optIdx] = e.target.value;
                            return { ...prev, optionsEn: next };
                          })
                        }
                        className={INPUT_CLS}
                      />
                      <input
                        type="text"
                        value={q.optionsNe[optIdx] || ''}
                        placeholder={`विकल्प ${optIdx + 1} (ने)${optIdx === q.correctIndex ? ' ✓' : ''}`}
                        onChange={(e) =>
                          updateQuizQuestion(qIdx, (prev) => {
                            const next = [...prev.optionsNe];
                            next[optIdx] = e.target.value;
                            return { ...prev, optionsNe: next };
                          })
                        }
                        className={INPUT_CLS}
                      />
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={q.explanationEn}
                    placeholder="Answer explanation (English)"
                    onChange={(e) =>
                      updateQuizQuestion(qIdx, (prev) => ({ ...prev, explanationEn: e.target.value }))
                    }
                    className={INPUT_CLS}
                  />
                  <input
                    type="text"
                    value={q.explanationNe}
                    placeholder="उत्तरको व्याख्या (नेपाली)"
                    onChange={(e) =>
                      updateQuizQuestion(qIdx, (prev) => ({ ...prev, explanationNe: e.target.value }))
                    }
                    className={INPUT_CLS}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Destructive / Reset Bar */}
          {isSuperAdmin && authoredIds.has(draft.chapterId) && (
            <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] text-slate-400">
                {draft.isCustomOverride && isSeededCurrent
                  ? 'Custom override active over the seeded Blueprint lesson.'
                  : isSeededCurrent
                    ? 'Seeded Blueprint lesson (Level 0–4).'
                    : 'Custom admin-authored lesson.'}
              </span>
              {confirmDeleteId === draft.chapterId ? (
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-rose-300">Confirm?</span>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => handleDeleteOrReset(draft.chapterId)}
                    className="px-2.5 py-1 rounded bg-rose-500 hover:bg-rose-400 text-white text-[11px] font-bold cursor-pointer"
                  >
                    Yes, {draft.isCustomOverride && isSeededCurrent ? 'Reset' : 'Delete'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(null)}
                    className="px-2.5 py-1 rounded border border-white/15 text-slate-300 text-[11px] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(draft.chapterId)}
                  className="text-[11px] font-semibold text-rose-400 hover:text-rose-300 inline-flex items-center gap-1 cursor-pointer"
                >
                  {draft.isCustomOverride && isSeededCurrent ? (
                    <>
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Reset to Default</span>
                    </>
                  ) : (
                    <>
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete Lesson</span>
                    </>
                  )}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Live Preview Modal */}
      {previewLang && (
        <BlueprintLessonModal
          lesson={draft}
          theme="dark"
          language={previewLang}
          onClose={() => setPreviewLang(null)}
        />
      )}
    </div>
  );
};
