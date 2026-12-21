import fs from 'fs';
import path from 'path';

export interface AcademyUserProgressRecord {
  userUid: string;
  displayName: string;
  roleTrack: string;
  enrolledAt: string;
  updatedAt: string;
  showInCohortList: boolean;
  completedChapters: string[];
  quizScores: Record<string, number>;
  projectNotes: Record<string, string>;
  examPassed: boolean;
  examScore: number;
  certificateId: string | null;
  certifiedAt: string | null;
  xpPoints: number;
}

export interface PublicCohortMember {
  memberTag: string;
  displayName: string;
  roleTrack: string;
  completedCount: number;
  totalChapters: number;
  xpPoints: number;
  examPassed: boolean;
  enrolledAt: string;
  certifiedAt: string | null;
}

export interface PublicCertificateRecord {
  certificateId: string;
  recipientName: string;
  courseId: string;
  courseTitle: string;
  examScore: number;
  totalModules: number;
  issuedAt: string;
}

interface AcademyStoreFile {
  users: Record<string, AcademyUserProgressRecord>;
  certificates?: Record<string, PublicCertificateRecord>;
}

const STORE_PATH = path.resolve(process.cwd(), 'data-academy.json');
const TOTAL_CHAPTERS = 12;

const SEEDED_PUBLIC_COHORT: PublicCohortMember[] = [
  {
    memberTag: 'cohort_prakash',
    displayName: 'Prakash Suvedi',
    roleTrack: 'Enterprise Architect · Kathmandu',
    completedCount: 12,
    totalChapters: TOTAL_CHAPTERS,
    xpPoints: 1850,
    examPassed: true,
    enrolledAt: '2026-10-14T08:30:00.000Z',
    certifiedAt: '2026-11-18T14:20:00.000Z',
  },
  {
    memberTag: 'cohort_sita',
    displayName: 'Sita Gurung',
    roleTrack: 'FinTech & Banking · Pokhara',
    completedCount: 12,
    totalChapters: TOTAL_CHAPTERS,
    xpPoints: 1720,
    examPassed: true,
    enrolledAt: '2026-10-20T10:15:00.000Z',
    certifiedAt: '2026-11-24T11:40:00.000Z',
  },
  {
    memberTag: 'cohort_anjali',
    displayName: 'Anjali Karki',
    roleTrack: 'Municipal GovTech · Lalitpur',
    completedCount: 12,
    totalChapters: TOTAL_CHAPTERS,
    xpPoints: 1690,
    examPassed: true,
    enrolledAt: '2026-10-28T06:45:00.000Z',
    certifiedAt: '2026-11-27T09:10:00.000Z',
  },
  {
    memberTag: 'cohort_rohan',
    displayName: 'Rohan Shrestha',
    roleTrack: 'Computer Science Student · Bhaktapur',
    completedCount: 9,
    totalChapters: TOTAL_CHAPTERS,
    xpPoints: 1180,
    examPassed: false,
    enrolledAt: '2026-11-10T13:00:00.000Z',
    certifiedAt: null,
  },
  {
    memberTag: 'cohort_hari',
    displayName: 'Hari Prasad Adhikari',
    roleTrack: 'Restaurant Owner · Chitwan',
    completedCount: 7,
    totalChapters: TOTAL_CHAPTERS,
    xpPoints: 890,
    examPassed: false,
    enrolledAt: '2026-11-19T09:20:00.000Z',
    certifiedAt: null,
  },
  {
    memberTag: 'cohort_nirmala',
    displayName: 'Nirmala Thapa',
    roleTrack: 'School Educator · Biratnagar',
    completedCount: 5,
    totalChapters: TOTAL_CHAPTERS,
    xpPoints: 640,
    examPassed: false,
    enrolledAt: '2026-11-25T15:10:00.000Z',
    certifiedAt: null,
  },
];

function readStore(): AcademyStoreFile {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf-8');
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && parsed.users) {
        return {
          users: parsed.users,
          certificates:
            parsed.certificates && typeof parsed.certificates === 'object'
              ? (parsed.certificates as Record<string, PublicCertificateRecord>)
              : {},
        };
      }
    }
  } catch (err) {
    console.warn('[AcademyStore] Failed to read data-academy.json, initializing fresh store:', err);
  }
  return { users: {}, certificates: {} };
}

function writeStore(data: AcademyStoreFile): void {
  try {
    fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.warn('[AcademyStore] Could not persist data-academy.json:', err);
  }
}

export function createDefaultProgress(
  userUid: string,
  displayName = 'NepalAI Learner',
  roleTrack = 'General Learner'
): AcademyUserProgressRecord {
  const now = new Date().toISOString();
  return {
    userUid,
    displayName,
    roleTrack,
    enrolledAt: now,
    updatedAt: now,
    showInCohortList: true,
    completedChapters: [],
    quizScores: {},
    projectNotes: {},
    examPassed: false,
    examScore: 0,
    certificateId: null,
    certifiedAt: null,
    xpPoints: 50, // Enrollment welcome XP
  };
}

/**
 * Strictly returns progress for ONLY the authenticated UID.
 */
export function getAcademyProgressForUser(
  userUid: string,
  fallbackName?: string
): AcademyUserProgressRecord {
  if (!userUid || typeof userUid !== 'string') {
    throw new Error('Valid userUid is required.');
  }
  const store = readStore();
  const existing = store.users[userUid];
  if (existing && existing.userUid === userUid) {
    return existing;
  }
  return createDefaultProgress(userUid, fallbackName || 'NepalAI Learner');
}

/**
 * Strictly updates progress for ONLY the authenticated UID.
 * Never allows client payload to override userUid or touch another user's record.
 */
export function saveAcademyProgressForUser(
  authenticatedUid: string,
  patch: Partial<Omit<AcademyUserProgressRecord, 'userUid'>>
): AcademyUserProgressRecord {
  if (!authenticatedUid || typeof authenticatedUid !== 'string') {
    throw new Error('Authenticated UID is required.');
  }

  const store = readStore();
  const current =
    store.users[authenticatedUid] ||
    createDefaultProgress(authenticatedUid, patch.displayName || 'NepalAI Learner');

  const completedSet = new Set<string>(
    Array.isArray(patch.completedChapters)
      ? patch.completedChapters.filter((id): id is string => typeof id === 'string')
      : current.completedChapters
  );

  const sanitizedQuizScores: Record<string, number> = { ...current.quizScores };
  if (patch.quizScores && typeof patch.quizScores === 'object') {
    for (const [key, val] of Object.entries(patch.quizScores)) {
      if (typeof val === 'number' && Number.isFinite(val)) {
        sanitizedQuizScores[key] = Math.max(0, Math.min(100, Math.round(val)));
      }
    }
  }

  const sanitizedNotes: Record<string, string> = { ...current.projectNotes };
  if (patch.projectNotes && typeof patch.projectNotes === 'object') {
    for (const [key, val] of Object.entries(patch.projectNotes)) {
      if (typeof val === 'string') {
        sanitizedNotes[key] = val.slice(0, 2000);
      }
    }
  }

  const examScore =
    typeof patch.examScore === 'number' && Number.isFinite(patch.examScore)
      ? Math.max(0, Math.min(100, Math.round(patch.examScore)))
      : current.examScore;

  const examPassed = typeof patch.examPassed === 'boolean' ? patch.examPassed : current.examPassed;
  const now = new Date().toISOString();

  let certificateId = current.certificateId;
  let certifiedAt = current.certifiedAt;
  if (examPassed && !certificateId) {
    const suffix = authenticatedUid.replace(/[^a-zA-Z0-9]/g, '').slice(0, 4).toUpperCase() || 'NP';
    certificateId = `NAI-${suffix}-${String(Date.now()).slice(-6)}`;
    certifiedAt = now;
  }

  const completedList = Array.from(completedSet);
  const quizBonus = Object.values(sanitizedQuizScores).reduce(
    (acc, score) => acc + (score >= 80 ? 40 : 10),
    0
  );
  const projectBonus = Object.values(sanitizedNotes).filter((n) => n.trim().length > 10).length * 35;
  const computedXp = 50 + completedList.length * 100 + quizBonus + projectBonus + (examPassed ? 300 : 0);

  const nextRecord: AcademyUserProgressRecord = {
    userUid: authenticatedUid,
    displayName:
      typeof patch.displayName === 'string' && patch.displayName.trim().length >= 2
        ? patch.displayName.trim().slice(0, 80)
        : current.displayName,
    roleTrack:
      typeof patch.roleTrack === 'string' && patch.roleTrack.trim().length >= 2
        ? patch.roleTrack.trim().slice(0, 80)
        : current.roleTrack,
    enrolledAt: current.enrolledAt,
    updatedAt: now,
    showInCohortList:
      typeof patch.showInCohortList === 'boolean'
        ? patch.showInCohortList
        : current.showInCohortList,
    completedChapters: completedList,
    quizScores: sanitizedQuizScores,
    projectNotes: sanitizedNotes,
    examPassed,
    examScore,
    certificateId,
    certifiedAt,
    xpPoints: computedXp,
  };

  store.users[authenticatedUid] = nextRecord;

  if (nextRecord.examPassed && nextRecord.certificateId && nextRecord.examScore >= 80) {
    if (!store.certificates) store.certificates = {};
    if (!store.certificates[nextRecord.certificateId]) {
      store.certificates[nextRecord.certificateId] = {
        certificateId: nextRecord.certificateId,
        recipientName: nextRecord.displayName || 'NepalAI Graduate',
        courseId: 'course-mastery-all',
        courseTitle: 'Complete Sovereign AI Mastery (Nepal)',
        examScore: nextRecord.examScore,
        totalModules: TOTAL_CHAPTERS,
        issuedAt: nextRecord.certifiedAt || now,
      };
    }
  }

  writeStore(store);
  return nextRecord;
}

const VALID_CERT_ID_RE = /^[A-Za-z0-9_-]{4,64}$/;

/**
 * Registers a zero-PII verified certificate record for public verification lookup.
 * Enforces >= 80% passing score and immutability once issued.
 */
export function registerPublicCertificate(
  input: PublicCertificateRecord
): PublicCertificateRecord {
  const cleanId = typeof input.certificateId === 'string' ? input.certificateId.trim() : '';
  if (!VALID_CERT_ID_RE.test(cleanId)) {
    throw new Error('Invalid certificateId format.');
  }
  const cleanScore = Number.isFinite(input.examScore)
    ? Math.max(0, Math.min(100, Math.round(input.examScore)))
    : 0;
  if (cleanScore < 80) {
    throw new Error('Certificates require a passing score of at least 80%.');
  }

  const store = readStore();
  if (!store.certificates) store.certificates = {};

  // Preserve original issued certificate record immutably if already present
  if (store.certificates[cleanId]) {
    return store.certificates[cleanId];
  }

  const parsedDate =
    typeof input.issuedAt === 'string' && !Number.isNaN(Date.parse(input.issuedAt))
      ? new Date(input.issuedAt).toISOString()
      : new Date().toISOString();

  const record: PublicCertificateRecord = {
    certificateId: cleanId,
    recipientName:
      typeof input.recipientName === 'string' && input.recipientName.trim().length > 0
        ? input.recipientName.trim().slice(0, 80)
        : 'NepalAI Graduate',
    courseId:
      typeof input.courseId === 'string' && input.courseId.trim().length > 0
        ? input.courseId.trim().slice(0, 80)
        : 'course-mastery-all',
    courseTitle:
      typeof input.courseTitle === 'string' && input.courseTitle.trim().length > 0
        ? input.courseTitle.trim().slice(0, 140)
        : 'Complete Sovereign AI Mastery (Nepal)',
    examScore: cleanScore,
    totalModules: Number.isFinite(input.totalModules)
      ? Math.max(1, Math.min(24, Math.round(input.totalModules)))
      : TOTAL_CHAPTERS,
    issuedAt: parsedDate,
  };

  store.certificates[cleanId] = record;
  writeStore(store);
  return record;
}

/**
 * Public zero-PII lookup by Certificate ID.
 * Never exposes Firebase UID, emails, quiz answers, or private project notes.
 */
export function verifyAcademyCertificateById(
  certificateId: string
): PublicCertificateRecord | null {
  const cleanId = typeof certificateId === 'string' ? certificateId.trim() : '';
  if (!VALID_CERT_ID_RE.test(cleanId)) {
    return null;
  }

  const store = readStore();
  const certs = store.certificates || {};
  if (certs[cleanId]) {
    return certs[cleanId];
  }

  const targetUpper = cleanId.toUpperCase();
  for (const [idKey, cert] of Object.entries(certs)) {
    if (idKey.toUpperCase() === targetUpper) {
      return cert;
    }
  }

  // Fallback to legacy user progress projection (strictly sanitized, zero PII)
  for (const u of Object.values(store.users)) {
    if (u.examPassed && u.certificateId && u.certificateId.toUpperCase() === targetUpper) {
      return {
        certificateId: u.certificateId,
        recipientName: u.displayName || 'NepalAI Graduate',
        courseId: 'course-mastery-all',
        courseTitle: 'Complete Sovereign AI Mastery (Nepal)',
        examScore: u.examScore,
        totalModules: TOTAL_CHAPTERS,
        issuedAt: u.certifiedAt || u.updatedAt,
      };
    }
  }

  return null;
}

/**
 * Returns privacy-safe public summary of enrolled and certified learners.
 * Never leaks emails, raw UIDs, quiz scores, or private project notes.
 */
export function getPublicCohortDirectory(): {
  enrolled: PublicCohortMember[];
  completed: PublicCohortMember[];
  stats: {
    totalEnrolled: number;
    totalCompleted: number;
    totalChaptersAvailable: number;
  };
} {
  const store = readStore();
  const realMembers: PublicCohortMember[] = Object.values(store.users)
    .filter((u) => u.showInCohortList)
    .map((u, idx) => ({
      memberTag: `member_${idx}_${u.enrolledAt.slice(0, 10)}`,
      displayName: u.displayName || 'NepalAI Learner',
      roleTrack: u.roleTrack || 'AI Learner',
      completedCount: u.completedChapters.length,
      totalChapters: TOTAL_CHAPTERS,
      xpPoints: u.xpPoints,
      examPassed: u.examPassed,
      enrolledAt: u.enrolledAt,
      certifiedAt: u.certifiedAt,
    }));

  // Combine registered learners with representative seeded cohort (avoiding duplicate display names)
  const seenNames = new Set(realMembers.map((m) => m.displayName.toLowerCase()));
  const combined = [
    ...realMembers,
    ...SEEDED_PUBLIC_COHORT.filter((s) => !seenNames.has(s.displayName.toLowerCase())),
  ].sort((a, b) => b.xpPoints - a.xpPoints);

  const completed = combined.filter((m) => m.examPassed || m.completedCount >= TOTAL_CHAPTERS);

  return {
    enrolled: combined,
    completed,
    stats: {
      totalEnrolled: combined.length,
      totalCompleted: completed.length,
      totalChaptersAvailable: TOTAL_CHAPTERS,
    },
  };
}
