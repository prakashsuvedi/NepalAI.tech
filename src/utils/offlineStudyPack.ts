import type { BlueprintLevel } from '../data/academyBlueprintCurriculum';
import type { CurriculumLessonRecord } from '../data/expandedBlueprintLessons';
import type { LessonDiagramConfig } from '../data/lessonDiagramCatalog';
import type { LessonDeepGuide, PlainGlossaryTerm } from '../data/lessonPlainGlossary';
import type { Language } from '../types';
import { getAuthHeaders } from '../services/studioAdminService';
import { apiFetch } from './apiClient';

export interface StudyPackCoverageEntry {
  level: number;
  publishedLessons: number;
  totalAudioSegments: number;
  cachedAudioSegments: number;
  audioReadinessPct: number;
  notesAndDiagramsReady: boolean;
}

export interface OfflineStudyPackAudioClip {
  chapterId: string;
  sectionKey: string;
  sectionLabel: string;
  language: 'en' | 'ne';
  voice: string;
  mimeType: string;
  audioBase64: string;
}

export interface OfflineStudyPackPayload {
  success?: boolean;
  generatedAt: string;
  level: number;
  levelMeta: BlueprintLevel;
  lessons: CurriculumLessonRecord[];
  deepGuides: Record<string, LessonDeepGuide>;
  diagrams: Record<string, LessonDiagramConfig>;
  glossaryTerms: PlainGlossaryTerm[];
  audioClips: OfflineStudyPackAudioClip[];
  audioStats: {
    totalAvailableSegments: number;
    cachedSegments: number;
    embeddedClips: number;
    truncatedBySizeLimit: boolean;
  };
}

export interface DownloadStudyPackResult {
  ok: boolean;
  lessonCount: number;
  audioClipCount: number;
  totalAvailableAudio: number;
  usedOfflineCache: boolean;
  error?: string;
  requiresAuth?: boolean;
}

const STUDY_PACK_CACHE_NAME = 'nepalai-study-packs-v1';

export function escapeHtml(input: unknown): string {
  const str = String(input ?? '');
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderBi(en: string, ne?: string): string {
  const safeEn = escapeHtml(en);
  const safeNe = escapeHtml(ne && ne.trim() ? ne : en);
  return `<span class="t-en">${safeEn}</span><span class="t-ne">${safeNe}</span>`;
}

function safeAccent(color?: string): string {
  if (color && /^#[0-9a-fA-F]{3,8}$/.test(color)) return color;
  return '#0E63E5';
}

function renderDiagramBlock(diagram?: LessonDiagramConfig): string {
  if (!diagram || !Array.isArray(diagram.steps) || diagram.steps.length === 0) return '';

  const stepsHtml = diagram.steps
    .map((step, idx) => {
      const color = safeAccent(step.accent);
      const arrow =
        diagram.layout === 'flow' && idx < diagram.steps.length - 1
          ? `<div class="diag-arrow" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-5-5 5 5-5 5" stroke="#0E63E5" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`
          : '';

      return `<div class="diag-item">
        <div class="diag-card" style="border-top: 3px solid ${color}">
          <div class="diag-badge" style="background:${color}">${escapeHtml(step.badge)}</div>
          <div class="diag-title">${renderBi(step.labelEn, step.labelNe)}</div>
          <div class="diag-sub">${renderBi(step.subEn, step.subNe)}</div>
        </div>
        ${arrow}
      </div>`;
    })
    .join('');

  const ringSvg =
    diagram.layout === 'rings'
      ? `<div class="diag-svg-wrap" aria-hidden="true">
          <svg viewBox="0 0 360 120" width="360" height="120" style="max-width:100%;height:auto">
            <rect x="10" y="10" width="340" height="100" rx="14" fill="#EEF5FE" stroke="#0A3572" stroke-width="1.5"/>
            <rect x="34" y="24" width="292" height="72" rx="11" fill="#DCEBFF" stroke="#0E63E5" stroke-width="1.5"/>
            <rect x="64" y="38" width="232" height="44" rx="8" fill="#E6F7F0" stroke="#059669" stroke-width="1.5"/>
            <text x="180" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#0A254E">${escapeHtml(diagram.steps[diagram.steps.length - 1]?.labelEn || 'Core')}</text>
          </svg>
        </div>`
      : '';

  return `<section class="diagram-box">
    <div class="diagram-head">
      <strong>${renderBi(diagram.titleEn, diagram.titleNe)}</strong>
      <span class="diagram-cap">${renderBi(diagram.captionEn, diagram.captionNe)}</span>
    </div>
    ${ringSvg}
    <div class="diag-grid diag-${escapeHtml(diagram.layout)}">${stepsHtml}</div>
  </section>`;
}

function renderAudioSection(
  chapterId: string,
  clips: OfflineStudyPackAudioClip[]
): string {
  const safeClips = clips.filter((c) => c.chapterId === chapterId && c.audioBase64);
  if (safeClips.length === 0) {
    return `<div class="audio-empty">
      ${renderBi(
        'Offline text, diagrams, checklist, and quizzes are ready below. Audio clips embed automatically once warmed online.',
        'तलका पाठ, चित्र, अभ्यास सूची र क्विज अफलाइनमा तयार छन्। अनलाइनमा अडियो तयार गरिएपछि यहाँ अडियो प्लेयर पनि समावेश हुन्छ।'
      )}
    </div>`;
  }

  const players = safeClips
    .map((clip, i) => {
      const mime = /^audio\/[a-zA-Z0-9.+-]+$/.test(clip.mimeType) ? clip.mimeType : 'audio/wav';
      const base64Clean = clip.audioBase64.replace(/[^A-Za-z0-9+/=]/g, '');
      const langBadge = clip.language === 'ne' ? 'नेपाली' : 'EN';
      return `<div class="audio-clip">
        <div class="audio-meta">
          <span class="audio-tag">${escapeHtml(langBadge)}</span>
          <strong>${escapeHtml(clip.sectionLabel)}</strong>
          <span class="audio-voice">(${escapeHtml(clip.voice)})</span>
        </div>
        <audio controls preload="none" aria-label="Audio ${i + 1}: ${escapeHtml(clip.sectionLabel)}" src="data:${mime};base64,${base64Clean}"></audio>
      </div>`;
    })
    .join('');

  return `<div class="audio-box">
    <div class="section-label">${renderBi('Embedded Studio Audio (Works Offline)', 'संग्रहित स्टुडियो अडियो (अफलाइन सुन्न मिल्ने)')}</div>
    <div class="audio-list">${players}</div>
  </div>`;
}

export function buildOfflineStudyPackHtml(
  pack: OfflineStudyPackPayload,
  preferredLang: Language = 'en'
): string {
  const initialLang: Language = preferredLang === 'ne' ? 'ne' : 'en';
  const lvl = pack.levelMeta;
  const lessons = Array.isArray(pack.lessons) ? pack.lessons : [];

  const tocHtml = lessons
    .map(
      (l) =>
        `<a class="toc-link" href="#ch-${escapeHtml(l.chapterId)}"><span class="toc-id">Ch ${escapeHtml(l.chapterId)}</span><span>${renderBi(l.titleEn, l.titleNe)}</span></a>`
    )
    .join('');

  const practicalsEn = (lvl?.practicalsEn || []).map((p) => `<li>${escapeHtml(p)}</li>`).join('');
  const practicalsNe = (lvl?.practicalsNe || []).map((p) => `<li>${escapeHtml(p)}</li>`).join('');

  const chaptersHtml = lessons
    .map((lesson) => {
      const guide = pack.deepGuides?.[lesson.chapterId];
      const diagram = pack.diagrams?.[lesson.chapterId];
      const chapterClips = (pack.audioClips || []).filter((c) => c.chapterId === lesson.chapterId);

      const checklistRows = Math.max(lesson.checklistEn?.length || 0, lesson.checklistNe?.length || 0);
      const checklistHtml = Array.from({ length: checklistRows })
        .map((_, idx) => {
          const enItem = lesson.checklistEn?.[idx] || lesson.checklistNe?.[idx] || '';
          const neItem = lesson.checklistNe?.[idx] || lesson.checklistEn?.[idx] || '';
          return `<label class="chk-row"><input type="checkbox" /> <span>${renderBi(enItem, neItem)}</span></label>`;
        })
        .join('');

      const quizHtml = (lesson.quiz || [])
        .map((q, qIdx) => {
          const optionsHtml = (q.optionsEn || [])
            .map((optEn, optIdx) => {
              const optNe = q.optionsNe?.[optIdx] || optEn;
              return `<button type="button" class="quiz-opt" data-q="${escapeHtml(`${lesson.chapterId}-${qIdx}`)}" data-idx="${optIdx}" data-correct="${q.correctIndex}" onclick="checkQuizOption(this)">
                <span class="opt-num">${optIdx + 1}.</span> <span>${renderBi(optEn, optNe)}</span>
              </button>`;
            })
            .join('');

          return `<div class="quiz-card" id="q-${escapeHtml(`${lesson.chapterId}-${qIdx}`)}">
            <div class="quiz-q">Q${qIdx + 1}. ${renderBi(q.questionEn, q.questionNe)}</div>
            <div class="quiz-opts">${optionsHtml}</div>
            <div class="quiz-exp" hidden>
              <strong>${renderBi('Explanation:', 'व्याख्या:')}</strong> ${renderBi(q.explanationEn, q.explanationNe)}
            </div>
          </div>`;
        })
        .join('');

      return `<article class="lesson-card" id="ch-${escapeHtml(lesson.chapterId)}">
        <header class="lesson-head">
          <div class="lesson-kicker">Chapter ${escapeHtml(lesson.chapterId)} · Level ${escapeHtml(lesson.level)} · ${escapeHtml(lesson.estimatedMinutes)} min · v${escapeHtml(lesson.version)}</div>
          <h2>${renderBi(lesson.titleEn, lesson.titleNe)}</h2>
          <p class="subtitle">${renderBi(lesson.subtitleEn, lesson.subtitleNe)}</p>
        </header>

        ${renderAudioSection(lesson.chapterId, chapterClips)}

        ${
          guide
            ? `<div class="callout-plain">
                <div class="section-label">${renderBi('In Plain Everyday Words', 'सरल दैनिक भाषामा सारांश')}</div>
                <p>${renderBi(guide.plainSummaryEn, guide.plainSummaryNe)}</p>
              </div>`
            : ''
        }

        <div class="step-block">
          <div class="section-label">${renderBi('Step 1 · Simple Explanation', 'चरण १ · सरल व्याख्या')}</div>
          <p>${renderBi(lesson.simpleExplanationEn, lesson.simpleExplanationNe)}</p>
        </div>

        <div class="step-block">
          <div class="section-label">${renderBi('Step 2 · Real-World Nepal Analogy', 'चरण २ · नेपालकै वास्तविक उदाहरण')}</div>
          <p>${renderBi(lesson.analogyEn, lesson.analogyNe)}</p>
        </div>

        ${renderDiagramBlock(diagram)}

        <div class="step-block">
          <div class="section-label">${renderBi('Step 3 · Technical Deep Dive', 'चरण ३ · प्राविधिक गहिराइ')}</div>
          <p>${renderBi(lesson.technicalDeepDiveEn, lesson.technicalDeepDiveNe)}</p>
        </div>

        <div class="step-block worked">
          <div class="section-label">${renderBi('Worked Example', 'हल गरिएको उदाहरण')}</div>
          <p>${renderBi(lesson.workedExampleEn, lesson.workedExampleNe)}</p>
        </div>

        ${
          guide
            ? `<div class="callout-warn">
                <div class="section-label">${renderBi('Common Pitfall & How to Fix It', 'सामान्य गल्ती र सही उपाय')}</div>
                <p><strong>${renderBi('Avoid:', 'बच्नुहोस्:')}</strong> ${renderBi(guide.commonMistakeEn, guide.commonMistakeNe)}</p>
                <p><strong>${renderBi('Do this instead:', 'यसको सट्टा:')}</strong> ${renderBi(guide.doInsteadEn, guide.doInsteadNe)}</p>
                <p><strong>${renderBi('Why it matters:', 'किन महत्त्वपूर्ण:')}</strong> ${renderBi(guide.whyItMattersEn, guide.whyItMattersNe)}</p>
              </div>`
            : ''
        }

        ${
          checklistHtml
            ? `<div class="step-block">
                <div class="section-label">${renderBi('Step 4 · Practical Practice Checklist', 'चरण ४ · व्यावहारिक अभ्यास सूची')}</div>
                <div class="chk-list">${checklistHtml}</div>
              </div>`
            : ''
        }

        ${
          quizHtml
            ? `<div class="step-block">
                <div class="section-label">${renderBi('Step 5 · Self-Check Quiz (Works Offline)', 'चरण ५ · आत्म-मूल्याङ्कन क्विज (अफलाइन)')}</div>
                <div class="quiz-list">${quizHtml}</div>
              </div>`
            : ''
        }
      </article>`;
    })
    .join('');

  const glossaryHtml = (pack.glossaryTerms || [])
    .map(
      (term) => `<div class="gloss-item">
        <div class="gloss-term">${renderBi(term.termEn, term.termNe)}</div>
        <div class="gloss-def">${renderBi(term.simpleEn, term.simpleNe)}</div>
        <div class="gloss-ex">${renderBi(term.dailyExampleEn, term.dailyExampleNe)}</div>
      </div>`
    )
    .join('');

  return `<!doctype html>
<html lang="${initialLang}" data-lang="${initialLang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>NepalAI Academy · Level ${escapeHtml(pack.level)} Offline Study Pack</title>
  <style>
    :root { --bg: #F4F9FF; --card: #FFFFFF; --ink: #0A254E; --muted: #475569; --accent: #0E63E5; --border: #D9E6F7; --ok: #059669; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: var(--bg); color: var(--ink); line-height: 1.65; }
    html[data-lang="en"] .t-ne { display: none; }
    html[data-lang="ne"] .t-en { display: none; }
    .topbar { position: sticky; top: 0; z-index: 20; background: #0A3572; color: #fff; padding: 12px 18px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; box-shadow: 0 2px 10px rgba(10,37,78,0.16); }
    .topbar h1 { margin: 0; font-size: 15px; font-weight: 800; }
    .topbar-actions { display: flex; gap: 8px; flex-wrap: wrap; }
    .btn { border: 1px solid rgba(255,255,255,0.28); background: rgba(255,255,255,0.12); color: #fff; padding: 6px 12px; border-radius: 8px; font-size: 12px; font-weight: 700; cursor: pointer; }
    .btn.active { background: #fff; color: #0A3572; }
    .container { max-width: 920px; margin: 0 auto; padding: 20px 14px 56px; display: grid; gap: 18px; }
    .hero, .lesson-card, .glossary-card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 20px; }
    .hero-meta { font-size: 12px; color: var(--accent); font-weight: 700; margin-bottom: 4px; }
    .hero h2 { margin: 0 0 8px; font-size: 22px; }
    .stats-row { display: flex; flex-wrap: wrap; gap: 10px; margin: 12px 0; font-size: 12px; color: var(--muted); }
    .stat-box { background: #EEF5FE; border: 1px solid var(--border); padding: 6px 10px; border-radius: 8px; font-weight: 600; color: var(--ink); }
    .toc-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 8px; margin-top: 12px; }
    .toc-link { display: flex; align-items: baseline; gap: 6px; padding: 8px 10px; border: 1px solid var(--border); border-radius: 8px; text-decoration: none; color: var(--ink); font-size: 12px; font-weight: 600; background: #F9FCFF; }
    .toc-link:hover { border-color: var(--accent); }
    .toc-id { color: var(--accent); font-family: ui-monospace, monospace; font-size: 11px; flex-shrink: 0; }
    .lesson-kicker { font-size: 12px; font-family: ui-monospace, monospace; color: var(--accent); font-weight: 700; }
    .lesson-head h2 { margin: 4px 0; font-size: 20px; }
    .subtitle { margin: 0 0 12px; color: var(--muted); font-size: 14px; }
    .section-label { font-size: 12px; font-weight: 800; color: #0A3572; text-transform: uppercase; letter-spacing: 0.03em; margin-bottom: 6px; }
    .step-block { margin-top: 14px; }
    .step-block p { margin: 0; white-space: pre-line; }
    .step-block.worked { background: #F8FBFF; border: 1px solid var(--border); border-radius: 10px; padding: 12px; }
    .callout-plain { background: #EEF5FE; border: 1px solid #BFD8FA; border-radius: 10px; padding: 12px; margin-top: 12px; }
    .callout-plain p { margin: 0; }
    .callout-warn { background: #FFFBEB; border: 1px solid #FDE68A; border-radius: 10px; padding: 12px; margin-top: 14px; font-size: 13px; }
    .callout-warn p { margin: 4px 0; }
    .diagram-box { margin-top: 14px; border: 1px solid var(--border); background: #F9FCFF; border-radius: 12px; padding: 14px; }
    .diagram-head { display: flex; flex-direction: column; gap: 2px; margin-bottom: 10px; font-size: 13px; }
    .diagram-cap { color: var(--muted); font-size: 12px; }
    .diag-svg-wrap { text-align: center; margin-bottom: 10px; }
    .diag-grid { display: flex; flex-wrap: wrap; gap: 10px; align-items: stretch; }
    .diag-item { display: flex; align-items: center; gap: 6px; flex: 1 1 170px; }
    .diag-card { flex: 1; background: #fff; border: 1px solid var(--border); border-radius: 10px; padding: 10px; font-size: 12px; }
    .diag-badge { display: inline-block; color: #fff; font-weight: 800; font-size: 11px; padding: 2px 7px; border-radius: 6px; margin-bottom: 5px; }
    .diag-title { font-weight: 700; margin-bottom: 2px; }
    .diag-sub { color: var(--muted); font-size: 11px; }
    .diag-arrow { flex-shrink: 0; }
    .audio-box { margin-top: 12px; border: 1px solid #BFD8FA; background: #F4F9FF; border-radius: 10px; padding: 12px; }
    .audio-list { display: grid; gap: 8px; }
    .audio-clip { background: #fff; border: 1px solid var(--border); border-radius: 8px; padding: 8px 10px; display: grid; gap: 6px; }
    .audio-clip audio { width: 100%; height: 34px; }
    .audio-meta { font-size: 12px; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .audio-tag { background: #0A3572; color: #fff; font-size: 10px; font-weight: 800; padding: 2px 6px; border-radius: 4px; }
    .audio-voice { color: var(--muted); font-size: 11px; }
    .audio-empty { margin-top: 10px; padding: 8px 10px; border-radius: 8px; background: #F8FAFC; border: 1px dashed var(--border); font-size: 12px; color: var(--muted); }
    .chk-list { display: grid; gap: 6px; }
    .chk-row { display: flex; align-items: flex-start; gap: 8px; font-size: 13px; cursor: pointer; }
    .quiz-list { display: grid; gap: 10px; }
    .quiz-card { border: 1px solid var(--border); border-radius: 10px; padding: 12px; background: #FAFCFF; }
    .quiz-q { font-weight: 700; font-size: 13px; margin-bottom: 8px; }
    .quiz-opts { display: grid; gap: 6px; }
    .quiz-opt { text-align: left; border: 1px solid var(--border); background: #fff; color: var(--ink); border-radius: 8px; padding: 8px 10px; font-size: 12px; cursor: pointer; display: flex; gap: 6px; }
    .quiz-opt.ok { border-color: #059669; background: #ECFDF5; color: #065F46; font-weight: 700; }
    .quiz-opt.bad { border-color: #DC2626; background: #FEF2F2; color: #991B1B; }
    .quiz-exp { margin-top: 8px; font-size: 12px; color: #065F46; background: #ECFDF5; border-radius: 6px; padding: 8px; }
    .gloss-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 10px; margin-top: 10px; }
    .gloss-item { border: 1px solid var(--border); border-radius: 10px; padding: 10px; background: #F9FCFF; font-size: 12px; }
    .gloss-term { font-weight: 800; color: #0A3572; margin-bottom: 3px; }
    .gloss-ex { color: var(--muted); font-size: 11px; margin-top: 4px; }
    @media print { .topbar { position: static; } .btn { display: none; } }
  </style>
</head>
<body>
  <header class="topbar">
    <h1>NepalAI Academy · ${renderBi(`Level ${pack.level} Offline Study Pack`, `लेभल ${pack.level} अफलाइन अध्ययन प्याक`)}</h1>
    <div class="topbar-actions">
      <button type="button" class="btn ${initialLang === 'en' ? 'active' : ''}" id="btn-en" onclick="setLang('en')">English</button>
      <button type="button" class="btn ${initialLang === 'ne' ? 'active' : ''}" id="btn-ne" onclick="setLang('ne')">नेपाली</button>
      <button type="button" class="btn" onclick="window.print()">Print / Save PDF</button>
    </div>
  </header>

  <main class="container">
    <section class="hero">
      <div class="hero-meta">${renderBi(lvl?.stageEn || `Level ${pack.level}`, lvl?.stageNe || `लेभल ${pack.level}`)}</div>
      <h2>${renderBi(lvl?.titleEn || `Level ${pack.level}`, lvl?.titleNe || `लेभल ${pack.level}`)}</h2>
      <p>${renderBi(lvl?.objectiveEn || '', lvl?.objectiveNe || '')}</p>
      <div class="stats-row">
        <span class="stat-box">${lessons.length} ${renderBi('Lessons', 'पाठहरू')}</span>
        <span class="stat-box">${pack.audioClips.length} ${renderBi('Embedded Audio Clips', 'अफलाइन अडियो क्लिप')}</span>
        <span class="stat-box">${(pack.glossaryTerms || []).length} ${renderBi('Glossary Terms', 'शब्दावली')}</span>
        <span class="stat-box">${renderBi('Generated', 'तयार मिति')}: ${escapeHtml(new Date(pack.generatedAt).toLocaleDateString())}</span>
      </div>
      ${
        practicalsEn || practicalsNe
          ? `<div>
              <div class="section-label">${renderBi('Level Practical Projects', 'तहका व्यावहारिक प्रोजेक्ट')}</div>
              <ul class="t-en">${practicalsEn}</ul>
              <ul class="t-ne">${practicalsNe}</ul>
            </div>`
          : ''
      }
      <div class="section-label" style="margin-top:12px">${renderBi('Chapters Inside This Pack', 'यस प्याकका अध्यायहरू')}</div>
      <nav class="toc-grid">${tocHtml}</nav>
    </section>

    ${chaptersHtml}

    ${
      glossaryHtml
        ? `<section class="glossary-card">
            <div class="section-label">${renderBi('Plain-Language AI Glossary', 'सरल भाषा AI शब्दावली')}</div>
            <div class="gloss-grid">${glossaryHtml}</div>
          </section>`
        : ''
    }
  </main>

  <script>
    function setLang(lang) {
      document.documentElement.setAttribute('data-lang', lang);
      document.documentElement.setAttribute('lang', lang);
      document.getElementById('btn-en').classList.toggle('active', lang === 'en');
      document.getElementById('btn-ne').classList.toggle('active', lang === 'ne');
    }
    function checkQuizOption(btn) {
      var qKey = btn.getAttribute('data-q');
      var picked = Number(btn.getAttribute('data-idx'));
      var correct = Number(btn.getAttribute('data-correct'));
      var card = document.getElementById('q-' + qKey);
      if (!card) return;
      var buttons = card.querySelectorAll('.quiz-opt');
      buttons.forEach(function (b) {
        b.classList.remove('ok', 'bad');
        var idx = Number(b.getAttribute('data-idx'));
        if (idx === correct) b.classList.add('ok');
        else if (idx === picked) b.classList.add('bad');
      });
      var exp = card.querySelector('.quiz-exp');
      if (exp) exp.hidden = false;
    }
  </script>
</body>
</html>`;
}

function triggerHtmlFileDownload(filename: string, html: string): void {
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export async function downloadLevelStudyPack(
  level: number,
  language: Language
): Promise<DownloadStudyPackResult> {
  const endpoint = `/api/academy/study-pack/${level}`;
  const cacheKey = new Request(endpoint);
  let payload: OfflineStudyPackPayload | null = null;
  let usedOfflineCache = false;

  try {
    const headers = await getAuthHeaders();
    const resp = await apiFetch(endpoint, { headers });
    const rawText = await resp.text();
    const parsed = rawText.trim().startsWith('{')
      ? (JSON.parse(rawText) as OfflineStudyPackPayload & { error?: string; code?: string })
      : null;

    if (!resp.ok || !parsed?.success) {
      if (resp.status === 401) {
        return {
          ok: false,
          lessonCount: 0,
          audioClipCount: 0,
          totalAvailableAudio: 0,
          usedOfflineCache: false,
          requiresAuth: true,
          error: parsed?.error || 'Sign in free to download this level pack.',
        };
      }
      throw new Error(parsed?.error || `HTTP ${resp.status}`);
    }

    payload = parsed;
    if (typeof window !== 'undefined' && 'caches' in window) {
      try {
        const cache = await window.caches.open(STUDY_PACK_CACHE_NAME);
        await cache.put(
          cacheKey,
          new Response(JSON.stringify(parsed), {
            headers: { 'Content-Type': 'application/json' },
          })
        );
      } catch {
        // Ignore CacheStorage quota/permission issues cleanly
      }
    }
  } catch (err: any) {
    if (typeof window !== 'undefined' && 'caches' in window) {
      try {
        const cache = await window.caches.open(STUDY_PACK_CACHE_NAME);
        const cachedResp = await cache.match(cacheKey);
        if (cachedResp) {
          payload = (await cachedResp.json()) as OfflineStudyPackPayload;
          usedOfflineCache = true;
        }
      } catch {
        // ignore cache lookup failure
      }
    }

    if (!payload) {
      return {
        ok: false,
        lessonCount: 0,
        audioClipCount: 0,
        totalAvailableAudio: 0,
        usedOfflineCache: false,
        error: err?.message || 'Unable to download study pack right now.',
      };
    }
  }

  const html = buildOfflineStudyPackHtml(payload, language);
  triggerHtmlFileDownload(`NepalAI-Level-${level}-Offline-Study-Pack.html`, html);

  return {
    ok: true,
    lessonCount: payload.lessons?.length || 0,
    audioClipCount: payload.audioClips?.length || 0,
    totalAvailableAudio: payload.audioStats?.totalAvailableSegments || 0,
    usedOfflineCache,
  };
}
