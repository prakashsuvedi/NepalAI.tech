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

interface AcademyStoreFile {
  users: Record<string, AcademyUserProgressRecord>;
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
        return parsed as AcademyStoreFile;
      }
    }
  } catch (err) {
    console.warn('[AcademyStore] Failed to read data-academy.json, initializing fresh store:', err);
  }
  return { users: {} };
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
  writeStore(store);
  return nextRecord;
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
