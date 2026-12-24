import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  FolderKanban,
  Plus,
  Printer,
  Trash2,
  X,
} from 'lucide-react';
import { Language, ThemeMode } from '../../types';
import { BLUEPRINT_PROJECTS, BlueprintProject } from '../../data/academyBlueprintCurriculum';
import { CAREER_TRACKS, INTERVIEW_DECK_CLEAN } from '../../data/growthHubContent';
import { LearnerGrowthState, PortfolioProject } from '../../utils/learnerGrowthStore';

// ============================================================================
// 1. PROJECT LAB & DIGITAL PORTFOLIO
// ============================================================================

export const ProjectsPortfolioTab: React.FC<{
  theme: ThemeMode;
  language: Language;
  state: LearnerGrowthState;
  onUpdateState: (updater: (prev: LearnerGrowthState) => LearnerGrowthState) => void;
  onOpenAcademyProjects: () => void;
}> = ({ theme, language, state, onUpdateState, onOpenAcademyProjects }) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const formRef = useRef<HTMLFormElement>(null);
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [skillsText, setSkillsText] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [visFilter, setVisFilter] = useState<'all' | 'private' | 'ready-to-share'>('all');
  const [activeBrief, setActiveBrief] = useState<BlueprintProject | null>(null);

  const surface = isDark
    ? 'bg-[#0F2040] border-blue-300/[0.14] text-white'
    : 'bg-white border-[#D9E6F7] text-[#0A254E]';
  const subSurface = isDark
    ? 'bg-[#08152B] border-blue-300/[0.12]'
    : 'bg-[#F5F9FF] border-[#DCE7F6]';

  const filteredPortfolio = useMemo(
    () =>
      visFilter === 'all'
        ? state.portfolio
        : state.portfolio.filter((p) => p.visibility === visFilter),
    [state.portfolio, visFilter]
  );

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;
    const item: PortfolioProject = {
      id: `proj-${Date.now()}`,
      title: title.trim(),
      summary: summary.trim(),
      skills: skillsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 8),
      linkUrl: linkUrl.trim(),
      visibility: 'private',
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    onUpdateState((prev) => ({
      ...prev,
      portfolio: [item, ...prev.portfolio],
    }));
    setTitle('');
    setSummary('');
    setSkillsText('');
    setLinkUrl('');
  };

  const handleStartFromBrief = (brief: BlueprintProject) => {
    setTitle(isNe ? brief.titleNe : brief.titleEn);
    setSummary(
      `Goal: ${isNe ? brief.outcomesNe : brief.outcomesEn}\nEvidence: ${isNe ? brief.evidenceNe : brief.evidenceEn}`
    );
    setSkillsText(`Module ${brief.levelRange}, Documentation, Testing`);
    setActiveBrief(null);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleToggleVisibility = (id: string) => {
    onUpdateState((prev) => ({
      ...prev,
      portfolio: prev.portfolio.map((p) =>
        p.id === id
          ? { ...p, visibility: p.visibility === 'private' ? 'ready-to-share' : 'private' }
          : p
      ),
    }));
  };

  const handleDelete = (id: string) => {
    onUpdateState((prev) => ({
      ...prev,
      portfolio: prev.portfolio.filter((p) => p.id !== id),
    }));
  };

  const downloadBlob = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJson = () => {
    downloadBlob(JSON.stringify(state.portfolio, null, 2), 'nepalai-portfolio.json', 'application/json');
  };

  const handleExportMd = () => {
    const md = [
      '# My NepalAI Digital Portfolio',
      '',
      ...state.portfolio.map(
        (p) =>
          `## ${p.title}\n- **Status:** ${p.visibility}\n- **Updated:** ${p.updatedAt}\n- **Skills:** ${p.skills.join(', ') || '—'}\n${p.linkUrl ? `- **Link:** ${p.linkUrl}\n` : ''}\n${p.summary}\n`
      ),
    ].join('\n');
    downloadBlob(md, 'nepalai-portfolio.md', 'text/markdown');
  };

  return (
    <div className="space-y-6">
      {/* Personal Portfolio Builder */}
      <section className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${surface}`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
              <FolderKanban className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isNe ? 'निजी डिफल्ट · सुरक्षित' : 'Private by default · export anytime'}</span>
            </div>
            <h2 className="text-xl font-extrabold font-display mt-0.5">
              {isNe ? 'मेरो डिजिटल पोर्टफोलियो' : 'My Digital Portfolio'}
            </h2>
          </div>

          {state.portfolio.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#CBD8EA] dark:border-white/15 text-xs font-semibold cursor-pointer hover:bg-slate-100 dark:hover:bg-white/10"
              >
                <Download className="h-3.5 w-3.5" />
                <span>JSON</span>
              </button>
              <button
                type="button"
                onClick={handleExportMd}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#CBD8EA] dark:border-white/15 text-xs font-semibold cursor-pointer hover:bg-slate-100 dark:hover:bg-white/10"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Markdown</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0A3572] hover:bg-[#0D4491] text-white text-xs font-semibold cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>{isNe ? 'प्रिन्ट' : 'Print'}</span>
              </button>
            </div>
          )}
        </div>

        <form ref={formRef} onSubmit={handleAddProject} className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={isNe ? 'प्रोजेक्टको नाम (उदा. VAT Bill OCR Helper)' : 'Project title (e.g. VAT Bill OCR Helper)'}
            className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm ${
              isDark ? 'bg-[#08152B] border-blue-300/15 text-white' : 'bg-[#F8FBFF] border-[#D5E2F3] text-slate-900'
            }`}
          />
          <input
            type="text"
            value={skillsText}
            onChange={(e) => setSkillsText(e.target.value)}
            placeholder={isNe ? 'सीपहरू (कमा दिएर: Prompting, SQL, Security)' : 'Skills (comma-separated: Prompting, SQL, Security)'}
            className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm ${
              isDark ? 'bg-[#08152B] border-blue-300/15 text-white' : 'bg-[#F8FBFF] border-[#D5E2F3] text-slate-900'
            }`}
          />
          <input
            type="url"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder={isNe ? 'GitHub वा डेमो लिङ्क (ऐच्छिक)' : 'Demo or GitHub URL (optional)'}
            className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm md:col-span-2 ${
              isDark ? 'bg-[#08152B] border-blue-300/15 text-white' : 'bg-[#F8FBFF] border-[#D5E2F3] text-slate-900'
            }`}
          />
          <textarea
            required
            rows={3}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder={
              isNe
                ? 'समस्या, प्रयोग गरेका उपकरण, परीक्षण र प्रमाणित नतिजा स्पष्ट लेख्नुहोस्...'
                : 'Describe the problem solved, tools used, tests run, and what you learned...'
            }
            className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm md:col-span-2 ${
              isDark ? 'bg-[#08152B] border-blue-300/15 text-white' : 'bg-[#F8FBFF] border-[#D5E2F3] text-slate-900'
            }`}
          />
          <div className="md:col-span-2 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{isNe ? 'पोर्टफोलियोमा थप्नुहोस्' : 'Add to Portfolio'}</span>
            </button>
          </div>
        </form>

        {/* Visibility Filter */}
        {state.portfolio.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {(['all', 'private', 'ready-to-share'] as const).map((f) => {
              const label =
                f === 'all'
                  ? isNe ? `सबै (${state.portfolio.length})` : `All (${state.portfolio.length})`
                  : f === 'private'
                    ? isNe ? 'निजी' : 'Private'
                    : isNe ? 'सेयर गर्न तयार' : 'Ready to Share';
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setVisFilter(f)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                    visFilter === f
                      ? 'bg-[#0E63E5] border-[#0E63E5] text-white'
                      : isDark
                        ? 'bg-[#08152B] border-blue-300/15 text-slate-300'
                        : 'bg-[#F8FBFF] border-[#D5E2F3] text-slate-700'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}

        {filteredPortfolio.length === 0 ? (
          <div className={`p-6 rounded-xl border text-center text-xs ${subSurface} ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {state.portfolio.length === 0
              ? isNe
                ? 'तपाईंको पोर्टफोलियो अहिले खाली छ। तलको कुनै गाइडेड प्रोजेक्ट ब्रिफबाट "मस्यौदा सुरु गर्नुहोस्" थिच्नुहोस् वा आफैं थप्नुहोस्।'
                : 'Your portfolio is empty right now. Click any guided Academy brief below to pre-fill a draft, or add your own project above.'
              : isNe
                ? 'यो फिल्टरमा कुनै प्रोजेक्ट छैन।'
                : 'No projects match this visibility filter.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredPortfolio.map((item) => (
              <article key={item.id} className={`p-4 rounded-xl border flex flex-col justify-between gap-3 ${subSurface}`}>
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold font-display">{item.title}</h3>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      aria-label="Delete project"
                      className="text-slate-400 hover:text-rose-500 cursor-pointer shrink-0"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className={`text-xs whitespace-pre-line leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {item.summary}
                  </p>
                  {item.skills.length > 0 && (
                    <div className="text-[11px] font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
                      {item.skills.join(' · ')}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#DCE7F6] dark:border-white/10 text-[11px]">
                  <button
                    type="button"
                    onClick={() => handleToggleVisibility(item.id)}
                    className={`font-semibold cursor-pointer ${
                      item.visibility === 'ready-to-share'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-slate-600 dark:text-slate-300 hover:text-[#0E63E5]'
                    }`}
                  >
                    {item.visibility === 'private'
                      ? isNe ? 'निजी (Private) · बदल्न क्लिक' : 'Private · click to mark Ready'
                      : isNe ? 'सेयर गर्न तयार' : 'Ready to share'}
                  </button>
                  <div className="flex items-center gap-3">
                    <span className="text-slate-400 tabular-nums">{item.updatedAt}</span>
                    {item.linkUrl && (
                      <a
                        href={item.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#0E63E5] dark:text-[#60A5FA] hover:underline"
                      >
                        <span>{isNe ? 'लिङ्क' : 'Open'}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Connected Academy Project Lab — Interactive Brief Explorer */}
      <section className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${surface}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-extrabold font-display">
              {isNe ? 'एकेडेमी प्रोजेक्ट प्रयोगशाला (८ गाइडेड ब्रिफ)' : 'Academy Project Lab (8 Interactive Briefs)'}
            </h3>
            <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {isNe
                ? 'कुनै प्रोजेक्टमा क्लिक गरी पूरा परिणाम र प्रमाण विवरण हेर्नुहोस् र सीधै पोर्टफोलियो मस्यौदा सुरु गर्नुहोस्।'
                : 'Click any project card to inspect full outcomes & evidence criteria, then start a draft directly in your portfolio.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAcademyProjects}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0A3572] hover:bg-[#0D4491] text-white text-xs font-semibold cursor-pointer"
          >
            <span>{isNe ? 'पूर्ण प्रोजेक्ट ल्याब खोल्नुहोस्' : 'Open Full Academy Lab'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {BLUEPRINT_PROJECTS.map((proj) => {
            const isActive = activeBrief?.number === proj.number;
            return (
              <button
                key={proj.number}
                type="button"
                onClick={() => setActiveBrief(proj)}
                className={`text-left p-4 rounded-xl border space-y-1.5 cursor-pointer transition-all ${
                  isActive
                    ? isDark
                      ? 'bg-[#173262] border-[#60A5FA]'
                      : 'bg-[#EEF5FF] border-[#0E63E5]'
                    : `${subSurface} hover:border-[#0E63E5]/50`
                }`}
              >
                <div className="text-[11px] font-semibold text-[#0E63E5] dark:text-[#60A5FA] tabular-nums">
                  {proj.number} · {proj.levelRange}
                </div>
                <div className="text-xs font-bold leading-snug">
                  {isNe ? proj.titleNe : proj.titleEn}
                </div>
                <p className={`text-[11px] line-clamp-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {isNe ? proj.outcomesNe : proj.outcomesEn}
                </p>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0E63E5] dark:text-[#60A5FA] pt-1">
                  <span>{isNe ? 'पूरा ब्रिफ हेर्नुहोस्' : 'Inspect brief'}</span>
                  <ArrowRight className="h-3 w-3" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Brief Detail Panel */}
        {activeBrief && (
          <div className={`p-5 rounded-xl border-2 border-[#0E63E5]/40 space-y-3 ${subSurface}`}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-[#0E63E5] dark:text-[#60A5FA] tabular-nums">
                  {activeBrief.number} · {activeBrief.levelRange}
                </div>
                <h4 className="text-base font-extrabold font-display mt-0.5">
                  {isNe ? activeBrief.titleNe : activeBrief.titleEn}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setActiveBrief(null)}
                aria-label="Close brief"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 dark:hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
              <div className="space-y-1">
                <div className="font-bold">{isNe ? 'सिकाइ परिणामहरू (Outcomes)' : 'Expected Outcomes'}</div>
                <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                  {isNe ? activeBrief.outcomesNe : activeBrief.outcomesEn}
                </p>
              </div>
              <div className="space-y-1">
                <div className="font-bold">{isNe ? 'प्रमाण र बुझाउने ढाँचा (Evidence)' : 'Verification Evidence'}</div>
                <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                  {isNe ? activeBrief.evidenceNe : activeBrief.evidenceEn}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => handleStartFromBrief(activeBrief)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs font-semibold cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{isNe ? 'पोर्टफोलियोमा मस्यौदा सुरु गर्नुहोस्' : 'Start Draft in My Portfolio'}</span>
              </button>
              <button
                type="button"
                onClick={onOpenAcademyProjects}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#CBD8EA] dark:border-white/15 text-xs font-semibold cursor-pointer hover:bg-slate-100 dark:hover:bg-white/10"
              >
                <span>{isNe ? 'एकेडेमी रुब्रिक खोल्नुहोस्' : 'View Academy Rubric'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

// ============================================================================
// 2. CAREER DEVELOPMENT CENTRE
// ============================================================================

const INTERVIEW_NOTES_KEY = 'nepalai_interview_notes_v1';

function loadInterviewNotes(): Record<string, string> {
  try {
    const raw = localStorage.getItem(INTERVIEW_NOTES_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, string>;
  } catch {
    return {};
  }
}

export const CareerCentreTab: React.FC<{
  theme: ThemeMode;
  language: Language;
  state: LearnerGrowthState;
  onUpdateState: (updater: (prev: LearnerGrowthState) => LearnerGrowthState) => void;
}> = ({ theme, language, state, onUpdateState }) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const [selectedRoleId, setSelectedRoleId] = useState(CAREER_TRACKS[0].id);
  const [cvTemplate, setCvTemplate] = useState<'modern' | 'minimal'>('modern');
  const [previewMode, setPreviewMode] = useState<'cv' | 'cover'>('cv');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [ivFilter, setIvFilter] = useState<'All' | 'Behavioral' | 'Technical' | 'Remote & Nepal'>('All');
  const [revealedTips, setRevealedTips] = useState<Record<string, boolean>>({});
  const [ivNotes, setIvNotes] = useState<Record<string, string>>(() => loadInterviewNotes());

  const selectedRole = CAREER_TRACKS.find((r) => r.id === selectedRoleId) || CAREER_TRACKS[0];
  const cv = state.cvDraft;

  const surface = isDark
    ? 'bg-[#0F2040] border-blue-300/[0.14] text-white'
    : 'bg-white border-[#D9E6F7] text-[#0A254E]';
  const subSurface = isDark
    ? 'bg-[#08152B] border-blue-300/[0.12]'
    : 'bg-[#F5F9FF] border-[#DCE7F6]';
  const inputCls = `w-full px-3 py-2 rounded-xl border text-xs sm:text-sm ${
    isDark ? 'bg-[#08152B] border-blue-300/15 text-white' : 'bg-[#F8FBFF] border-[#D5E2F3] text-slate-900'
  }`;

  const checkedSkillsForRole = selectedRole.skills.filter((sk) =>
    state.careerSkillChecks.includes(`${selectedRole.id}:${sk}`)
  );
  const readinessPct = Math.round((checkedSkillsForRole.length / selectedRole.skills.length) * 100);

  const toggleSkill = (skillKey: string) => {
    onUpdateState((prev) => ({
      ...prev,
      careerSkillChecks: prev.careerSkillChecks.includes(skillKey)
        ? prev.careerSkillChecks.filter((s) => s !== skillKey)
        : [...prev.careerSkillChecks, skillKey],
    }));
  };

  const updateCv = (field: keyof typeof cv, value: string) => {
    onUpdateState((prev) => ({
      ...prev,
      cvDraft: { ...prev.cvDraft, [field]: value },
    }));
  };

  const updateIvNote = (id: string, value: string) => {
    setIvNotes((prev) => {
      const next = { ...prev, [id]: value };
      try {
        localStorage.setItem(INTERVIEW_NOTES_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const resolvedSkills = cv.skills.trim()
    ? cv.skills.split(',').map((s) => s.trim()).filter(Boolean)
    : checkedSkillsForRole.length > 0
      ? checkedSkillsForRole
      : selectedRole.skills.slice(0, 4);

  const plainCvText = [
    cv.fullName || '[Your Full Name]',
    `${cv.roleTitle || selectedRole.titleEn} · ${cv.location || 'Nepal'}`,
    `${cv.email || '[email]'} · ${cv.phone || '[phone]'}`,
    '',
    'SUMMARY',
    cv.summary || 'Write a concise, honest summary of your practical skills and verified projects.',
    '',
    'SKILLS',
    resolvedSkills.join(', '),
    '',
    'PROJECTS & EXPERIENCE',
    cv.experience || '- Add real projects, internships, or volunteer work with measurable outcomes.',
    '',
    'EDUCATION',
    cv.education || '- Add your confirmed school, college, or completed courses.',
  ].join('\n');

  const coverLetterText = [
    `Subject: Application for ${cv.roleTitle || selectedRole.titleEn} — ${cv.fullName || '[Your Name]'}`,
    '',
    `Namaste Hiring Team,`,
    '',
    `I am applying for the ${cv.roleTitle || selectedRole.titleEn} role. ${
      cv.summary ||
      `I have been actively developing hands-on capability in ${resolvedSkills.slice(0, 4).join(', ')} through practical projects and structured self-study.`
    }`,
    '',
    cv.coverLetterNote
      ? cv.coverLetterNote
      : `Recent evidence I can walk through: ${cv.experience ? cv.experience.split('\n')[0] : selectedRole.portfolioBriefEn}`,
    '',
    `I value honest communication, verifying my work carefully, and learning quickly with feedback. I have attached my concise CV and would welcome a short conversation.`,
    '',
    `Kind regards,`,
    `${cv.fullName || '[Your Name]'}`,
    `${cv.location || 'Nepal'} · ${cv.email || '[email]'} · ${cv.phone || '[phone]'}`,
  ].join('\n');

  const atsChecks = [
    { label: isNe ? 'पूरा नाम र इमेल' : 'Full name & contact email', pass: Boolean(cv.fullName.trim() && cv.email.trim()) },
    { label: isNe ? 'लक्ष्य भूमिका स्पष्ट' : 'Target role headline', pass: Boolean(cv.roleTitle.trim()) },
    { label: isNe ? 'कम्तीमा ४ सीप' : '4+ concrete skills listed', pass: resolvedSkills.length >= 4 && Boolean(cv.skills.trim() || checkedSkillsForRole.length >= 4) },
    { label: isNe ? 'छोटो इमान्दार सारांश (४०+ अक्षर)' : 'Brief summary (40+ chars)', pass: cv.summary.trim().length >= 40 },
    { label: isNe ? 'वास्तविक प्रोजेक्ट वा अनुभव' : 'Confirmed project / experience', pass: cv.experience.trim().length >= 20 },
  ];

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  };

  const handleDownloadTxt = (text: string, filename: string) => {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const visibleInterview = useMemo(
    () => (ivFilter === 'All' ? INTERVIEW_DECK_CLEAN : INTERVIEW_DECK_CLEAN.filter((q) => q.cat === ivFilter)),
    [ivFilter]
  );

  return (
    <div className="space-y-6">
      {/* 1. 6 Deep Career Tracks + Skill Readiness */}
      <section className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${surface}`}>
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
            <Briefcase className="h-3.5 w-3.5" />
            <span>
              {isNe
                ? '६ करियर ट्र्याक · इमान्दार सीप तयारी (नक्कली जागिर ग्यारेन्टी छैन)'
                : '6 Career Tracks · honest readiness mapping (zero fake job guarantees)'}
            </span>
          </div>
          <h2 className="text-xl font-extrabold font-display mt-0.5">
            {isNe ? 'भूमिका अन्वेषण र सीप मिलान' : 'Role Explorer & Readiness Tracker'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {CAREER_TRACKS.map((r) => {
            const count = r.skills.filter((s) => state.careerSkillChecks.includes(`${r.id}:${s}`)).length;
            const active = selectedRoleId === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedRoleId(r.id)}
                className={`text-left p-4 rounded-xl border cursor-pointer transition-all space-y-1 ${
                  active
                    ? 'bg-[#0E63E5] border-[#0E63E5] text-white'
                    : isDark
                      ? 'bg-[#08152B] border-blue-300/12 text-slate-200 hover:border-blue-300/35'
                      : 'bg-[#F8FBFF] border-[#DCE7F6] text-slate-800 hover:border-[#0E63E5]/45'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-bold leading-snug">
                    {isNe ? r.titleNe : r.titleEn}
                  </span>
                  <span className={`text-[11px] font-bold tabular-nums shrink-0 ${active ? 'text-blue-100' : 'text-[#0E63E5] dark:text-[#60A5FA]'}`}>
                    {count}/{r.skills.length}
                  </span>
                </div>
                <div className={`text-[11px] ${active ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>
                  {isNe ? r.demandNoteNe : r.demandNoteEn}
                </div>
              </button>
            );
          })}
        </div>

        <div className={`p-5 rounded-xl border grid grid-cols-1 lg:grid-cols-12 gap-5 ${subSurface}`}>
          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold">
                {isNe ? 'मुख्य ८ सीपहरू (प्रमाणित भएको टिक गर्नुहोस्)' : '8 Core Skills (check what you can demonstrate)'}
              </div>
              <span className="text-xs font-extrabold text-[#0E63E5] dark:text-[#60A5FA] tabular-nums">
                {readinessPct}% {isNe ? 'तयार' : 'ready'}
              </span>
            </div>
            <div className="h-2 rounded-full bg-[#DCE7F6] dark:bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#0E63E5] dark:bg-[#60A5FA] transition-all duration-300"
                style={{ width: `${readinessPct}%` }}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {selectedRole.skills.map((sk) => {
                const key = `${selectedRole.id}:${sk}`;
                const checked = state.careerSkillChecks.includes(key);
                return (
                  <label
                    key={key}
                    className={`flex items-center gap-2 p-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                      checked
                        ? isDark
                          ? 'bg-[#173262] border-[#60A5FA]/50 text-white'
                          : 'bg-[#EEF5FF] border-[#0E63E5]/40 text-[#0A3572]'
                        : isDark
                          ? 'bg-[#0F2040] border-white/10'
                          : 'bg-white border-[#E2ECF8]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleSkill(key)}
                      className="accent-[#0E63E5]"
                    />
                    <span className={checked ? 'font-semibold' : ''}>{sk}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3 text-xs leading-relaxed">
            <div className="space-y-1">
              <div className="font-bold text-[#0E63E5] dark:text-[#60A5FA]">
                {isNe ? 'दैनिक काम कस्तो हुन्छ?' : 'Day-in-the-Life Overview'}
              </div>
              <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                {isNe ? selectedRole.dayInLifeNe : selectedRole.dayInLifeEn}
              </p>
            </div>
            <div className="space-y-1">
              <div className="font-bold text-[#0E63E5] dark:text-[#60A5FA]">
                {isNe ? 'सिफारिस पोर्टफोलियो प्रमाण' : 'Portfolio Brief That Proves Readiness'}
              </div>
              <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                {isNe ? selectedRole.portfolioBriefNe : selectedRole.portfolioBriefEn}
              </p>
            </div>
            <div className="pt-2 border-t border-[#DCE7F6] dark:border-white/10 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {isNe ? 'जडित एकेडेमी मार्ग:' : 'Recommended Path:'}{' '}
              <span className={isDark ? 'text-slate-200' : 'text-[#0A254E]'}>{selectedRole.academyHintEn}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Live 2-Template CV & Cover Letter Builder */}
      <section className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${surface}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-extrabold font-display">
              {isNe ? 'CV र कभर लेटर स्टुडियो (२ टेम्प्लेट)' : 'CV & Cover Letter Studio (2 Templates)'}
            </h3>
            <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {isNe
                ? 'प्रमाणित विवरण मात्र भर्नुहोस्। नतिजा सीधै कपी, डाउनलोड वा प्रिन्ट गर्न सकिन्छ।'
                : 'Uses only facts you confirm. Switch templates, check ATS essentials, and print cleanly to PDF.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleCopy(previewMode, previewMode === 'cv' ? plainCvText : coverLetterText)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#CBD8EA] dark:border-white/15 text-xs font-semibold cursor-pointer hover:bg-slate-100 dark:hover:bg-white/10"
            >
              {copiedKey === previewMode ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedKey === previewMode ? (isNe ? 'कपी भयो' : 'Copied') : (isNe ? 'कपी' : 'Copy')}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                handleDownloadTxt(
                  previewMode === 'cv' ? plainCvText : coverLetterText,
                  previewMode === 'cv' ? 'nepalai-cv.txt' : 'nepalai-cover-letter.txt'
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#CBD8EA] dark:border-white/15 text-xs font-semibold cursor-pointer hover:bg-slate-100 dark:hover:bg-white/10"
            >
              <Download className="h-3.5 w-3.5" />
              <span>.txt</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs font-semibold cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>{isNe ? 'प्रिन्ट / PDF' : 'Print / PDF'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input className={inputCls} placeholder={isNe ? 'पूरा नाम' : 'Full Name'} value={cv.fullName} onChange={(e) => updateCv('fullName', e.target.value)} />
              <input className={inputCls} placeholder={isNe ? 'लक्ष्य पद' : 'Target Role'} value={cv.roleTitle} onChange={(e) => updateCv('roleTitle', e.target.value)} />
              <input className={inputCls} placeholder={isNe ? 'स्थान (उदा. Kathmandu)' : 'Location (e.g. Pokhara)'} value={cv.location} onChange={(e) => updateCv('location', e.target.value)} />
              <input className={inputCls} placeholder={isNe ? 'इमेल' : 'Email Address'} value={cv.email} onChange={(e) => updateCv('email', e.target.value)} />
              <input className={inputCls} placeholder={isNe ? 'फोन नम्बर' : 'Phone (optional)'} value={cv.phone} onChange={(e) => updateCv('phone', e.target.value)} />
              <input className={inputCls} placeholder={isNe ? 'प्रमाणित सीपहरू' : 'Verified Skills (comma-separated)'} value={cv.skills} onChange={(e) => updateCv('skills', e.target.value)} />
              <textarea rows={2} className={`${inputCls} sm:col-span-2`} placeholder={isNe ? 'छोटो इमान्दार परिचय' : 'Brief Honest Summary'} value={cv.summary} onChange={(e) => updateCv('summary', e.target.value)} />
              <textarea rows={3} className={`${inputCls} sm:col-span-2`} placeholder={isNe ? 'वास्तविक प्रोजेक्ट वा अनुभव (प्रति लाइन एउटा)' : 'Confirmed Projects / Experience (one per line)'} value={cv.experience} onChange={(e) => updateCv('experience', e.target.value)} />
              <textarea rows={2} className={`${inputCls} sm:col-span-2`} placeholder={isNe ? 'शिक्षा र तालिम' : 'Education & Completed Courses'} value={cv.education} onChange={(e) => updateCv('education', e.target.value)} />
              <textarea rows={2} className={`${inputCls} sm:col-span-2`} placeholder={isNe ? 'कभर लेटर विशेष बुँदा (ऐच्छिक)' : 'Custom Cover Letter Highlight (optional)'} value={cv.coverLetterNote} onChange={(e) => updateCv('coverLetterNote', e.target.value)} />
            </div>

            {/* ATS Quick Checklist */}
            <div className={`p-3.5 rounded-xl border space-y-1.5 ${subSurface}`}>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {isNe ? 'ATS तयारी जाँचसूची' : 'ATS Readiness Check'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {atsChecks.map((c) => (
                  <div key={c.label} className="flex items-center gap-1.5 text-[11px]">
                    <CheckCircle2
                      className={`h-3.5 w-3.5 shrink-0 ${c.pass ? 'text-emerald-500' : 'text-slate-400 opacity-50'}`}
                    />
                    <span className={c.pass ? 'font-medium' : 'opacity-65'}>{c.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Live Styled Preview */}
          <div className="lg:col-span-6 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPreviewMode('cv')}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                    previewMode === 'cv' ? 'bg-[#0E63E5] border-[#0E63E5] text-white' : isDark ? 'border-white/15 text-slate-300' : 'border-[#CBD8EA] text-slate-700'
                  }`}
                >
                  {isNe ? 'CV पूर्वावलोकन' : 'CV Preview'}
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('cover')}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                    previewMode === 'cover' ? 'bg-[#0E63E5] border-[#0E63E5] text-white' : isDark ? 'border-white/15 text-slate-300' : 'border-[#CBD8EA] text-slate-700'
                  }`}
                >
                  {isNe ? 'कभर लेटर' : 'Cover Letter'}
                </button>
              </div>
              {previewMode === 'cv' && (
                <div className="flex items-center gap-1.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setCvTemplate('modern')}
                    className={`px-2.5 py-1 rounded-md border font-semibold cursor-pointer ${
                      cvTemplate === 'modern' ? 'bg-[#0A3572] text-white border-[#0A3572]' : 'border-[#CBD8EA] dark:border-white/15'
                    }`}
                  >
                    Modern Blue
                  </button>
                  <button
                    type="button"
                    onClick={() => setCvTemplate('minimal')}
                    className={`px-2.5 py-1 rounded-md border font-semibold cursor-pointer ${
                      cvTemplate === 'minimal' ? 'bg-[#0A3572] text-white border-[#0A3572]' : 'border-[#CBD8EA] dark:border-white/15'
                    }`}
                  >
                    Executive
                  </button>
                </div>
              )}
            </div>

            {previewMode === 'cover' ? (
              <div className="rounded-xl border border-[#CBD8EA] bg-white text-slate-900 p-6 shadow-xs min-h-[340px]">
                <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed">
                  {coverLetterText}
                </pre>
              </div>
            ) : cvTemplate === 'modern' ? (
              <div className="rounded-xl overflow-hidden border border-[#CBD8EA] bg-white text-slate-900 shadow-xs min-h-[340px]">
                <div className="bg-[#0A3572] text-white px-6 py-4">
                  <div className="text-lg font-extrabold font-display tracking-tight">
                    {cv.fullName || 'Your Full Name'}
                  </div>
                  <div className="text-xs text-blue-100 mt-0.5">
                    {cv.roleTitle || selectedRole.titleEn} · {cv.location || 'Nepal'}
                  </div>
                  <div className="text-[11px] text-blue-200 mt-1">
                    {cv.email || 'email@example.com'}{cv.phone ? ` · ${cv.phone}` : ''}
                  </div>
                </div>
                <div className="p-6 space-y-4 text-xs leading-relaxed">
                  <div>
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#0E63E5] mb-1">Summary</div>
                    <p className="text-slate-700">{cv.summary || 'Write a concise, honest summary of your skills and projects.'}</p>
                  </div>
                  <div>
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#0E63E5] mb-1.5">Skills</div>
                    <div className="flex flex-wrap gap-1.5">
                      {resolvedSkills.map((sk) => (
                        <span key={sk} className="px-2 py-0.5 rounded-md bg-[#EEF5FF] text-[#0A3572] font-semibold text-[11px]">
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#0E63E5] mb-1">Projects & Experience</div>
                    <p className="whitespace-pre-line text-slate-700">{cv.experience || '- Add real projects, internships, or volunteer work.'}</p>
                  </div>
                  <div>
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#0E63E5] mb-1">Education</div>
                    <p className="whitespace-pre-line text-slate-700">{cv.education || '- Add your confirmed school/college details.'}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-slate-300 bg-white text-slate-900 p-6 shadow-xs min-h-[340px] space-y-3 text-xs leading-relaxed">
                <div className="border-b-2 border-slate-900 pb-2.5">
                  <div className="text-lg font-extrabold tracking-tight">{cv.fullName || 'Your Full Name'}</div>
                  <div className="text-slate-600">
                    {cv.roleTitle || selectedRole.titleEn} · {cv.location || 'Nepal'} · {cv.email || 'email@example.com'}
                  </div>
                </div>
                <div>
                  <div className="font-bold uppercase tracking-wide text-[10px] border-b border-slate-200 mb-1">Profile</div>
                  <p className="text-slate-700">{cv.summary || 'Write a concise, honest summary of your skills and projects.'}</p>
                </div>
                <div>
                  <div className="font-bold uppercase tracking-wide text-[10px] border-b border-slate-200 mb-1">Core Competencies</div>
                  <p className="text-slate-700">{resolvedSkills.join(' · ')}</p>
                </div>
                <div>
                  <div className="font-bold uppercase tracking-wide text-[10px] border-b border-slate-200 mb-1">Selected Projects & Experience</div>
                  <p className="whitespace-pre-line text-slate-700">{cv.experience || '- Add real projects, internships, or volunteer work.'}</p>
                </div>
                <div>
                  <div className="font-bold uppercase tracking-wide text-[10px] border-b border-slate-200 mb-1">Education</div>
                  <p className="whitespace-pre-line text-slate-700">{cv.education || '- Add your confirmed school/college details.'}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. 12-Question Filterable Interview Deck with Practice Notes */}
      <section className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${surface}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-extrabold font-display">
              {isNe ? '१२-प्रश्न अन्तर्वार्ता अभ्यास डेक' : '12-Question Interview Practice Deck'}
            </h3>
            <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {isNe ? 'STAR विधि संकेत र निजी उत्तर नोट्स (ब्राउजरमै सुरक्षित)।' : 'STAR coaching hints plus private practice notes saved automatically on your device.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Behavioral', 'Technical', 'Remote & Nepal'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setIvFilter(cat)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                  ivFilter === cat
                    ? 'bg-[#0E63E5] border-[#0E63E5] text-white'
                    : isDark
                      ? 'bg-[#08152B] border-blue-300/15 text-slate-300'
                      : 'bg-[#F8FBFF] border-[#D5E2F3] text-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {visibleInterview.map((item) => {
            const note = ivNotes[item.id] || '';
            const openTip = !!revealedTips[item.id];
            return (
              <div key={item.id} className={`p-4 rounded-xl border space-y-2.5 flex flex-col justify-between ${subSurface}`}>
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-[#0E63E5] dark:text-[#60A5FA]">{item.cat}</span>
                    <button
                      type="button"
                      onClick={() => setRevealedTips((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                      className="font-semibold text-[#0E63E5] dark:text-[#60A5FA] hover:underline cursor-pointer"
                    >
                      {openTip ? (isNe ? 'संकेत लुकाउनुहोस्' : 'Hide Hint') : (isNe ? 'STAR संकेत' : 'Show STAR Tip')}
                    </button>
                  </div>
                  <p className="text-sm font-bold leading-snug">{isNe ? item.qNe : item.qEn}</p>
                  {openTip && (
                    <p className={`text-xs leading-relaxed flex items-start gap-2 p-2.5 rounded-lg ${isDark ? 'bg-[#0F2040] text-blue-200' : 'bg-[#EEF5FF] text-[#2D4F7C]'}`}>
                      <CheckCircle2 className="h-4 w-4 text-[#0E63E5] dark:text-[#60A5FA] shrink-0 mt-0.5" />
                      <span>{isNe ? item.tipNe : item.tipEn}</span>
                    </p>
                  )}
                </div>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => updateIvNote(item.id, e.target.value)}
                  placeholder={isNe ? 'आफ्नो छोटो अभ्यास उत्तर यहाँ लेख्नुहोस्...' : 'Draft your personal talking points here...'}
                  className={`w-full px-3 py-2 rounded-lg border text-xs ${
                    isDark ? 'bg-[#0F2040] border-blue-300/15 text-white' : 'bg-white border-[#DCE7F6] text-slate-900'
                  }`}
                />
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
