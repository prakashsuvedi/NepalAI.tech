import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { ACADEMY_CHAPTERS, AcademyLevelId } from '../data/aiAcademyCurriculum';

// Blueprint validation constants (synchronized with firebase-blueprint.json & firestore.rules)
export const LMS_BOUNDS = {
  MAX_ID_LEN: 128,
  MAX_COURSE_ID_LEN: 64,
  MAX_DISPLAY_NAME_LEN: 80,
  MAX_ROLE_TRACK_LEN: 100,
  MAX_COURSE_TITLE_LEN: 140,
  MAX_LESSONS: 24,
  MAX_NOTE_KEYS: 24,
  MAX_NOTE_LEN: 1500,
  ID_REGEX: /^[a-zA-Z0-9_-]+$/,
} as const;

export const FREE_PREVIEW_CHAPTER_IDS = [
  'ch-01-what-is-ai-history',
  'ch-02-llm-tokens-context',
];

export interface LmsCourseCatalogItem {
  id: string;
  levelId: AcademyLevelId | 'all';
  code: string;
  titleEn: string;
  titleNe: string;
  subtitleEn: string;
  subtitleNe: string;
  chapterIds: string[];
  estimatedHours: number;
  badgeEn: string;
  badgeNe: string;
}

export const ACADEMY_COURSES: LmsCourseCatalogItem[] = [
  {
    id: 'course-mastery-all',
    levelId: 'all',
    code: 'AI-360',
    titleEn: 'Complete Zero-to-Sovereign AI Architect Track',
    titleNe: 'सम्पूर्ण शून्य-देखि-विशेषज्ञ AI मास्टरी कोर्स',
    subtitleEn: 'Full 12-module end-to-end journey covering AI fundamentals, prompting, cost ROI, agents, n8n automation, video pipelines & offline Ollama.',
    subtitleNe: 'AI को इतिहास र टोकनदेखि प्रम्प्ट, खर्च हिसाब, एजेन्ट, n8n अटोमेसन, कथा-भिडियो र अफलाइन Ollama सम्मको पूर्ण १२-अध्याय यात्रा।',
    chapterIds: ACADEMY_CHAPTERS.map((c) => c.id),
    estimatedHours: 14,
    badgeEn: 'Full Certification Track',
    badgeNe: 'पूर्ण प्रमाणपत्र ट्र्याक',
  },
  {
    id: 'course-foundation',
    levelId: 'beginner',
    code: 'AI-101',
    titleEn: 'Stage 1 · AI Foundations & Daily Literacy',
    titleNe: 'कोर्स १ · आधारभूत AI साक्षरता (तह १)',
    subtitleEn: 'What AI is, LLM history, English vs Devanagari tokens, picking models, and Temperature/System Prompts for all ages.',
    subtitleNe: 'AI के हो, इतिहास, नेपाली/अंग्रेजी टोकन, सही मोडल छनोट र च्याट सेटिंग्स (सबै उमेरका लागि सरल)।',
    chapterIds: ACADEMY_CHAPTERS.filter((c) => c.level === 'beginner').map((c) => c.id),
    estimatedHours: 4,
    badgeEn: 'Beginner Friendly',
    badgeNe: 'शुरुवाती तह',
  },
  {
    id: 'course-practitioner',
    levelId: 'intermediate',
    code: 'AI-201',
    titleEn: 'Stage 2 · Prompting, Token ROI & 6 Nepal Industries',
    titleNe: 'कोर्स २ · प्रम्प्ट कला, टोकन बचत र ६ उद्योग (तह २)',
    subtitleEn: '5-part prompt mastery, API vs $20 subscription ROI math, Nepal Sec 95Ka IT earning, and Red-Zone safety filters.',
    subtitleNe: '५-अङ्गी प्रम्प्ट सूत्र, सस्तो API vs $२० सदस्यता हिसाब, नेपालबाट कमाई र सुरक्षा नियम (रातो क्षेत्र)।',
    chapterIds: ACADEMY_CHAPTERS.filter((c) => c.level === 'intermediate').map((c) => c.id),
    estimatedHours: 5,
    badgeEn: 'Career & Business',
    badgeNe: 'व्यावसायिक तह',
  },
  {
    id: 'course-architect',
    levelId: 'advanced',
    code: 'AI-301',
    titleEn: 'Stage 3 · AI Agents, Automation & Self-Hosted AI',
    titleNe: 'कोर्स ३ · एजेन्ट, अटोमेसन प्रोजेक्ट र अफलाइन AI (तह ३)',
    subtitleEn: 'Mixing deterministic pipes with AI agents, building live webhook automations, story-video pipelines, OpenRouter `:free`, and local Ollama.',
    subtitleNe: 'AI एजेन्ट र अटोमेसनको संगम, लाइभ प्रोजेक्ट, कथा-भिडियो, OpenRouter `:free` र आफ्नै ल्यापटपमा अफलाइन AI।',
    chapterIds: ACADEMY_CHAPTERS.filter((c) => c.level === 'advanced').map((c) => c.id),
    estimatedHours: 6,
    badgeEn: 'Builder & Architect',
    badgeNe: 'उन्नत निर्माता',
  },
];

export interface LmsLearnerProfile {
  userId: string;
  displayName: string;
  roleTrack: string;
  activeCourseId: string;
  totalXp: number;
  showInCohort: boolean;
  enrolledAt: string;
  updatedAt: string;
}

export interface LmsCourseEnrollment {
  courseId: string;
  userId: string;
  levelId: AcademyLevelId | 'all';
  courseTitle: string;
  status: 'enrolled' | 'completed';
  completedLessons: string[];
  quizScores: Record<string, number>;
  projectNotes: Record<string, string>;
  progressPercent: number;
  xpPoints: number;
  enrolledAt: string;
  updatedAt: string;
}

export interface LmsCertificateRecord {
  certificateId: string;
  userId: string;
  courseId: string;
  courseTitle: string;
  recipientName: string;
  examScore: number;
  totalModules: number;
  issuedAt: string;
}

export interface LmsCohortEntry {
  memberId: string;
  displayName: string;
  roleTrack: string;
  completedCount: number;
  totalChapters: number;
  xpPoints: number;
  certified: boolean;
  enrolledAt: string;
  updatedAt: string;
}

function toIsoString(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (val && typeof (val as { toDate?: () => Date }).toDate === 'function') {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  if (typeof val === 'string') return val;
  return new Date().toISOString();
}

export function sanitizeId(raw: string, maxLen: number = LMS_BOUNDS.MAX_COURSE_ID_LEN): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, maxLen);
  return cleaned || 'default-id';
}

export function sanitizeStr(raw: string, maxLen: number, fallback = 'Learner'): string {
  const cleaned = raw.trim().slice(0, maxLen);
  return cleaned.length > 0 ? cleaned : fallback;
}

export function sanitizeLessonList(lessons: string[]): string[] {
  const uniq: string[] = [];
  const seen = new Set<string>();
  for (const item of lessons) {
    if (typeof item === 'string') {
      const trimmed = item.trim().slice(0, 80);
      if (trimmed && !seen.has(trimmed)) {
        seen.add(trimmed);
        uniq.push(trimmed);
      }
    }
    if (uniq.length >= LMS_BOUNDS.MAX_LESSONS) break;
  }
  return uniq;
}

export function sanitizeQuizScores(scores: Record<string, number>): Record<string, number> {
  const result: Record<string, number> = {};
  let count = 0;
  for (const [key, val] of Object.entries(scores || {})) {
    if (count >= LMS_BOUNDS.MAX_NOTE_KEYS) break;
    if (typeof key === 'string' && typeof val === 'number' && Number.isFinite(val)) {
      result[key.slice(0, 64)] = Math.max(0, Math.min(100, Math.round(val)));
      count++;
    }
  }
  return result;
}

export function sanitizeProjectNotes(notes: Record<string, string>): Record<string, string> {
  const result: Record<string, string> = {};
  let count = 0;
  for (const [key, val] of Object.entries(notes || {})) {
    if (count >= LMS_BOUNDS.MAX_NOTE_KEYS) break;
    if (typeof key === 'string' && typeof val === 'string') {
      const trimmed = val.trim().slice(0, LMS_BOUNDS.MAX_NOTE_LEN);
      if (trimmed) {
        result[key.slice(0, 64)] = trimmed;
        count++;
      }
    }
  }
  return result;
}

export function calculateLmsXp(
  completedLessons: string[],
  quizScores: Record<string, number>,
  projectNotes: Record<string, string>,
  hasCertificate: boolean
): number {
  const quizXp = Object.values(quizScores).reduce((sum, score) => sum + (score >= 80 ? 40 : 15), 0);
  const notesXp = Object.values(projectNotes).filter((v) => v.trim().length >= 8).length * 35;
  const total = 50 + completedLessons.length * 100 + quizXp + notesXp + (hasCertificate ? 300 : 0);
  return Math.max(0, Math.min(50000, Math.round(total)));
}

const inFlightInitByUid = new Map<string, Promise<void>>();

/**
 * Ensures the parent /academyUsers/{userId} doc exists (required by Master Gate)
 * and initializes the primary Mastery Track enrollment on first login.
 * Deduplicates concurrent initialization calls for the same UID to avoid write races.
 */
export async function ensureLearnerInitialized(
  userId: string,
  displayName: string
): Promise<void> {
  const safeUid = sanitizeId(userId, LMS_BOUNDS.MAX_ID_LEN);
  const existingInit = inFlightInitByUid.get(safeUid);
  if (existingInit) {
    return existingInit;
  }

  const initPromise = (async () => {
    const safeName = sanitizeStr(displayName, LMS_BOUNDS.MAX_DISPLAY_NAME_LEN, 'NepalAI Learner');
    const profilePath = `academyUsers/${safeUid}`;
    const profileRef = doc(db, 'academyUsers', safeUid);

    try {
      const snap = await getDoc(profileRef);
      if (!snap.exists()) {
        await setDoc(profileRef, {
          userId: safeUid,
          displayName: safeName,
          roleTrack: 'AI Builder Track · Nepal',
          activeCourseId: 'course-mastery-all',
          totalXp: 50,
          showInCohort: true,
          enrolledAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, profilePath);
    }

    const defaultCourse = ACADEMY_COURSES[0];
    const enrollmentPath = `academyUsers/${safeUid}/enrollments/${defaultCourse.id}`;
    const enrollmentRef = doc(db, 'academyUsers', safeUid, 'enrollments', defaultCourse.id);

    try {
      const eSnap = await getDoc(enrollmentRef);
      if (!eSnap.exists()) {
        await setDoc(enrollmentRef, {
          courseId: defaultCourse.id,
          userId: safeUid,
          levelId: defaultCourse.levelId,
          courseTitle: sanitizeStr(defaultCourse.titleEn, LMS_BOUNDS.MAX_COURSE_TITLE_LEN),
          status: 'enrolled',
          completedLessons: [],
          quizScores: {},
          projectNotes: {},
          progressPercent: 0,
          xpPoints: 50,
          enrolledAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, enrollmentPath);
    }
  })().finally(() => {
    inFlightInitByUid.delete(safeUid);
  });

  inFlightInitByUid.set(safeUid, initPromise);
  return initPromise;
}

export function subscribeToUserLmsState(
  userId: string,
  displayName: string,
  callbacks: {
    onProfile: (profile: LmsLearnerProfile | null) => void;
    onEnrollments: (enrollments: LmsCourseEnrollment[]) => void;
    onCertificates: (certificates: LmsCertificateRecord[]) => void;
    onError: (err: Error) => void;
  }
): () => void {
  const safeUid = sanitizeId(userId, LMS_BOUNDS.MAX_ID_LEN);
  let unsubProfile: (() => void) | null = null;
  let unsubEnrollments: (() => void) | null = null;
  let unsubCertificates: (() => void) | null = null;
  let cancelled = false;

  ensureLearnerInitialized(safeUid, displayName)
    .then(() => {
      if (cancelled) return;

      const profilePath = `academyUsers/${safeUid}`;
      unsubProfile = onSnapshot(
        doc(db, 'academyUsers', safeUid),
        (snapshot) => {
          if (!snapshot.exists()) {
            callbacks.onProfile(null);
            return;
          }
          const d = snapshot.data();
          callbacks.onProfile({
            userId: String(d.userId || safeUid),
            displayName: String(d.displayName || displayName),
            roleTrack: String(d.roleTrack || 'AI Builder Track · Nepal'),
            activeCourseId: String(d.activeCourseId || 'course-mastery-all'),
            totalXp: Number(d.totalXp || 0),
            showInCohort: Boolean(d.showInCohort),
            enrolledAt: toIsoString(d.enrolledAt),
            updatedAt: toIsoString(d.updatedAt),
          });
        },
        (err) => {
          try {
            handleFirestoreError(err, OperationType.GET, profilePath);
          } catch (wrapped) {
            callbacks.onError(wrapped as Error);
          }
        }
      );

      const enrollmentsPath = `academyUsers/${safeUid}/enrollments`;
      const enrollmentsQuery = query(
        collection(db, 'academyUsers', safeUid, 'enrollments'),
        where('userId', '==', safeUid)
      );
      unsubEnrollments = onSnapshot(
        enrollmentsQuery,
        (snap) => {
          const items: LmsCourseEnrollment[] = snap.docs.map((docSnap) => {
            const d = docSnap.data();
            return {
              courseId: String(d.courseId || docSnap.id),
              userId: String(d.userId || safeUid),
              levelId: (d.levelId as AcademyLevelId | 'all') || 'all',
              courseTitle: String(d.courseTitle || ''),
              status: d.status === 'completed' ? 'completed' : 'enrolled',
              completedLessons: Array.isArray(d.completedLessons) ? d.completedLessons : [],
              quizScores: (d.quizScores as Record<string, number>) || {},
              projectNotes: (d.projectNotes as Record<string, string>) || {},
              progressPercent: Number(d.progressPercent || 0),
              xpPoints: Number(d.xpPoints || 0),
              enrolledAt: toIsoString(d.enrolledAt),
              updatedAt: toIsoString(d.updatedAt),
            };
          });
          callbacks.onEnrollments(items);
        },
        (err) => {
          try {
            handleFirestoreError(err, OperationType.LIST, enrollmentsPath);
          } catch (wrapped) {
            callbacks.onError(wrapped as Error);
          }
        }
      );

      const certsPath = `academyUsers/${safeUid}/certificates`;
      const certsQuery = query(
        collection(db, 'academyUsers', safeUid, 'certificates'),
        where('userId', '==', safeUid)
      );
      unsubCertificates = onSnapshot(
        certsQuery,
        (snap) => {
          const certs: LmsCertificateRecord[] = snap.docs.map((docSnap) => {
            const d = docSnap.data();
            return {
              certificateId: String(d.certificateId || docSnap.id),
              userId: String(d.userId || safeUid),
              courseId: String(d.courseId || ''),
              courseTitle: String(d.courseTitle || ''),
              recipientName: String(d.recipientName || displayName),
              examScore: Number(d.examScore || 0),
              totalModules: Number(d.totalModules || 12),
              issuedAt: toIsoString(d.issuedAt),
            };
          });
          callbacks.onCertificates(certs);
        },
        (err) => {
          try {
            handleFirestoreError(err, OperationType.LIST, certsPath);
          } catch (wrapped) {
            callbacks.onError(wrapped as Error);
          }
        }
      );
    })
    .catch((err) => {
      if (!cancelled) callbacks.onError(err instanceof Error ? err : new Error(String(err)));
    });

  return () => {
    cancelled = true;
    unsubProfile?.();
    unsubEnrollments?.();
    unsubCertificates?.();
  };
}

export async function enrollInAcademyCourse(
  userId: string,
  course: LmsCourseCatalogItem,
  seedFromEnrollment?: LmsCourseEnrollment | null
): Promise<void> {
  const safeUid = sanitizeId(userId, LMS_BOUNDS.MAX_ID_LEN);
  const safeCourseId = sanitizeId(course.id, LMS_BOUNDS.MAX_COURSE_ID_LEN);
  const enrollmentPath = `academyUsers/${safeUid}/enrollments/${safeCourseId}`;
  const ref = doc(db, 'academyUsers', safeUid, 'enrollments', safeCourseId);

  const carriedLessons = seedFromEnrollment
    ? seedFromEnrollment.completedLessons.filter((id) => course.chapterIds.includes(id))
    : [];
  const carriedScores: Record<string, number> = {};
  const carriedNotes: Record<string, string> = {};
  if (seedFromEnrollment) {
    for (const cid of course.chapterIds) {
      if (typeof seedFromEnrollment.quizScores[cid] === 'number') {
        carriedScores[cid] = seedFromEnrollment.quizScores[cid];
      }
      if (seedFromEnrollment.projectNotes[cid]) {
        carriedNotes[cid] = seedFromEnrollment.projectNotes[cid];
      }
    }
  }
  const pct = course.chapterIds.length > 0
    ? Math.round((carriedLessons.length / course.chapterIds.length) * 100)
    : 0;
  const xp = calculateLmsXp(carriedLessons, carriedScores, carriedNotes, false);

  try {
    const existingSnap = await getDoc(ref);
    if (!existingSnap.exists()) {
      await setDoc(ref, {
        courseId: safeCourseId,
        userId: safeUid,
        levelId: course.levelId,
        courseTitle: sanitizeStr(course.titleEn, LMS_BOUNDS.MAX_COURSE_TITLE_LEN),
        status: 'enrolled',
        completedLessons: sanitizeLessonList(carriedLessons),
        quizScores: sanitizeQuizScores(carriedScores),
        projectNotes: sanitizeProjectNotes(carriedNotes),
        progressPercent: Math.max(0, Math.min(100, pct)),
        xpPoints: xp,
        enrolledAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    await updateDoc(doc(db, 'academyUsers', safeUid), {
      activeCourseId: safeCourseId,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, enrollmentPath);
  }
}

export async function syncCourseModuleProgress(params: {
  userId: string;
  profile: LmsLearnerProfile | null;
  enrollment: LmsCourseEnrollment;
  allEnrollments: LmsCourseEnrollment[];
  hasCertificate: boolean;
  completedLessons: string[];
  quizScores: Record<string, number>;
  projectNotes: Record<string, string>;
  markCourseCompleted?: boolean;
}): Promise<void> {
  const {
    userId,
    profile,
    enrollment,
    allEnrollments,
    hasCertificate,
    completedLessons,
    quizScores,
    projectNotes,
    markCourseCompleted,
  } = params;

  const safeUid = sanitizeId(userId, LMS_BOUNDS.MAX_ID_LEN);
  const safeCourseId = sanitizeId(enrollment.courseId, LMS_BOUNDS.MAX_COURSE_ID_LEN);
  const courseMeta = ACADEMY_COURSES.find((c) => c.id === safeCourseId) || ACADEMY_COURSES[0];

  const cleanLessons = sanitizeLessonList(completedLessons);
  const cleanScores = sanitizeQuizScores(quizScores);
  const cleanNotes = sanitizeProjectNotes(projectNotes);

  const courseLessonsDone = cleanLessons.filter((id) => courseMeta.chapterIds.includes(id)).length;
  const pct = Math.max(
    0,
    Math.min(100, Math.round((courseLessonsDone / Math.max(1, courseMeta.chapterIds.length)) * 100))
  );
  const courseXp = calculateLmsXp(cleanLessons, cleanScores, cleanNotes, hasCertificate);

  const enrollmentPath = `academyUsers/${safeUid}/enrollments/${safeCourseId}`;
  try {
    if (enrollment.status !== 'completed') {
      await updateDoc(doc(db, 'academyUsers', safeUid, 'enrollments', safeCourseId), {
        courseTitle: sanitizeStr(courseMeta.titleEn, LMS_BOUNDS.MAX_COURSE_TITLE_LEN),
        levelId: courseMeta.levelId,
        status: markCourseCompleted ? 'completed' : 'enrolled',
        completedLessons: cleanLessons,
        quizScores: cleanScores,
        projectNotes: cleanNotes,
        progressPercent: pct,
        xpPoints: courseXp,
        updatedAt: serverTimestamp(),
      });
    }

    // Also keep master track synchronized if learner updates an individual stage course
    const maxXpAcrossCourses = Math.max(
      courseXp,
      ...allEnrollments.map((e) => (e.courseId === safeCourseId ? courseXp : e.xpPoints))
    );
    const totalXp = Math.min(100000, maxXpAcrossCourses);

    await updateDoc(doc(db, 'academyUsers', safeUid), {
      totalXp,
      updatedAt: serverTimestamp(),
    });

    if (profile?.showInCohort) {
      await syncPublicCohortRow({
        userId: safeUid,
        displayName: profile.displayName,
        roleTrack: profile.roleTrack,
        completedCount: Math.min(24, cleanLessons.length),
        totalChapters: ACADEMY_CHAPTERS.length,
        xpPoints: totalXp,
        certified: hasCertificate,
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, enrollmentPath);
  }
}

export async function issueVerifiedCertificate(params: {
  userId: string;
  course: LmsCourseCatalogItem;
  recipientName: string;
  examScore: number;
  profile: LmsLearnerProfile | null;
  masterEnrollment?: LmsCourseEnrollment;
}): Promise<string> {
  const { userId, course, recipientName, examScore, profile, masterEnrollment } = params;
  const safeUid = sanitizeId(userId, LMS_BOUNDS.MAX_ID_LEN);
  const safeScore = Math.max(80, Math.min(100, Math.round(examScore)));
  const safeCourseId = sanitizeId(course.id, LMS_BOUNDS.MAX_COURSE_ID_LEN);
  const certId = sanitizeId(`NAI-${safeUid.slice(0, 4).toUpperCase()}-${safeCourseId.slice(-4).toUpperCase()}`, 64);
  const certPath = `academyUsers/${safeUid}/certificates/${certId}`;

  try {
    const certRef = doc(db, 'academyUsers', safeUid, 'certificates', certId);
    const existing = await getDoc(certRef);
    if (!existing.exists()) {
      await setDoc(certRef, {
        certificateId: certId,
        userId: safeUid,
        courseId: safeCourseId,
        courseTitle: sanitizeStr(course.titleEn, LMS_BOUNDS.MAX_COURSE_TITLE_LEN),
        recipientName: sanitizeStr(recipientName, LMS_BOUNDS.MAX_DISPLAY_NAME_LEN, 'Verified Graduate'),
        examScore: safeScore,
        totalModules: course.chapterIds.length,
        issuedAt: serverTimestamp(),
      });
    }

    const updatedXp = Math.min(100000, (profile?.totalXp || 0) + 300);
    await updateDoc(doc(db, 'academyUsers', safeUid), {
      totalXp: updatedXp,
      updatedAt: serverTimestamp(),
    });

    if (profile?.showInCohort) {
      await syncPublicCohortRow({
        userId: safeUid,
        displayName: profile.displayName,
        roleTrack: profile.roleTrack,
        completedCount: masterEnrollment?.completedLessons.length || course.chapterIds.length,
        totalChapters: ACADEMY_CHAPTERS.length,
        xpPoints: updatedXp,
        certified: true,
      });
    }

    return certId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, certPath);
  }
}

export async function updateLearnerProfileSettings(params: {
  userId: string;
  displayName: string;
  roleTrack: string;
  showInCohort: boolean;
  completedCount: number;
  totalXp: number;
  certified: boolean;
}): Promise<void> {
  const { userId, displayName, roleTrack, showInCohort, completedCount, totalXp, certified } = params;
  const safeUid = sanitizeId(userId, LMS_BOUNDS.MAX_ID_LEN);
  const cleanName = sanitizeStr(displayName, LMS_BOUNDS.MAX_DISPLAY_NAME_LEN, 'NepalAI Learner');
  const cleanTrack = sanitizeStr(roleTrack, LMS_BOUNDS.MAX_ROLE_TRACK_LEN, 'AI Builder Track · Nepal');
  const profilePath = `academyUsers/${safeUid}`;

  try {
    await updateDoc(doc(db, 'academyUsers', safeUid), {
      displayName: cleanName,
      roleTrack: cleanTrack,
      showInCohort: Boolean(showInCohort),
      updatedAt: serverTimestamp(),
    });

    if (showInCohort) {
      await syncPublicCohortRow({
        userId: safeUid,
        displayName: cleanName,
        roleTrack: cleanTrack,
        completedCount,
        totalChapters: ACADEMY_CHAPTERS.length,
        xpPoints: totalXp,
        certified,
      });
    } else {
      const cohortRef = doc(db, 'academyCohort', safeUid);
      const snap = await getDoc(cohortRef);
      if (snap.exists()) {
        await deleteDoc(cohortRef);
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, profilePath);
  }
}

async function syncPublicCohortRow(params: {
  userId: string;
  displayName: string;
  roleTrack: string;
  completedCount: number;
  totalChapters: number;
  xpPoints: number;
  certified: boolean;
}): Promise<void> {
  const safeUid = sanitizeId(params.userId, LMS_BOUNDS.MAX_ID_LEN);
  const cohortPath = `academyCohort/${safeUid}`;
  const cohortRef = doc(db, 'academyCohort', safeUid);

  try {
    const existing = await getDoc(cohortRef);
    const cleanPayload = {
      memberId: safeUid,
      displayName: sanitizeStr(params.displayName, LMS_BOUNDS.MAX_DISPLAY_NAME_LEN),
      roleTrack: sanitizeStr(params.roleTrack, LMS_BOUNDS.MAX_ROLE_TRACK_LEN),
      completedCount: Math.max(0, Math.min(24, Math.round(params.completedCount))),
      totalChapters: Math.max(1, Math.min(24, Math.round(params.totalChapters))),
      xpPoints: Math.max(0, Math.min(100000, Math.round(params.xpPoints))),
      certified: Boolean(params.certified),
      updatedAt: serverTimestamp(),
    };

    if (!existing.exists()) {
      await setDoc(cohortRef, {
        ...cleanPayload,
        enrolledAt: serverTimestamp(),
      });
    } else {
      await updateDoc(cohortRef, cleanPayload);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, cohortPath);
  }
}

export function subscribeToCohortDirectory(
  onData: (members: LmsCohortEntry[]) => void,
  onError: (err: Error) => void
): () => void {
  const cohortPath = 'academyCohort';
  const q = query(
    collection(db, cohortPath),
    where('xpPoints', '>=', 0),
    orderBy('xpPoints', 'desc')
  );
  return onSnapshot(
    q,
    (snap) => {
      const rows: LmsCohortEntry[] = snap.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          memberId: String(d.memberId || docSnap.id),
          displayName: String(d.displayName || 'NepalAI Learner'),
          roleTrack: String(d.roleTrack || 'AI Learner'),
          completedCount: Number(d.completedCount || 0),
          totalChapters: Number(d.totalChapters || ACADEMY_CHAPTERS.length),
          xpPoints: Number(d.xpPoints || 0),
          certified: Boolean(d.certified),
          enrolledAt: toIsoString(d.enrolledAt),
          updatedAt: toIsoString(d.updatedAt),
        };
      });
      onData(rows);
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.LIST, cohortPath);
      } catch (wrapped) {
        onError(wrapped as Error);
      }
    }
  );
}
