import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Braces,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Database,
  Download,
  Eye,
  Lightbulb,
  Link2,
  Lock,
  Monitor,
  Play,
  Printer,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tablet,
  Terminal,
  Wand2,
  XCircle,
} from 'lucide-react';
import { Language, ThemeMode } from '../../types';
import { LearnerGrowthState } from '../../utils/learnerGrowthStore';
import { HorizontalScrollStrip } from '../ui/HorizontalScrollStrip';
import {
  HTML_CHALLENGES,
  JSON_SAMPLES,
  JS_CHALLENGES,
  PHISHING_SCENARIOS,
  PROMPT_PRESETS,
  SAFETY_AUDIT_GROUPS,
  SQL_CHALLENGES,
  SQL_DATASETS,
} from '../../data/growthHubContent';

// ============================================================================
// SAFE IN-BROWSER MINI SQL INTERPRETER (SELECT, FROM, WHERE, GROUP BY, ORDER BY, LIMIT)
// ============================================================================

function executeMiniSql(rawQuery: string): {
  ok: boolean;
  columns: string[];
  rows: Record<string, string | number>[];
  error?: string;
} {
  try {
    const cleaned = rawQuery.replace(/--.*$/gm, '').replace(/;\s*$/, '').replace(/\s+/g, ' ').trim();
    const match = cleaned.match(
      /^SELECT\s+(.+?)\s+FROM\s+(\w+)(?:\s+WHERE\s+(.+?))?(?:\s+GROUP\s+BY\s+(\w+))?(?:\s+ORDER\s+BY\s+(\w+)(?:\s+(ASC|DESC))?)?(?:\s+LIMIT\s+(\d+))?$/i
    );
    if (!match) {
      return {
        ok: false,
        columns: [],
        rows: [],
        error: 'Supported syntax: SELECT cols FROM table [WHERE cond] [GROUP BY col] [ORDER BY col ASC|DESC] [LIMIT n]',
      };
    }

    const [, selectRaw, tableNameRaw, whereRaw, groupCol, orderCol, orderDir, limitRaw] = match;
    const dataset = SQL_DATASETS.find((d) => d.tableName.toLowerCase() === tableNameRaw.toLowerCase());
    if (!dataset) {
      return {
        ok: false,
        columns: [],
        rows: [],
        error: `Unknown table "${tableNameRaw}". Available: ${SQL_DATASETS.map((d) => d.tableName).join(', ')}.`,
      };
    }

    let working: Record<string, string | number>[] = dataset.rows.map((r) => ({ ...r }));

    if (whereRaw) {
      const clauses = whereRaw.split(/\s+AND\s+/i);
      for (const clause of clauses) {
        const cm = clause.trim().match(/^(\w+)\s*(=|!=|<>|>=|<=|>|<)\s*(.+)$/);
        if (!cm) {
          return { ok: false, columns: [], rows: [], error: `Could not parse WHERE condition: "${clause}"` };
        }
        const [, col, op, valRaw] = cm;
        const val = valRaw.trim().replace(/^['"]|['"]$/g, '');
        const isNum = !isNaN(Number(val)) && val !== '';
        const target = isNum ? Number(val) : val.toLowerCase();

        working = working.filter((row) => {
          const cell = row[col];
          if (cell === undefined) return false;
          const lhs = isNum && typeof cell === 'number' ? cell : String(cell).toLowerCase();
          switch (op) {
            case '=': return lhs === target;
            case '!=':
            case '<>': return lhs !== target;
            case '>': return Number(lhs) > Number(target);
            case '>=': return Number(lhs) >= Number(target);
            case '<': return Number(lhs) < Number(target);
            case '<=': return Number(lhs) <= Number(target);
            default: return false;
          }
        });
      }
    }

    const selectItems = selectRaw.split(',').map((s) => s.trim());

    if (groupCol) {
      const groups = new Map<string, Record<string, string | number>[]>();
      for (const row of working) {
        const k = String(row[groupCol] ?? '');
        if (!groups.has(k)) groups.set(k, []);
        groups.get(k)!.push(row);
      }

      const aggregated: Record<string, string | number>[] = [];
      const columns: string[] = [];

      selectItems.forEach((expr) => {
        const aliasM = expr.match(/\s+AS\s+(\w+)$/i);
        const rawExpr = aliasM ? expr.replace(/\s+AS\s+\w+$/i, '').trim() : expr;
        columns.push(aliasM ? aliasM[1] : rawExpr);
      });

      groups.forEach((grpRows, key) => {
        const out: Record<string, string | number> = {};
        selectItems.forEach((expr, idx) => {
          const aliasM = expr.match(/\s+AS\s+(\w+)$/i);
          const rawExpr = (aliasM ? expr.replace(/\s+AS\s+\w+$/i, '').trim() : expr);
          const outKey = columns[idx];
          const aggM = rawExpr.match(/^(COUNT|SUM|AVG|MAX|MIN)\((.+)\)$/i);
          if (aggM) {
            const fn = aggM[1].toUpperCase();
            const arg = aggM[2].trim();
            if (fn === 'COUNT') {
              out[outKey] = grpRows.length;
            } else {
              const nums = grpRows.map((r) => Number(r[arg] ?? 0));
              if (fn === 'SUM') out[outKey] = Number(nums.reduce((a, b) => a + b, 0).toFixed(2));
              if (fn === 'AVG') out[outKey] = Number((nums.reduce((a, b) => a + b, 0) / Math.max(1, nums.length)).toFixed(2));
              if (fn === 'MAX') out[outKey] = Math.max(...nums);
              if (fn === 'MIN') out[outKey] = Math.min(...nums);
            }
          } else {
            out[outKey] = grpRows[0]?.[rawExpr] ?? key;
          }
        });
        aggregated.push(out);
      });

      if (orderCol) {
        const dir = (orderDir || 'ASC').toUpperCase() === 'DESC' ? -1 : 1;
        aggregated.sort((a, b) => {
          const av = a[orderCol];
          const bv = b[orderCol];
          if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir;
          return String(av ?? '').localeCompare(String(bv ?? '')) * dir;
        });
      }

      const finalRows = limitRaw ? aggregated.slice(0, Number(limitRaw)) : aggregated;
      return { ok: true, columns, rows: finalRows };
    }

    if (orderCol) {
      const dir = (orderDir || 'ASC').toUpperCase() === 'DESC' ? -1 : 1;
      working.sort((a, b) => {
        const av = a[orderCol];
        const bv = b[orderCol];
        if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir;
        return String(av ?? '').localeCompare(String(bv ?? '')) * dir;
      });
    }

    if (limitRaw) {
      working = working.slice(0, Number(limitRaw));
    }

    let columns: string[] = [];
    let rows: Record<string, string | number>[] = [];

    if (selectItems.length === 1 && selectItems[0] === '*') {
      columns = dataset.columns;
      rows = working;
    } else if (selectItems.some((s) => /^(COUNT|SUM|AVG|MAX|MIN)\(/i.test(s))) {
      const out: Record<string, string | number> = {};
      selectItems.forEach((expr) => {
        const aliasM = expr.match(/\s+AS\s+(\w+)$/i);
        const rawExpr = aliasM ? expr.replace(/\s+AS\s+\w+$/i, '').trim() : expr;
        const outKey = aliasM ? aliasM[1] : rawExpr;
        columns.push(outKey);
        const aggM = rawExpr.match(/^(COUNT|SUM|AVG|MAX|MIN)\((.+)\)$/i);
        if (aggM) {
          const fn = aggM[1].toUpperCase();
          const arg = aggM[2].trim();
          if (fn === 'COUNT') out[outKey] = working.length;
          else {
            const nums = working.map((r) => Number(r[arg] ?? 0));
            if (fn === 'SUM') out[outKey] = Number(nums.reduce((a, b) => a + b, 0).toFixed(2));
            if (fn === 'AVG') out[outKey] = nums.length ? Number((nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2)) : 0;
            if (fn === 'MAX') out[outKey] = nums.length ? Math.max(...nums) : 0;
            if (fn === 'MIN') out[outKey] = nums.length ? Math.min(...nums) : 0;
          }
        }
      });
      rows = [out];
    } else {
      columns = selectItems.map((expr) => {
        const aliasM = expr.match(/\s+AS\s+(\w+)$/i);
        return aliasM ? aliasM[1] : expr;
      });
      rows = working.map((r) => {
        const out: Record<string, string | number> = {};
        selectItems.forEach((expr, i) => {
          const rawExpr = expr.replace(/\s+AS\s+\w+$/i, '').trim();
          out[columns[i]] = r[rawExpr] ?? '';
        });
        return out;
      });
    }

    return { ok: true, columns, rows };
  } catch (err) {
    return {
      ok: false,
      columns: [],
      rows: [],
      error: err instanceof Error ? err.message : 'Query execution error.',
    };
  }
}

// ============================================================================
// JSON UTILITIES
// ============================================================================

function flattenJsonPaths(obj: unknown, prefix = ''): { path: string; type: string; preview: string }[] {
  const out: { path: string; type: string; preview: string }[] = [];
  const walk = (val: unknown, p: string) => {
    if (out.length > 60) return;
    if (val === null) {
      out.push({ path: p || '$', type: 'null', preview: 'null' });
    } else if (Array.isArray(val)) {
      out.push({ path: p || '$', type: `array[${val.length}]`, preview: `[${val.length} items]` });
      val.slice(0, 3).forEach((item, idx) => walk(item, `${p}[${idx}]`));
    } else if (typeof val === 'object') {
      Object.entries(val as Record<string, unknown>).forEach(([k, v]) => {
        walk(v, p ? `${p}.${k}` : k);
      });
    } else {
      out.push({ path: p || '$', type: typeof val, preview: String(val).slice(0, 48) });
    }
  };
  walk(obj, prefix);
  return out;
}

function sortJsonKeys(val: unknown): unknown {
  if (Array.isArray(val)) return val.map(sortJsonKeys);
  if (val && typeof val === 'object') {
    const out: Record<string, unknown> = {};
    Object.keys(val as Record<string, unknown>)
      .sort()
      .forEach((k) => {
        out[k] = sortJsonKeys((val as Record<string, unknown>)[k]);
      });
    return out;
  }
  return val;
}

// ============================================================================
// 1. PRACTICE PLAYGROUND — PRO 5-MODE INTERACTIVE STUDIO
// ============================================================================

type PlaygroundMode = 'html' | 'js' | 'sql' | 'json' | 'prompt';

export const PracticePlaygroundTab: React.FC<{
  theme: ThemeMode;
  language: Language;
  onOpenHamroAI?: (promptText?: string) => void;
}> = ({ theme, language, onOpenHamroAI }) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const [mode, setMode] = useState<PlaygroundMode>('html');

  // HTML Studio state
  const [selectedHtmlId, setSelectedHtmlId] = useState(HTML_CHALLENGES[0].id);
  const [htmlCode, setHtmlCode] = useState(HTML_CHALLENGES[0].starterCode);
  const [previewDoc, setPreviewDoc] = useState(HTML_CHALLENGES[0].starterCode);
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [showHtmlHint, setShowHtmlHint] = useState(false);

  // JS Console & Test Runner state
  const [selectedJsId, setSelectedJsId] = useState(JS_CHALLENGES[0].id);
  const [jsCode, setJsCode] = useState(JS_CHALLENGES[0].starterCode);
  const [jsLogs, setJsLogs] = useState<string[]>([]);
  const [jsTests, setJsTests] = useState<{ name: string; pass: boolean; got: unknown; expected: unknown }[]>([]);
  const [jsError, setJsError] = useState<string | null>(null);
  const [jsRunning, setJsRunning] = useState(false);
  const [jsDurationMs, setJsDurationMs] = useState<number | null>(null);
  const [showJsHint, setShowJsHint] = useState(false);
  const jsRunnerFrameRef = useRef<HTMLIFrameElement>(null);

  // SQL Lab state
  const [selectedSqlId, setSelectedSqlId] = useState(SQL_CHALLENGES[0].id);
  const [sqlQuery, setSqlQuery] = useState(SQL_CHALLENGES[0].starterQuery);
  const [sqlResult, setSqlResult] = useState(() => executeMiniSql(SQL_CHALLENGES[0].starterQuery));

  // JSON Studio state
  const [jsonInput, setJsonInput] = useState(JSON_SAMPLES[0].payload);
  const [jsonStatus, setJsonStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [jsonPaths, setJsonPaths] = useState<{ path: string; type: string; preview: string }[]>([]);

  // Prompt Studio state
  const [promptPresetId, setPromptPresetId] = useState(PROMPT_PRESETS[0].id);
  const [pRole, setPRole] = useState(PROMPT_PRESETS[0].role);
  const [pContext, setPContext] = useState(PROMPT_PRESETS[0].context);
  const [pTask, setPTask] = useState(PROMPT_PRESETS[0].task);
  const [pConstraints, setPConstraints] = useState(PROMPT_PRESETS[0].constraints);
  const [pFormat, setPFormat] = useState(PROMPT_PRESETS[0].format);
  const [pInput, setPInput] = useState(PROMPT_PRESETS[0].sampleInput);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const selectedHtml = HTML_CHALLENGES.find((c) => c.id === selectedHtmlId) || HTML_CHALLENGES[0];
  const selectedJs = JS_CHALLENGES.find((c) => c.id === selectedJsId) || JS_CHALLENGES[0];
  const selectedSql = SQL_CHALLENGES.find((c) => c.id === selectedSqlId) || SQL_CHALLENGES[0];

  const surface = isDark
    ? 'bg-[#0F2040] border-blue-300/[0.14] text-white'
    : 'bg-white border-[#D9E6F7] text-[#0A254E]';
  const subSurface = isDark
    ? 'bg-[#08152B] border-blue-300/[0.12] text-slate-100'
    : 'bg-[#F5F9FF] border-[#DCE7F6] text-[#0A254E]';

  // Listen to sandboxed JS test runner postMessage responses
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (!e.data || e.data.channel !== 'nepalai-js-runner') return;
      setJsRunning(false);
      setJsLogs(Array.isArray(e.data.logs) ? e.data.logs : []);
      setJsTests(Array.isArray(e.data.tests) ? e.data.tests : []);
      setJsError(e.data.error || null);
      setJsDurationMs(typeof e.data.durationMs === 'number' ? e.data.durationMs : null);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  const runJsChallenge = () => {
    setJsRunning(true);
    setJsError(null);
    setJsLogs([]);
    setJsTests([]);
    const srcDoc = `<!DOCTYPE html><html><body><script>
      const logs = [];
      const origLog = console.log;
      console.log = (...args) => {
        logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' '));
      };
      const t0 = performance.now();
      let tests = [];
      let error = null;
      try {
        ${jsCode}
        const __runTests = new Function(${JSON.stringify(selectedJs.testHarness)});
        tests = __runTests() || [];
      } catch (err) {
        error = err && err.message ? err.message : String(err);
      }
      const durationMs = Math.max(0.1, Number((performance.now() - t0).toFixed(2)));
      parent.postMessage({ channel: 'nepalai-js-runner', logs, tests, error, durationMs }, '*');
    <\/script></body></html>`;
    if (jsRunnerFrameRef.current) {
      jsRunnerFrameRef.current.srcdoc = srcDoc;
    }
  };

  const handleLoadHtml = (id: string) => {
    const found = HTML_CHALLENGES.find((c) => c.id === id);
    if (!found) return;
    setSelectedHtmlId(id);
    setHtmlCode(found.starterCode);
    setPreviewDoc(found.starterCode);
    setShowHtmlHint(false);
  };

  const handleDownloadHtml = () => {
    const blob = new Blob([htmlCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedHtml.id}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleJsonAction = (action: 'format' | 'minify' | 'sort') => {
    try {
      const parsed = JSON.parse(jsonInput);
      const out =
        action === 'minify'
          ? JSON.stringify(parsed)
          : action === 'sort'
            ? JSON.stringify(sortJsonKeys(parsed), null, 2)
            : JSON.stringify(parsed, null, 2);
      setJsonInput(out);
      const paths = flattenJsonPaths(parsed);
      setJsonPaths(paths);
      setJsonStatus({
        ok: true,
        text: isNe
          ? `मान्य JSON · ${paths.length} फिल्ड, ${new Blob([out]).size} बाइट`
          : `Valid JSON · ${paths.length} paths · ${new Blob([out]).size} bytes`,
      });
    } catch (err) {
      setJsonPaths([]);
      setJsonStatus({
        ok: false,
        text: err instanceof Error ? err.message : 'Invalid JSON syntax.',
      });
    }
  };

  const assembledPrompt = `### Role\n${pRole}\n\n### Context\n${pContext}\n\n### Task\n${pTask}\n\n### Guardrails\n${pConstraints}\n\n### Output Format\n${pFormat}${pInput.trim() ? `\n\n### Input Data\n${pInput}` : ''}`;

  const promptMetrics = useMemo(() => {
    const estTokens = Math.max(1, Math.round(assembledPrompt.length / 4));
    let score = 0;
    if (pRole.trim().length > 10) score += 20;
    if (pContext.trim().length > 15) score += 20;
    if (pTask.trim().length > 15) score += 20;
    if (pConstraints.trim().length > 12) score += 20;
    if (pFormat.trim().length > 10) score += 20;
    return { estTokens, score, estCostUsd: (estTokens * 0.0000003).toFixed(6) };
  }, [assembledPrompt, pRole, pContext, pTask, pConstraints, pFormat]);

  const jsonApiPayload = JSON.stringify(
    {
      messages: [
        { role: 'system', content: `${pRole}. Guardrails: ${pConstraints}` },
        { role: 'user', content: `Context: ${pContext}\nTask: ${pTask}\nOutput Format: ${pFormat}\nInput: ${pInput}` },
      ],
    },
    null,
    2
  );

  const copyText = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1600);
  };

  const applyPreset = (id: string) => {
    const p = PROMPT_PRESETS.find((x) => x.id === id);
    if (!p) return;
    setPromptPresetId(id);
    setPRole(p.role);
    setPContext(p.context);
    setPTask(p.task);
    setPConstraints(p.constraints);
    setPFormat(p.format);
    setPInput(p.sampleInput);
  };

  const modeTabs: { id: PlaygroundMode; labelEn: string; labelNe: string; icon: React.ElementType }[] = [
    { id: 'html', labelEn: 'HTML / CSS / JS Studio', labelNe: 'HTML/CSS/JS स्टुडियो', icon: Code2 },
    { id: 'js', labelEn: 'JS Test Runner', labelNe: 'JS टेस्ट रनर', icon: Terminal },
    { id: 'sql', labelEn: 'SQL Query Lab', labelNe: 'SQL क्वेरी ल्याब', icon: Database },
    { id: 'json', labelEn: 'JSON Inspector', labelNe: 'JSON इन्स्पेक्टर', icon: Braces },
    { id: 'prompt', labelEn: 'Prompt Studio', labelNe: 'प्रम्प्ट स्टुडियो', icon: Wand2 },
  ];

  const previewWidthClass =
    viewport === 'mobile' ? 'max-w-[390px] mx-auto' : viewport === 'tablet' ? 'max-w-[700px] mx-auto' : 'w-full';

  return (
    <div className="space-y-5">
      {/* Studio Mode Switcher */}
      <div className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${surface}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isNe ? 'पूर्ण इन्टर्‍याक्टिभ कोडिङ र AI स्टुडियो' : 'Isolated Browser Engineering Studio'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold font-display mt-0.5">
              {isNe ? 'प्र्याक्टिस प्लेग्राउन्ड प्रो' : 'Practice Playground Studio'}
            </h2>
          </div>
          <span className="text-xs font-medium text-emerald-700 dark:text-emerald-300 inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>{isNe ? 'सुरक्षित अफलाइन स्यान्डबक्स' : 'Sandboxed & private'}</span>
          </span>
        </div>

        <HorizontalScrollStrip theme={theme} ariaLabel="Playground lab modes">
          <div className="flex items-center gap-1.5 border-b border-[#DCE7F6] dark:border-blue-300/15">
            {modeTabs.map((t) => {
              const Icon = t.icon;
              const active = mode === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setMode(t.id)}
                  className={`relative px-3.5 py-2.5 text-xs sm:text-[13px] font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'text-[#0E63E5] dark:text-[#60A5FA]'
                      : isDark
                        ? 'text-slate-300 hover:text-white'
                        : 'text-slate-600 hover:text-[#0A254E]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{isNe ? t.labelNe : t.labelEn}</span>
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#0E63E5] dark:bg-[#60A5FA]" />
                  )}
                </button>
              );
            })}
          </div>
        </HorizontalScrollStrip>

        {/* 1. HTML / CSS / JS LIVE STUDIO */}
        {mode === 'html' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {HTML_CHALLENGES.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleLoadHtml(ch.id)}
                  className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                    selectedHtmlId === ch.id
                      ? 'bg-[#0E63E5] border-[#0E63E5] text-white'
                      : `${subSurface} hover:border-[#0E63E5]/45`
                  }`}
                >
                  <div className={`text-[10.5px] font-bold uppercase tracking-wider ${selectedHtmlId === ch.id ? 'text-blue-100' : 'text-[#0E63E5] dark:text-[#60A5FA]'}`}>
                    {ch.level}
                  </div>
                  <div className="text-xs font-bold leading-snug mt-0.5">
                    {isNe ? ch.titleNe : ch.titleEn}
                  </div>
                </button>
              ))}
            </div>

            <div className={`p-4 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-3 ${subSurface}`}>
              <div className="space-y-1">
                <div className="text-xs font-bold">{isNe ? 'लक्ष्य (Lab Goal)' : 'Lab Goal'}</div>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {isNe ? selectedHtml.goalNe : selectedHtml.goalEn}
                </p>
                {showHtmlHint && (
                  <p className="text-xs font-medium text-amber-700 dark:text-amber-300 pt-1">
                    {isNe ? 'संकेत: ' : 'Hint: '}{isNe ? selectedHtml.hintNe : selectedHtml.hintEn}
                  </p>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowHtmlHint((v) => !v)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#CBD8EA] dark:border-white/15 text-xs font-semibold cursor-pointer"
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  <span>{isNe ? 'संकेत' : 'Hint'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setHtmlCode(selectedHtml.solutionCode);
                    setPreviewDoc(selectedHtml.solutionCode);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#CBD8EA] dark:border-white/15 text-xs font-semibold cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>{isNe ? 'उदाहरण उत्तर' : 'Sample Solution'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadHtml}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#CBD8EA] dark:border-white/15 text-xs font-semibold cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>.html</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold flex items-center gap-1.5">
                    <Terminal className="h-3.5 w-3.5 text-[#0E63E5] dark:text-[#60A5FA]" />
                    <span>HTML / CSS / JS</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setHtmlCode(selectedHtml.starterCode);
                        setPreviewDoc(selectedHtml.starterCode);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>{isNe ? 'रिसेट' : 'Reset'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewDoc(htmlCode)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs font-semibold cursor-pointer"
                    >
                      <Play className="h-3 w-3" />
                      <span>{isNe ? 'चलाउनुहोस्' : 'Run Live'}</span>
                    </button>
                  </div>
                </div>
                <textarea
                  value={htmlCode}
                  onChange={(e) => setHtmlCode(e.target.value)}
                  spellCheck={false}
                  className={`w-full h-[400px] p-4 rounded-xl border font-mono text-xs leading-relaxed focus:outline-hidden focus:ring-2 focus:ring-[#0E63E5]/40 ${
                    isDark ? 'bg-[#071225] border-blue-300/15 text-blue-100' : 'bg-[#0B1933] border-[#1A3566] text-blue-50'
                  }`}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold">{isNe ? 'रेस्पोन्सिभ पूर्वावलोकन' : 'Responsive Preview'}</span>
                  <div className="inline-flex items-center gap-1 rounded-lg border border-[#D5E2F3] dark:border-white/15 p-0.5">
                    {([
                      ['desktop', Monitor],
                      ['tablet', Tablet],
                      ['mobile', Smartphone],
                    ] as const).map(([vp, Icon]) => (
                      <button
                        key={vp}
                        type="button"
                        onClick={() => setViewport(vp)}
                        aria-label={`${vp} viewport`}
                        className={`p-1.5 rounded-md cursor-pointer ${
                          viewport === vp
                            ? 'bg-[#0E63E5] text-white'
                            : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </button>
                    ))}
                  </div>
                </div>
                <div className={`h-[400px] rounded-xl border p-2 overflow-auto ${isDark ? 'bg-[#071225] border-blue-300/15' : 'bg-[#E9F1FA] border-[#CFE1F9]'}`}>
                  <div className={`${previewWidthClass} h-full transition-all duration-200`}>
                    <iframe
                      title="NepalAI Live Code Preview"
                      sandbox="allow-scripts"
                      srcDoc={previewDoc}
                      className="w-full h-full rounded-lg border border-black/10 bg-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. JAVASCRIPT UNIT-TEST CONSOLE */}
        {mode === 'js' && (
          <div className="space-y-4">
            <iframe
              ref={jsRunnerFrameRef}
              title="Isolated JS test runner"
              sandbox="allow-scripts"
              className="hidden"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              {JS_CHALLENGES.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    setSelectedJsId(ch.id);
                    setJsCode(ch.starterCode);
                    setJsLogs([]);
                    setJsTests([]);
                    setJsError(null);
                    setShowJsHint(false);
                  }}
                  className={`text-left p-3 rounded-xl border cursor-pointer transition-all ${
                    selectedJsId === ch.id
                      ? 'bg-[#0E63E5] border-[#0E63E5] text-white'
                      : `${subSurface} hover:border-[#0E63E5]/45`
                  }`}
                >
                  <div className={`text-[10.5px] font-bold uppercase ${selectedJsId === ch.id ? 'text-blue-100' : 'text-[#0E63E5] dark:text-[#60A5FA]'}`}>
                    {ch.level}
                  </div>
                  <div className="text-xs font-bold leading-snug mt-0.5">
                    {isNe ? ch.titleNe : ch.titleEn}
                  </div>
                </button>
              ))}
            </div>

            <div className={`p-4 rounded-xl border space-y-2 ${subSurface}`}>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <p className="text-xs sm:text-sm font-medium leading-relaxed">
                  {isNe ? selectedJs.promptNe : selectedJs.promptEn}
                </p>
                <button
                  type="button"
                  onClick={() => setShowJsHint((v) => !v)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#CBD8EA] dark:border-white/15 text-xs font-semibold cursor-pointer shrink-0"
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  <span>{isNe ? 'संकेत' : 'Hint'}</span>
                </button>
              </div>
              {showJsHint && (
                <p className="text-xs text-amber-700 dark:text-amber-300 font-medium">
                  {isNe ? selectedJs.hintNe : selectedJs.hintEn}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold">JavaScript Editor</span>
                  <button
                    type="button"
                    onClick={runJsChallenge}
                    disabled={jsRunning}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Play className="h-3 w-3" />
                    <span>{jsRunning ? 'Running...' : isNe ? 'परीक्षण चलाउनुहोस्' : 'Run Tests'}</span>
                  </button>
                </div>
                <textarea
                  value={jsCode}
                  onChange={(e) => setJsCode(e.target.value)}
                  spellCheck={false}
                  className="w-full h-[300px] p-4 rounded-xl border font-mono text-xs leading-relaxed bg-[#0B1933] border-[#1A3566] text-blue-50 focus:outline-hidden focus:ring-2 focus:ring-[#0E63E5]/40"
                />
              </div>

              <div className={`lg:col-span-5 rounded-xl border p-4 space-y-3 ${subSurface}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">{isNe ? 'स्वचालित परीक्षण नतिजा' : 'Automated Test Results'}</span>
                  {jsDurationMs !== null && (
                    <span className="text-[11px] font-mono text-slate-500">{jsDurationMs} ms</span>
                  )}
                </div>

                {jsError && (
                  <div className="p-3 rounded-lg border border-rose-300 bg-rose-50 dark:bg-rose-500/15 dark:border-rose-500/30 text-xs font-mono text-rose-800 dark:text-rose-200">
                    Error: {jsError}
                  </div>
                )}

                {jsTests.length > 0 && (
                  <div className="space-y-1.5">
                    {jsTests.map((t, i) => (
                      <div
                        key={i}
                        className={`p-2.5 rounded-lg border text-xs flex items-start gap-2 ${
                          t.pass
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-900 dark:bg-emerald-500/10 dark:border-emerald-500/30 dark:text-emerald-200'
                            : 'bg-rose-50 border-rose-200 text-rose-900 dark:bg-rose-500/10 dark:border-rose-500/30 dark:text-rose-200'
                        }`}
                      >
                        {t.pass ? <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" /> : <XCircle className="h-4 w-4 shrink-0 mt-0.5" />}
                        <div className="min-w-0">
                          <div className="font-semibold">{t.name}</div>
                          {!t.pass && (
                            <div className="text-[11px] font-mono opacity-85">
                              got: {String(t.got)} | expected: {String(t.expected)}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {jsLogs.length > 0 && (
                  <div className="p-3 rounded-lg bg-[#071225] text-blue-100 font-mono text-[11px] space-y-1">
                    <div className="text-sky-400 font-semibold">console.log</div>
                    {jsLogs.map((l, i) => (
                      <div key={i}>&gt; {l}</div>
                    ))}
                  </div>
                )}

                {!jsError && jsTests.length === 0 && jsLogs.length === 0 && (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {isNe ? 'नतिजा हेर्न "परीक्षण चलाउनुहोस्" थिच्नुहोस्।' : 'Click "Run Tests" to execute your solution safely in an isolated iframe and verify all assertions.'}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 3. SQL QUERY LAB */}
        {mode === 'sql' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {SQL_CHALLENGES.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    setSelectedSqlId(ch.id);
                    setSqlQuery(ch.starterQuery);
                    setSqlResult(executeMiniSql(ch.starterQuery));
                  }}
                  className={`text-left p-3 rounded-xl border cursor-pointer ${
                    selectedSqlId === ch.id
                      ? 'bg-[#0E63E5] border-[#0E63E5] text-white'
                      : `${subSurface} hover:border-[#0E63E5]/45`
                  }`}
                >
                  <div className={`text-[10.5px] font-mono ${selectedSqlId === ch.id ? 'text-blue-100' : 'text-[#0E63E5] dark:text-[#60A5FA]'}`}>
                    {ch.table}
                  </div>
                  <div className="text-xs font-bold mt-0.5">{isNe ? ch.titleNe : ch.titleEn}</div>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Schema Explorer */}
              <div className={`lg:col-span-4 rounded-xl border p-4 space-y-3 ${subSurface}`}>
                <div className="text-xs font-bold uppercase tracking-wider text-[#0E63E5] dark:text-[#60A5FA]">
                  {isNe ? 'तालिका संरचना (Schema)' : 'Practice Schema'}
                </div>
                {SQL_DATASETS.map((ds) => (
                  <div key={ds.tableName} className="space-y-1">
                    <div className="text-xs font-mono font-bold">
                      {ds.tableName} <span className="text-[11px] font-normal text-slate-500">({ds.rows.length} rows)</span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono leading-relaxed">
                      {ds.columns.join(', ')}
                    </div>
                  </div>
                ))}
                <div className="pt-2 border-t border-[#DCE7F6] dark:border-white/10 text-[11px] text-slate-600 dark:text-slate-300">
                  <strong>Goal:</strong> {isNe ? selectedSql.promptNe : selectedSql.promptEn}
                </div>
              </div>

              {/* Query Editor & Results Table */}
              <div className="lg:col-span-8 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold font-mono">SQL Query</span>
                  <button
                    type="button"
                    onClick={() => setSqlResult(executeMiniSql(sqlQuery))}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Play className="h-3 w-3" />
                    <span>{isNe ? 'क्वेरी चलाउनुहोस्' : 'Execute Query'}</span>
                  </button>
                </div>
                <textarea
                  rows={5}
                  value={sqlQuery}
                  onChange={(e) => setSqlQuery(e.target.value)}
                  spellCheck={false}
                  className="w-full p-3.5 rounded-xl border font-mono text-xs leading-relaxed bg-[#0B1933] border-[#1A3566] text-blue-50"
                />

                {!sqlResult.ok ? (
                  <div className="p-3 rounded-xl border border-rose-300 bg-rose-50 dark:bg-rose-500/15 text-xs text-rose-800 dark:text-rose-200 font-mono">
                    {sqlResult.error}
                  </div>
                ) : (
                  <div className="rounded-xl border border-[#DCE7F6] dark:border-blue-300/15 overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className={isDark ? 'bg-[#08152B] text-blue-200' : 'bg-[#EEF5FF] text-[#0A3572]'}>
                        <tr>
                          {sqlResult.columns.map((c) => (
                            <th key={c} className="px-3 py-2 font-mono font-bold whitespace-nowrap">{c}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sqlResult.rows.map((r, i) => (
                          <tr key={i} className="border-t border-[#E6EEF8] dark:border-white/10">
                            {sqlResult.columns.map((c) => (
                              <td key={c} className="px-3 py-2 font-numeric whitespace-nowrap">{String(r[c] ?? '')}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <div className="px-3 py-1.5 text-[11px] text-slate-500 border-t border-[#E6EEF8] dark:border-white/10 font-numeric">
                      {sqlResult.rows.length} row(s) returned · {selectedSql.checkDescription}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 4. JSON INSPECTOR & PATH EXPLORER */}
        {mode === 'json' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {JSON_SAMPLES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setJsonInput(s.payload);
                      setJsonStatus(null);
                      setJsonPaths([]);
                    }}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${subSurface} hover:border-[#0E63E5]`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={() => handleJsonAction('format')} className="px-3.5 py-1.5 rounded-lg bg-[#0E63E5] text-white text-xs font-semibold cursor-pointer">
                  Validate & Format
                </button>
                <button type="button" onClick={() => handleJsonAction('sort')} className="px-3 py-1.5 rounded-lg border border-[#CBD8EA] dark:border-white/15 text-xs font-semibold cursor-pointer">
                  Sort Keys
                </button>
                <button type="button" onClick={() => handleJsonAction('minify')} className="px-3 py-1.5 rounded-lg border border-[#CBD8EA] dark:border-white/15 text-xs font-semibold cursor-pointer">
                  Minify
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-2">
                <textarea
                  value={jsonInput}
                  onChange={(e) => {
                    setJsonInput(e.target.value);
                    setJsonStatus(null);
                  }}
                  spellCheck={false}
                  className="w-full h-[300px] p-4 rounded-xl border font-mono text-xs leading-relaxed bg-[#0B1933] border-[#1A3566] text-blue-50"
                />
                {jsonStatus && (
                  <div className={`p-3 rounded-xl border text-xs font-medium flex items-center gap-2 ${
                    jsonStatus.ok
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-200'
                      : 'bg-rose-50 border-rose-300 text-rose-900 dark:bg-rose-500/15 dark:text-rose-200'
                  }`}>
                    {jsonStatus.ok ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <AlertTriangle className="h-4 w-4 shrink-0" />}
                    <span>{jsonStatus.text}</span>
                  </div>
                )}
              </div>
              <div className={`lg:col-span-5 rounded-xl border p-4 h-[300px] overflow-auto space-y-2 ${subSurface}`}>
                <div className="text-xs font-bold">{isNe ? 'JSON पाथ एक्सप्लोरर' : 'Key-Path Explorer'}</div>
                {jsonPaths.length === 0 ? (
                  <p className="text-xs text-slate-500">Click "Validate & Format" to inspect all nested keys, types, and values.</p>
                ) : (
                  jsonPaths.map((kp, i) => (
                    <div key={i} className="text-[11px] font-mono border-b border-[#E3ECF8] dark:border-white/10 pb-1.5 flex justify-between gap-2">
                      <span className="text-[#0E63E5] dark:text-[#60A5FA] truncate">{kp.path}</span>
                      <span className="text-slate-500 shrink-0">{kp.type}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* 5. PROMPT ENGINEERING STUDIO */}
        {mode === 'prompt' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {PROMPT_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => applyPreset(p.id)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                    promptPresetId === p.id
                      ? 'bg-[#0E63E5] border-[#0E63E5] text-white'
                      : subSurface
                  }`}
                >
                  {isNe ? p.labelNe : p.labelEn}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-6 space-y-2.5">
                {[
                  { label: isNe ? 'भूमिका (Role)' : 'Role', val: pRole, set: setPRole, rows: 1 },
                  { label: isNe ? 'सन्दर्भ (Context)' : 'Context', val: pContext, set: setPContext, rows: 2 },
                  { label: isNe ? 'मुख्य कार्य (Task)' : 'Task', val: pTask, set: setPTask, rows: 2 },
                  { label: isNe ? 'सुरक्षा र सीमा (Guardrails)' : 'Constraints & Guardrails', val: pConstraints, set: setPConstraints, rows: 2 },
                  { label: isNe ? 'अपेक्षित ढाँचा (Format)' : 'Output Format', val: pFormat, set: setPFormat, rows: 1 },
                  { label: isNe ? 'नमुना इनपुट (Input Data)' : 'Sample Input Data', val: pInput, set: setPInput, rows: 2 },
                ].map((f) => (
                  <div key={f.label}>
                    <label className="block text-[11.5px] font-bold mb-1">{f.label}</label>
                    <textarea
                      rows={f.rows}
                      value={f.val}
                      onChange={(e) => f.set(e.target.value)}
                      className={`w-full px-3 py-2 rounded-xl border text-xs leading-relaxed ${
                        isDark ? 'bg-[#071225] border-blue-300/15 text-white' : 'bg-[#F8FBFF] border-[#D5E2F3] text-slate-900'
                      }`}
                    />
                  </div>
                ))}
              </div>

              <div className={`lg:col-span-6 rounded-xl border p-4 flex flex-col justify-between gap-4 ${subSurface}`}>
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#DCE7F6] dark:border-white/10">
                    <span className="text-xs font-bold text-[#0E63E5] dark:text-[#60A5FA]">
                      {isNe ? 'गुणवत्ता र टोकन अनुमान' : 'Prompt Quality & Token Estimate'}
                    </span>
                    <div className="flex items-center gap-3 text-xs font-numeric font-bold">
                      <span className={promptMetrics.score >= 80 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600'}>
                        {promptMetrics.score}/100
                      </span>
                      <span>~{promptMetrics.estTokens} tok</span>
                    </div>
                  </div>
                  <pre className="whitespace-pre-wrap font-mono text-[11.5px] leading-relaxed max-h-[300px] overflow-auto">
                    {assembledPrompt}
                  </pre>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#DCE7F6] dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => copyText('md', assembledPrompt)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0E63E5] text-white text-xs font-semibold cursor-pointer"
                  >
                    {copiedKey === 'md' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedKey === 'md' ? 'Copied' : 'Copy Markdown'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => copyText('json', jsonApiPayload)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#CBD8EA] dark:border-white/15 text-xs font-semibold cursor-pointer"
                  >
                    {copiedKey === 'json' ? <Check className="h-3.5 w-3.5" /> : <Braces className="h-3.5 w-3.5" />}
                    <span>{copiedKey === 'json' ? 'Copied' : 'Copy API JSON'}</span>
                  </button>
                  {onOpenHamroAI && (
                    <button
                      type="button"
                      onClick={() => onOpenHamroAI(assembledPrompt)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0A3572] text-white text-xs font-semibold cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{isNe ? 'हाम्रो AI मा चलाउनुहोस्' : 'Run in HamroAI'}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// 2. DEFENSIVE CYBERSECURITY FORENSICS LAB (Zero Real Passwords Collected)
// ============================================================================

const DICEWARE_WORDS = ['himal', 'chulo', 'sagar', 'momo', 'koshi', 'gandaki', 'lumbini', 'danphe', 'patan', 'yak', 'cloud', 'river', 'lotus', 'spark', 'cedar', 'ridge'];

const INCIDENT_PLAYBOOKS = [
  {
    id: 'clicked-link',
    titleEn: 'Clicked a Suspicious Link',
    titleNe: 'शंकास्पद लिङ्कमा क्लिक गरेमा',
    stepsEn: [
      'Close the browser tab immediately and disconnect from Wi-Fi/data briefly if a file started downloading.',
      'If you typed your password, change it immediately on the OFFICIAL app/site from a clean device.',
      'Turn on 2FA and log out of all unknown active sessions.',
      'Scan your device with built-in OS security and never run downloaded .exe/.apk files.',
    ],
    stepsNe: [
      'ब्राउजर ट्याब तुरुन्त बन्द गर्नुहोस् र फाइल डाउनलोड भएको भए नखोल्नुहोस्।',
      'पासवर्ड हालिसक्नुभएको छ भने आधिकारिक एप/वेबसाइटबाट तुरुन्त बदल्नुहोस्।',
      '2FA सक्रिय गर्नुहोस् र अपरिचित सेसनहरू लग-आउट गर्नुहोस्।',
      'डिभाइस सुरक्षा स्क्यान गर्नुहोस्।',
    ],
  },
  {
    id: 'shared-otp',
    titleEn: 'Shared an OTP / Scanned Reverse QR',
    titleNe: 'OTP दिनुभयो वा उल्टो QR स्क्यान गरेमा',
    stepsEn: [
      'Call your bank or wallet official customer support line IMMEDIATELY (use the number on the card/official app).',
      'Ask them to temporarily freeze your mobile banking/wallet account and dispute unauthorized transfers.',
      'Save screenshots of the scammer chat, SMS, phone number, and transaction ID as evidence.',
      'Change your MPIN/passwords and file a formal report with Nepal Police Cyber Bureau if funds were lost.',
    ],
    stepsNe: [
      'तुरुन्त बैंक वा वालेटको आधिकारिक हेल्पलाइनमा कल गरी खाता अस्थायी रोक्न अनुरोध गर्नुहोस्।',
      'ठगीको च्याट, SMS, नम्बर र ट्रान्जेक्सन ID को स्क्रिनसट सुरक्षित राख्नुहोस्।',
      'MPIN र पासवर्ड तुरुन्त परिवर्तन गर्नुहोस्।',
      'रकम गुमेको भए साइबर ब्युरोमा प्रमाण सहित उजुरी दिनुहोस्।',
    ],
  },
  {
    id: 'lost-phone',
    titleEn: 'Lost Phone or SIM Takeover Risk',
    titleNe: 'मोबाइल हराएमा वा SIM जोखिम',
    stepsEn: [
      'Use official Find My Device / Find My iPhone to lock or erase the phone remotely.',
      'Contact your telecom carrier (NTC / Ncell) right away to suspend the SIM so OTPs cannot be intercepted.',
      'Change your primary email, banking, and wallet passwords from a trusted computer.',
      'Revoke saved device authorizations inside Google/Apple/social account security settings.',
    ],
    stepsNe: [
      'Find My Device / Find My iPhone बाट तुरुन्त फोन लक गर्नुहोस्।',
      'OTP नरोकिन NTC / Ncell मा सम्पर्क गरी SIM तत्काल ब्लक गर्नुहोस्।',
      'विश्वसनीय कम्प्युटरबाट इमेल, बैंक र वालेट पासवर्ड बदल्नुहोस्।',
      'खाता सेटिङबाट हराएको डिभाइसको लग-इन हटाउनुहोस्।',
    ],
  },
];

function analyzeSampleUrl(input: string) {
  const raw = input.trim();
  if (!raw) return null;
  const findings: { severity: 'high' | 'medium' | 'ok'; text: string }[] = [];
  let score = 0;

  let parsed: URL | null = null;
  try {
    parsed = new URL(raw.startsWith('http') ? raw : `http://${raw}`);
  } catch {
    return { risk: 'Invalid', score: 0, findings: [{ severity: 'medium' as const, text: 'Not a valid URL format.' }] };
  }

  if (parsed.protocol !== 'https:') {
    score += 25;
    findings.push({ severity: 'high', text: 'Uses unencrypted HTTP (no TLS padlock).' });
  } else {
    findings.push({ severity: 'ok', text: 'Uses HTTPS protocol (note: scammers can also use HTTPS!).' });
  }

  const host = parsed.hostname.toLowerCase();
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
    score += 35;
    findings.push({ severity: 'high', text: 'Raw IP address instead of a legitimate domain name.' });
  }
  if (/\.(xyz|top|click|zip|tk|ml|ga|cf)$/.test(host)) {
    score += 25;
    findings.push({ severity: 'medium', text: 'High-abuse TLD frequently seen in phishing SMS campaigns.' });
  }
  if (/(bit\.ly|tinyurl\.com|t\.co|rb\.gy)/.test(host)) {
    score += 25;
    findings.push({ severity: 'medium', text: 'URL shortener hides the real destination website.' });
  }
  if (/(esewa|khalti|imepay|nabil|nic|nicasiabank|g00gle|paypa1|faceb00k)/.test(host) && !/(esewa\.com\.np|khalti\.com|nabilbank\.com)$/.test(host)) {
    score += 40;
    findings.push({ severity: 'high', text: 'Brand keyword inside an unofficial look-alike domain (typosquatting risk).' });
  }
  if (host.split('.').length >= 4) {
    score += 15;
    findings.push({ severity: 'medium', text: 'Many subdomains — check the rightmost root domain carefully.' });
  }
  if (/(kyc|verify|urgent|suspend|bonus|login|otp)/.test(parsed.pathname.toLowerCase())) {
    score += 15;
    findings.push({ severity: 'medium', text: 'Sensitive action words (login/kyc/verify/bonus) in URL path.' });
  }

  const clamped = Math.min(100, score);
  const risk = clamped >= 50 ? 'High Risk' : clamped >= 25 ? 'Caution' : 'Low Apparent Risk';
  return { risk, score: clamped, findings };
}

export const CyberSafetyLabTab: React.FC<{
  theme: ThemeMode;
  language: Language;
  state: LearnerGrowthState;
  onUpdateState: (updater: (prev: LearnerGrowthState) => LearnerGrowthState) => void;
}> = ({ theme, language, state, onUpdateState }) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const [channelFilter, setChannelFilter] = useState<string>('All');
  const [choices, setChoices] = useState<Record<string, boolean>>({});
  const [sampleUrl, setSampleUrl] = useState('http://esewa-kyc-update.xyz/verify-login');
  const [samplePassphrase, setSamplePassphrase] = useState('');
  const [openPlaybookId, setOpenPlaybookId] = useState(INCIDENT_PLAYBOOKS[0].id);

  const urlAnalysis = useMemo(() => analyzeSampleUrl(sampleUrl), [sampleUrl]);

  const filteredScenarios = PHISHING_SCENARIOS.filter(
    (s) => channelFilter === 'All' || s.channel === channelFilter
  );

  const answeredCount = Object.keys(choices).length;
  const correctCount = PHISHING_SCENARIOS.filter(
    (s) => choices[s.id] !== undefined && choices[s.id] === s.isScam
  ).length;

  const totalAuditItems = SAFETY_AUDIT_GROUPS.reduce((acc, g) => acc + g.items.length, 0);
  const doneAuditItems = state.completedSafetyChecks.length;
  const auditPct = Math.round((doneAuditItems / Math.max(1, totalAuditItems)) * 100);

  const passMetrics = useMemo(() => {
    const val = samplePassphrase;
    if (!val) return { bits: 0, label: isNe ? 'खाली' : 'Empty', crackTime: '-', warnings: [] as string[], score: 0 };
    let pool = 0;
    if (/[a-z]/.test(val)) pool += 26;
    if (/[A-Z]/.test(val)) pool += 26;
    if (/\d/.test(val)) pool += 10;
    if (/[^A-Za-z0-9]/.test(val)) pool += 32;
    const bits = Math.round(val.length * Math.log2(Math.max(1, pool)));
    const warnings: string[] = [];
    if (val.length < 12) warnings.push(isNe ? 'कम्तीमा १२ अक्षर वा ४ शब्द प्रयोग गर्नुहोस्।' : 'Use at least 12 characters or 4 random words.');
    if (/(1234|password|qwerty|nepal123)/i.test(val)) warnings.push(isNe ? 'सामान्य अनुमानयोग्य शब्द भेटियो।' : 'Contains a predictable common pattern.');
    const crackTime =
      bits < 35 ? 'Instant – Seconds' : bits < 50 ? 'Minutes – Hours' : bits < 65 ? 'Months – Years' : bits < 80 ? 'Centuries' : 'Millennia+ (offline GPU estimate)';
    const score = bits < 30 ? 1 : bits < 45 ? 2 : bits < 60 ? 3 : bits < 75 ? 4 : 5;
    const label = ['Empty', 'Very Weak', 'Weak', 'Moderate', 'Strong', 'Very Strong'][score];
    return { bits, label, crackTime, warnings, score };
  }, [samplePassphrase, isNe]);

  const generateSamplePassphrase = () => {
    const picks = Array.from({ length: 4 }, () => DICEWARE_WORDS[Math.floor(Math.random() * DICEWARE_WORDS.length)]);
    const num = Math.floor(10 + Math.random() * 89);
    setSamplePassphrase(`${picks.join('-')}-${num}!`);
  };

  const toggleCheck = (id: string) => {
    onUpdateState((prev) => ({
      ...prev,
      completedSafetyChecks: prev.completedSafetyChecks.includes(id)
        ? prev.completedSafetyChecks.filter((x) => x !== id)
        : [...prev.completedSafetyChecks, id],
    }));
  };

  const surface = isDark
    ? 'bg-[#0F2040] border-blue-300/[0.14] text-white'
    : 'bg-white border-[#D9E6F7] text-[#0A254E]';
  const subSurface = isDark
    ? 'bg-[#08152B] border-blue-300/[0.12]'
    : 'bg-[#F5F9FF] border-[#DCE7F6]';

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl border p-4 sm:p-5 flex items-start gap-3 ${
        isDark ? 'bg-amber-500/10 border-amber-400/25 text-amber-100' : 'bg-amber-50 border-amber-200 text-amber-950'
      }`}>
        <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-300" />
        <div className="text-xs sm:text-sm leading-relaxed">
          <strong>{isNe ? 'रक्षात्मक शिक्षा मात्र: ' : 'Defensive Learning Only: '}</strong>
          {isNe
            ? 'कहिल्यै आफ्नो वास्तविक पासवर्ड, OTP वा नागरिकता विवरण नहाल्नुहोस्। सबै विश्लेषण तपाईंको ब्राउजरमै अफलाइन हुन्छ।'
            : 'Never paste real passwords, OTPs, or personal IDs. All URL, passphrase, and forensic checks execute strictly offline in your browser.'}
        </div>
      </div>

      {/* 1. Phishing & Social Engineering Forensics (8 Cases) */}
      <section className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${surface}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold font-display">
              {isNe ? 'फिसिङ फोरेन्सिक अभ्यास (८ वास्तविक नेपाली घटना)' : 'Phishing Forensics Lab (8 Real Nepal Scenarios)'}
            </h2>
            <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {isNe ? 'प्रेषक, डोमेन र भाषा विश्लेषण गरी ठगी वा सुरक्षित पहिचान गर्नुहोस्।' : 'Inspect sender headers, domains, urgency cues, and payment traps.'}
            </p>
          </div>
          <div className="text-xs font-bold font-numeric text-[#0E63E5] dark:text-[#60A5FA]">
            {isNe ? `सही पहिचान: ${correctCount}/${answeredCount}` : `Accuracy: ${correctCount}/${answeredCount} answered`}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {['All', 'SMS', 'Email', 'WhatsApp', 'Marketplace', 'Phone'].map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => setChannelFilter(ch)}
              className={`px-3 py-1 rounded-full border text-xs font-semibold cursor-pointer ${
                channelFilter === ch
                  ? 'bg-[#0E63E5] border-[#0E63E5] text-white'
                  : subSurface
              }`}
            >
              {ch}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
          {filteredScenarios.map((sc) => {
            const picked = choices[sc.id];
            const answered = picked !== undefined;
            const correct = answered && picked === sc.isScam;
            return (
              <article key={sc.id} className={`p-4 rounded-xl border flex flex-col justify-between gap-3 ${subSurface}`}>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="font-bold text-[#0E63E5] dark:text-[#60A5FA]">{sc.channel} · {sc.subjectOrHeader}</span>
                    <span className="text-slate-500 truncate max-w-[200px]">From: {sc.sender}</span>
                  </div>
                  <p className="text-xs sm:text-[13px] font-medium leading-relaxed">
                    {isNe ? sc.msgNe : sc.msgEn}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setChoices((p) => ({ ...p, [sc.id]: true }))}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                        picked === true ? 'bg-rose-600 text-white border-rose-600' : isDark ? 'border-white/15 hover:bg-white/10' : 'bg-white border-[#CBD8EA] hover:bg-rose-50'
                      }`}
                    >
                      {isNe ? 'ठगी (Scam)' : 'Likely Scam'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setChoices((p) => ({ ...p, [sc.id]: false }))}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                        picked === false ? 'bg-emerald-600 text-white border-emerald-600' : isDark ? 'border-white/15 hover:bg-white/10' : 'bg-white border-[#CBD8EA] hover:bg-emerald-50'
                      }`}
                    >
                      {isNe ? 'सुरक्षित' : 'Looks Safe'}
                    </button>
                  </div>

                  {answered && (
                    <div className={`p-3 rounded-lg border text-xs space-y-1.5 ${
                      correct
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950 dark:bg-emerald-500/10 dark:border-emerald-500/30 dark:text-emerald-100'
                        : 'bg-rose-50 border-rose-200 text-rose-950 dark:bg-rose-500/10 dark:border-rose-500/30 dark:text-rose-100'
                    }`}>
                      <div className="font-bold">
                        {correct ? (isNe ? 'सही विश्लेषण!' : 'Correct Triage!') : (isNe ? 'सावधान — पुनः हेर्नुहोस्:' : 'Review Clues:')}
                      </div>
                      <p>{isNe ? sc.reasonNe : sc.reasonEn}</p>
                      <ul className="list-disc pl-4 text-[11px] opacity-90 space-y-0.5">
                        {(isNe ? sc.redFlagsNe : sc.redFlagsEn).map((rf, i) => (
                          <li key={i}>{rf}</li>
                        ))}
                      </ul>
                      <div className="text-[11px] font-semibold pt-0.5">
                        {isNe ? 'उचित कदम: ' : 'Next action: '}{isNe ? sc.actionNe : sc.actionEn}
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 2. URL Analyzer + Passphrase Entropy Lab */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${surface}`}>
          <div className="flex items-center gap-2">
            <Link2 className="h-4 w-4 text-[#0E63E5] dark:text-[#60A5FA]" />
            <h3 className="text-lg font-extrabold font-display">
              {isNe ? 'नमुना URL सुरक्षा विश्लेषक' : 'Defensive URL Inspector'}
            </h3>
          </div>
          <p className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {isNe ? 'कुनै पनि शंकास्पद नमुना लिङ्क यहाँ राखी जोखिम संकेत जाँच्नुहोस् (नेटवर्क अनुरोध जाँदैन)।' : 'Inspect suspicious sample URLs offline without clicking them.'}
          </p>
          <input
            type="text"
            value={sampleUrl}
            onChange={(e) => setSampleUrl(e.target.value)}
            className={`w-full px-3.5 py-2.5 rounded-xl border font-mono text-xs ${
              isDark ? 'bg-[#071225] border-blue-300/15 text-white' : 'bg-[#F8FBFF] border-[#D5E2F3] text-slate-900'
            }`}
          />
          {urlAnalysis && (
            <div className={`p-4 rounded-xl border space-y-2 ${subSurface}`}>
              <div className="flex items-center justify-between text-xs font-bold">
                <span>Assessment</span>
                <span className={
                  urlAnalysis.score >= 50 ? 'text-rose-600 dark:text-rose-400' : urlAnalysis.score >= 25 ? 'text-amber-600' : 'text-emerald-600 dark:text-emerald-400'
                }>
                  {urlAnalysis.risk} ({urlAnalysis.score}/100)
                </span>
              </div>
              <ul className="space-y-1 text-xs">
                {urlAnalysis.findings.map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className={`font-bold shrink-0 ${f.severity === 'high' ? 'text-rose-500' : f.severity === 'medium' ? 'text-amber-500' : 'text-emerald-500'}`}>•</span>
                    <span>{f.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <section className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${surface}`}>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-[#0E63E5] dark:text-[#60A5FA]" />
              <h3 className="text-lg font-extrabold font-display">
                {isNe ? 'पासफ्रेज एन्ट्रोपी र जेनेरेटर' : 'Passphrase Entropy Lab'}
              </h3>
            </div>
            <button
              type="button"
              onClick={generateSamplePassphrase}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#CBD8EA] dark:border-white/15 text-xs font-semibold cursor-pointer"
            >
              <RefreshCw className="h-3 w-3" />
              <span>{isNe ? 'नमुना बनाउनुहोस्' : 'Generate Example'}</span>
            </button>
          </div>
          <input
            type="text"
            value={samplePassphrase}
            onChange={(e) => setSamplePassphrase(e.target.value)}
            placeholder={isNe ? 'काल्पनिक उदाहरण मात्र (वास्तविक होइन)...' : 'Fake example phrase only (never real password)...'}
            autoComplete="off"
            className={`w-full px-3.5 py-2.5 rounded-xl border font-mono text-xs ${
              isDark ? 'bg-[#071225] border-blue-300/15 text-white' : 'bg-[#F8FBFF] border-[#D5E2F3] text-slate-900'
            }`}
          />
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className={`p-2.5 rounded-lg border ${subSurface}`}>
              <div className="text-[10.5px] text-slate-500">Entropy</div>
              <div className="text-sm font-extrabold font-numeric text-[#0E63E5] dark:text-[#60A5FA]">{passMetrics.bits} bits</div>
            </div>
            <div className={`p-2.5 rounded-lg border ${subSurface}`}>
              <div className="text-[10.5px] text-slate-500">Rating</div>
              <div className="text-sm font-extrabold">{passMetrics.label}</div>
            </div>
            <div className={`p-2.5 rounded-lg border ${subSurface}`}>
              <div className="text-[10.5px] text-slate-500">Est. Brute-Force</div>
              <div className="text-[11px] font-bold leading-tight mt-0.5">{passMetrics.crackTime}</div>
            </div>
          </div>
          {passMetrics.warnings.length > 0 && (
            <ul className="text-xs text-amber-700 dark:text-amber-300 space-y-1">
              {passMetrics.warnings.map((w, i) => <li key={i}>• {w}</li>)}
            </ul>
          )}
        </section>
      </div>

      {/* 3. 12-Item Grouped Digital Hygiene Audit + Incident Response Playbook */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className={`lg:col-span-7 rounded-2xl border p-5 sm:p-6 space-y-4 ${surface}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-extrabold font-display">
                {isNe ? '१२-बुँदे डिजिटल सुरक्षा अडिट' : '12-Point Digital Hygiene Audit'}
              </h3>
              <span className="text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA] font-numeric">
                {doneAuditItems}/{totalAuditItems} ({auditPct}% ready)
              </span>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#CBD8EA] dark:border-white/15 text-xs font-semibold cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print Audit</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {SAFETY_AUDIT_GROUPS.map((grp) => (
              <div key={grp.id} className={`p-3.5 rounded-xl border space-y-2 ${subSurface}`}>
                <div className="text-xs font-bold text-[#0E63E5] dark:text-[#60A5FA]">
                  {isNe ? grp.titleNe : grp.titleEn}
                </div>
                {grp.items.map((chk) => {
                  const checked = state.completedSafetyChecks.includes(chk.id);
                  return (
                    <label key={chk.id} className="flex items-start gap-2 text-xs leading-snug cursor-pointer">
                      <input type="checkbox" checked={checked} onChange={() => toggleCheck(chk.id)} className="mt-0.5 accent-[#0E63E5]" />
                      <span className={checked ? 'line-through opacity-65' : ''}>{isNe ? chk.ne : chk.en}</span>
                    </label>
                  );
                })}
              </div>
            ))}
          </div>
        </section>

        <section className={`lg:col-span-5 rounded-2xl border p-5 sm:p-6 space-y-3 ${surface}`}>
          <h3 className="text-lg font-extrabold font-display">
            {isNe ? 'आपतकालीन प्रतिक्रिया गाइड (Playbook)' : 'Incident Response Playbook'}
          </h3>
          <div className="space-y-2">
            {INCIDENT_PLAYBOOKS.map((pb) => {
              const open = openPlaybookId === pb.id;
              return (
                <div key={pb.id} className={`rounded-xl border overflow-hidden ${subSurface}`}>
                  <button
                    type="button"
                    onClick={() => setOpenPlaybookId(pb.id)}
                    className="w-full px-4 py-3 text-left text-xs font-bold flex items-center justify-between cursor-pointer"
                  >
                    <span>{isNe ? pb.titleNe : pb.titleEn}</span>
                    <span className="text-[#0E63E5] dark:text-[#60A5FA]">{open ? '−' : '+'}</span>
                  </button>
                  {open && (
                    <ol className="px-4 pb-3.5 pl-8 list-decimal text-xs leading-relaxed space-y-1.5 opacity-90">
                      {(isNe ? pb.stepsNe : pb.stepsEn).map((st, i) => (
                        <li key={i}>{st}</li>
                      ))}
                    </ol>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
