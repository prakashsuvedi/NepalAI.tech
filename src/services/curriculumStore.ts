import fs from 'fs';
import path from 'path';
import {
  AcademyPricingConfig,
  CurriculumLessonRecord,
  CurriculumQuizQuestion,
  CurriculumSettings,
  DEFAULT_ACADEMY_PRICING,
  DEFAULT_CURRICULUM_SETTINGS,
  EXPANDED_LEVEL_0_4_LESSONS,
} from '../data/expandedBlueprintLessons';

interface CurriculumStoreFile {
  lessons: Record<string, CurriculumLessonRecord>;
  deletedSeededIds: string[];
  settings: CurriculumSettings;
}

const STORE_PATH = path.resolve(process.cwd(), 'data-curriculum.json');
const CHAPTER_ID_REGEX = /^[0-9]{1,2}\.[0-9]{1,2}$/;

function sanitizePricingConfig(
  raw: unknown,
  fallback: AcademyPricingConfig = DEFAULT_ACADEMY_PRICING
): AcademyPricingConfig {
  const input = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const accessMode = input.accessMode === 'nominal_paid' ? 'nominal_paid' : 'free_launch';

  const rawNpr = input.levelFeesNpr && typeof input.levelFeesNpr === 'object'
    ? (input.levelFeesNpr as Record<string, unknown>)
    : {};
  const rawUsd = input.levelFeesUsd && typeof input.levelFeesUsd === 'object'
    ? (input.levelFeesUsd as Record<string, unknown>)
    : {};

  const levelFeesNpr: Record<string, number> = {};
  const levelFeesUsd: Record<string, number> = {};
  for (let lvl = 0; lvl <= 8; lvl++) {
    const k = String(lvl);
    if (lvl === 0) {
      levelFeesNpr[k] = 0;
      levelFeesUsd[k] = 0;
      continue;
    }
    const nprVal = Number(rawNpr[k]);
    const usdVal = Number(rawUsd[k]);
    levelFeesNpr[k] = Number.isFinite(nprVal)
      ? Math.max(0, Math.min(25000, Math.round(nprVal)))
      : fallback.levelFeesNpr[k] ?? 199;
    levelFeesUsd[k] = Number.isFinite(usdVal)
      ? Math.max(0, Math.min(250, Math.round(usdVal * 100) / 100))
      : fallback.levelFeesUsd[k] ?? 2;
  }

  const gwRaw = input.supportedGateways && typeof input.supportedGateways === 'object'
    ? (input.supportedGateways as Record<string, unknown>)
    : {};

  return {
    accessMode,
    launchNoticeEn: clampStr(input.launchNoticeEn, 200, fallback.launchNoticeEn),
    launchNoticeNe: clampStr(input.launchNoticeNe, 200, fallback.launchNoticeNe),
    levelFeesNpr,
    levelFeesUsd,
    supportedGateways: {
      fonepayQr: typeof gwRaw.fonepayQr === 'boolean' ? gwRaw.fonepayQr : fallback.supportedGateways.fonepayQr,
      visaCard: typeof gwRaw.visaCard === 'boolean' ? gwRaw.visaCard : fallback.supportedGateways.visaCard,
    },
    fonepayMerchantLabel: clampStr(input.fonepayMerchantLabel, 80, fallback.fonepayMerchantLabel),
    visaSettlementCurrency: input.visaSettlementCurrency === 'NPR' ? 'NPR' : 'USD',
  };
}

function loadStore(): CurriculumStoreFile {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = JSON.parse(fs.readFileSync(STORE_PATH, 'utf8'));
      return {
        lessons: raw && typeof raw.lessons === 'object' && raw.lessons ? raw.lessons : {},
        deletedSeededIds: Array.isArray(raw?.deletedSeededIds) ? raw.deletedSeededIds : [],
        settings: {
          ...DEFAULT_CURRICULUM_SETTINGS,
          ...(raw?.settings && typeof raw.settings === 'object' ? raw.settings : {}),
          pricing: sanitizePricingConfig(raw?.settings?.pricing, DEFAULT_ACADEMY_PRICING),
        },
      };
    }
  } catch (err) {
    console.warn('Curriculum store load warning:', err);
  }
  return {
    lessons: {},
    deletedSeededIds: [],
    settings: {
      ...DEFAULT_CURRICULUM_SETTINGS,
      pricing: sanitizePricingConfig(undefined, DEFAULT_ACADEMY_PRICING),
    },
  };
}

function saveStore(store: CurriculumStoreFile): void {
  const tmpPath = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), 'utf8');
  fs.renameSync(tmpPath, STORE_PATH);
}

function clampStr(val: unknown, maxLen: number, fallback = ''): string {
  if (typeof val !== 'string') return fallback;
  return val.trim().slice(0, maxLen);
}

function sanitizeStringList(val: unknown, maxItems = 12, maxLen = 400): string[] {
  if (!Array.isArray(val)) return [];
  return val
    .map((item) => (typeof item === 'string' ? item.trim().slice(0, maxLen) : ''))
    .filter(Boolean)
    .slice(0, maxItems);
}

function sanitizeQuiz(val: unknown): CurriculumQuizQuestion[] {
  if (!Array.isArray(val)) return [];
  const out: CurriculumQuizQuestion[] = [];
  for (let i = 0; i < Math.min(val.length, 30); i++) {
    const q = val[i] as Record<string, unknown>;
    if (!q || typeof q !== 'object') continue;
    const questionEn = clampStr(q.questionEn, 500);
    const questionNe = clampStr(q.questionNe, 500);
    const optionsEn = sanitizeStringList(q.optionsEn, 6, 260);
    const optionsNe = sanitizeStringList(q.optionsNe, 6, 260);
    if (!questionEn || optionsEn.length < 2) continue;
    const correctIndexRaw = Number(q.correctIndex);
    const correctIndex =
      Number.isInteger(correctIndexRaw) && correctIndexRaw >= 0 && correctIndexRaw < optionsEn.length
        ? correctIndexRaw
        : 0;
    out.push({
      id: clampStr(q.id, 64, `q-${i + 1}`),
      questionEn,
      questionNe: questionNe || questionEn,
      optionsEn,
      optionsNe: optionsNe.length >= 2 ? optionsNe : optionsEn,
      correctIndex,
      explanationEn: clampStr(q.explanationEn, 600),
      explanationNe: clampStr(q.explanationNe, 600),
    });
  }
  return out;
}

function bumpMinorVersion(prev: string): string {
  const parts = prev.split('.').map((n) => parseInt(n, 10));
  if (parts.length === 2 && Number.isFinite(parts[0]) && Number.isFinite(parts[1])) {
    return `${parts[0]}.${parts[1] + 1}`;
  }
  return '1.1';
}

export function isValidChapterId(chapterId: string): boolean {
  return CHAPTER_ID_REGEX.test(chapterId.trim());
}

export function listCurriculumLessons(includeDrafts = false): {
  lessons: CurriculumLessonRecord[];
  settings: CurriculumSettings;
  seededCount: number;
  customCount: number;
} {
  const store = loadStore();
  const merged = new Map<string, CurriculumLessonRecord>();

  for (const seeded of EXPANDED_LEVEL_0_4_LESSONS) {
    if (!store.deletedSeededIds.includes(seeded.chapterId)) {
      merged.set(seeded.chapterId, {
        ...seeded,
        instructorName: seeded.instructorName || store.settings.defaultInstructorName,
        isCustomOverride: false,
      });
    }
  }

  for (const [chapterId, custom] of Object.entries(store.lessons)) {
    merged.set(chapterId, {
      ...custom,
      isCustomOverride: true,
    });
  }

  const all = Array.from(merged.values()).sort((a, b) => {
    if (a.level !== b.level) return a.level - b.level;
    const [am, an] = a.chapterId.split('.').map(Number);
    const [bm, bn] = b.chapterId.split('.').map(Number);
    return am === bm ? an - bn : am - bm;
  });

  const filtered = includeDrafts ? all : all.filter((l) => l.status === 'published');

  return {
    lessons: filtered,
    settings: store.settings,
    seededCount: EXPANDED_LEVEL_0_4_LESSONS.length,
    customCount: Object.keys(store.lessons).length,
  };
}

export function upsertCurriculumLesson(
  chapterId: string,
  payload: Record<string, unknown>,
  adminIdentifier: string
): CurriculumLessonRecord {
  const safeId = chapterId.trim();
  if (!isValidChapterId(safeId)) {
    throw new Error('Invalid chapter ID format (expected e.g. 0.1 or 4.11)');
  }

  const store = loadStore();
  const prev = store.lessons[safeId] || EXPANDED_LEVEL_0_4_LESSONS.find((l) => l.chapterId === safeId);

  const parsedLevel = Number(payload.level ?? safeId.split('.')[0]);
  const level = Number.isInteger(parsedLevel) && parsedLevel >= 0 && parsedLevel <= 8 ? parsedLevel : 0;

  const difficultyRaw = String(payload.difficulty || prev?.difficulty || 'beginner');
  const difficulty: CurriculumLessonRecord['difficulty'] =
    difficultyRaw === 'intermediate' || difficultyRaw === 'advanced' ? difficultyRaw : 'beginner';

  const statusRaw = String(payload.status || prev?.status || 'published');
  const status: CurriculumLessonRecord['status'] = statusRaw === 'draft' ? 'draft' : 'published';

  const minutesRaw = Math.round(Number(payload.estimatedMinutes ?? prev?.estimatedMinutes ?? 15));
  const estimatedMinutes = Math.max(5, Math.min(180, Number.isFinite(minutesRaw) ? minutesRaw : 15));

  const titleEn = clampStr(payload.titleEn, 160, prev?.titleEn || `Chapter ${safeId}`);
  const titleNe = clampStr(payload.titleNe, 160, prev?.titleNe || titleEn);

  const record: CurriculumLessonRecord = {
    chapterId: safeId,
    level,
    titleEn,
    titleNe,
    subtitleEn: clampStr(payload.subtitleEn, 320, prev?.subtitleEn || ''),
    subtitleNe: clampStr(payload.subtitleNe, 320, prev?.subtitleNe || ''),
    estimatedMinutes,
    difficulty,
    status,
    version: clampStr(payload.version, 24) || (prev ? bumpMinorVersion(prev.version) : '1.0'),
    instructorName:
      clampStr(payload.instructorName, 80) || store.settings.defaultInstructorName || 'Prakash Suvedi',
    simpleExplanationEn: clampStr(payload.simpleExplanationEn, 3000),
    simpleExplanationNe: clampStr(payload.simpleExplanationNe, 3000),
    analogyEn: clampStr(payload.analogyEn, 2000),
    analogyNe: clampStr(payload.analogyNe, 2000),
    technicalDeepDiveEn: clampStr(payload.technicalDeepDiveEn, 4000),
    technicalDeepDiveNe: clampStr(payload.technicalDeepDiveNe, 4000),
    workedExampleEn: clampStr(payload.workedExampleEn, 2500),
    workedExampleNe: clampStr(payload.workedExampleNe, 2500),
    checklistEn: sanitizeStringList(payload.checklistEn, 12, 400),
    checklistNe: sanitizeStringList(payload.checklistNe, 12, 400),
    quiz: sanitizeQuiz(payload.quiz),
    isCustomOverride: true,
    updatedAt: new Date().toISOString(),
    updatedBy: clampStr(adminIdentifier, 120, 'admin'),
  };

  store.lessons[safeId] = record;
  store.deletedSeededIds = store.deletedSeededIds.filter((id) => id !== safeId);
  saveStore(store);

  return record;
}

export function deleteOrResetCurriculumLesson(chapterId: string): {
  mode: 'reset_to_default' | 'deleted';
  chapterId: string;
} {
  const safeId = chapterId.trim();
  if (!isValidChapterId(safeId)) {
    throw new Error('Invalid chapter ID');
  }
  const store = loadStore();
  const isSeeded = EXPANDED_LEVEL_0_4_LESSONS.some((l) => l.chapterId === safeId);
  const hadCustom = Boolean(store.lessons[safeId]);

  if (hadCustom) {
    delete store.lessons[safeId];
    saveStore(store);
    return {
      mode: isSeeded ? 'reset_to_default' : 'deleted',
      chapterId: safeId,
    };
  }

  if (isSeeded && !store.deletedSeededIds.includes(safeId)) {
    store.deletedSeededIds.push(safeId);
    saveStore(store);
  }
  return { mode: 'deleted', chapterId: safeId };
}

export function getAcademyPricingSettings(): AcademyPricingConfig {
  return loadStore().settings.pricing || sanitizePricingConfig(undefined, DEFAULT_ACADEMY_PRICING);
}

export function updateCurriculumSettings(payload: Record<string, unknown>): CurriculumSettings {
  const store = loadStore();
  const prevPricing = store.settings.pricing || DEFAULT_ACADEMY_PRICING;
  store.settings = {
    defaultInstructorName:
      clampStr(payload.defaultInstructorName, 80) || store.settings.defaultInstructorName || 'Prakash Suvedi',
    defaultInstructorRoleEn:
      clampStr(payload.defaultInstructorRoleEn, 120) || store.settings.defaultInstructorRoleEn,
    defaultInstructorRoleNe:
      clampStr(payload.defaultInstructorRoleNe, 120) || store.settings.defaultInstructorRoleNe,
    pricing:
      payload.pricing !== undefined
        ? sanitizePricingConfig(payload.pricing, prevPricing)
        : prevPricing,
    updatedAt: new Date().toISOString(),
  };
  saveStore(store);
  return store.settings;
}
