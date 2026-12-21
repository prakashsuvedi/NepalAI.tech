import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Award,
  GraduationCap,
  Lock,
  ShieldCheck,
  Users,
  FolderKanban,
  Download,
  LogIn,
  Eye,
  EyeOff,
  BookOpen,
  CheckCircle2,
  Sparkles,
  Printer,
  Copy,
  Check,
  Search,
  AlertCircle,
} from 'lucide-react';
import { ThemeMode, Language } from '../types';
import { Breadcrumbs } from './ui/Breadcrumbs';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { ACADEMY_CHAPTERS } from '../data/aiAcademyCurriculum';
import { LearningCurriculum } from './learn/LearningCurriculum';
import { LmsErrorBoundary } from './learn/LmsErrorBoundary';
import { CollapsibleSection } from './ui/CollapsibleSection';
import { apiFetch, safeFetchJson } from '../utils/apiClient';
import { exportAcademyCertificatePdf } from '../utils/pdfExport';
import {
  ACADEMY_COURSES,
  LmsCertificateRecord,
  LmsCohortEntry,
  LmsCourseCatalogItem,
  LmsCourseEnrollment,
  LmsLearnerProfile,
  enrollInAcademyCourse,
  issueVerifiedCertificate,
  subscribeToCohortDirectory,
  subscribeToUserLmsState,
  syncCourseModuleProgress,
  updateLearnerProfileSettings,
} from '../services/academyFirestoreService';

interface AiLearningAcademyProps {
  theme: ThemeMode;
  language: Language;
  initialChapterId?: string;
  onSelectLanguage?: (lang: Language) => void;
  onNavigateHome: () => void;
  onNavigatePage: (page: string) => void;
  onOpenAuth?: () => void;
}

export const FREE_PREVIEW_CHAPTER_IDS = [
  'ch-01-what-is-ai-history',
  'ch-02-llm-tokens-context',
];

export const AiLearningAcademy: React.FC<AiLearningAcademyProps> = ({
  theme,
  language: globalLanguage,
  initialChapterId,
  onSelectLanguage,
  onNavigateHome,
  onOpenAuth,
}) => {
  const isDark = theme === 'dark';

  const [academyLang, setAcademyLang] = useState<Language>(globalLanguage);
  useEffect(() => {
    setAcademyLang(globalLanguage);
  }, [globalLanguage]);

  const handleSwitchLanguage = (lang: Language) => {
    setAcademyLang(lang);
    onSelectLanguage?.(lang);
  };

  const isNe = academyLang === 'ne';

  const { user, profile: authProfile, isLoading: authLoading, signInWithGoogle, getIdToken } = useAuth();
  const { showToast } = useToast();

  // LMS Tabs: curriculum | capstone | exam | cohort
  const [mainView, setMainView] = useState<'curriculum' | 'capstone' | 'exam' | 'cohort'>('curriculum');
  const [activeCourseId, setActiveCourseId] = useState<string>('course-mastery-all');
  const [activeChapterId, setActiveChapterId] = useState<string>(
    initialChapterId || ACADEMY_CHAPTERS[0].id
  );

  useEffect(() => {
    if (initialChapterId) {
      setActiveChapterId(initialChapterId);
      setMainView('curriculum');
    }
  }, [initialChapterId]);

  // Firebase Firestore LMS real-time state (strictly scoped to user.uid)
  const [lmsProfile, setLmsProfile] = useState<LmsLearnerProfile | null>(null);
  const [enrollments, setEnrollments] = useState<LmsCourseEnrollment[]>([]);
  const [certificates, setCertificates] = useState<LmsCertificateRecord[]>([]);
  const [cohortMembers, setCohortMembers] = useState<LmsCohortEntry[]>([]);
  const [lmsLoading, setLmsLoading] = useState<boolean>(false);
  const [syncingProgress, setSyncingProgress] = useState<boolean>(false);
  const [firestoreAsyncError, setFirestoreAsyncError] = useState<Error | null>(null);

  // Cohort UI filters & profile settings inputs
  const [cohortFilter, setCohortFilter] = useState<'enrolled' | 'completed'>('enrolled');
  const [roleTrackInput, setRoleTrackInput] = useState<string>('AI Builder Track · Nepal');
  const [displayNameInput, setDisplayNameInput] = useState<string>('');

  // Final exam state
  const [examStarted, setExamStarted] = useState<boolean>(false);
  const [examAnswers, setExamAnswers] = useState<Record<string, number>>({});
  const [examSubmitted, setExamSubmitted] = useState<boolean>(false);
  const [latestExamScore, setLatestExamScore] = useState<number>(0);

  // Public Certificate Verifier & Print/Copy state
  interface VerifiedCertLookup {
    certificateId: string;
    recipientName: string;
    courseId: string;
    courseTitle: string;
    examScore: number;
    totalModules: number;
    issuedAt: string;
  }
  const [verifyQuery, setVerifyQuery] = useState<string>('');
  const [verifyLoading, setVerifyLoading] = useState<boolean>(false);
  const [verifyResult, setVerifyResult] = useState<VerifiedCertLookup | null>(null);
  const [verifyError, setVerifyError] = useState<string | null>(null);
  const [copiedCertId, setCopiedCertId] = useState<string | null>(null);
  const registeredCertIdsRef = useRef<Set<string>>(new Set());

  const handleVerifyCertificate = useCallback(async (rawId?: string) => {
    const cleanId = (rawId ?? verifyQuery).trim();
    if (!cleanId) {
      setVerifyError(isNe ? 'कृपया प्रमाणपत्र आईडी (Certificate ID) राख्नुहोस्।' : 'Please enter a Certificate ID.');
      setVerifyResult(null);
      return;
    }
    setVerifyLoading(true);
    setVerifyError(null);
    try {
      const resp = await safeFetchJson<{ verified: boolean; certificate?: VerifiedCertLookup; error?: string }>(
        `/api/academy/verify/${encodeURIComponent(cleanId)}`
      );
      if (resp.ok && resp.data?.verified && resp.data.certificate) {
        setVerifyResult(resp.data.certificate);
      } else {
        setVerifyResult(null);
        setVerifyError(
          resp.data?.error ||
            (isNe ? 'यो प्रमाणपत्र आईडी प्रमाणित अभिलेखमा भेटिएन।' : 'Certificate ID not found in verified registry.')
        );
      }
    } catch {
      setVerifyResult(null);
      setVerifyError(isNe ? 'प्रमाणपत्र जाँच गर्न सकिएन।' : 'Unable to verify certificate right now.');
    } finally {
      setVerifyLoading(false);
    }
  }, [verifyQuery, isNe]);

  // Auto-open verifier if ?cert=... is present in URL
  useEffect(() => {
    try {
      const certParam = new URLSearchParams(window.location.search).get('cert');
      if (certParam && certParam.trim().length >= 4) {
        const clean = certParam.trim();
        setMainView('exam');
        setVerifyQuery(clean);
        void handleVerifyCertificate(clean);
      }
    } catch {
      // ignore URL parsing errors
    }
    // Run once on mount for deep verification link
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const syncCertificateToPublicRegistry = useCallback(async (cert: LmsCertificateRecord) => {
    if (!cert?.certificateId || registeredCertIdsRef.current.has(cert.certificateId)) return;
    registeredCertIdsRef.current.add(cert.certificateId);
    try {
      const token = await getIdToken();
      if (!token) return;
      await apiFetch('/api/academy/certificates/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          certificateId: cert.certificateId,
          courseId: cert.courseId,
          courseTitle: cert.courseTitle,
          recipientName: cert.recipientName,
          examScore: cert.examScore,
          totalModules: cert.totalModules,
          issuedAt: cert.issuedAt,
        }),
      });
    } catch {
      registeredCertIdsRef.current.delete(cert.certificateId);
    }
  }, [getIdToken]);

  const recordLmsError = (err: unknown) => {
    setFirestoreAsyncError(err instanceof Error ? err : new Error(String(err)));
  };

  const triggerSignIn = async () => {
    const res = await signInWithGoogle();
    if (!res.success && res.error) {
      onOpenAuth?.();
    }
  };

  // Subscribe to Firebase Firestore collections strictly ONLY when signed in
  useEffect(() => {
    setFirestoreAsyncError(null);
    if (!user?.uid) {
      setLmsProfile(null);
      setEnrollments([]);
      setCertificates([]);
      setCohortMembers([]);
      return;
    }

    setLmsLoading(true);
    const preferredName =
      authProfile?.fullName || user.displayName || user.email?.split('@')[0] || 'NepalAI Learner';

    const unsubUser = subscribeToUserLmsState(user.uid, preferredName, {
      onProfile: (p) => {
        setLmsProfile(p);
        if (p) {
          setRoleTrackInput(p.roleTrack);
          setDisplayNameInput(p.displayName);
          if (p.activeCourseId) {
            setActiveCourseId(p.activeCourseId);
          }
        }
        setLmsLoading(false);
      },
      onEnrollments: (items) => {
        setEnrollments(items);
        setLmsLoading(false);
      },
      onCertificates: (certs) => {
        setCertificates(certs);
        certs.forEach((c) => {
          void syncCertificateToPublicRegistry(c);
        });
      },
      onError: (err) => {
        setLmsLoading(false);
        setFirestoreAsyncError(err);
      },
    });

    const unsubCohort = subscribeToCohortDirectory(
      (members) => setCohortMembers(members),
      (err) => setFirestoreAsyncError(err)
    );

    return () => {
      unsubUser();
      unsubCohort();
    };
  }, [user?.uid, authProfile?.fullName, user?.displayName, user?.email, syncCertificateToPublicRegistry]);

  const surfaceBg = isDark
    ? 'border-white/[0.09] bg-[#0E1420] text-slate-100'
    : 'border-[#E4E2DC] bg-white text-slate-950 shadow-[0_14px_36px_-14px_rgba(15,23,42,0.06)]';
  const subtleDivider = isDark ? 'border-white/[0.09]' : 'border-[#E4E2DC]';

  const fullShellClass = `min-h-screen w-full py-5 sm:py-7 transition-colors ${
    isDark ? 'bg-[#070A12] text-slate-100' : 'bg-[#FAF9F6] text-slate-950'
  }`;
  const fullContainerClass = 'w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 space-y-5';

  // Aggregate unique progress across enrollments
  const masterEnrollment =
    enrollments.find((e) => e.courseId === activeCourseId) ||
    enrollments.find((e) => e.courseId === 'course-mastery-all') ||
    enrollments[0];

  const completedLessons: string[] = Array.from(
    new Set<string>(enrollments.flatMap((e) => (e.completedLessons || []) as string[]))
  );
  const mergedQuizScores: Record<string, number> = Object.assign(
    {},
    ...enrollments.map((e) => e.quizScores || {})
  );
  const mergedProjectNotes: Record<string, string> = Object.assign(
    {},
    ...enrollments.map((e) => e.projectNotes || {})
  );

  const totalChapters = ACADEMY_CHAPTERS.length;
  const completedCount = completedLessons.length;
  const overallPercent = Math.round((completedCount / totalChapters) * 100);
  const projectNotesCount = Object.values(mergedProjectNotes).filter(
    (v) => typeof v === 'string' && v.trim().length > 0
  ).length;
  const totalXp = lmsProfile?.totalXp ?? 50;

  const handleSelectCourse = (courseId: string) => {
    setActiveCourseId(courseId);
  };

  const handleEnrollCourse = async (course: LmsCourseCatalogItem) => {
    if (!user?.uid) {
      triggerSignIn();
      return;
    }
    setSyncingProgress(true);
    try {
      await enrollInAcademyCourse(user.uid, course, masterEnrollment);
      setActiveCourseId(course.id);
      if (course.chapterIds.length > 0) {
        setActiveChapterId(course.chapterIds[0]);
      }
      showToast(
        isNe ? `"${course.titleNe}" मा नामांकन पूरा भयो!` : `Enrolled in ${course.titleEn}!`,
        'success'
      );
    } catch (err) {
      recordLmsError(err);
    } finally {
      setSyncingProgress(false);
    }
  };

  const getWritableTargetEnrollment = (): LmsCourseEnrollment | undefined => {
    const activeDoc = enrollments.find((e) => e.courseId === activeCourseId);
    if (activeDoc && activeDoc.status !== 'completed') return activeDoc;
    const fallbackMaster = enrollments.find((e) => e.courseId === 'course-mastery-all' && e.status !== 'completed');
    return fallbackMaster || enrollments.find((e) => e.status !== 'completed');
  };

  const handleToggleLessonComplete = async (chapterId: string) => {
    if (!user?.uid) {
      triggerSignIn();
      return;
    }
    const target = getWritableTargetEnrollment();
    if (!target) {
      showToast(isNe ? 'सबै कोर्स पूरा भइसकेका छन्।' : 'Course already finalized.', 'info');
      return;
    }

    const already = completedLessons.includes(chapterId);
    const updatedLessons = already
      ? completedLessons.filter((id) => id !== chapterId)
      : [...completedLessons, chapterId];

    setSyncingProgress(true);
    try {
      await syncCourseModuleProgress({
        userId: user.uid,
        profile: lmsProfile,
        enrollment: target,
        allEnrollments: enrollments,
        hasCertificate: certificates.length > 0,
        completedLessons: updatedLessons,
        quizScores: mergedQuizScores,
        projectNotes: mergedProjectNotes,
      });
      showToast(
        already
          ? isNe ? 'पाठ स्थिति हटाइयो।' : 'Lesson unchecked.'
          : isNe ? 'बधाई छ! +१०० XP Firebase मा सुरक्षित भयो।' : 'Lesson completed! +100 XP synced to Firebase.',
        already ? 'info' : 'success'
      );
    } catch (err) {
      recordLmsError(err);
    } finally {
      setSyncingProgress(false);
    }
  };

  const handleSaveQuizScore = async (chapterId: string, score: number, passCompleted: boolean) => {
    if (!user?.uid) {
      showToast(
        isNe
          ? `अभ्यास नतिजा: ${score}% (स्थायी सेभका लागि साइन इन गर्नुहोस्)`
          : `Practice score: ${score}% (Sign in to save XP permanently)`,
        score >= 50 ? 'success' : 'info'
      );
      return;
    }
    const target = getWritableTargetEnrollment();
    if (!target) return;

    const updatedLessons =
      passCompleted && !completedLessons.includes(chapterId)
        ? [...completedLessons, chapterId]
        : completedLessons;
    const updatedScores = { ...mergedQuizScores, [chapterId]: score };

    setSyncingProgress(true);
    try {
      await syncCourseModuleProgress({
        userId: user.uid,
        profile: lmsProfile,
        enrollment: target,
        allEnrollments: enrollments,
        hasCertificate: certificates.length > 0,
        completedLessons: updatedLessons,
        quizScores: updatedScores,
        projectNotes: mergedProjectNotes,
      });
      showToast(
        score >= 80
          ? isNe ? `उत्कृष्ट अंक (${score}%) Firebase मा सेभ भयो!` : `Great score (${score}%) saved!`
          : isNe ? `क्विज अंक (${score}%) सेभ भयो।` : `Quiz score (${score}%) recorded.`,
        score >= 50 ? 'success' : 'info'
      );
    } catch (err) {
      recordLmsError(err);
    } finally {
      setSyncingProgress(false);
    }
  };

  const handleSaveProjectNote = async (chapterId: string, note: string) => {
    if (!user?.uid) {
      triggerSignIn();
      return;
    }
    const target = getWritableTargetEnrollment();
    if (!target) return;

    const updatedNotes = { ...mergedProjectNotes, [chapterId]: note.trim() };
    setSyncingProgress(true);
    try {
      await syncCourseModuleProgress({
        userId: user.uid,
        profile: lmsProfile,
        enrollment: target,
        allEnrollments: enrollments,
        hasCertificate: certificates.length > 0,
        completedLessons,
        quizScores: mergedQuizScores,
        projectNotes: updatedNotes,
      });
      showToast(
        isNe ? 'तपाईंको निजी प्रोजेक्ट नोट Firebase मा सुरक्षित गरियो।' : 'Project milestone saved securely to your Firebase account.',
        'success'
      );
    } catch (err) {
      recordLmsError(err);
    } finally {
      setSyncingProgress(false);
    }
  };

  // Final Certification Exam
  const finalExamQuestions = ACADEMY_CHAPTERS.map((ch, idx) => ({
    id: `final_q_${idx}`,
    chapterNum: ch.number,
    questionEn: ch.quiz[0].questionEn,
    questionNe: ch.quiz[0].questionNe,
    optionsEn: ch.quiz[0].optionsEn,
    optionsNe: ch.quiz[0].optionsNe,
    correctIndex: ch.quiz[0].correctIndex,
  }));

  const handleSubmitFinalExam = async () => {
    if (!user?.uid) {
      triggerSignIn();
      return;
    }
    let correct = 0;
    finalExamQuestions.forEach((q) => {
      if (examAnswers[q.id] === q.correctIndex) correct++;
    });
    const pct = Math.round((correct / finalExamQuestions.length) * 100);
    setLatestExamScore(pct);
    setExamSubmitted(true);

    if (pct >= 80) {
      const courseMeta = ACADEMY_COURSES.find((c) => c.id === activeCourseId) || ACADEMY_COURSES[0];
      const recipient =
        lmsProfile?.displayName || authProfile?.fullName || user.displayName || 'Verified Graduate';
      setSyncingProgress(true);
      try {
        await issueVerifiedCertificate({
          userId: user.uid,
          course: courseMeta,
          recipientName: recipient,
          examScore: pct,
          profile: lmsProfile,
          masterEnrollment,
        });
        showToast(
          isNe
            ? `बधाई छ! ${pct}% सहित आधिकारिक प्रमाणपत्र Firebase मा जारी भयो!`
            : `Passed (${pct}%)! Immutable certificate issued to your account.`,
          'success'
        );
      } catch (err) {
        recordLmsError(err);
      } finally {
        setSyncingProgress(false);
      }
    } else {
      showToast(
        isNe
          ? `प्राप्ताङ्क: ${pct}%। प्रमाणपत्रका लागि ८०% आवश्यक छ।`
          : `Score: ${pct}%. 80%+ is required to mint your certificate.`,
        'info'
      );
    }
  };

  const getVerifyUrl = (certificateId: string): string => {
    if (typeof window !== 'undefined') {
      return `${window.location.origin}/learn?cert=${encodeURIComponent(certificateId)}`;
    }
    return `https://nepalai.tech/learn?cert=${encodeURIComponent(certificateId)}`;
  };

  const handleCopyVerifyLink = async (certificateId: string) => {
    const url = getVerifyUrl(certificateId);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedCertId(certificateId);
      setTimeout(() => setCopiedCertId((prev) => (prev === certificateId ? null : prev)), 2200);
      showToast(
        isNe ? 'प्रमाणपत्र प्रमाणिकरण लिङ्क कपी भयो!' : 'Verification link copied!',
        'success'
      );
    } catch {
      showToast(url, 'info');
    }
  };

  const handlePrintCertificate = (cert: {
    certificateId: string;
    recipientName: string;
    courseTitle: string;
    examScore: number;
    totalModules: number;
    issuedAt: string;
  }) => {
    exportAcademyCertificatePdf({
      certificateId: cert.certificateId,
      recipientName: cert.recipientName,
      courseTitle: cert.courseTitle,
      examScore: cert.examScore,
      totalModules: cert.totalModules,
      issuedAt: cert.issuedAt,
      totalXp,
      verifyUrl: getVerifyUrl(cert.certificateId),
    });
  };

  const handleDownloadCertificate = (cert: LmsCertificateRecord) => {
    const certText = [
      '======================================================',
      'NEPALAI SOVEREIGN AI ACADEMY · OFFICIAL LMS CERTIFICATE',
      '======================================================',
      `Certificate ID : ${cert.certificateId}`,
      `Recipient Name : ${cert.recipientName}`,
      `Course Track   : ${cert.courseTitle}`,
      `Exam Score     : ${cert.examScore}%`,
      `Modules Covered: ${cert.totalModules}`,
      `Issued Date    : ${new Date(cert.issuedAt).toLocaleDateString()}`,
      `Verify Online  : ${getVerifyUrl(cert.certificateId)}`,
      `Total XP       : ${totalXp} XP`,
      '======================================================',
    ].join('\n');
    const blob = new Blob([certText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `NepalAI-Certificate-${cert.certificateId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSaveCohortSettings = async (overrideShow?: boolean) => {
    if (!user?.uid) {
      triggerSignIn();
      return;
    }
    const nextShow = overrideShow !== undefined ? overrideShow : Boolean(lmsProfile?.showInCohort);
    setSyncingProgress(true);
    try {
      await updateLearnerProfileSettings({
        userId: user.uid,
        displayName: displayNameInput || lmsProfile?.displayName || user.displayName || 'NepalAI Learner',
        roleTrack: roleTrackInput || 'AI Builder Track · Nepal',
        showInCohort: nextShow,
        completedCount,
        totalXp,
        certified: certificates.length > 0,
      });
      showToast(
        isNe ? 'गोपनीयता र ट्र्याक सेटिंग्स अपडेट भयो।' : 'Profile & privacy visibility synced to Firebase.',
        'success'
      );
    } catch (err) {
      recordLmsError(err);
    } finally {
      setSyncingProgress(false);
    }
  };

  // Loading Skeleton only while initial Auth session resolves
  if (authLoading) {
    return (
      <div className={fullShellClass}>
        <div className={fullContainerClass}>
          <div className={`rounded-2xl border p-8 animate-pulse space-y-4 ${surfaceBg}`}>
            <div className="h-6 w-56 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-4 w-96 max-w-full rounded bg-slate-200/70 dark:bg-slate-800/70" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              <div className="h-32 rounded-xl bg-slate-100 dark:bg-slate-800/60" />
              <div className="h-32 rounded-xl bg-slate-100 dark:bg-slate-800/60" />
              <div className="h-32 rounded-xl bg-slate-100 dark:bg-slate-800/60" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  const enrolledRoster = cohortMembers;
  const certifiedRoster = cohortMembers.filter((m) => m.certified || m.completedCount >= totalChapters);
  const isGuest = !user;

  const renderGuestGatePanel = (titleNe: string, titleEn: string, descNe: string, descEn: string) => (
    <section className={`rounded-2xl border p-8 sm:p-10 text-center space-y-4 ${surfaceBg}`}>
      <Lock className="h-10 w-10 text-sky-700 dark:text-sky-400 mx-auto" />
      <h2 className="text-xl sm:text-2xl font-bold font-display">
        {isNe ? titleNe : titleEn}
      </h2>
      <p className={`max-w-xl mx-auto text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
        {isNe ? descNe : descEn}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={triggerSignIn}
          className="px-6 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-slate-100 dark:text-slate-950 text-xs font-semibold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
        >
          <LogIn className="h-4 w-4" />
          <span>{isNe ? 'गुगलबाट साइन इन गर्नुहोस्' : 'Sign In with Google'}</span>
        </button>
        {onOpenAuth && (
          <button
            type="button"
            onClick={onOpenAuth}
            className={`px-5 py-2.5 rounded-xl border text-xs font-semibold cursor-pointer whitespace-nowrap ${
              isDark
                ? 'border-white/15 text-slate-200 hover:bg-white/5'
                : 'border-[#E4E2DC] text-slate-800 hover:bg-[#FAF9F6]'
            }`}
          >
            {isNe ? 'इमेल वा अन्य विकल्प' : 'Email / More Options'}
          </button>
        )}
      </div>
    </section>
  );

  return (
    <div className={fullShellClass}>
      <LmsErrorBoundary
        error={firestoreAsyncError}
        isDark={isDark}
        isNe={isNe}
        onReset={() => setFirestoreAsyncError(null)}
      >
        <div className={fullContainerClass}>
          {/* COMPACT LMS TOP BAR */}
          <section className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${surfaceBg}`}>
            <div className={`flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b ${subtleDivider}`}>
              <Breadcrumbs
                items={[
                  { label: isNe ? 'गृहपृष्ठ' : 'Home', onClick: onNavigateHome },
                  { label: isNe ? 'नेपालएआई सिकाइ एकेडेमी' : 'NepalAI Learning Academy', isCurrent: true },
                ]}
              />

              <div className="flex flex-wrap items-center gap-2.5">
                {user ? (
                  <div
                    className={`px-2.5 py-1 rounded-lg border text-xs flex items-center gap-1.5 ${
                      isDark
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                        : 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    }`}
                  >
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate max-w-[180px]">
                      {lmsProfile?.displayName || authProfile?.fullName || user.email}
                    </span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={triggerSignIn}
                    className="px-3 py-1.5 rounded-lg bg-sky-700 hover:bg-sky-800 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <LogIn className="h-3.5 w-3.5" />
                    <span>{isNe ? 'साइन इन (सबै १२ अध्याय खोल्नुहोस्)' : 'Sign In (Unlock All 12 Modules)'}</span>
                  </button>
                )}

                {/* Language Toggle */}
                <div
                  className={`flex items-center rounded-lg border p-0.5 text-xs ${
                    isDark ? 'border-white/[0.09] bg-[#070A12]' : 'border-[#E4E2DC] bg-[#FAF9F6]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleSwitchLanguage('ne')}
                    className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer whitespace-nowrap ${
                      isNe ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    नेपाली
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchLanguage('en')}
                    className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer whitespace-nowrap ${
                      !isNe ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5">
                <h1 className="text-lg sm:text-xl font-bold font-display tracking-tight">
                  {isNe ? 'नेपालएआई मास्टरक्लास एकेडेमी' : 'NepalAI Masterclass Academy'}
                </h1>
                {isGuest && (
                  <p className="text-xs text-sky-700 dark:text-sky-400 flex items-center gap-1.5 font-medium">
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    <span>
                      {isNe
                        ? 'निःशुल्क पूर्वदृश्य सक्रिय: अध्याय १ र २ बिना लग-इन पढ्नुहोस् र नेपाली अडियो सुन्नुहोस्।'
                        : 'Open Free Preview: Study Modules 1 & 2 with interactive labs and Gemini voice without signing in.'}
                    </span>
                  </p>
                )}
              </div>

              {/* Compact LMS Mode Switch */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setMainView('curriculum')}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                    mainView === 'curriculum'
                      ? 'bg-slate-950 border-slate-950 text-white dark:bg-white dark:border-white dark:text-slate-950'
                      : isDark
                        ? 'border-white/[0.09] bg-[#070A12] text-slate-200 hover:border-white/25'
                        : 'border-[#E4E2DC] bg-[#FAF9F6] text-slate-800 hover:bg-stone-100'
                  }`}
                >
                  <BookOpen className="h-3.5 w-3.5 shrink-0" />
                  <span>{isNe ? 'पाठ्यक्रम (१२ अध्याय)' : 'Study Modules'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMainView('capstone')}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                    mainView === 'capstone'
                      ? 'bg-slate-950 border-slate-950 text-white dark:bg-white dark:border-white dark:text-slate-950'
                      : isDark
                        ? 'border-white/[0.09] bg-[#070A12] text-slate-200 hover:border-white/25'
                        : 'border-[#E4E2DC] bg-[#FAF9F6] text-slate-800 hover:bg-stone-100'
                  }`}
                >
                  <FolderKanban className="h-3.5 w-3.5 shrink-0" />
                  <span>{isNe ? 'मेरा प्रोजेक्ट' : 'Capstone'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMainView('exam')}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                    mainView === 'exam'
                      ? 'bg-rose-700 border-rose-700 text-white'
                      : isDark
                        ? 'border-white/[0.09] bg-[#070A12] text-slate-200 hover:border-white/25'
                        : 'border-[#E4E2DC] bg-[#FAF9F6] text-slate-800 hover:bg-stone-100'
                  }`}
                >
                  <Award className="h-3.5 w-3.5 shrink-0" />
                  <span>{isNe ? 'परीक्षा र प्रमाणपत्र' : 'Exam & Certs'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMainView('cohort')}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                    mainView === 'cohort'
                      ? 'bg-slate-950 border-slate-950 text-white dark:bg-white dark:border-white dark:text-slate-950'
                      : isDark
                        ? 'border-white/[0.09] bg-[#070A12] text-slate-200 hover:border-white/25'
                        : 'border-[#E4E2DC] bg-[#FAF9F6] text-slate-800 hover:bg-stone-100'
                  }`}
                >
                  <Users className="h-3.5 w-3.5 shrink-0" />
                  <span>{isNe ? 'सिकाइ समुदाय' : 'Cohort'}</span>
                </button>
              </div>
            </div>

            {user && (
              <CollapsibleSection
                defaultOpen={false}
                isDark={isDark}
                tone="neutral"
                icon={<GraduationCap className="h-4 w-4 text-sky-700 dark:text-sky-400" />}
                title={isNe ? 'मेरो सिकाइ प्रगति (XP)' : 'My LMS Progress'}
                meta={`${completedCount}/${totalChapters} (${overallPercent}%) · ${totalXp} XP · ${certificates.length} ${isNe ? 'प्रमाणपत्र' : 'Certs'}`}
              >
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 font-mono tabular-nums">
                  <div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 font-sans">
                      {isNe ? 'नामांकित कोर्स' : 'Enrolled Courses'}
                    </div>
                    <div className="text-lg font-extrabold text-sky-700 dark:text-sky-400">
                      {enrollments.length}/{ACADEMY_COURSES.length}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 font-sans">
                      {isNe ? 'पूरा भएका पाठ' : 'Completed Lessons'}
                    </div>
                    <div className="text-lg font-extrabold">
                      {completedCount}/{totalChapters}{' '}
                      <span className="text-xs font-normal text-slate-500">({overallPercent}%)</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 font-sans">
                      {isNe ? 'अर्जित अंक (XP)' : 'Total XP'}
                    </div>
                    <div className="text-lg font-extrabold">{totalXp} XP</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 font-sans">
                      {isNe ? 'प्रोजेक्ट नोट' : 'Milestone Notes'}
                    </div>
                    <div className="text-lg font-extrabold">{projectNotesCount}/12</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 font-sans">
                      {isNe ? 'प्राप्त प्रमाणपत्र' : 'Certificates'}
                    </div>
                    <div
                      className={`text-lg font-extrabold ${
                        certificates.length > 0 ? 'text-emerald-600 dark:text-emerald-400' : ''
                      }`}
                    >
                      {certificates.length}
                    </div>
                  </div>
                </div>
              </CollapsibleSection>
            )}
          </section>

          {user && lmsLoading && enrollments.length === 0 ? (
            <div className={`rounded-2xl border p-8 animate-pulse space-y-4 ${surfaceBg}`}>
              <div className="h-5 w-48 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-40 rounded-xl bg-slate-100 dark:bg-slate-800/50" />
            </div>
          ) : (
            <>
              {/* VIEW 1: MODULAR INTERACTIVE LEARNING CURRICULUM (Open Free Preview + Authenticated Full Access) */}
              {mainView === 'curriculum' && (
                <LearningCurriculum
                  theme={theme}
                  language={academyLang}
                  enrollments={enrollments}
                  activeCourseId={activeCourseId}
                  activeChapterId={activeChapterId}
                  syncingProgress={syncingProgress}
                  isGuest={isGuest}
                  onRequestSignIn={triggerSignIn}
                  onSelectCourse={handleSelectCourse}
                  onEnrollCourse={handleEnrollCourse}
                  onSelectChapter={setActiveChapterId}
                  onToggleLessonComplete={handleToggleLessonComplete}
                  onSaveQuizScore={handleSaveQuizScore}
                  onSaveProjectNote={handleSaveProjectNote}
                  onOpenExam={() => setMainView('exam')}
                  onNotify={(msg, v) => showToast(msg, v)}
                />
              )}

              {/* VIEW 2: PRIVATE CAPSTONE PROJECT PORTFOLIO */}
              {mainView === 'capstone' && (
                isGuest ? (
                  renderGuestGatePanel(
                    'निजी प्रोजेक्ट पोर्टफोलियो बचत गर्न साइन इन गर्नुहोस्',
                    'Sign In to Save Your Private Capstone Portfolio',
                    'तपाईंले प्रत्येक अध्यायमा बनाउने प्रम्प्ट र प्रोजेक्ट कार्यहरू तपाईंको निजी खातामा सुरक्षित रहन्छन्।',
                    'Your chapter project milestones and challenge submissions are saved privately in your Firebase portfolio.'
                  )
                ) : (
                  <section className={`rounded-2xl border p-6 sm:p-8 space-y-6 ${surfaceBg}`}>
                    <div className={`pb-4 border-b ${subtleDivider} flex flex-wrap items-center justify-between gap-3`}>
                      <div>
                        <div className="text-xs font-mono text-sky-700 dark:text-sky-400">
                          {isNe ? 'तपाईंको निजी प्रोजेक्ट पोर्टफोलियो' : 'PRIVATE FIREBASE WORKSPACE'}
                        </div>
                        <h2 className="text-xl sm:text-2xl font-extrabold font-display mt-1">
                          {isNe ? 'मेरो प्रगतिशील प्रोजेक्ट पोर्टफोलियो' : 'My Progressive Capstone Portfolio'}
                        </h2>
                      </div>
                      <span className="text-xs font-mono tabular-nums">
                        {projectNotesCount}/12 {isNe ? 'चरण सुरक्षित' : 'Milestones Recorded'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                      {ACADEMY_CHAPTERS.map((ch) => {
                        const note = mergedProjectNotes[ch.id] || '';
                        const done = completedLessons.includes(ch.id);
                        return (
                          <div key={ch.id} className={`p-4 rounded-xl border space-y-2 ${subtleDivider}`}>
                            <div className="flex items-center justify-between text-xs font-mono">
                              <span className="text-sky-700 dark:text-sky-400 font-bold flex items-center gap-1.5">
                                <span>#{String(ch.number).padStart(2, '0')}</span>
                                {done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  setActiveChapterId(ch.id);
                                  setMainView('curriculum');
                                }}
                                className="underline cursor-pointer"
                              >
                                {isNe ? 'पाठ खोल्नुहोस्' : 'Open Lesson'}
                              </button>
                            </div>
                            <div className="text-sm font-bold">{isNe ? ch.titleNe : ch.titleEn}</div>
                            <p className="text-xs text-slate-600 dark:text-slate-400">
                              {note
                                ? note
                                : isNe
                                  ? 'अहिलेसम्म नोट लेखिएको छैन — पाठमा गई आफ्नो प्रोजेक्ट कार्य भर्नुहोस्।'
                                  : 'No milestone note recorded yet.'}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )
              )}

              {/* VIEW 3: FINAL ASSESSMENT, EARNED CERTIFICATES & PUBLIC VERIFIER */}
              {mainView === 'exam' && (
                <div className="space-y-5">
                  {/* Public Certificate Verifier (Accessible to Guests & Signed-In Users) */}
                  <section className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${surfaceBg}`}>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <div className="text-xs font-mono text-sky-700 dark:text-sky-400">
                          {isNe ? 'सार्वजनिक प्रमाणपत्र प्रमाणिकरण' : 'PUBLIC CERTIFICATE VERIFIER'}
                        </div>
                        <h3 className="text-base sm:text-lg font-bold font-display mt-0.5">
                          {isNe ? 'प्रमाणपत्र आईडी (ID) बाट प्रमाणिकरण गर्नुहोस्' : 'Verify an Issued Academy Diploma'}
                        </h3>
                      </div>

                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          void handleVerifyCertificate();
                        }}
                        className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full md:w-auto"
                      >
                        <div className="relative flex-1 sm:w-64">
                          <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            value={verifyQuery}
                            onChange={(e) => setVerifyQuery(e.target.value)}
                            placeholder="NAI-XXXX-..."
                            aria-label={isNe ? 'प्रमाणपत्र आईडी' : 'Certificate ID'}
                            className={`w-full rounded-xl border pl-8 pr-3 py-2 text-xs font-mono focus:outline-hidden focus-visible:ring-2 focus-visible:ring-sky-500 ${
                              isDark
                                ? 'border-white/[0.12] bg-[#070A12] text-white placeholder-slate-500'
                                : 'border-[#E4E2DC] bg-[#FAF9F6] text-slate-950 placeholder-slate-400'
                            }`}
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={verifyLoading}
                          className="px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white dark:bg-sky-400 dark:hover:bg-sky-300 dark:text-slate-950 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60"
                        >
                          {verifyLoading
                            ? isNe ? 'जाँच हुँदैछ...' : 'Checking...'
                            : isNe ? 'प्रमाणित गर्नुहोस्' : 'Verify ID'}
                        </button>
                      </form>
                    </div>

                    {verifyError && (
                      <div
                        className={`p-3.5 rounded-xl border text-xs flex items-center gap-2 ${
                          isDark
                            ? 'border-rose-500/35 bg-rose-950/20 text-rose-300'
                            : 'border-rose-200 bg-rose-50 text-rose-800'
                        }`}
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>{verifyError}</span>
                      </div>
                    )}

                    {verifyResult && (
                      <div
                        className={`p-5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                          isDark
                            ? 'border-emerald-500/35 bg-[#070A12]'
                            : 'border-emerald-300 bg-emerald-50/50'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                            <ShieldCheck className="h-4 w-4 shrink-0" />
                            <span>
                              {isNe ? 'प्रमाणित अभिलेख' : 'VERIFIED RECORD'} · {verifyResult.certificateId}
                            </span>
                          </div>
                          <div className="text-lg font-extrabold font-display">
                            {verifyResult.recipientName}
                          </div>
                          <div className="text-xs text-slate-600 dark:text-slate-300 font-mono tabular-nums">
                            {verifyResult.courseTitle} · {verifyResult.examScore}% · {verifyResult.totalModules} modules ·{' '}
                            {new Date(verifyResult.issuedAt).toLocaleDateString()}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handlePrintCertificate(verifyResult)}
                          className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-stone-100 dark:text-slate-950 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <Printer className="h-3.5 w-3.5" />
                          <span>{isNe ? 'A4 डिप्लोमा प्रिन्ट' : 'Print A4 Diploma'}</span>
                        </button>
                      </div>
                    )}
                  </section>

                  {/* Sample Certificate Preview (shown when learner hasn't earned a certificate yet) */}
                  {certificates.length === 0 && (
                    <section className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${surfaceBg}`}>
                      <div className={`flex flex-wrap items-center justify-between gap-3 pb-3 border-b ${subtleDivider}`}>
                        <div>
                          <div className="text-xs font-mono text-sky-700 dark:text-sky-400">
                            {isNe ? 'नमूना प्रमाणपत्र (८०%+ अंकपछि प्राप्त हुने)' : 'SAMPLE DIPLOMA PREVIEW · EARNED AT 80%+ PASS'}
                          </div>
                          <h3 className="text-base sm:text-lg font-bold font-display mt-0.5">
                            {isNe
                              ? 'परीक्षा पूरा गर्दा तपाईंले प्राप्त गर्ने प्रमाणपत्रको नमूना'
                              : 'What Your Official Certificate Looks Like'}
                          </h3>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            exportAcademyCertificatePdf({
                              certificateId: 'NAI-SAMPLE-208201',
                              recipientName:
                                lmsProfile?.displayName || authProfile?.fullName || user?.displayName || 'Aarav Adhikari',
                              courseTitle: 'Complete Sovereign AI Mastery (Nepal)',
                              examScore: 92,
                              totalModules: 12,
                              issuedAt: new Date().toISOString(),
                              totalXp: Math.max(totalXp, 1550),
                              isSample: true,
                            })
                          }
                          className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-stone-100 dark:text-slate-950 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <Printer className="h-3.5 w-3.5" />
                          <span>{isNe ? 'नमूना A4 PDF हेर्नुहोस्' : 'Preview Sample A4 PDF'}</span>
                        </button>
                      </div>

                      <div
                        className={`p-6 sm:p-7 rounded-2xl border relative overflow-hidden ${
                          isDark ? 'border-sky-500/30 bg-[#070A12]' : 'border-[#E4E2DC] bg-[#FAF9F6]'
                        }`}
                      >
                        <div className={`flex flex-wrap items-center justify-between gap-2 pb-4 border-b ${subtleDivider} text-xs font-mono`}>
                          <div className="flex items-center gap-2">
                            <Award className="h-4 w-4 text-sky-700 dark:text-sky-400 shrink-0" />
                            <span className="font-bold text-sky-700 dark:text-sky-400">
                              NEPALAI ACADEMY · SAMPLE CREDENTIAL
                            </span>
                          </div>
                          <span className="tabular-nums text-slate-500 dark:text-slate-400">
                            Format: NAI-XXXX-XXXXXX
                          </span>
                        </div>

                        <div className="py-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                          <div className="md:col-span-8 space-y-2">
                            <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                              {isNe ? 'प्रमाणित विद्यार्थीको नाम' : 'Awarded To · प्रमाणित गरिन्छ कि'}
                            </div>
                            <div className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight">
                              {lmsProfile?.displayName || authProfile?.fullName || user?.displayName || 'Aarav Adhikari'}
                            </div>
                            <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                              {isNe
                                ? 'Complete Sovereign AI Mastery (Nepal) — १२ अध्याय, व्यावहारिक प्रम्प्ट र नेपाली एआई प्रयोगशाला सफलतापूर्वक पूरा।'
                                : 'For completing Complete Sovereign AI Mastery (Nepal) — all 12 bilingual modules, interactive AI labs, and final assessment.'}
                            </p>
                          </div>

                          <div className={`md:col-span-4 p-4 rounded-xl border space-y-2 text-xs font-mono tabular-nums ${
                            isDark ? 'border-white/[0.09] bg-[#0E1420]' : 'border-[#E4E2DC] bg-white'
                          }`}>
                            <div className="flex items-center justify-between">
                              <span className="text-slate-500">Min Pass</span>
                              <span className="font-bold text-emerald-600 dark:text-emerald-400">80%+ Score</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-slate-500">Curriculum</span>
                              <span className="font-bold">12 Modules</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-slate-500">Exports</span>
                              <span className="font-bold">A4 PDF + TXT</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-slate-500">Verify Link</span>
                              <span className="font-bold text-sky-700 dark:text-sky-400">/learn?cert=...</span>
                            </div>
                          </div>
                        </div>

                        <div className={`pt-4 border-t ${subtleDivider} flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400`}>
                          <span>
                            {isNe
                              ? 'अन्तिम परीक्षामा ८०%+ अंक ल्याएपछि तपाईंको नाम र अद्वितीय ID सहित स्वचालित रूपमा जारी हुन्छ।'
                              : 'Automatically minted upon scoring 80%+ on the 12-question exam — verifiable publicly by employers.'}
                          </span>
                          <span className="font-mono text-sky-700 dark:text-sky-400 font-semibold">
                            nepalai.tech Sovereign Seal
                          </span>
                        </div>
                      </div>
                    </section>
                  )}

                  {isGuest ? (
                    renderGuestGatePanel(
                      'अन्तिम परीक्षा र प्रमाणपत्रको लागि साइन इन गर्नुहोस्',
                      'Sign In for Final Certification Exam',
                      '१२ अध्याय पूरा गरेपछि ८०%+ अंक ल्याउँदा तपाईंको नाममा आधिकारिक डिजिटल प्रमाणपत्र जारी हुन्छ।',
                      'Score 80%+ on the 12-module assessment after signing in to mint your verifiable digital certificate.'
                    )
                  ) : (
                    <section className={`rounded-2xl border p-6 sm:p-8 space-y-6 ${surfaceBg}`}>
                      {certificates.length > 0 && (
                        <div className="space-y-4">
                          <div className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                            {isNe ? 'तपाईंले प्राप्त गर्नुभएका प्रमाणपत्रहरू' : 'Your Earned Certificates'}
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {certificates.map((cert) => (
                              <div
                                key={cert.certificateId}
                                className={`p-6 rounded-2xl border space-y-4 ${
                                  isDark ? 'border-emerald-500/40 bg-[#070A12]' : 'border-emerald-300 bg-emerald-50/40'
                                }`}
                              >
                                <div className={`flex items-center justify-between pb-3 border-b ${subtleDivider} text-xs font-mono`}>
                                  <span className="font-bold text-sky-700 dark:text-sky-400">
                                    NEPALAI ACADEMY
                                  </span>
                                  <span className="tabular-nums">ID: {cert.certificateId}</span>
                                </div>

                                <div className="space-y-1">
                                  <div className="text-xs text-slate-500">
                                    {isNe ? 'प्रमाणित विद्यार्थी' : 'Verified Recipient'}
                                  </div>
                                  <div className="text-xl font-extrabold font-display text-slate-950 dark:text-white">
                                    {cert.recipientName}
                                  </div>
                                  <div className="text-xs font-semibold">{cert.courseTitle}</div>
                                </div>

                                <div className={`flex flex-wrap items-center justify-between gap-2 pt-3 border-t ${subtleDivider} text-xs font-mono tabular-nums`}>
                                  <span>
                                    Score: {cert.examScore}% · {new Date(cert.issuedAt).toLocaleDateString()}
                                  </span>
                                  <div className="flex flex-wrap items-center gap-1.5 font-sans">
                                    <button
                                      type="button"
                                      onClick={() => handlePrintCertificate(cert)}
                                      className="px-3 py-1.5 rounded-lg bg-slate-950 text-white dark:bg-white dark:text-slate-950 font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                                    >
                                      <Printer className="h-3.5 w-3.5" />
                                      <span>{isNe ? 'प्रिन्ट / PDF' : 'Print / PDF'}</span>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => void handleCopyVerifyLink(cert.certificateId)}
                                      className={`px-2.5 py-1.5 rounded-lg border font-semibold flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                                        isDark
                                          ? 'border-white/[0.12] bg-[#0E1420] text-slate-200 hover:border-white/25'
                                          : 'border-[#E4E2DC] bg-white text-slate-800 hover:border-stone-400'
                                      }`}
                                    >
                                      {copiedCertId === cert.certificateId ? (
                                        <>
                                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                                          <span>{isNe ? 'कपी भयो' : 'Copied'}</span>
                                        </>
                                      ) : (
                                        <>
                                          <Copy className="h-3.5 w-3.5" />
                                          <span>{isNe ? 'लिङ्क' : 'Copy Verify Link'}</span>
                                        </>
                                      )}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleDownloadCertificate(cert)}
                                      aria-label={isNe ? 'टेक्स्ट डाउनलोड' : 'Download receipt'}
                                      className={`px-2.5 py-1.5 rounded-lg border font-semibold flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                                        isDark
                                          ? 'border-white/[0.12] bg-[#0E1420] text-slate-200 hover:border-white/25'
                                          : 'border-[#E4E2DC] bg-white text-slate-800 hover:border-stone-400'
                                      }`}
                                    >
                                      <Download className="h-3.5 w-3.5" />
                                      <span>TXT</span>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                    {!examStarted && certificates.length === 0 ? (
                      <div className="text-center py-8 space-y-4">
                        <GraduationCap className="h-12 w-12 text-rose-600 dark:text-rose-400 mx-auto" />
                        <h2 className="text-2xl font-extrabold font-display">
                          {isNe
                            ? 'नेपालएआई एकेडेमी अन्तिम प्रमाणीकरण परीक्षा'
                            : 'Final Sovereign AI Certification Exam'}
                        </h2>
                        <p className={`max-w-xl mx-auto text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                          {isNe
                            ? '१२ अध्यायबाट १२ प्रश्नहरू। ८०% वा बढी अंक प्राप्त गरेमा तपाईंको नाममा आधिकारिक प्रमाणपत्र जारी हुनेछ।'
                            : '12 questions covering Foundations, Token Economics, 6 Industries, Safety Guardrails, Agents, Media & Self-Hosting. Score 80%+ to mint your certificate.'}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setExamStarted(true);
                            setExamSubmitted(false);
                          }}
                          className="px-6 py-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-stone-100 dark:text-slate-950 font-semibold text-sm cursor-pointer transition-colors"
                        >
                          {isNe ? 'अन्तिम परीक्षा सुरु गर्नुहोस्' : 'Start 12-Question Final Exam'}
                        </button>
                      </div>
                    ) : examStarted && !examSubmitted ? (
                      <div className="space-y-6">
                        <div className={`flex items-center justify-between pb-3 border-b ${subtleDivider}`}>
                          <h2 className="text-lg font-bold font-display">
                            {isNe ? 'अन्तिम परीक्षा (१२ प्रश्न)' : 'Final Certification Assessment (12 Questions)'}
                          </h2>
                          <span className="text-xs font-mono text-sky-700 dark:text-sky-400">Pass: 80%</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          {finalExamQuestions.map((q, idx) => (
                            <div key={q.id} className={`p-4 rounded-xl border space-y-2.5 ${subtleDivider}`}>
                              <div className="text-xs sm:text-sm font-bold">
                                Q{idx + 1}. {isNe ? q.questionNe : q.questionEn}
                              </div>
                              <div className="space-y-1.5">
                                {(isNe ? q.optionsNe : q.optionsEn).map((opt, optIdx) => (
                                  <button
                                    key={optIdx}
                                    type="button"
                                    onClick={() => setExamAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                                    className={`w-full text-left p-2.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                                      examAnswers[q.id] === optIdx
                                        ? 'bg-rose-700 border-rose-700 text-white font-semibold'
                                        : isDark
                                          ? 'border-white/10 bg-[#070A12] text-slate-200'
                                          : 'border-[#E4E2DC] bg-[#FAF9F6] text-slate-800'
                                    }`}
                                  >
                                    {opt}
                                  </button>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className={`pt-4 border-t ${subtleDivider} flex justify-end`}>
                          <button
                            type="button"
                            onClick={handleSubmitFinalExam}
                            className="px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs cursor-pointer"
                          >
                            {isNe ? 'परीक्षा बुझाउनुहोस् र प्रमाणपत्र पाउनुहोस्' : 'Submit Exam & Issue Certificate'}
                          </button>
                        </div>
                      </div>
                    ) : examSubmitted && latestExamScore < 80 ? (
                      <div className="text-center py-6 space-y-4">
                        <div className="text-3xl font-mono font-extrabold text-rose-500">
                          {latestExamScore}%
                        </div>
                        <p className="text-sm">
                          {isNe
                            ? 'प्रमाणपत्रको लागि कम्तीमा ८०% आवश्यक छ। पाठ दोहोर्याएर पुनः प्रयास गर्नुहोस्।'
                            : '80% is needed for certification. Review lessons and try again.'}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setExamSubmitted(false);
                            setExamStarted(true);
                            setExamAnswers({});
                          }}
                          className="px-5 py-2.5 rounded-xl bg-slate-950 text-white dark:bg-white dark:text-slate-950 font-semibold text-xs cursor-pointer"
                        >
                          {isNe ? 'पुनः परीक्षा दिनुहोस्' : 'Retake Final Exam'}
                        </button>
                      </div>
                    ) : null}
                  </section>
                  )}
                </div>
              )}

              {/* VIEW 4: ENROLLED COHORT & PRIVACY CONTROLS */}
              {mainView === 'cohort' && (
                isGuest ? (
                  renderGuestGatePanel(
                    'नेपालएआई सिकाइ समुदायमा जोडिन साइन इन गर्नुहोस्',
                    'Sign In to Join the Learner Cohort',
                    'अन्य नेपाली विद्यार्थी र प्रमाणित ग्राजुएट्ससँग सिकाइ अनुभव र प्रगति साझा गर्नुहोस्।',
                    'Connect with verified NepalAI builders, choose privacy visibility, and showcase your earned track.'
                  )
                ) : (
                  <section className={`rounded-2xl border p-6 sm:p-8 space-y-6 ${surfaceBg}`}>
                    <div className={`pb-4 border-b ${subtleDivider} flex flex-wrap items-center justify-between gap-4`}>
                      <div>
                        <div className="text-xs font-mono text-sky-700 dark:text-sky-400">
                          {isNe ? 'गोपनीयता-सुरक्षित विद्यार्थी समुदाय' : 'ZERO-PII COHORT DIRECTORY'}
                        </div>
                        <h2 className="text-xl sm:text-2xl font-extrabold font-display mt-1">
                          {isNe ? 'नामांकित र प्रमाणित विद्यार्थीहरू' : 'Enrolled Learners & Certified Graduates'}
                        </h2>
                      </div>

                      <div className={`flex items-center rounded-lg border p-0.5 text-xs ${subtleDivider}`}>
                        <button
                          type="button"
                          onClick={() => setCohortFilter('enrolled')}
                          className={`px-3 py-1.5 rounded-md font-semibold cursor-pointer tabular-nums ${
                            cohortFilter === 'enrolled'
                              ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                              : 'text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {isNe ? `सबै (${enrolledRoster.length})` : `Enrolled (${enrolledRoster.length})`}
                        </button>
                        <button
                          type="button"
                          onClick={() => setCohortFilter('completed')}
                          className={`px-3 py-1.5 rounded-md font-semibold cursor-pointer tabular-nums ${
                            cohortFilter === 'completed'
                              ? 'bg-emerald-700 text-white'
                              : 'text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {isNe
                            ? `प्रमाणित (${certifiedRoster.length})`
                            : `Certified (${certifiedRoster.length})`}
                        </button>
                      </div>
                    </div>

                    <div className={`p-4 rounded-xl border space-y-3 ${isDark ? 'border-white/10 bg-[#070A12]' : 'border-[#E4E2DC] bg-[#FAF9F6]'}`}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs font-bold flex items-center gap-2">
                          <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                          <span>
                            {isNe
                              ? 'तपाईंका निजी नोट, क्विज र इमेल Firebase नियमले पूर्ण रूपमा लुकाएका छन्।'
                              : 'Your emails, quiz scores, and private project notes are strictly locked to your UID.'}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleSaveCohortSettings(!lmsProfile?.showInCohort)}
                          className="text-xs font-semibold flex items-center gap-1.5 text-sky-700 dark:text-sky-400 cursor-pointer"
                        >
                          {lmsProfile?.showInCohort ? (
                            <Eye className="h-3.5 w-3.5" />
                          ) : (
                            <EyeOff className="h-3.5 w-3.5" />
                          )}
                          <span>
                            {lmsProfile?.showInCohort
                              ? isNe ? 'मेरो नाम सूचीमा देखाउनुहोस् (ON)' : 'Shown in Roster (ON)'
                              : isNe ? 'सूचीबाट लुकाउनुहोस् (OFF)' : 'Hidden from Roster (OFF)'}
                          </span>
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <input
                          type="text"
                          value={displayNameInput}
                          onChange={(e) => setDisplayNameInput(e.target.value)}
                          placeholder={isNe ? 'प्रमाणपत्र नाम' : 'Certificate Display Name'}
                          className={`rounded-lg border px-2.5 py-1.5 text-xs ${
                            isDark ? 'border-white/15 bg-[#0E1420] text-white' : 'border-[#E4E2DC] bg-white text-slate-950'
                          }`}
                        />
                        <input
                          type="text"
                          value={roleTrackInput}
                          onChange={(e) => setRoleTrackInput(e.target.value)}
                          placeholder={isNe ? 'तपाईंको पेशा / ट्र्याक' : 'Your Track / City'}
                          className={`rounded-lg border px-2.5 py-1.5 text-xs min-w-[220px] ${
                            isDark ? 'border-white/15 bg-[#0E1420] text-white' : 'border-[#E4E2DC] bg-white text-slate-950'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveCohortSettings()}
                          className="px-3.5 py-1.5 rounded-lg bg-slate-950 text-white dark:bg-white dark:text-slate-950 font-semibold cursor-pointer"
                        >
                          {isNe ? 'प्रोफाइल सुरक्षित' : 'Save Profile'}
                        </button>
                      </div>
                    </div>

                    <div className={`divide-y border rounded-xl overflow-hidden ${isDark ? 'divide-white/10 border-white/10' : 'divide-[#E4E2DC] border-[#E4E2DC]'}`}>
                      {(cohortFilter === 'completed' ? certifiedRoster : enrolledRoster).map((member) => (
                        <div
                          key={member.memberId}
                          className="p-4 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm"
                        >
                          <div className="flex items-center gap-3">
                            <div className="h-9 w-9 rounded-lg bg-slate-950 text-white dark:bg-white dark:text-slate-950 font-bold flex items-center justify-center shrink-0">
                              {member.displayName[0]?.toUpperCase() || 'N'}
                            </div>
                            <div>
                              <div className="font-bold flex items-center gap-2">
                                <span>{member.displayName}</span>
                                {member.certified && (
                                  <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                                    ✓ {isNe ? 'प्रमाणित' : 'Certified'}
                                  </span>
                                )}
                              </div>
                              <div className="text-xs text-slate-500 dark:text-slate-400">
                                {member.roleTrack}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 font-mono tabular-nums text-xs">
                            <span className="text-sky-700 dark:text-sky-400 font-bold">
                              {member.completedCount}/{member.totalChapters}{' '}
                              {isNe ? 'पाठ' : 'lessons'}
                            </span>
                            <span className="text-slate-500">{member.xpPoints} XP</span>
                          </div>
                        </div>
                      ))}
                      {(cohortFilter === 'completed' ? certifiedRoster : enrolledRoster).length === 0 && (
                        <div className="p-6 text-center text-xs text-slate-500">
                          {isNe
                            ? 'अहिलेसम्म कोही सदस्य सूचीमा सार्वजनिक भएका छैनन्।'
                            : 'No opted-in members in this filter yet — toggle ON above to appear here.'}
                        </div>
                      )}
                    </div>
                  </section>
                )
              )}
            </>
          )}
        </div>
      </LmsErrorBoundary>
    </div>
  );
};
