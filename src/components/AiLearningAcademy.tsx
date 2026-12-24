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
  Printer,
  Copy,
  Check,
  Search,
  AlertCircle,
  LayoutDashboard,
  Compass,
  MessageSquare,
  Languages,
  Globe,
  Menu,
  X,
  Home,
  Share2,
  ClipboardCheck,
} from 'lucide-react';
import { ThemeMode, Language } from '../types';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { ACADEMY_CHAPTERS } from '../data/aiAcademyCurriculum';
import { LearningCurriculum } from './learn/LearningCurriculum';
import { LmsErrorBoundary } from './learn/LmsErrorBoundary';
import { AcademyDashboardView, AcademyNavView } from './learn/AcademyDashboardView';
import { AcademyBlueprintExplorer } from './learn/AcademyBlueprintExplorer';
import { ChapterQuizStudio } from './learn/ChapterQuizStudio';
import { AcademyAiTutorLab } from './learn/AcademyAiTutorLab';
import { AcademyProjectsView } from './learn/AcademyProjectsView';
import { AcademyCertificateCard } from './learn/AcademyCertificateCard';
import { QuizVocabText } from './learn/QuizVocabText';
import { HamroAIAvatar } from './HamroAIAvatar';
import { apiFetch, safeFetchJson } from '../utils/apiClient';
import { exportAcademyCertificatePdf } from '../utils/pdfExport';
import { ShareResultModal } from './ui/ShareResultModal';
import { ViralSharePayload } from '../utils/shareResultCards';
import {
  ACADEMY_COURSES,
  FREE_PREVIEW_CHAPTER_IDS,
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
  initialView?: AcademyNavView;
  onSelectLanguage?: (lang: Language) => void;
  onNavigateHome: () => void;
  onNavigatePage: (page: string) => void;
  onOpenAuth?: () => void;
}

export { FREE_PREVIEW_CHAPTER_IDS };

export const AiLearningAcademy: React.FC<AiLearningAcademyProps> = ({
  theme,
  language: globalLanguage,
  initialChapterId,
  initialView,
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

  const { user, profile: authProfile, signInWithGoogle, getIdToken } = useAuth();
  const { showToast } = useToast();

  // Showcase LMS Navigation Views
  const [mainView, setMainView] = useState<AcademyNavView>(
    initialChapterId ? 'classroom' : initialView || 'dashboard'
  );
  const [sidebarSearch, setSidebarSearch] = useState<string>('');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const [activeCourseId, setActiveCourseId] = useState<string>('course-mastery-all');
  const [activeChapterId, setActiveChapterId] = useState<string>(
    initialChapterId || ACADEMY_CHAPTERS[0].id
  );
  const [urlBlueprintChapterId, setUrlBlueprintChapterId] = useState<string | undefined>(undefined);
  const [guestCompletedLessons, setGuestCompletedLessons] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('nepalai_guest_completed_chapters');
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('nepalai_guest_completed_chapters', JSON.stringify(guestCompletedLessons));
    } catch {
      // ignore storage errors
    }
  }, [guestCompletedLessons]);

  useEffect(() => {
    if (initialChapterId) {
      setActiveChapterId(initialChapterId);
      setMainView('classroom');
    }
  }, [initialChapterId]);

  // Read shareable Academy URL endpoints (?section=...&chapter=...&blueprintChapter=...)
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const sec = params.get('section') as AcademyNavView | null;
      const ch = params.get('chapter');
      const bp = params.get('blueprintChapter');
      const validViews: AcademyNavView[] = ['dashboard', 'courses', 'classroom', 'quizzes', 'tutor', 'projects', 'glossary', 'exam', 'cohort'];
      if (sec && validViews.includes(sec)) {
        setMainView(sec);
      }
      if (ch && ACADEMY_CHAPTERS.some((c) => c.id === ch)) {
        setActiveChapterId(ch);
        if (!sec) setMainView('classroom');
      }
      if (bp) {
        setUrlBlueprintChapterId(bp);
        setMainView('courses');
      }
    } catch {
      // ignore
    }
  }, []);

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
  const [activeSharePayload, setActiveSharePayload] = useState<ViralSharePayload | null>(null);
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
    ? 'border-blue-300/[0.12] bg-[#0F2040] text-slate-100'
    : 'border-[#D9E6F7] bg-white text-[#0A254E] shadow-[0_8px_26px_-14px_rgba(10,53,114,0.12)]';
  const subtleDivider = isDark ? 'border-blue-300/[0.12]' : 'border-[#E3ECF8]';

  const fullShellClass = `min-h-screen w-full py-4 sm:py-6 pb-24 lg:pb-8 transition-colors ${
    isDark ? 'bg-[#071225] text-slate-100' : 'bg-[#F3F8FE] text-[#0A254E]'
  }`;
  const fullContainerClass = 'w-full max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8';

  // Aggregate unique progress across enrollments
  const masterEnrollment =
    enrollments.find((e) => e.courseId === activeCourseId) ||
    enrollments.find((e) => e.courseId === 'course-mastery-all') ||
    enrollments[0];

  const completedLessons: string[] = Array.from(
    new Set<string>([
      ...enrollments.flatMap((e) => (e.completedLessons || []) as string[]),
      ...guestCompletedLessons,
    ])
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
  const totalXp = lmsProfile?.totalXp ?? 50;
  const nextChapterId =
    ACADEMY_CHAPTERS.find((ch) => !completedLessons.includes(ch.id))?.id ||
    ACADEMY_CHAPTERS[0].id;

  const syncAcademyUrl = (view: AcademyNavView, chapterId?: string) => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('section', view);
      if (view === 'classroom' && chapterId) {
        url.searchParams.set('chapter', chapterId);
      } else {
        url.searchParams.delete('chapter');
      }
      if (view !== 'courses') {
        url.searchParams.delete('blueprintChapter');
      }
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore
    }
  };

  const handleOpenChapterFromModule = (chapterId: string) => {
    setActiveChapterId(chapterId);
    setMainView('classroom');
    setMobileDrawerOpen(false);
    syncAcademyUrl('classroom', chapterId);
  };

  const handleNavigateView = (view: AcademyNavView) => {
    setMainView(view);
    setMobileDrawerOpen(false);
    syncAcademyUrl(view, view === 'classroom' ? activeChapterId : undefined);
  };

  const sidebarNavItems: Array<{
    id: AcademyNavView;
    labelEn: string;
    labelNe: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'dashboard', labelEn: 'Dashboard', labelNe: 'ड्यासबोर्ड', icon: LayoutDashboard },
    { id: 'courses', labelEn: 'Explore Courses', labelNe: 'पाठ्यक्रम (९ लेभल)', icon: Compass },
    { id: 'classroom', labelEn: 'My Classroom', labelNe: 'मेरो कक्षा (१२)', icon: BookOpen },
    { id: 'quizzes', labelEn: 'Chapter Quizzes', labelNe: 'अध्याय क्विज', icon: ClipboardCheck },
    { id: 'tutor', labelEn: 'AI Tutor', labelNe: 'एआई ट्युटर', icon: MessageSquare },
    { id: 'projects', labelEn: 'Projects & Labs', labelNe: 'प्रोजेक्ट र ल्याब', icon: FolderKanban },
    { id: 'glossary', labelEn: 'AI Glossary', labelNe: 'एआई शब्दकोश', icon: Languages },
    { id: 'exam', labelEn: 'Exams & Certs', labelNe: 'परीक्षा र प्रमाणपत्र', icon: Award },
    { id: 'cohort', labelEn: 'Cohort', labelNe: 'सिकाइ समुदाय', icon: Users },
  ];

  const renderSidebarContent = (showCloseButton = false) => (
    <div className="flex flex-col h-full justify-between gap-6">
      <div className="space-y-6">
        {/* Brand Header */}
        <div className="flex items-center justify-between gap-2 px-1">
          <button
            type="button"
            onClick={() => handleNavigateView('dashboard')}
            className="flex flex-col items-start gap-1 text-left cursor-pointer group"
            aria-label="NepalAI Learning Dashboard"
          >
            <img
              src="/nepalai-logo-dark.png"
              alt="NepalAI"
              className="h-7.5 w-auto object-contain shrink-0 transition-opacity duration-200 group-hover:opacity-95"
              decoding="async"
            />
            <span className="text-[11px] font-semibold tracking-wide text-blue-200/90 pl-0.5">
              {isNe ? 'लर्निङ एकेडेमी' : 'Learning Academy'}
            </span>
          </button>

          {showCloseButton && (
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(false)}
              aria-label={isNe ? 'मेनु बन्द गर्नुहोस्' : 'Close menu'}
              className="p-1.5 rounded-lg text-blue-100 hover:bg-white/10 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1" aria-label={isNe ? 'एकेडेमी नेभिगेसन' : 'Academy navigation'}>
          {sidebarNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = mainView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigateView(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0E63E5] text-white shadow-[0_6px_16px_-6px_rgba(14,99,229,0.75)]'
                    : 'text-blue-100/85 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{isNe ? item.labelNe : item.labelEn}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Card matching showcase */}
      <div className="space-y-3">
        <div className="rounded-xl bg-white/[0.08] border border-white/[0.14] p-4 text-center space-y-2.5">
          <div className="h-9 w-9 rounded-full bg-white/15 flex items-center justify-center mx-auto">
            <Globe className="h-5 w-5 text-sky-200" />
          </div>
          <div className="text-xs font-bold text-white leading-snug">
            {isNe ? 'सबैका लागि गुणस्तरीय एआई शिक्षा' : 'Education for a Better World'}
          </div>
          <button
            type="button"
            onClick={() => handleNavigateView('courses')}
            className="w-full py-1.5 rounded-full bg-white text-[#0A3572] hover:bg-blue-50 text-xs font-bold transition-colors cursor-pointer"
          >
            {isNe ? 'निःशुल्क सिक्नुहोस्' : 'Learn Free'}
          </button>
        </div>

        <button
          type="button"
          onClick={onNavigateHome}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-blue-200 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
        >
          <Home className="h-3.5 w-3.5" />
          <span>{isNe ? 'मुख्य वेबसाइटमा फर्कनुहोस्' : 'Back to NepalAI Home'}</span>
        </button>
      </div>
    </div>
  );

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
    const already = completedLessons.includes(chapterId);

    // Guests can genuinely complete lessons sequentially (saved locally until they sign in)
    if (!user?.uid) {
      const nextList = already
        ? guestCompletedLessons.filter((id) => id !== chapterId)
        : Array.from(new Set([...guestCompletedLessons, chapterId]));
      setGuestCompletedLessons(nextList);
      showToast(
        already
          ? isNe ? 'पाठ स्थिति हटाइयो।' : 'Lesson unchecked.'
          : isNe
            ? 'बधाई छ! अर्को अध्याय खुल्यो। स्थायी सिङ्कका लागि साइन इन गर्नुहोस्।'
            : 'Great job! Next module unlocked. Sign in anytime to save to our database.',
        already ? 'info' : 'success'
      );
      return;
    }
    const target = getWritableTargetEnrollment();
    if (!target) {
      showToast(isNe ? 'सबै कोर्स पूरा भइसकेका छन्।' : 'Course already finalized.', 'info');
      return;
    }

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
          : isNe ? 'बधाई छ! +१०० XP हाम्रो डाटाबेसमा सुरक्षित भयो।' : 'Lesson completed! +100 XP saved to our database.',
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
      if (passCompleted) {
        setGuestCompletedLessons((prev) => (prev.includes(chapterId) ? prev : [...prev, chapterId]));
      }
      showToast(
        isNe
          ? `अभ्यास नतिजा: ${score}% (${passCompleted ? 'अर्को अध्याय खुल्यो! ' : ''}स्थायी सेभका लागि साइन इन गर्नुहोस्)`
          : `Practice score: ${score}% (${passCompleted ? 'Next module unlocked! ' : ''}Sign in to save to our database)`,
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
          ? isNe ? `उत्कृष्ट अंक (${score}%) हाम्रो डाटाबेसमा सेभ भयो!` : `Great score (${score}%) saved to our database!`
          : isNe ? `क्विज अंक (${score}%) सेभ भयो।` : `Quiz score (${score}%) saved to our database.`,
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
        isNe ? 'तपाईंको निजी प्रोजेक्ट नोट हाम्रो डाटाबेसमा सुरक्षित गरियो।' : 'Project milestone saved securely to our database.',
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
    const answeredCount = finalExamQuestions.filter((q) => examAnswers[q.id] !== undefined).length;
    if (answeredCount < finalExamQuestions.length) {
      showToast(
        isNe
          ? `कृपया परीक्षा बुझाउनुअघि सबै ${finalExamQuestions.length} प्रश्नको उत्तर छान्नुहोस् (${answeredCount}/${finalExamQuestions.length} भरिएको छ)।`
          : `Please answer all ${finalExamQuestions.length} questions before submitting (${answeredCount}/${finalExamQuestions.length} answered).`,
        'info'
      );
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
            ? `बधाई छ! ${pct}% सहित आधिकारिक प्रमाणपत्र हाम्रो डाटाबेसमा जारी भयो!`
            : `Passed (${pct}%)! Verified certificate saved to our database.`,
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
      language: academyLang,
    });
  };

  const handleOpenCertificateShare = (cert: {
    certificateId: string;
    recipientName: string;
    courseTitle: string;
    examScore: number;
    totalModules: number;
    issuedAt: string;
  }) => {
    const verifyUrl = getVerifyUrl(cert.certificateId);
    const issuedDateStr = new Date(cert.issuedAt).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
    setActiveSharePayload({
      toolSlug: 'learn',
      kicker: 'NepalAI Academy · Verified Credential',
      title: cert.courseTitle,
      subtitle: `Awarded to ${cert.recipientName} · Endorsed by Prakash Suvedi`,
      heroLabel: 'VERIFIED CERTIFICATE HOLDER',
      heroValue: cert.recipientName,
      heroBadge: `Exam Score ${cert.examScore}% · ${cert.totalModules} Modules Completed`,
      metrics: [
        { label: 'Certificate ID', value: cert.certificateId, accent: 'positive' },
        { label: 'Assessment Score', value: `${cert.examScore}%` },
        { label: 'Completed Modules', value: `${cert.totalModules} Modules` },
        { label: 'Issued Date', value: issuedDateStr },
      ],
      footnote: 'Scan QR or open link to verify authenticity on NepalAI Academy',
      shareUrl: verifyUrl,
      fileNameBase: `nepalai-cert-${cert.certificateId.toLowerCase()}`,
      embedTitle: `${cert.recipientName} — ${cert.courseTitle} Certificate`,
      captionEn: `Excited to share that I earned my verified certificate in "${cert.courseTitle}" on NepalAI Academy with a ${cert.examScore}% assessment score!\n\nVerify credential (${cert.certificateId}):\n${verifyUrl}\n\n#NepalAI #AIEducation #LLMEngineering #NepalTech`,
      captionNe: `नेपालएआई एकेडेमीबाट "${cert.courseTitle}" मा ${cert.examScore}% अंकसहित प्रमाणित डिजिटल प्रमाणपत्र प्राप्त गर्न पाउँदा खुशी लागेको छ!\n\nप्रमाणपत्र जाँच (${cert.certificateId}):\n${verifyUrl}\n\n#NepalAI #AILearning #NepalTech`,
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
        isNe ? 'गोपनीयता र ट्र्याक सेटिंग्स हाम्रो डाटाबेसमा अपडेट भयो।' : 'Profile & privacy visibility saved to our database.',
        'success'
      );
    } catch (err) {
      recordLmsError(err);
    } finally {
      setSyncingProgress(false);
    }
  };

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
                : 'border-[#D9E6F7] text-slate-800 hover:bg-[#F3F8FE]'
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
        {/* Mobile Slide-Over Royal-Navy Sidebar Drawer */}
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-[#051126]/65 backdrop-blur-xs"
              onClick={() => setMobileDrawerOpen(false)}
              aria-hidden="true"
            />
            <aside className="relative z-10 w-[264px] max-w-[85vw] bg-[#0A3572] dark:bg-[#081A38] p-4 shadow-2xl overflow-y-auto">
              {renderSidebarContent(true)}
            </aside>
          </div>
        )}

        <div className={fullContainerClass}>
          <div className="flex items-start gap-5">
            {/* Desktop Sticky Deep Royal-Navy Sidebar */}
            <aside className="hidden lg:flex lg:flex-col w-[248px] shrink-0 rounded-2xl bg-[#0A3572] dark:bg-[#081A38] p-4 shadow-[0_14px_38px_-14px_rgba(10,53,114,0.38)] sticky top-20 min-h-[calc(100vh-7rem)]">
              {renderSidebarContent(false)}
            </aside>

            {/* Right Main Learning Column */}
            <div className="flex-1 min-w-0 space-y-5">
              {/* Clean White Top Search & Bilingual Header Bar */}
              <header
                className={`rounded-2xl border px-3.5 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3 ${surfaceBg}`}
              >
                <div className="flex items-center gap-2.5 flex-1 min-w-[200px]">
                  <button
                    type="button"
                    onClick={() => setMobileDrawerOpen(true)}
                    aria-label={isNe ? 'एकेडेमी मेनु खोल्नुहोस्' : 'Open academy menu'}
                    className={`lg:hidden p-2 rounded-xl border cursor-pointer shrink-0 ${
                      isDark
                        ? 'border-blue-300/[0.14] text-blue-100 hover:bg-white/5'
                        : 'border-[#D9E6F7] text-[#0A3572] hover:bg-[#F3F8FE]'
                    }`}
                  >
                    <Menu className="h-4 w-4" />
                  </button>

                  <div className="relative flex-1 max-w-md">
                    <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={sidebarSearch}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSidebarSearch(val);
                        if (val.trim().length > 0 && mainView !== 'courses') {
                          setMainView('courses');
                        }
                      }}
                      placeholder={
                        isNe
                          ? 'कोर्स, अध्याय वा विषय खोज्नुहोस्...'
                          : 'Search courses, chapters, AI topics...'
                      }
                      aria-label={isNe ? 'कोर्स खोज्नुहोस्' : 'Search courses'}
                      className={`w-full rounded-full border pl-10 pr-4 py-2 text-xs sm:text-[13px] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0E63E5] transition-colors ${
                        isDark
                          ? 'border-blue-300/[0.14] bg-[#0B1933] text-white placeholder-blue-200/50'
                          : 'border-[#D9E6F7] bg-[#F6FAFF] text-[#0A254E] placeholder-slate-400'
                      }`}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
                  {/* Compact EN | नेपाली Switch */}
                  <div
                    className={`flex items-center rounded-full border p-0.5 text-xs ${
                      isDark
                        ? 'border-blue-300/[0.14] bg-[#0B1933]'
                        : 'border-[#D9E6F7] bg-[#F3F8FE]'
                    }`}
                    role="group"
                    aria-label={isNe ? 'भाषा छान्नुहोस्' : 'Select language'}
                  >
                    <button
                      type="button"
                      onClick={() => handleSwitchLanguage('en')}
                      className={`px-2.5 py-1 rounded-full font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                        !isNe
                          ? 'bg-[#0E63E5] text-white'
                          : isDark
                            ? 'text-blue-100/80 hover:text-white'
                            : 'text-[#0A3572] hover:bg-white/70'
                      }`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSwitchLanguage('ne')}
                      className={`px-2.5 py-1 rounded-full font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                        isNe
                          ? 'bg-[#0E63E5] text-white'
                          : isDark
                            ? 'text-blue-100/80 hover:text-white'
                            : 'text-[#0A3572] hover:bg-white/70'
                      }`}
                    >
                      नेपाली
                    </button>
                  </div>

                  {user ? (
                    <div
                      className={`hidden sm:flex items-center gap-2 pl-2.5 pr-1 py-1 rounded-full border text-xs ${
                        isDark
                          ? 'border-emerald-400/25 bg-emerald-500/10 text-emerald-200'
                          : 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      }`}
                    >
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate max-w-[130px] font-semibold">
                        {lmsProfile?.displayName || authProfile?.fullName || user.email}
                      </span>
                      <div className="h-6 w-6 rounded-full bg-[#0A3572] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                        {(lmsProfile?.displayName || authProfile?.fullName || user.email || 'N')[0]?.toUpperCase()}
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={triggerSignIn}
                      className="px-3.5 py-2 rounded-full bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors"
                    >
                      <LogIn className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">
                        {isNe ? 'साइन इन' : 'Sign In'}
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleNavigateView('tutor')}
                    aria-label={isNe ? 'एआई ट्युटर खोल्नुहोस्' : 'Open AI Tutor'}
                    className="hidden sm:block rounded-full ring-2 ring-[#D9E6F7] dark:ring-blue-400/30 hover:ring-[#0E63E5] transition-all cursor-pointer shrink-0"
                  >
                    <HamroAIAvatar size="sm" />
                  </button>
                </div>
              </header>

              {/* Main View Content */}
              {user && lmsLoading && enrollments.length === 0 ? (
                <div className={`rounded-2xl border p-8 animate-pulse space-y-4 ${surfaceBg}`}>
                  <div className="h-5 w-48 rounded bg-blue-100 dark:bg-blue-900/50" />
                  <div className="h-40 rounded-xl bg-blue-50 dark:bg-blue-950/60" />
                </div>
              ) : (
                <>
                  {/* VIEW 1: SHOWCASE DASHBOARD */}
                  {mainView === 'dashboard' && (
                    <AcademyDashboardView
                      theme={theme}
                      language={academyLang}
                      completedLessonsCount={completedCount}
                      totalInteractiveLessons={totalChapters}
                      xpPoints={totalXp}
                      certificatesCount={certificates.length}
                      nextChapterId={nextChapterId}
                      onSwitchLanguage={handleSwitchLanguage}
                      onNavigateView={handleNavigateView}
                      onOpenChapter={handleOpenChapterFromModule}
                    />
                  )}

                  {/* VIEW 2: COMPLETE 9-LEVEL BILINGUAL CURRICULUM EXPLORER */}
                  {mainView === 'courses' && (
                    <AcademyBlueprintExplorer
                      theme={theme}
                      language={academyLang}
                      externalSearch={sidebarSearch}
                      onClearExternalSearch={() => setSidebarSearch('')}
                      onOpenInteractiveChapter={handleOpenChapterFromModule}
                      onOpenExam={() => handleNavigateView('exam')}
                      initialBlueprintChapterId={urlBlueprintChapterId}
                      isGuest={isGuest}
                      learnerName={lmsProfile?.displayName || authProfile?.fullName || user?.displayName || ''}
                      onRequestSignIn={triggerSignIn}
                      onNotify={(msg, v) => showToast(msg, v)}
                    />
                  )}

                  {/* VIEW 3: INTERACTIVE 12-MODULE CLASSROOM */}
                  {mainView === 'classroom' && (
                    <LearningCurriculum
                      theme={theme}
                      language={academyLang}
                      enrollments={enrollments}
                      activeCourseId={activeCourseId}
                      activeChapterId={activeChapterId}
                      syncingProgress={syncingProgress}
                      isGuest={isGuest}
                      guestCompletedLessons={guestCompletedLessons}
                      onRequestSignIn={triggerSignIn}
                      onSelectCourse={handleSelectCourse}
                      onEnrollCourse={handleEnrollCourse}
                      onSelectChapter={(chId) => {
                        setActiveChapterId(chId);
                        syncAcademyUrl('classroom', chId);
                      }}
                      onToggleLessonComplete={handleToggleLessonComplete}
                      onSaveQuizScore={handleSaveQuizScore}
                      onSaveProjectNote={handleSaveProjectNote}
                      onOpenExam={() => handleNavigateView('exam')}
                      onNotify={(msg, v) => showToast(msg, v)}
                    />
                  )}

                  {/* VIEW 3B: INTERACTIVE CHAPTER-BY-CHAPTER AI KNOWLEDGE QUIZZES */}
                  {mainView === 'quizzes' && (
                    <ChapterQuizStudio
                      theme={theme}
                      language={academyLang}
                      onSelectLanguage={handleSwitchLanguage}
                      onOpenInteractiveChapter={handleOpenChapterFromModule}
                      onSaveCoreQuizScore={handleSaveQuizScore}
                      coreSavedScores={mergedQuizScores}
                      onNotify={(msg, v) => showToast(msg, v)}
                    />
                  )}

                  {/* VIEW 4: AI TUTOR & DIAGNOSTIC LAB */}
                  {mainView === 'tutor' && (
                    <AcademyAiTutorLab
                      theme={theme}
                      language={academyLang}
                      mode="tutor"
                      onOpenInteractiveChapter={handleOpenChapterFromModule}
                    />
                  )}

                  {/* VIEW 5: BILINGUAL AI GLOSSARY */}
                  {mainView === 'glossary' && (
                    <AcademyAiTutorLab
                      theme={theme}
                      language={academyLang}
                      mode="glossary"
                      onOpenInteractiveChapter={handleOpenChapterFromModule}
                    />
                  )}

                  {/* VIEW 6: 8 PRACTICAL PROJECTS, RUBRIC & PERSONAL FIREBASE NOTES */}
                  {mainView === 'projects' && (
                    <AcademyProjectsView
                      theme={theme}
                      language={academyLang}
                      isGuest={isGuest}
                      completedLessons={completedLessons}
                      mergedProjectNotes={mergedProjectNotes}
                      onOpenChapter={handleOpenChapterFromModule}
                      onRequestSignIn={triggerSignIn}
                    />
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
                                ? 'border-white/[0.12] bg-[#071225] text-white placeholder-slate-500'
                                : 'border-[#D9E6F7] bg-[#F3F8FE] text-slate-950 placeholder-slate-400'
                            }`}
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={verifyLoading}
                          className="px-4 py-2 rounded-xl bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60"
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
                            ? 'border-emerald-500/35 bg-[#071225]'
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
                          className="px-3.5 py-2 rounded-xl bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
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
                                lmsProfile?.displayName || authProfile?.fullName || user?.displayName || 'Ram Bahadur Thapa',
                              courseTitle: 'Complete Sovereign AI Mastery (Nepal)',
                              examScore: 92,
                              totalModules: 12,
                              issuedAt: new Date().toISOString(),
                              totalXp: Math.max(totalXp, 1550),
                              isSample: true,
                              language: academyLang,
                            })
                          }
                          className="px-3.5 py-2 rounded-xl bg-[#0E63E5] hover:bg-[#0B52C0] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <Printer className="h-3.5 w-3.5" />
                          <span>{isNe ? 'नमूना A4 PDF हेर्नुहोस्' : 'Preview Sample A4 PDF'}</span>
                        </button>
                      </div>

                      <AcademyCertificateCard
                        certificateId="NAI-SAMPLE-208201"
                        recipientName={
                          lmsProfile?.displayName || authProfile?.fullName || user?.displayName || 'Ram Bahadur Thapa'
                        }
                        courseTitle="Complete Sovereign AI Mastery (Nepal)"
                        examScore={92}
                        totalModules={12}
                        issuedAt={new Date().toISOString()}
                        totalXp={Math.max(totalXp, 1550)}
                        isSample={true}
                        language={academyLang}
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span>
                          {isNe
                            ? 'अन्तिम परीक्षामा ८०%+ अंक ल्याएपछि तपाईंको नाम, QR कोड र संस्थापक प्रकाश सुवेदीको हस्ताक्षर सहित स्वचालित जारी हुन्छ।'
                            : 'Automatically minted at 80%+ pass with your name, scannable verification QR code, and platform owner Prakash Suvedi signature.'}
                        </span>
                        <span className="font-mono text-[#0E63E5] dark:text-[#60A5FA] font-semibold">
                          NAI-XXXX-XXXXXX
                        </span>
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
                          <div className="space-y-6">
                            {certificates.map((cert) => (
                              <div
                                key={cert.certificateId}
                                className={`p-4 sm:p-5 rounded-2xl border space-y-4 ${
                                  isDark ? 'border-emerald-500/35 bg-[#071225]' : 'border-[#CFE1F9] bg-[#F4F9FF]'
                                }`}
                              >
                                <AcademyCertificateCard
                                  certificateId={cert.certificateId}
                                  recipientName={cert.recipientName}
                                  courseTitle={cert.courseTitle}
                                  examScore={cert.examScore}
                                  totalModules={cert.totalModules}
                                  issuedAt={cert.issuedAt}
                                  totalXp={totalXp}
                                  verifyUrl={getVerifyUrl(cert.certificateId)}
                                  language={academyLang}
                                />

                                <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                                  <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
                                    ID: <strong>{cert.certificateId}</strong> · Score: <strong>{cert.examScore}%</strong> ·{' '}
                                    {new Date(cert.issuedAt).toLocaleDateString()}
                                  </span>
                                  <div className="flex flex-wrap items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => handleOpenCertificateShare(cert)}
                                      className={`px-3.5 py-2 rounded-xl border font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                                        isDark
                                          ? 'border-blue-400/40 bg-blue-500/15 text-blue-200 hover:bg-blue-500/25'
                                          : 'border-blue-300 bg-blue-50 text-blue-900 hover:bg-blue-100'
                                      }`}
                                    >
                                      <Share2 className="h-3.5 w-3.5" />
                                      <span>{isNe ? 'कार्ड सेयर (PNG)' : 'Share PNG / LinkedIn'}</span>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handlePrintCertificate(cert)}
                                      className="px-3.5 py-2 rounded-xl bg-[#0E63E5] hover:bg-[#0B52C0] text-white font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                                    >
                                      <Printer className="h-3.5 w-3.5" />
                                      <span>{isNe ? 'प्रिन्ट / A4 PDF' : 'Print / A4 PDF'}</span>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => void handleCopyVerifyLink(cert.certificateId)}
                                      className={`px-3 py-2 rounded-xl border font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                                        isDark
                                          ? 'border-blue-300/20 bg-[#0F2040] text-slate-200 hover:border-blue-300/40'
                                          : 'border-[#CFE1F9] bg-white text-[#0A3572] hover:bg-[#EBF4FF]'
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
                                          <span>{isNe ? 'लिङ्क कपी' : 'Copy Verify Link'}</span>
                                        </>
                                      )}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleDownloadCertificate(cert)}
                                      aria-label={isNe ? 'टेक्स्ट डाउनलोड' : 'Download receipt'}
                                      className={`px-3 py-2 rounded-xl border font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                                        isDark
                                          ? 'border-blue-300/20 bg-[#0F2040] text-slate-200 hover:border-blue-300/40'
                                          : 'border-[#CFE1F9] bg-white text-[#0A3572] hover:bg-[#EBF4FF]'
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

                    {!examStarted ? (
                      <div className="text-center py-8 space-y-4">
                        <GraduationCap className="h-12 w-12 text-[#0E63E5] dark:text-[#60A5FA] mx-auto" />
                        <h2 className="text-2xl font-extrabold font-display">
                          {certificates.length > 0
                            ? isNe
                              ? 'फेरि परीक्षा दिनुहोस् वा अर्को ट्र्याक प्रमाणित गर्नुहोस्'
                              : 'Retake Exam or Certify Another Track'
                            : isNe
                              ? 'नेपालएआई एकेडेमी अन्तिम प्रमाणीकरण परीक्षा'
                              : 'Final Sovereign AI Certification Exam'}
                        </h2>
                        <p className={`max-w-xl mx-auto text-sm ${isDark ? 'text-blue-100/80' : 'text-[#31517B]'}`}>
                          {isNe
                            ? '१२ अध्यायबाट १२ प्रश्नहरू। ८०% वा बढी अंक प्राप्त गरेमा तपाईंको नाममा आधिकारिक प्रमाणपत्र जारी हुनेछ।'
                            : '12 questions covering Foundations, Token Economics, 6 Industries, Safety Guardrails, Agents, Media & Self-Hosting. Score 80%+ to mint your certificate.'}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setExamStarted(true);
                            setExamSubmitted(false);
                            setExamAnswers({});
                          }}
                          className="px-6 py-3 rounded-xl bg-[#0E63E5] hover:bg-[#0B52C0] text-white font-semibold text-sm cursor-pointer transition-colors"
                        >
                          {certificates.length > 0
                            ? isNe ? 'पुनः परीक्षा सुरु गर्नुहोस्' : 'Retake 12-Question Exam'
                            : isNe ? 'अन्तिम परीक्षा सुरु गर्नुहोस्' : 'Start 12-Question Final Exam'}
                        </button>
                      </div>
                    ) : examStarted && !examSubmitted ? (
                      <div className="space-y-6">
                        <div className={`flex flex-wrap items-center justify-between gap-2 pb-3 border-b ${subtleDivider}`}>
                          <h2 className="text-lg font-bold font-display">
                            {isNe ? 'अन्तिम परीक्षा (१२ प्रश्न)' : 'Final Certification Assessment (12 Questions)'}
                          </h2>
                          <span className="text-xs font-mono text-[#0E63E5] dark:text-[#60A5FA] font-semibold">
                            {Object.keys(examAnswers).length}/{finalExamQuestions.length} · Pass: 80%
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          {finalExamQuestions.map((q, idx) => (
                            <div
                              key={q.id}
                              style={{ '--quiz-stagger': idx } as React.CSSProperties}
                              className={`quiz-spring-enter p-4 rounded-xl border space-y-2.5 ${subtleDivider}`}
                            >
                              <div className="text-xs sm:text-sm font-bold">
                                Q{idx + 1}.{' '}
                                <QuizVocabText
                                  text={isNe ? q.questionNe : q.questionEn}
                                  language={academyLang}
                                  theme={theme}
                                />
                              </div>
                              <div className="space-y-1.5">
                                {(isNe ? q.optionsNe : q.optionsEn).map((opt, optIdx) => (
                                  <button
                                    key={optIdx}
                                    type="button"
                                    onClick={() => setExamAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                                    className={`quiz-option-spring w-full text-left p-2.5 rounded-lg border text-xs cursor-pointer ${
                                      examAnswers[q.id] === optIdx
                                        ? 'quiz-option-selected-pop bg-[#0E63E5] border-[#0E63E5] text-white font-semibold'
                                        : isDark
                                          ? 'border-blue-300/[0.14] bg-[#0B1933] text-blue-50 hover:border-[#60A5FA]/50'
                                          : 'border-[#DCE8F8] bg-[#F6FAFF] text-[#0A254E] hover:border-[#9EC4F6]'
                                    }`}
                                  >
                                    <QuizVocabText text={opt} language={academyLang} theme={theme} />
                                  </button>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className={`pt-4 border-t ${subtleDivider} flex flex-wrap items-center justify-between gap-3`}>
                          <button
                            type="button"
                            onClick={() => {
                              setExamStarted(false);
                              setExamSubmitted(false);
                            }}
                            className="text-xs font-semibold text-slate-500 hover:text-[#0E63E5] cursor-pointer"
                          >
                            {isNe ? 'रद्द गर्नुहोस्' : 'Cancel'}
                          </button>
                          <button
                            type="button"
                            onClick={handleSubmitFinalExam}
                            disabled={syncingProgress}
                            className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white font-bold text-xs cursor-pointer"
                          >
                            {syncingProgress
                              ? isNe ? 'प्रमाणपत्र जारी हुँदैछ...' : 'Issuing Certificate...'
                              : isNe ? 'परीक्षा बुझाउनुहोस् र प्रमाणपत्र पाउनुहोस्' : 'Submit Exam & Issue Certificate'}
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

                    <div className={`p-4 rounded-xl border space-y-3 ${isDark ? 'border-white/10 bg-[#071225]' : 'border-[#D9E6F7] bg-[#F3F8FE]'}`}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs font-bold flex items-center gap-2">
                          <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                          <span>
                            {isNe
                              ? 'तपाईंका निजी नोट, क्विज र इमेल हाम्रो डाटाबेसमा सुरक्षित रूपमा लुकाएका छन्।'
                              : 'Your emails, quiz scores, and private project notes are safely isolated in our database.'}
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
                            isDark ? 'border-white/15 bg-[#0F2040] text-white' : 'border-[#D9E6F7] bg-white text-slate-950'
                          }`}
                        />
                        <input
                          type="text"
                          value={roleTrackInput}
                          onChange={(e) => setRoleTrackInput(e.target.value)}
                          placeholder={isNe ? 'तपाईंको पेशा / ट्र्याक' : 'Your Track / City'}
                          className={`rounded-lg border px-2.5 py-1.5 text-xs min-w-[220px] ${
                            isDark ? 'border-white/15 bg-[#0F2040] text-white' : 'border-[#D9E6F7] bg-white text-slate-950'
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

                    <div className={`divide-y border rounded-xl overflow-hidden ${isDark ? 'divide-white/10 border-white/10' : 'divide-[#D9E6F7] border-[#D9E6F7]'}`}>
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
          </div>
        </div>

        {/* Mobile 4-Tab Bottom Navigation Bar matching showcase */}
        <nav
          aria-label={isNe ? 'मोबाइल नेभिगेसन' : 'Mobile academy navigation'}
          className={`lg:hidden fixed inset-x-0 bottom-0 z-40 border-t backdrop-blur-md grid grid-cols-4 ${
            isDark
              ? 'bg-[#0B1933]/95 border-blue-300/[0.14]'
              : 'bg-white/95 border-[#D9E6F7] shadow-[0_-6px_20px_-10px_rgba(10,53,114,0.14)]'
          }`}
        >
          {(
            [
              { id: 'dashboard', labelEn: 'Home', labelNe: 'होम', icon: LayoutDashboard },
              { id: 'courses', labelEn: 'Courses', labelNe: 'कोर्स', icon: BookOpen },
              { id: 'tutor', labelEn: 'Tutor', labelNe: 'ट्युटर', icon: MessageSquare },
              { id: 'exam', labelEn: 'Certs', labelNe: 'प्रमाणपत्र', icon: Award },
            ] as const
          ).map((tab) => {
            const TabIcon = tab.icon;
            const active = mainView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleNavigateView(tab.id)}
                className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'text-[#0E63E5] dark:text-[#60A5FA]'
                    : isDark
                      ? 'text-blue-200/70'
                      : 'text-slate-500'
                }`}
              >
                <TabIcon className="h-4 w-4" />
                <span>{isNe ? tab.labelNe : tab.labelEn}</span>
              </button>
            );
          })}
        </nav>
      </LmsErrorBoundary>

      <ShareResultModal
        isOpen={Boolean(activeSharePayload)}
        onClose={() => setActiveSharePayload(null)}
        payload={activeSharePayload}
        theme={theme}
        language={academyLang}
      />
    </div>
  );
};
