import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  FolderKanban,
  Globe2,
  GraduationCap,
  Layers,
  ListChecks,
  Lock,
  Mail,
  Rocket,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { AppPage, Language, ThemeMode } from '../../types';
import { useAuth } from '../../context/AuthContext';
import {
  GrowthHubTab,
  LEARNER_GOALS,
  getGuestCompletedChapters,
  loadGrowthState,
  saveGrowthState,
} from '../../utils/learnerGrowthStore';
import {
  BLUEPRINT_LEVELS,
  TOTAL_BLUEPRINT_CHAPTERS,
} from '../../data/academyBlueprintCurriculum';
import { ACADEMY_COURSES } from '../../services/academyFirestoreService';
import { NEPAL_AI_TOOLS } from '../../data/nepalTools';
import { apiFetch } from '../../utils/apiClient';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import academyRoadmapImg from '../../assets/images/academy_hero_banner_1796188242352.jpg';

export interface HomeJourneyHubProps {
  theme: ThemeMode;
  language: Language;
  onSelectPage: (page: AppPage) => void;
  onOpenHubTab: (tab: GrowthHubTab) => void;
  onOpenHamroAI?: () => void;
  onOpenAuth?: (mode?: 'signin' | 'signup') => void;
}

export const HomeJourneyHub: React.FC<HomeJourneyHubProps> = ({
  theme,
  language,
  onSelectPage,
  onOpenHubTab,
  onOpenHamroAI,
  onOpenAuth,
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';
  const { user, profile } = useAuth();
  const uid = user?.uid || null;

  const [growthState, setGrowthState] = useState(() => loadGrowthState(uid));
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribeMsg, setSubscribeMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Refresh local growth snapshot when signed-in user identity switches
  React.useEffect(() => {
    setGrowthState(loadGrowthState(uid));
  }, [uid]);

  const completedChapters = useMemo(() => getGuestCompletedChapters(), [uid]);
  const primaryCourse = ACADEMY_COURSES[1] || ACADEMY_COURSES[0]; // Stage 1 AI Foundations
  const totalInteractiveLessons = ACADEMY_COURSES[0]?.chapterIds.length || 12;
  const completedCount = completedChapters.length;
  const progressPct = Math.min(
    100,
    Math.round((completedCount / Math.max(1, totalInteractiveLessons)) * 100)
  );

  const activeGoal = useMemo(
    () => LEARNER_GOALS.find((g) => g.id === growthState.goalId) || LEARNER_GOALS[0],
    [growthState.goalId]
  );

  const nextMilestone = useMemo(
    () => growthState.roadmapSteps.find((s) => !s.completed) || growthState.roadmapSteps[0],
    [growthState.roadmapSteps]
  );

  // Pick a real non-dismissed course recommendation from ACADEMY_COURSES
  const recommendedCourse = useMemo(() => {
    const candidates = ACADEMY_COURSES.filter(
      (c) => !growthState.dismissedRecommendations.includes(c.id)
    );
    return candidates[1] || candidates[0] || ACADEMY_COURSES[0];
  }, [growthState.dismissedRecommendations]);

  const handleDismissRecommendation = (courseId: string) => {
    const next = {
      ...growthState,
      dismissedRecommendations: [...growthState.dismissedRecommendations, courseId],
    };
    setGrowthState(next);
    saveGrowthState(next, uid);
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setSubscribeMsg({
        type: 'err',
        text: isNe ? 'कृपया मान्य इमेल ठेगाना लेख्नुहोस्।' : 'Please enter a valid email address.',
      });
      return;
    }

    setSubmitting(true);
    setSubscribeMsg(null);
    try {
      const resp = await apiFetch('/api/alerts/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: cleaned,
          categories: ['technology-ai', 'business-finance'],
          cadence: 'daily',
          preferredLanguage: language,
          countryFilter: 'NP',
          deliveryChannel: 'email',
        }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        setSubscribeMsg({
          type: 'err',
          text:
            data?.error ||
            (isNe ? 'अहिले दर्ता हुन सकेन। पछि फेरि प्रयास गर्नुहोस्।' : 'Could not subscribe right now. Please try again.'),
        });
      } else {
        setEmail('');
        setSubscribeMsg({
          type: 'ok',
          text: isNe
            ? 'धन्यवाद! नयाँ पाठ र अवसरका अपडेट सुरक्षित गरियो।'
            : 'Subscribed! You will receive new learning & tool updates.',
        });
      }
    } catch {
      setSubscribeMsg({
        type: 'err',
        text: isNe ? 'नेटवर्क त्रुटि भयो। फेरि प्रयास गर्नुहोस्।' : 'Network error. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const quickActions: {
    id: string;
    labelEn: string;
    labelNe: string;
    subEn: string;
    subNe: string;
    icon: React.ElementType;
    onClick: () => void;
  }[] = [
    {
      id: 'learn',
      labelEn: 'Learn',
      labelNe: 'सिक्नुहोस्',
      subEn: 'Courses & Lessons',
      subNe: 'कोर्स र पाठहरू',
      icon: GraduationCap,
      onClick: () => onSelectPage('learn'),
    },
    {
      id: 'practise',
      labelEn: 'Practise',
      labelNe: 'अभ्यास',
      subEn: 'Labs & Playground',
      subNe: 'ल्याब र प्र्याक्टिस',
      icon: Code2,
      onClick: () => onOpenHubTab('practice'),
    },
    {
      id: 'tools',
      labelEn: 'Use Tools',
      labelNe: 'उपकरण',
      subEn: 'Free AI & Utility Tools',
      subNe: 'निःशुल्क दैनिक सेवा',
      icon: Wrench,
      onClick: () => onSelectPage('daily'),
    },
    {
      id: 'build',
      labelEn: 'Build',
      labelNe: 'निर्माण',
      subEn: 'Projects & Portfolio',
      subNe: 'प्रोजेक्ट र पोर्टफोलियो',
      icon: Rocket,
      onClick: () => onOpenHubTab('projects'),
    },
    {
      id: 'careers',
      labelEn: 'Find Careers',
      labelNe: 'करियर',
      subEn: 'CV & Role Guidance',
      subNe: 'सीभी र करियर मार्गदर्शन',
      icon: Briefcase,
      onClick: () => onOpenHubTab('career'),
    },
    {
      id: 'community',
      labelEn: 'Join Community',
      labelNe: 'समुदाय',
      subEn: 'Learn Together',
      subNe: 'स्रोत र प्रश्नोत्तर',
      icon: Users,
      onClick: () => onOpenHubTab('community'),
    },
  ];

  const exploreTiles: {
    id: string;
    titleEn: string;
    titleNe: string;
    subEn: string;
    subNe: string;
    icon: React.ElementType;
    toneClass: string;
    iconColor: string;
    onClick: () => void;
  }[] = [
    {
      id: 'assistant',
      titleEn: 'NepalAI Assistant',
      titleNe: 'नेपालएआई सहायक',
      subEn: 'Your AI Helper',
      subNe: 'द्विभाषिक एआई साथी',
      icon: Bot,
      toneClass: isDark
        ? 'bg-[#102A54]/70 border-sky-400/20 hover:border-sky-400/45'
        : 'bg-[#EAF3FF] border-[#CFE3FD] hover:border-[#0E63E5]/45',
      iconColor: 'text-[#0E63E5] dark:text-[#60A5FA]',
      onClick: () => (onOpenHamroAI ? onOpenHamroAI() : onSelectPage('free')),
    },
    {
      id: 'assessment',
      titleEn: 'Skills Assessment',
      titleNe: 'सीप मूल्याङ्कन',
      subEn: 'Know Your Strength',
      subNe: 'आफ्नो स्तर जान्नुहोस्',
      icon: TrendingUp,
      toneClass: isDark
        ? 'bg-[#0C2F33]/70 border-teal-400/20 hover:border-teal-400/45'
        : 'bg-[#E6F8F5] border-[#BFECE4] hover:border-teal-500/45',
      iconColor: 'text-teal-700 dark:text-teal-300',
      onClick: () => onOpenHubTab('roadmap'),
    },
    {
      id: 'practice',
      titleEn: 'Practice Playground',
      titleNe: 'प्र्याक्टिस प्लेग्राउन्ड',
      subEn: 'Code & Experiment',
      subNe: 'कोड र प्रम्प्ट अभ्यास',
      icon: Code2,
      toneClass: isDark
        ? 'bg-[#201E4A]/70 border-indigo-400/20 hover:border-indigo-400/45'
        : 'bg-[#EFEAFE] border-[#D7CEF9] hover:border-indigo-500/45',
      iconColor: 'text-indigo-700 dark:text-indigo-300',
      onClick: () => onOpenHubTab('practice'),
    },
    {
      id: 'career',
      titleEn: 'Career Centre',
      titleNe: 'करियर सेन्टर',
      subEn: 'Jobs & Guidance',
      subNe: 'सीभी र अन्तर्वार्ता',
      icon: Briefcase,
      toneClass: isDark
        ? 'bg-[#362413]/70 border-amber-400/20 hover:border-amber-400/45'
        : 'bg-[#FFF3E3] border-[#F6DEC0] hover:border-amber-500/45',
      iconColor: 'text-amber-700 dark:text-amber-300',
      onClick: () => onOpenHubTab('career'),
    },
    {
      id: 'productivity',
      titleEn: 'Productivity Studio',
      titleNe: 'प्रोडक्टिभिटी स्टुडियो',
      subEn: 'Plan & Organise',
      subNe: 'योजना र निजी नोट्स',
      icon: ListChecks,
      toneClass: isDark
        ? 'bg-[#103026]/70 border-emerald-400/20 hover:border-emerald-400/45'
        : 'bg-[#E9F9F0] border-[#C3EBD4] hover:border-emerald-500/45',
      iconColor: 'text-emerald-700 dark:text-emerald-300',
      onClick: () => onOpenHubTab('productivity'),
    },
    {
      id: 'language',
      titleEn: 'Language Lab',
      titleNe: 'ल्याङ्ग्वेज ल्याब',
      subEn: 'Learn Languages',
      subNe: 'अंग्रेजी र नेपाली अभ्यास',
      icon: Globe2,
      toneClass: isDark
        ? 'bg-[#13264D]/70 border-blue-400/20 hover:border-blue-400/45'
        : 'bg-[#EDF3FF] border-[#CEDCFA] hover:border-blue-500/45',
      iconColor: 'text-blue-700 dark:text-blue-300',
      onClick: () => onOpenHubTab('language'),
    },
    {
      id: 'cyber',
      titleEn: 'Cybersecurity Lab',
      titleNe: 'साइबर सुरक्षा ल्याब',
      subEn: 'Stay Safe Online',
      subNe: 'अनलाइन सुरक्षा अभ्यास',
      icon: ShieldCheck,
      toneClass: isDark
        ? 'bg-[#2C1A42]/70 border-violet-400/20 hover:border-violet-400/45'
        : 'bg-[#F3EBFE] border-[#E0CEFB] hover:border-violet-500/45',
      iconColor: 'text-violet-700 dark:text-violet-300',
      onClick: () => onOpenHubTab('cyber'),
    },
  ];

  const liveMetrics = [
    {
      icon: Layers,
      numericValue: TOTAL_BLUEPRINT_CHAPTERS,
      suffix: '',
      labelEn: 'Academy Chapters',
      labelNe: 'एकेडेमी अध्याय',
      color: 'text-[#0E63E5] dark:text-[#60A5FA]',
      iconBg: isDark ? 'bg-[#0E63E5]/20 group-hover:bg-[#0E63E5]/30' : 'bg-[#EBF4FF] group-hover:bg-[#DCEBFF]',
      hoverGlow: isDark
        ? 'hover:border-[#60A5FA]/60 hover:shadow-[0_0_28px_-6px_rgba(96,165,250,0.5)]'
        : 'hover:border-[#0E63E5]/55 hover:shadow-[0_12px_30px_-10px_rgba(14,99,229,0.36)]',
      glowTint: 'from-[#0E63E5]/15 via-sky-400/10 to-transparent',
      onClick: () => onSelectPage('learn'),
    },
    {
      icon: GraduationCap,
      numericValue: BLUEPRINT_LEVELS.length,
      suffix: '',
      labelEn: 'Learning Levels',
      labelNe: 'सिकाइ तहहरू',
      color: 'text-amber-600 dark:text-amber-400',
      iconBg: isDark ? 'bg-amber-500/20 group-hover:bg-amber-500/30' : 'bg-amber-50 group-hover:bg-amber-100',
      hoverGlow: isDark
        ? 'hover:border-amber-400/60 hover:shadow-[0_0_28px_-6px_rgba(251,191,36,0.45)]'
        : 'hover:border-amber-500/55 hover:shadow-[0_12px_30px_-10px_rgba(245,158,11,0.34)]',
      glowTint: 'from-amber-500/15 via-yellow-300/10 to-transparent',
      onClick: () => onSelectPage('learn'),
    },
    {
      icon: Wrench,
      numericValue: 15,
      suffix: '',
      labelEn: 'Daily Utilities',
      labelNe: 'दैनिक सेवाहरू',
      color: 'text-sky-600 dark:text-sky-400',
      iconBg: isDark ? 'bg-sky-500/20 group-hover:bg-sky-500/30' : 'bg-sky-50 group-hover:bg-sky-100',
      hoverGlow: isDark
        ? 'hover:border-sky-400/60 hover:shadow-[0_0_28px_-6px_rgba(56,189,248,0.48)]'
        : 'hover:border-sky-500/55 hover:shadow-[0_12px_30px_-10px_rgba(14,165,233,0.34)]',
      glowTint: 'from-sky-500/15 via-cyan-300/10 to-transparent',
      onClick: () => onSelectPage('daily'),
    },
    {
      icon: FolderKanban,
      numericValue: NEPAL_AI_TOOLS.length,
      suffix: '+',
      labelEn: 'AI Tools Listed',
      labelNe: 'सूचीकृत AI उपकरण',
      color: 'text-indigo-600 dark:text-indigo-400',
      iconBg: isDark ? 'bg-indigo-500/20 group-hover:bg-indigo-500/30' : 'bg-indigo-50 group-hover:bg-indigo-100',
      hoverGlow: isDark
        ? 'hover:border-indigo-400/60 hover:shadow-[0_0_28px_-6px_rgba(129,140,248,0.48)]'
        : 'hover:border-indigo-500/55 hover:shadow-[0_12px_30px_-10px_rgba(99,102,241,0.34)]',
      glowTint: 'from-indigo-500/15 via-violet-300/10 to-transparent',
      onClick: () => onSelectPage('directory'),
    },
  ];

  const firstName = (profile?.fullName || user?.displayName || '').trim().split(/\s+/)[0];

  return (
    <section
      className={`py-8 sm:py-10 lg:py-12 transition-colors ${
        isDark ? 'bg-[#071225]' : 'bg-[#F3F8FE]'
      }`}
      aria-label={isNe ? 'व्यक्तिगत सिकाइ हब' : 'Personal Learning & Platform Hub'}
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12 space-y-6 sm:space-y-8">
        {/* 1. Six Quick Action Tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-3.5">
          {quickActions.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className={`group flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all cursor-pointer min-h-[70px] ${
                  isDark
                    ? 'bg-[#0F2040] border-blue-300/[0.14] hover:border-[#60A5FA]/50 text-slate-100'
                    : 'bg-white border-[#D6E4F7] hover:border-[#0E63E5]/45 text-[#0A254E] shadow-[0_6px_18px_-12px_rgba(10,53,114,0.18)] hover:shadow-[0_10px_24px_-12px_rgba(14,99,229,0.22)]'
                }`}
              >
                <span
                  className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105 ${
                    isDark ? 'bg-[#0E63E5]/20 text-[#60A5FA]' : 'bg-[#EBF4FF] text-[#0E63E5]'
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={2.1} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[13.5px] font-bold leading-snug font-display truncate">
                    {isNe ? item.labelNe : item.labelEn}
                  </span>
                  <span
                    className={`block text-[11px] leading-tight truncate mt-0.5 ${
                      isDark ? 'text-blue-200/70' : 'text-[#4B6A94]'
                    }`}
                  >
                    {isNe ? item.subNe : item.subEn}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* 2. Three-Card Journey Row (Public Visitor + Signed-In Learner Aware) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          {/* Card 1: Continue / Start Your Journey */}
          <div
            className={`lg:col-span-4 rounded-2xl border p-5 flex flex-col justify-between gap-4 ${
              isDark
                ? 'bg-[#0F2040] border-blue-300/[0.14]'
                : 'bg-white border-[#D6E4F7] shadow-[0_8px_24px_-14px_rgba(10,53,114,0.14)]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[15.5px] font-bold font-display text-[#0A3572] dark:text-white">
                {user
                  ? isNe
                    ? `नमस्ते ${firstName || 'साथी'}, जारी राख्नुहोस्`
                    : `${firstName ? `Welcome back, ${firstName}` : 'Continue Your Journey'}`
                  : completedCount > 0
                    ? isNe
                      ? 'आफ्नो सिकाइ जारी राख्नुहोस्'
                      : 'Continue Your Journey'
                    : isNe
                      ? 'आफ्नो सिकाइ सुरु गर्नुहोस्'
                      : 'Start Your Journey'}
              </h2>
              <button
                type="button"
                onClick={() => onOpenHubTab('roadmap')}
                className="text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isNe ? 'मेरो हब →' : 'View Dashboard →'}
              </button>
            </div>

            <div
              className={`rounded-xl border p-4 flex items-start gap-3.5 ${
                isDark ? 'bg-[#091833] border-blue-300/[0.1]' : 'bg-[#F4F9FF] border-[#DCE9FB]'
              }`}
            >
              <div className="h-11 w-11 rounded-xl bg-[#0E63E5] text-white flex items-center justify-center shrink-0">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="text-[13.5px] font-bold text-[#0A254E] dark:text-white leading-snug">
                  {isNe ? primaryCourse.titleNe : primaryCourse.titleEn}
                </div>
                <div className="flex items-center justify-between text-[11.5px] text-[#4B6A94] dark:text-blue-200/75">
                  <span className="font-numeric">
                    {completedCount > 0
                      ? isNe
                        ? `${completedCount}/${totalInteractiveLessons} पूरा (${progressPct}%)`
                        : `${completedCount}/${totalInteractiveLessons} complete (${progressPct}%)`
                      : isNe
                        ? `${totalInteractiveLessons} निःशुल्क अध्याय`
                        : `${totalInteractiveLessons} free interactive lessons`}
                  </span>
                  <span className="font-numeric font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
                    {progressPct}%
                  </span>
                </div>
                <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-[#DCE9FB]'}`}>
                  <div
                    className="h-full rounded-full bg-[#0E63E5] transition-all duration-300"
                    style={{ width: `${Math.max(completedCount > 0 ? progressPct : 6, 6)}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => onSelectPage('learn')}
                className="w-full h-10 rounded-xl bg-[#0E63E5] hover:bg-[#0B54C4] text-white text-xs sm:text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>
                  {completedCount > 0
                    ? isNe
                      ? 'सिकाइ जारी राख्नुहोस्'
                      : 'Continue Learning'
                    : isNe
                      ? 'निःशुल्क पाठ १ सुरु गर्नुहोस्'
                      : 'Start Free Lesson 01'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              {!user && onOpenAuth && (
                <button
                  type="button"
                  onClick={() => onOpenAuth('signin')}
                  className="w-full text-[11.5px] font-medium text-[#4B6A94] dark:text-blue-200/75 hover:text-[#0E63E5] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
                >
                  {isNe
                    ? 'प्रगति खातामा सुरक्षित गर्न लग-इन गर्नुहोस्'
                    : 'Sign in to sync your progress across devices'}
                </button>
              )}
            </div>
          </div>

          {/* Card 2: Personal Learning Roadmap (Visual Himalayan Card) */}
          <div
            className={`lg:col-span-4 rounded-2xl border overflow-hidden relative flex flex-col justify-between min-h-[218px] ${
              isDark
                ? 'border-blue-300/[0.16] bg-[#0B224A]'
                : 'border-[#CFE1F9] bg-[#E8F2FF] shadow-[0_8px_24px_-14px_rgba(10,53,114,0.14)]'
            }`}
          >
            <img
              src={academyRoadmapImg}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-right opacity-85"
              loading="lazy"
            />
            <div
              className={`absolute inset-0 ${
                isDark
                  ? 'bg-gradient-to-r from-[#071630]/95 via-[#0B224A]/85 to-[#0B224A]/35'
                  : 'bg-gradient-to-r from-white/95 via-[#F0F7FF]/88 to-transparent'
              }`}
              aria-hidden="true"
            />

            <div className="relative z-10 p-5 flex flex-col justify-between h-full gap-4">
              <div className="space-y-1.5 max-w-[290px]">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0E63E5] dark:text-[#7BB7F0]">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isNe ? activeGoal.labelNe : activeGoal.labelEn}</span>
                </div>
                <h2 className="text-[17px] font-extrabold font-display leading-snug text-[#0A3572] dark:text-white">
                  {isNe ? 'तपाईंको व्यक्तिगत सिकाइ रोडम्याप' : 'Your Personal Learning Roadmap'}
                </h2>
                <p className="text-xs leading-relaxed text-[#2D4F7C] dark:text-blue-100/85">
                  {nextMilestone
                    ? isNe
                      ? `अर्को चरण: ${nextMilestone.titleNe}`
                      : `Next step: ${nextMilestone.titleEn}`
                    : isNe
                      ? 'आफ्नो लक्ष्य र सीप अनुसारको चरणबद्ध योजना।'
                      : 'A step-by-step plan based on your goals and skills.'}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenHubTab('roadmap')}
                  className="h-9.5 px-4 rounded-xl bg-[#0E63E5] hover:bg-[#0B54C4] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                >
                  <span>{isNe ? 'रोडम्याप हेर्नुहोस्' : 'View Roadmap'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Card 3: Recommended for You (Real Course Data + Dismiss Feedback) */}
          <div
            className={`lg:col-span-4 rounded-2xl border p-5 flex flex-col justify-between gap-4 ${
              isDark
                ? 'bg-[#0F2040] border-blue-300/[0.14]'
                : 'bg-white border-[#D6E4F7] shadow-[0_8px_24px_-14px_rgba(10,53,114,0.14)]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[15.5px] font-bold font-display text-[#0A3572] dark:text-white">
                {isNe ? 'तपाईंका लागि सिफारिस' : 'Recommended for You'}
              </h2>
              <button
                type="button"
                onClick={() => onSelectPage('learn')}
                className="text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isNe ? 'सबै हेर्नुहोस् →' : 'View All →'}
              </button>
            </div>

            <div
              className={`relative rounded-xl border p-4 flex items-start gap-3.5 ${
                isDark ? 'bg-[#091833] border-blue-300/[0.1]' : 'bg-[#F4F9FF] border-[#DCE9FB]'
              }`}
            >
              <button
                type="button"
                onClick={() => handleDismissRecommendation(recommendedCourse.id)}
                title={isNe ? 'अर्को सिफारिस देखाउनुहोस्' : 'Not interested — show another'}
                aria-label={isNe ? 'अर्को सिफारिस देखाउनुहोस्' : 'Dismiss recommendation'}
                className="absolute top-2 right-2 h-6 w-6 rounded-md inline-flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <div className="h-11 w-11 rounded-xl bg-[#0A3572] dark:bg-[#1D75F5]/25 text-white dark:text-[#60A5FA] flex items-center justify-center shrink-0">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1 pr-5 space-y-1">
                <div className="text-[11px] font-semibold text-[#0E63E5] dark:text-[#60A5FA]">
                  {recommendedCourse.code} · {isNe ? recommendedCourse.badgeNe : recommendedCourse.badgeEn}
                </div>
                <div className="text-[13.5px] font-bold text-[#0A254E] dark:text-white leading-snug line-clamp-2">
                  {isNe ? recommendedCourse.titleNe : recommendedCourse.titleEn}
                </div>
                <div className="text-[11.5px] text-[#4B6A94] dark:text-blue-200/75 font-numeric">
                  {isNe
                    ? `अनुमानित ${recommendedCourse.estimatedHours} घण्टा · निःशुल्क`
                    : `Approx. ${recommendedCourse.estimatedHours} hrs · Free`}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-[11.5px] text-[#4B6A94] dark:text-blue-200/75 truncate">
                {isNe
                  ? `${recommendedCourse.chapterIds.length} पाठहरू समावेश`
                  : `Includes ${recommendedCourse.chapterIds.length} guided modules`}
              </span>
              <button
                type="button"
                onClick={() => onSelectPage('learn')}
                className="h-9.5 px-4 rounded-xl bg-[#0E63E5] hover:bg-[#0B54C4] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                {isNe ? 'कोर्स सुरु' : 'Start Course'}
              </button>
            </div>
          </div>
        </div>

        {/* 3. Explore NepalAI (7 Pastel Tiles + Featured AI & Cybersecurity Spotlight) */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
          <div className="xl:col-span-8 flex flex-col gap-3">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold font-display text-[#0A3572] dark:text-white">
                {isNe ? 'नेपालएआई अन्वेषण गर्नुहोस्' : 'Explore NepalAI'}
              </h2>
              <p className="text-xs sm:text-[13px] text-[#4B6A94] dark:text-blue-200/75 mt-0.5">
                {isNe
                  ? 'सिक्न, अभ्यास गर्न र करियर निर्माण गर्न आवश्यक सबै सेवा एउटै मञ्चमा'
                  : 'Everything you need to learn, practise and grow'}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 flex-1">
              {exploreTiles.map((tile) => {
                const Icon = tile.icon;
                return (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={tile.onClick}
                    className={`group rounded-2xl border p-3 flex flex-col items-center justify-center text-center gap-1.5 transition-all cursor-pointer min-h-[118px] ${tile.toneClass}`}
                  >
                    <span
                      className={`h-9 w-9 rounded-xl flex items-center justify-center transition-transform duration-150 group-hover:scale-110 ${tile.iconColor}`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={2.1} aria-hidden="true" />
                    </span>
                    <span className="text-[12px] font-bold font-display leading-tight text-[#0A254E] dark:text-white">
                      {isNe ? tile.titleNe : tile.titleEn}
                    </span>
                    <span className="text-[10.5px] leading-tight text-[#4B6A94] dark:text-blue-100/75">
                      {isNe ? tile.subNe : tile.subEn}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Spotlight Banner: AI & Cybersecurity Foundations (defensive learning only) */}
          <div className="xl:col-span-4 rounded-2xl overflow-hidden relative bg-gradient-to-br from-[#071A3E] via-[#0B3373] to-[#0E63E5] text-white p-5 sm:p-6 flex flex-col justify-between gap-4 border border-blue-400/25 shadow-[0_14px_34px_-16px_rgba(7,26,62,0.5)]">
            <div className="pointer-events-none absolute -right-6 -bottom-6 opacity-20" aria-hidden="true">
              <Lock className="h-36 w-36 text-sky-200" strokeWidth={1.25} />
            </div>

            <div className="relative z-10 space-y-2 max-w-[290px]">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#FACC15]">
                {isNe ? 'निःशुल्क सुरक्षा ट्र्याक' : 'Free Defensive Track'}
              </div>
              <h3 className="text-xl font-extrabold font-display leading-snug text-white">
                {isNe ? 'AI र साइबर सुरक्षा आधारभूत' : 'AI & Cybersecurity Foundations'}
              </h3>
              <p className="text-xs leading-relaxed text-blue-100/90">
                {isNe
                  ? 'फिसिङ पहिचान, पासवर्ड सुरक्षा र सुरक्षित डिजिटल अभ्यास नेपाली सन्दर्भमा सिक्नुहोस्।'
                  : 'Practise phishing detection, digital hygiene, and safe AI habits in an isolated training lab.'}
              </p>
            </div>

            <div className="relative z-10">
              <button
                type="button"
                onClick={() => onOpenHubTab('cyber')}
                className="h-9.5 px-4 rounded-xl bg-[#FACC15] hover:bg-[#EAB308] text-[#071A3E] text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>{isNe ? 'ल्याब सुरु गर्नुहोस्' : 'Start Free Track'}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* 4. Honest Live Platform Metrics + Working Stay Updated Subscribe Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          <div className="lg:col-span-7 flex flex-col gap-2">
            <div className="flex items-center justify-between px-1">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#0E63E5] dark:text-[#60A5FA]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>{isNe ? 'लाइभ नेपाल पल्स · प्लेटफर्म तथ्याङ्क' : 'Live Nepal Pulse · Platform Overview'}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 flex-1">
              {liveMetrics.map((m) => {
                const Icon = m.icon;
                return (
                  <button
                    key={m.labelEn}
                    type="button"
                    onClick={m.onClick}
                    className={`group relative overflow-hidden rounded-2xl border px-4 py-3.5 text-left flex items-center gap-3 min-w-0 cursor-pointer transition-all duration-300 hover:-translate-y-0.5 ${
                      isDark
                        ? 'bg-[#0F2040] border-blue-300/[0.14]'
                        : 'bg-white border-[#D6E4F7] shadow-[0_6px_18px_-12px_rgba(10,53,114,0.14)]'
                    } ${m.hoverGlow}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br ${m.glowTint}`}
                    />
                    <span
                      className={`relative h-10 w-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 ${m.iconBg}`}
                    >
                      <Icon className={`h-5 w-5 ${m.color}`} strokeWidth={2.1} aria-hidden="true" />
                    </span>
                    <div className="relative min-w-0">
                      <div className="text-xl sm:text-2xl font-extrabold font-numeric leading-none text-[#0A3572] dark:text-white transition-transform duration-300 group-hover:scale-[1.03] origin-left">
                        <AnimatedCounter
                          value={m.numericValue}
                          suffix={m.suffix}
                          durationMs={1050}
                        />
                      </div>
                      <div className="text-[11px] font-medium text-[#4B6A94] dark:text-blue-200/75 truncate mt-1">
                        {isNe ? m.labelNe : m.labelEn}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <form
            onSubmit={handleSubscribe}
            className={`lg:col-span-5 rounded-2xl border px-5 py-4 flex flex-col justify-center gap-2.5 ${
              isDark
                ? 'bg-[#0F2040] border-blue-300/[0.14]'
                : 'bg-white border-[#D6E4F7] shadow-[0_6px_18px_-12px_rgba(10,53,114,0.14)]'
            }`}
            noValidate
          >
            <div className="flex items-center gap-2">
              <span
                className={`h-7 w-7 rounded-lg flex items-center justify-center shrink-0 ${
                  isDark ? 'bg-[#0E63E5]/20 text-[#60A5FA]' : 'bg-[#EBF4FF] text-[#0E63E5]'
                }`}
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="text-[13px] font-bold font-display text-[#0A3572] dark:text-white leading-tight">
                  {isNe ? 'नयाँ अपडेट पाउनुहोस्' : 'Stay Updated'}
                </div>
                <div className="text-[11px] text-[#4B6A94] dark:text-blue-200/75 truncate">
                  {isNe
                    ? 'नयाँ पाठ, उपकरण र अवसरहरूको जानकारी।'
                    : 'Get latest courses, tools and opportunities.'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isNe ? 'तपाईंको इमेल ठेगाना' : 'Your email address'}
                aria-label={isNe ? 'इमेल ठेगाना' : 'Email address'}
                className={`flex-1 min-w-0 h-9.5 px-3 rounded-xl border text-xs outline-none transition-colors ${
                  isDark
                    ? 'bg-[#071225] border-blue-300/20 text-white placeholder:text-blue-200/45 focus:border-[#60A5FA]'
                    : 'bg-[#F6FAFF] border-[#CFE1F9] text-[#0A254E] placeholder:text-[#6B86AA] focus:border-[#0E63E5]'
                }`}
              />
              <button
                type="submit"
                disabled={submitting}
                className="h-9.5 px-4 rounded-xl bg-[#0E63E5] hover:bg-[#0B54C4] disabled:opacity-60 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                {submitting
                  ? isNe
                    ? 'पठाउँदै...'
                    : 'Saving...'
                  : isNe
                    ? 'सदस्य बन्नुहोस्'
                    : 'Subscribe'}
              </button>
            </div>

            {subscribeMsg && (
              <div
                className={`text-[11.5px] font-medium flex items-center gap-1.5 ${
                  subscribeMsg.type === 'ok'
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : 'text-rose-600 dark:text-rose-400'
                }`}
                role="status"
              >
                {subscribeMsg.type === 'ok' && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
                <span>{subscribeMsg.text}</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
