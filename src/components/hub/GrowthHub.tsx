import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  CheckSquare,
  Code2,
  Compass,
  FolderKanban,
  Globe2,
  Lock,
  RotateCcw,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { AppPage, Language, ThemeMode } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { HorizontalScrollStrip } from '../ui/HorizontalScrollStrip';
import {
  GrowthHubTab,
  LearnerGrowthState,
  clearGrowthState,
  loadGrowthState,
  saveGrowthState,
} from '../../utils/learnerGrowthStore';
import { SkillsRoadmapTab } from './SkillsRoadmapTab';
import { CyberSafetyLabTab, PracticePlaygroundTab } from './LabsAndPracticeTabs';
import { CareerCentreTab, ProjectsPortfolioTab } from './CareerAndProjectsTabs';
import {
  CommunityResourcesTab,
  LanguageLabTab,
  ProductivityStudioTab,
} from './LanguageProductivityCommunityTabs';

export interface GrowthHubProps {
  theme: ThemeMode;
  language: Language;
  initialTab?: GrowthHubTab;
  onTabChange?: (tab: GrowthHubTab) => void;
  onNavigateHome: () => void;
  onNavigatePage: (page: AppPage) => void;
  onNavigateAcademyChapter: (chapterId: string) => void;
  onOpenAcademyProjects: () => void;
  onNavigateDailyTab: (tab: string) => void;
  onNavigatePath: (path: string) => void;
  onOpenHamroAI?: (promptText?: string) => void;
}

const TAB_ITEMS: {
  id: GrowthHubTab;
  labelEn: string;
  labelNe: string;
  icon: React.ElementType;
}[] = [
  { id: 'roadmap', labelEn: 'Skills & Roadmap', labelNe: 'सीप र रोडम्याप', icon: Compass },
  { id: 'practice', labelEn: 'Practice Playground', labelNe: 'प्र्याक्टिस ल्याब', icon: Code2 },
  { id: 'projects', labelEn: 'Projects & Portfolio', labelNe: 'प्रोजेक्ट र पोर्टफोलियो', icon: FolderKanban },
  { id: 'career', labelEn: 'Career Centre', labelNe: 'करियर सेन्टर', icon: Briefcase },
  { id: 'language', labelEn: 'Language Lab', labelNe: 'ल्याङ्ग्वेज ल्याब', icon: Globe2 },
  { id: 'productivity', labelEn: 'Productivity Studio', labelNe: 'प्रोडक्टिभिटी', icon: CheckSquare },
  { id: 'cyber', labelEn: 'Cybersecurity Lab', labelNe: 'साइबर सुरक्षा', icon: ShieldCheck },
  { id: 'community', labelEn: 'Community & Resources', labelNe: 'समुदाय र स्रोत', icon: Users },
];

export const GrowthHub: React.FC<GrowthHubProps> = ({
  theme,
  language,
  initialTab = 'roadmap',
  onTabChange,
  onNavigateHome,
  onNavigatePage,
  onNavigateAcademyChapter,
  onOpenAcademyProjects,
  onNavigateDailyTab,
  onNavigatePath,
  onOpenHamroAI,
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';
  const { user, profile } = useAuth();
  const uid = user?.uid || null;

  const [activeTab, setActiveTab] = useState<GrowthHubTab>(initialTab);
  const [growthState, setGrowthState] = useState<LearnerGrowthState>(() => loadGrowthState(uid));

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    setGrowthState(loadGrowthState(uid));
  }, [uid]);

  const handleUpdateState = (updater: (prev: LearnerGrowthState) => LearnerGrowthState) => {
    setGrowthState((prev) => {
      const next = updater(prev);
      saveGrowthState(next, uid);
      return next;
    });
  };

  const handleTabSelect = (tab: GrowthHubTab) => {
    setActiveTab(tab);
    onTabChange?.(tab);
  };

  const handleResetLocalData = () => {
    const fresh = clearGrowthState(uid);
    setGrowthState(fresh);
  };

  return (
    <section
      className={`min-h-[70vh] py-8 sm:py-12 transition-colors ${
        isDark ? 'bg-[#071225] text-slate-100' : 'bg-[#F5F9FF] text-[#0A254E]'
      }`}
      aria-label="NepalAI Personal Growth Hub"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12 space-y-6">
        {/* Clean Himalayan Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E63E5] dark:text-[#60A5FA] hover:underline cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isNe ? 'गृहपृष्ठमा फर्कनुहोस्' : 'Back to Home'}</span>
            </button>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight">
              {user
                ? isNe
                  ? `नमस्ते, ${(profile?.fullName || user.displayName || 'सिकाइकर्ता').split(' ')[0]} · व्यक्तिगत विकास हब`
                  : `Welcome, ${(profile?.fullName || user.displayName || 'Learner').split(' ')[0]} · Growth Hub`
                : isNe
                  ? 'व्यक्तिगत सिकाइ र विकास हब'
                  : 'Personal Learning & Growth Hub'}
            </h1>
            <p className={`text-sm max-w-2xl ${isDark ? 'text-blue-100/75' : 'text-[#31517B]'}`}>
              {isNe
                ? 'सीप जाँच, रोडम्याप, कोडिङ प्लेग्राउन्ड, पोर्टफोलियो, करियर, भाषा, उत्पादकता र साइबर सुरक्षा एउटै सुरक्षित मञ्चमा।'
                : 'Your connected space for skills assessment, learning roadmaps, sandbox practice, portfolio building, career prep, language lab, productivity, and cyber safety.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className={`inline-flex items-center gap-1.5 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              <Lock className="h-3.5 w-3.5 text-[#0E63E5] dark:text-[#60A5FA]" aria-hidden="true" />
              <span>{isNe ? 'निजी स्थानीय भण्डारण' : 'Saved privately on this device'}</span>
            </span>
            <button
              type="button"
              onClick={handleResetLocalData}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold cursor-pointer ${
                isDark
                  ? 'border-white/15 text-slate-300 hover:text-white hover:bg-white/5'
                  : 'border-[#CBD8EA] bg-white text-slate-600 hover:text-slate-950'
              }`}
              title={isNe ? 'स्थानीय प्रगति रिसेट गर्नुहोस्' : 'Reset local hub data'}
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>{isNe ? 'रिसेट' : 'Reset'}</span>
            </button>
          </div>
        </div>

        {/* Scrollable Underline Tab Bar using HorizontalScrollStrip */}
        <div className={`border-b ${isDark ? 'border-blue-300/15' : 'border-[#D5E2F3]'}`}>
          <HorizontalScrollStrip
            ariaLabel={isNe ? 'हब खण्डहरू' : 'Growth hub sections'}
            fadeColor={isDark ? '#071225' : '#F5F9FF'}
            tone={isDark ? 'dark' : 'light'}
            contentClassName="gap-1 sm:gap-2"
            role="tablist"
          >
            {TAB_ITEMS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleTabSelect(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-3 text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 border-b-2 -mb-px transition-colors cursor-pointer ${
                    active
                      ? isDark
                        ? 'border-[#60A5FA] text-white'
                        : 'border-[#0E63E5] text-[#0A3572]'
                      : isDark
                        ? 'border-transparent text-slate-400 hover:text-slate-200'
                        : 'border-transparent text-slate-600 hover:text-[#0A3572]'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      active ? 'text-[#0E63E5] dark:text-[#60A5FA]' : 'opacity-70'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{isNe ? tab.labelNe : tab.labelEn}</span>
                </button>
              );
            })}
          </HorizontalScrollStrip>
        </div>

        {/* Active Module Content */}
        <div className="pt-1">
          {activeTab === 'roadmap' && (
            <SkillsRoadmapTab
              theme={theme}
              language={language}
              state={growthState}
              onUpdateState={handleUpdateState}
              onNavigateAcademyChapter={onNavigateAcademyChapter}
              onNavigateHubTab={handleTabSelect}
              onNavigateDailyTab={onNavigateDailyTab}
              onNavigatePage={onNavigatePage}
              onNavigatePath={onNavigatePath}
            />
          )}

          {activeTab === 'practice' && (
            <PracticePlaygroundTab
              theme={theme}
              language={language}
              onOpenHamroAI={onOpenHamroAI}
            />
          )}

          {activeTab === 'projects' && (
            <ProjectsPortfolioTab
              theme={theme}
              language={language}
              state={growthState}
              onUpdateState={handleUpdateState}
              onOpenAcademyProjects={onOpenAcademyProjects}
            />
          )}

          {activeTab === 'career' && (
            <CareerCentreTab
              theme={theme}
              language={language}
              state={growthState}
              onUpdateState={handleUpdateState}
            />
          )}

          {activeTab === 'language' && (
            <LanguageLabTab
              theme={theme}
              language={language}
              state={growthState}
              onUpdateState={handleUpdateState}
            />
          )}

          {activeTab === 'productivity' && (
            <ProductivityStudioTab
              theme={theme}
              language={language}
              state={growthState}
              onUpdateState={handleUpdateState}
            />
          )}

          {activeTab === 'cyber' && (
            <CyberSafetyLabTab
              theme={theme}
              language={language}
              state={growthState}
              onUpdateState={handleUpdateState}
            />
          )}

          {activeTab === 'community' && (
            <CommunityResourcesTab
              theme={theme}
              language={language}
              state={growthState}
              onUpdateState={handleUpdateState}
              onNavigatePage={onNavigatePage}
              onNavigatePath={onNavigatePath}
            />
          )}
        </div>
      </div>
    </section>
  );
};
