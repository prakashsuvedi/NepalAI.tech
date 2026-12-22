import fs from 'fs';
import path from 'path';
import {
  ACADEMY_CHAPTERS,
  ACADEMY_LEVELS,
} from '../data/aiAcademyCurriculum';
import {
  createAcademyBillingReceipt,
  getAcademyBillingReceiptsForUser,
  getAcademyProgressForUser,
  getAllAcademyBillingReceiptsForAdmin,
  getPublicCohortDirectory,
  getUserAcademyEntitlements,
  grantUserAcademyLevelEntitlement,
  registerPublicCertificate,
  saveAcademyProgressForUser,
  verifyAcademyCertificateById,
} from '../services/academyStore';
import { getAcademyPricingSettings } from '../services/curriculumStore';
import { buildStudioUrl } from '../utils/studioLink';
import {
  ACADEMY_COURSES,
  LMS_BOUNDS,
  calculateLmsXp,
  sanitizeId,
  sanitizeLessonList,
  sanitizeStr,
} from '../services/academyFirestoreService';
import { EXPANDED_LEVEL_0_8_LESSONS } from '../data/expandedBlueprintLessons';
import { BLUEPRINT_LEVELS } from '../data/academyBlueprintCurriculum';
import { CHAPTER_DIAGRAMS } from '../data/lessonDiagramCatalog';
import { LESSON_DEEP_GUIDES, PLAIN_GLOSSARY_TERMS } from '../data/lessonPlainGlossary';
import {
  buildLessonLanguageTexts,
  collectExactLessonAudioSegments,
  splitSpeechChunks,
} from '../utils/lessonAudioSegments';
import { buildOfflineStudyPackHtml } from '../utils/offlineStudyPack';

function assert(condition: boolean, message: string) {
  if (!condition) throw new Error(`Assertion failed: ${message}`);
}

console.log('--- Running NepalAI Academy Curriculum & User Isolation Tests ---');

// 1. Curriculum progression structure (3 stages, 12 sequential chapters)
assert(ACADEMY_LEVELS.length === 3, `Expected 3 Academy levels, got ${ACADEMY_LEVELS.length}`);
assert(ACADEMY_CHAPTERS.length === 12, `Expected 12 sequential chapters, got ${ACADEMY_CHAPTERS.length}`);

const levelCounts = { beginner: 0, intermediate: 0, advanced: 0 };
const chapterIds = new Set<string>();
const labIds = new Set<string>();
let warningSectionCount = 0;

ACADEMY_CHAPTERS.forEach((chapter, idx) => {
  assert(chapter.number === idx + 1, `Chapter ${chapter.id} has number ${chapter.number}, expected ${idx + 1}`);
  assert(!chapterIds.has(chapter.id), `Duplicate chapter ID: ${chapter.id}`);
  chapterIds.add(chapter.id);

  assert(!labIds.has(chapter.labId), `Duplicate interactive labId: ${chapter.labId}`);
  labIds.add(chapter.labId);

  levelCounts[chapter.level] += 1;

  // Bilingual metadata & layman hook
  assert(chapter.titleEn.length > 5 && chapter.titleNe.length > 5, `Chapter ${chapter.id} needs bilingual titles`);
  assert(chapter.laymanHookEn.length > 20 && chapter.laymanHookNe.length > 15, `Chapter ${chapter.id} needs bilingual layman hooks`);

  // Flowchart steps
  assert(chapter.flowchart.length >= 3, `Chapter ${chapter.id} needs >= 3 flowchart steps`);
  chapter.flowchart.forEach((step) => {
    assert(step.titleEn.length > 2 && step.titleNe.length > 2, `Flowchart step ${step.stepNum} needs bilingual title`);
    assert(step.detailEn.length > 10 && step.detailNe.length > 10, `Flowchart step ${step.stepNum} needs bilingual detail`);
  });

  // Deep sections & Red Zone checks
  assert(chapter.sections.length >= 2, `Chapter ${chapter.id} needs >= 2 deep sections`);
  chapter.sections.forEach((sec) => {
    assert(sec.headingEn.length > 3 && sec.headingNe.length > 3, `Section in ${chapter.id} needs bilingual headings`);
    assert(sec.bodyEn.length > 30 && sec.bodyNe.length > 20, `Section in ${chapter.id} needs rich bilingual content`);
    if (sec.isWarning) warningSectionCount += 1;
  });

  // Data comparison table
  assert(
    chapter.dataTable.headersEn.length >= 2 &&
      chapter.dataTable.headersEn.length === chapter.dataTable.headersNe.length,
    `Chapter ${chapter.id} dataTable headers mismatch`
  );
  assert(
    chapter.dataTable.rowsEn.length >= 3 &&
      chapter.dataTable.rowsEn.length === chapter.dataTable.rowsNe.length,
    `Chapter ${chapter.id} dataTable rows must have >= 3 paired rows`
  );

  // Project milestones & takeaways
  assert(
    chapter.projectMilestoneEn.length > 15 && chapter.projectMilestoneNe.length > 15,
    `Chapter ${chapter.id} requires bilingual capstone milestone`
  );
  assert(
    chapter.keyTakeawaysEn.length >= 3 && chapter.keyTakeawaysNe.length >= 3,
    `Chapter ${chapter.id} requires >= 3 bilingual takeaways`
  );

  // Quiz questions
  assert(chapter.quiz.length === 2, `Chapter ${chapter.id} must have 2 bilingual quiz questions`);
  chapter.quiz.forEach((q) => {
    assert(q.optionsEn.length === 4 && q.optionsNe.length === 4, `Quiz ${q.id} must have 4 bilingual options`);
    assert(q.correctIndex >= 0 && q.correctIndex < 4, `Quiz ${q.id} correctIndex out of range`);
  });
});

assert(levelCounts.beginner === 4, `Expected 4 beginner chapters, got ${levelCounts.beginner}`);
assert(levelCounts.intermediate === 4, `Expected 4 intermediate chapters, got ${levelCounts.intermediate}`);
assert(levelCounts.advanced === 4, `Expected 4 advanced chapters, got ${levelCounts.advanced}`);
assert(warningSectionCount >= 1, 'Curriculum must explicitly include Red-Zone warning blocks on where to avoid AI');

// 2. Strict per-user authorization / data isolation & cohort privacy
const storeFilePath = path.resolve(process.cwd(), 'data-academy.json');
const hadExistingStore = fs.existsSync(storeFilePath);
const previousStoreContent = hadExistingStore ? fs.readFileSync(storeFilePath, 'utf-8') : null;

const uidA = 'test_uid_alpha_private';
const uidB = 'test_uid_beta_isolated';

try {
  const savedA = saveAcademyProgressForUser(uidA, {
    displayName: 'Alpha Learner',
    roleTrack: 'Builder Track · Kathmandu',
    showInCohortList: true,
    completedChapters: [ACADEMY_CHAPTERS[0].id, ACADEMY_CHAPTERS[1].id],
    quizScores: { [ACADEMY_CHAPTERS[0].id]: 100 },
    projectNotes: { [ACADEMY_CHAPTERS[0].id]: 'CONFIDENTIAL_ALPHA_SECRET_NOTE' },
    examPassed: true,
    examScore: 92,
  });

  assert(savedA.userUid === uidA, 'Saved record must belong strictly to uidA');
  assert(savedA.certificateId !== null && savedA.certificateId.startsWith('NAI-'), 'Passing exam must mint deterministic NAI certificate ID');
  assert(savedA.xpPoints > 500, 'Completed chapters + quiz + project + exam should compute > 500 XP');

  // Verify User B cannot read or inherit any of User A's notes, scores, or certificates
  const fetchedB = getAcademyProgressForUser(uidB, 'Beta Learner');
  assert(fetchedB.userUid === uidB, 'Fetched record for User B must only contain uidB');
  assert(fetchedB.completedChapters.length === 0, 'User B must start with 0 completed chapters');
  assert(Object.keys(fetchedB.projectNotes).length === 0, 'User B must NOT see User A private projectNotes');
  assert(Object.keys(fetchedB.quizScores).length === 0, 'User B must NOT see User A quizScores');
  assert(fetchedB.certificateId === null && !fetchedB.examPassed, 'User B must NOT inherit User A certificate');

  // Verify public cohort directory sanitizes private fields (no raw UID, no projectNotes, no quizScores)
  const cohort = getPublicCohortDirectory();
  const alphaCohortRow = cohort.enrolled.find((m) => m.displayName === 'Alpha Learner');
  assert(Boolean(alphaCohortRow), 'Opted-in Alpha Learner should appear in public cohort roster');
  const serializedRow = JSON.stringify(alphaCohortRow);
  assert(!serializedRow.includes(uidA), 'Cohort roster must NEVER leak raw Firebase UID');
  assert(!serializedRow.includes('CONFIDENTIAL_ALPHA_SECRET_NOTE'), 'Cohort roster must NEVER leak private project notes');
  assert(!serializedRow.includes('quizScores'), 'Cohort roster must NEVER expose quizScores');
  assert(alphaCohortRow!.completedCount === 2 && alphaCohortRow!.examPassed === true, 'Cohort roster exposes sanitized completion count & badge only');

  // Verify public certificate lookup works cleanly with ZERO PII/UID leakage
  assert(Boolean(savedA.certificateId), 'savedA certificateId must exist');
  const lookedUpFromUser = verifyAcademyCertificateById(savedA.certificateId!.toLowerCase());
  assert(Boolean(lookedUpFromUser), 'verifyAcademyCertificateById must resolve user-minted certificate case-insensitively');
  assert(lookedUpFromUser!.recipientName === 'Alpha Learner', 'Verified certificate must carry sanitized recipientName');
  const lookedUpJson = JSON.stringify(lookedUpFromUser);
  assert(!lookedUpJson.includes(uidA) && !lookedUpJson.includes('CONFIDENTIAL_ALPHA_SECRET_NOTE'), 'Verified certificate must NEVER expose userUid or private notes');

  const registeredCert = registerPublicCertificate({
    certificateId: 'NAI-TEST-990122',
    recipientName: 'Kiran Thapa',
    courseId: 'course-mastery-all',
    courseTitle: 'Complete Sovereign AI Mastery (Nepal)',
    examScore: 95,
    totalModules: 12,
    issuedAt: '2026-12-01T10:00:00.000Z',
  });
  assert(registeredCert.certificateId === 'NAI-TEST-990122', 'registerPublicCertificate persists valid certificate');

  // Immutability check: registering same ID does not overwrite original recipient
  const duplicateAttempt = registerPublicCertificate({
    certificateId: 'NAI-TEST-990122',
    recipientName: 'Overwritten Name',
    courseId: 'course-mastery-all',
    courseTitle: 'Tampered Title',
    examScore: 100,
    totalModules: 12,
    issuedAt: '2026-12-02T10:00:00.000Z',
  });
  assert(duplicateAttempt.recipientName === 'Kiran Thapa', 'Existing verified certificateId must remain immutable');

  let rejectedLowScore = false;
  try {
    registerPublicCertificate({
      certificateId: 'NAI-FAIL-100001',
      recipientName: 'Low Score',
      courseId: 'course-mastery-all',
      courseTitle: 'Complete Sovereign AI Mastery (Nepal)',
      examScore: 65,
      totalModules: 12,
      issuedAt: '2026-12-01T10:00:00.000Z',
    });
  } catch {
    rejectedLowScore = true;
  }
  assert(rejectedLowScore, 'registerPublicCertificate must reject scores below 80%');
  assert(verifyAcademyCertificateById('NAI-DOES-NOT-EXIST') === null, 'Unknown certificateId must return null');
  assert(verifyAcademyCertificateById('bad/id?xx') === null, 'Malformed certificateId must return null');

  // Verify future Fonepay/Visa pricing schedule & server-side level entitlements
  const pricingDefaults = getAcademyPricingSettings();
  assert(pricingDefaults.accessMode === 'free_launch', 'Academy defaults to free_launch access mode');
  assert(pricingDefaults.levelFeesNpr['0'] === 0 && pricingDefaults.levelFeesUsd['0'] === 0, 'Level 0 orientation must stay permanently free');
  assert(pricingDefaults.supportedGateways.fonepayQr && pricingDefaults.supportedGateways.visaCard, 'Pricing supports Fonepay QR and Visa Card');
  assert((pricingDefaults.levelFeesNpr['4'] ?? 0) > 0 && (pricingDefaults.levelFeesUsd['4'] ?? 0) > 0, 'Paid levels expose nominal NPR and USD schedules');

  const freeLaunchEntitlements = getUserAcademyEntitlements(uidA, 'free_launch');
  assert(freeLaunchEntitlements.unlockedLevels.length === 9, 'free_launch unlocks all 9 levels (0-8)');

  const nominalPaidBefore = getUserAcademyEntitlements(uidB, 'nominal_paid');
  assert(nominalPaidBefore.unlockedLevels.length === 1 && nominalPaidBefore.unlockedLevels[0] === 0, 'nominal_paid unlocks only Level 0 before payment');

  const grantedLvl3 = grantUserAcademyLevelEntitlement({
    userUid: uidB,
    level: 3,
    grantedBy: 'fonepay_qr',
    referenceId: 'FP-TEST-2026-001',
    amountNpr: 399,
    amountUsd: 4,
  });
  assert(grantedLvl3.level === 3 && grantedLvl3.grantedBy === 'fonepay_qr', 'grantUserAcademyLevelEntitlement records Fonepay QR grant');

  const nominalPaidAfter = getUserAcademyEntitlements(uidB, 'nominal_paid');
  assert(nominalPaidAfter.unlockedLevels.includes(0) && nominalPaidAfter.unlockedLevels.includes(3) && !nominalPaidAfter.unlockedLevels.includes(4), 'nominal_paid unlocks Level 0 + granted level only');

  // Verify LMS billing receipts ledger isolation & zero UID leakage on admin listing
  const receiptA = createAcademyBillingReceipt({
    userUid: uidA,
    learnerName: 'Alpha Learner',
    level: 2,
    levelTitleEn: 'Mathematics & Probability',
    levelTitleNe: 'गणित र सम्भाव्यता',
    gateway: 'fonepay_qr',
    mode: 'sandbox',
    currency: 'NPR',
    baseFeeNpr: 299,
    baseFeeUsd: 3,
    discountNpr: 0,
    discountUsd: 0,
    paidNpr: 299,
    paidUsd: 3,
    transactionId: 'FP-TEST-RECEIPT-01',
    referenceId: 'LMS-L2-TEST01',
    status: 'settled',
  });
  assert(receiptA.receiptId.startsWith('BIL-L2-'), 'Billing receipt mints formatted receipt ID');

  const receiptsForA = getAcademyBillingReceiptsForUser(uidA);
  const receiptsForB = getAcademyBillingReceiptsForUser(uidB);
  assert(receiptsForA.some((r) => r.receiptId === receiptA.receiptId), 'User A retrieves own billing receipt');
  assert(!receiptsForB.some((r) => r.receiptId === receiptA.receiptId), 'User B must NEVER see User A billing receipt');

  const adminLedger = getAllAcademyBillingReceiptsForAdmin(20);
  const adminRow = adminLedger.find((r) => r.receiptId === receiptA.receiptId);
  assert(Boolean(adminRow), 'Admin ledger includes newly issued receipt');
  assert(!JSON.stringify(adminRow).includes(uidA), 'Admin sanitized ledger omits raw userUid');
} finally {
  // Clean up test mutations so data-academy.json remains untouched
  if (hadExistingStore && previousStoreContent !== null) {
    fs.writeFileSync(storeFilePath, previousStoreContent, 'utf-8');
  } else if (fs.existsSync(storeFilePath)) {
    fs.unlinkSync(storeFilePath);
  }
}

// 3. Firebase LMS Course Catalog, Blueprint Sync & Sanitization Bounds
assert(ACADEMY_COURSES.length === 4, `Expected 4 LMS courses, got ${ACADEMY_COURSES.length}`);
assert(ACADEMY_COURSES[0].chapterIds.length === 12, 'Mastery course must encompass all 12 chapters');
assert(sanitizeId('bad/id with spaces!', 30) === 'bad-id-with-spaces-', 'sanitizeId strips unsafe Firestore path characters');
assert(sanitizeStr('  ', 80, 'Fallback') === 'Fallback', 'sanitizeStr enforces non-empty strings');
const oversizedLessons = Array.from({ length: 40 }, (_, i) => `lesson_${i}`);
assert(sanitizeLessonList(oversizedLessons).length === LMS_BOUNDS.MAX_LESSONS, 'sanitizeLessonList caps arrays at LMS_BOUNDS.MAX_LESSONS (24)');
assert(
  calculateLmsXp(['ch-01-what-is-ai-history'], { 'ch-01-what-is-ai-history': 100 }, { 'ch-01-what-is-ai-history': 'My AI setup milestone note' }, true) === 525,
  'calculateLmsXp computes exact XP breakdown cleanly'
);

const fbConfig = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'firebase-applet-config.json'), 'utf-8'));
assert(Boolean(fbConfig.firestoreDatabaseId), 'firebase-applet-config.json must include provisioned firestoreDatabaseId');

const blueprint = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'firebase-blueprint.json'), 'utf-8'));
assert(Boolean(blueprint.firestore['/academyUsers/{userId}']), 'firebase-blueprint.json must declare /academyUsers/{userId}');
assert(Boolean(blueprint.firestore['/academyUsers/{userId}/enrollments/{courseId}']), 'firebase-blueprint.json must declare enrollments subcollection');
assert(Boolean(blueprint.firestore['/academyUsers/{userId}/certificates/{certificateId}']), 'firebase-blueprint.json must declare certificates subcollection');

const rulesText = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf-8');
assert(rulesText.includes('allow update, delete: if false;') && rulesText.includes('isOwner(userId)'), 'firestore.rules must enforce owner isolation and immutable certificates');
assert(rulesText.includes("id.matches('^[a-zA-Z0-9_-]+$')"), 'firestore.rules isValidId must match hyphenated course IDs reliably');
assert(rulesText.includes('allow list: if isSignedIn() && resource.data.xpPoints >= 0;'), 'firestore.rules academyCohort list rule must match xpPoints query');

const lmsServiceText = fs.readFileSync(path.resolve(process.cwd(), 'src/services/academyFirestoreService.ts'), 'utf-8');
assert(lmsServiceText.includes("where('userId', '==', safeUid)"), 'academyFirestoreService must filter subcollection queries by userId to satisfy Firestore list rules');
assert(lmsServiceText.includes("where('xpPoints', '>=', 0)"), 'academyFirestoreService cohort query must match academyCohort list rule');

// 4. Deep Studio URL Builder Tests
const builtStudio = new URL(
  buildStudioUrl({
    source: 'academy_lab',
    tool: 'ir_rag_lab',
    title: '  Nepali Citizen Charter RAG  ',
    lang: 'ne',
    prompt: 'P'.repeat(1200),
  })
);
assert(builtStudio.origin === 'https://studio.nepalai.tech', 'buildStudioUrl targets studio.nepalai.tech');
assert(builtStudio.searchParams.get('source') === 'academy_lab', 'buildStudioUrl encodes source');
assert(builtStudio.searchParams.get('tool') === 'ir_rag_lab', 'buildStudioUrl encodes tool');
assert(builtStudio.searchParams.get('title') === 'Nepali Citizen Charter RAG', 'buildStudioUrl trims title');
assert(builtStudio.searchParams.get('lang') === 'ne', 'buildStudioUrl encodes lang');
assert(builtStudio.searchParams.get('prompt')?.length === 900, 'buildStudioUrl truncates long prompt at 900 chars');

const minimalStudio = new URL(buildStudioUrl({ source: '  ', prompt: '' }));
assert(!minimalStudio.searchParams.has('source') && !minimalStudio.searchParams.has('prompt'), 'buildStudioUrl omits blank params');

// 5. Expanded Blueprint Lessons Coverage (All Levels 0 through 8)
const expandedChapterIds = new Set<string>();
const expandedByLevel = new Map<number, number>();
for (const lesson of EXPANDED_LEVEL_0_8_LESSONS) {
  assert(!expandedChapterIds.has(lesson.chapterId), `Duplicate expanded blueprint chapterId: ${lesson.chapterId}`);
  expandedChapterIds.add(lesson.chapterId);
  assert(lesson.status === 'published', `Expanded lesson ${lesson.chapterId} should be published`);
  assert(lesson.simpleExplanationEn.length > 25 && lesson.simpleExplanationNe.length > 25, `Expanded lesson ${lesson.chapterId} needs rich bilingual simple explanations`);
  assert(lesson.quiz.length >= 3, `Expanded lesson ${lesson.chapterId} needs at least 3 bilingual quiz questions`);
  for (const q of lesson.quiz) {
    assert(q.optionsEn.length === 4 && q.optionsNe.length === 4, `Blueprint quiz ${q.id} must have 4 options in EN/NE`);
    assert(q.correctIndex >= 0 && q.correctIndex < 4, `Blueprint quiz ${q.id} correctIndex out of range`);
  }
  const combinedCopy = `${lesson.simpleExplanationEn} ${lesson.technicalDeepDiveEn} ${lesson.checklistEn.join(' ')}`.toLowerCase();
  assert(!combinedCopy.includes('firebase') && !combinedCopy.includes('firestore'), `Lesson ${lesson.chapterId} learner copy must not expose internal Firebase/Firestore branding`);
  expandedByLevel.set(lesson.level, (expandedByLevel.get(lesson.level) || 0) + 1);
}
for (let lvl = 0; lvl <= 8; lvl++) {
  assert((expandedByLevel.get(lvl) || 0) >= 6, `Level ${lvl} must have at least 6 published bilingual lessons (found ${expandedByLevel.get(lvl) || 0})`);
}

// 6. Studio Audio Narration Parity & Offline Study Pack HTML Builder
const sampleLesson = EXPANDED_LEVEL_0_8_LESSONS.find((l) => l.chapterId === '0.1') || EXPANDED_LEVEL_0_8_LESSONS[0];
const sampleSegments = collectExactLessonAudioSegments(sampleLesson, { includeSectionClips: true });
const enTexts = buildLessonLanguageTexts(sampleLesson, 'en');
const neTexts = buildLessonLanguageTexts(sampleLesson, 'ne');
const expectedEnFullChunks = splitSpeechChunks(enTexts.fullText);
const expectedNeFullChunks = splitSpeechChunks(neTexts.fullText);

assert(
  expectedEnFullChunks.every((chunk) => sampleSegments.some((s) => s.language === 'en' && s.sectionKey.startsWith('full') && s.text === chunk)),
  'collectExactLessonAudioSegments must match buildLessonLanguageTexts EN fullText chunk-for-chunk'
);
assert(
  expectedNeFullChunks.every((chunk) => sampleSegments.some((s) => s.language === 'ne' && s.sectionKey.startsWith('full') && s.text === chunk)),
  'collectExactLessonAudioSegments must match buildLessonLanguageTexts NE fullText chunk-for-chunk'
);
assert(
  sampleSegments.some((s) => s.language === 'en' && s.sectionKey === 'explanation') &&
    sampleSegments.some((s) => s.language === 'ne' && s.sectionKey === 'analogy'),
  'collectExactLessonAudioSegments must include EN/NE section clips for warm playback'
);

const lvl0Meta = BLUEPRINT_LEVELS[0];
const xssInjectedLesson = {
  ...sampleLesson,
  titleEn: '<script>alert("xss")</script> Safe Title',
  subtitleEn: 'Check "quotes" & <tags>',
};
const packHtml = buildOfflineStudyPackHtml(
  {
    generatedAt: '2026-12-22T05:00:00.000Z',
    level: 0,
    levelMeta: lvl0Meta,
    lessons: [xssInjectedLesson],
    deepGuides: { [sampleLesson.chapterId]: LESSON_DEEP_GUIDES[sampleLesson.chapterId] },
    diagrams: { [sampleLesson.chapterId]: CHAPTER_DIAGRAMS[sampleLesson.chapterId] },
    glossaryTerms: PLAIN_GLOSSARY_TERMS.slice(0, 3),
    audioClips: [
      {
        chapterId: sampleLesson.chapterId,
        sectionKey: 'full',
        sectionLabel: 'Full Lesson Audio (English)',
        language: 'en',
        voice: 'Zephyr',
        mimeType: 'audio/wav',
        audioBase64: 'UklGRg==',
      },
    ],
    audioStats: {
      totalAvailableSegments: sampleSegments.length,
      cachedSegments: 1,
      embeddedClips: 1,
      truncatedBySizeLimit: false,
    },
  },
  'en'
);

assert(!packHtml.includes('<script>alert("xss")</script>'), 'Offline study pack HTML must escape raw script tags in lesson content');
assert(packHtml.includes('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;'), 'Offline study pack preserves escaped title safely');
assert(packHtml.includes('<svg'), 'Offline study pack embeds inline SVG diagram markup');
assert(packHtml.includes('data:audio/wav;base64,UklGRg=='), 'Offline study pack embeds cached studio audio clip');
assert(packHtml.includes('checkQuizOption(this)'), 'Offline study pack renders interactive offline self-check quiz controls');
assert(!/firebase|firestore/i.test(packHtml), 'Offline study pack must never expose internal Firebase/Firestore branding');

console.log('✅ ALL NEPALAI ACADEMY CURRICULUM, FIREBASE LMS & USER ISOLATION TESTS PASSED');

