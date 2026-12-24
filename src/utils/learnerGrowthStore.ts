/**
 * Private per-user / guest local persistence store for NepalAI Growth Hub:
 * Goals, Skills Self-Check, Personal Roadmap, Digital Portfolio, Study Tasks,
 * Notes, Flashcard Mastery, and Cybersecurity Checklist.
 *
 * Strictly zero authentication changes and zero server schema changes.
 * All data is stored privately on the learner's device unless they choose
 * to export it.
 */

export type GrowthHubTab =
  | 'roadmap'
  | 'practice'
  | 'projects'
  | 'career'
  | 'language'
  | 'productivity'
  | 'cyber'
  | 'community';

export type LearnerGoalId =
  | 'ai-literacy'
  | 'cybersecurity'
  | 'coding'
  | 'career-ready'
  | 'small-business'
  | 'english-comm'
  | 'data-productivity';

export interface RoadmapStep {
  id: string;
  titleEn: string;
  titleNe: string;
  reasonEn: string;
  reasonNe: string;
  effort: string;
  targetType: 'academy' | 'hub' | 'daily' | 'guides' | 'free';
  targetId: string; // chapterId, GrowthHubTab, daily tool tab, guide slug
  completed: boolean;
}

export interface PortfolioProject {
  id: string;
  title: string;
  summary: string;
  skills: string[];
  linkUrl: string;
  visibility: 'private' | 'ready-to-share';
  updatedAt: string;
}

export interface StudyTask {
  id: string;
  text: string;
  priority: 'high' | 'medium' | 'low';
  day: string;
  done: boolean;
}

export interface CvDraft {
  fullName: string;
  roleTitle: string;
  location: string;
  email: string;
  phone: string;
  summary: string;
  skills: string;
  experience: string;
  education: string;
  coverLetterNote: string;
}

export interface CommunityQuestionDraft {
  id: string;
  topic: string;
  question: string;
  createdAt: string;
  status: 'Saved locally · pending moderation';
}

export interface LearnerGrowthState {
  goalId: LearnerGoalId;
  assessmentScore: number | null; // 0..5
  assessmentCompletedAt: string | null;
  roadmapSteps: RoadmapStep[];
  portfolio: PortfolioProject[];
  tasks: StudyTask[];
  notes: string;
  masteredFlashcards: string[];
  completedSafetyChecks: string[];
  careerSkillChecks: string[];
  cvDraft: CvDraft;
  savedQuestions: CommunityQuestionDraft[];
  dismissedRecommendations: string[];
  updatedAt: string;
}

export interface GoalDefinition {
  id: LearnerGoalId;
  labelEn: string;
  labelNe: string;
  descEn: string;
  descNe: string;
  defaultSteps: Omit<RoadmapStep, 'completed'>[];
}

export const LEARNER_GOALS: GoalDefinition[] = [
  {
    id: 'ai-literacy',
    labelEn: 'Start with AI Literacy',
    labelNe: 'एआई साक्षरताबाट सुरु गर्नुहोस्',
    descEn: 'Understand LLMs, prompting, privacy & everyday AI tools safely.',
    descNe: 'LLM, प्रम्प्ट, गोपनीयता र दैनिक एआई उपकरण सुरक्षित रूपमा बुझ्नुहोस्।',
    defaultSteps: [
      {
        id: 'step-ai-1',
        titleEn: 'Complete Lesson 01: What is AI & How It Thinks',
        titleNe: 'पाठ ०१ पूरा गर्नुहोस्: AI के हो र कसरी काम गर्छ',
        reasonEn: 'Builds plain-language confidence before using advanced tools.',
        reasonNe: 'उन्नत उपकरण चलाउनुअघि सरल आधारभूत बुझाइ तयार गर्छ।',
        effort: '20 min',
        targetType: 'academy',
        targetId: 'ch-01-what-is-ai-history',
      },
      {
        id: 'step-ai-2',
        titleEn: 'Learn Tokens & Devanagari Cost Math',
        titleNe: 'टोकन र देवनागरी खर्च गणित सिक्नुहोस्',
        reasonEn: 'Prevents surprise token bills and explains Nepali phrasing efficiency.',
        reasonNe: 'अनावश्यक खर्च जोगाउँछ र नेपाली प्रम्प्ट दक्षता सिकाउँछ।',
        effort: '25 min',
        targetType: 'academy',
        targetId: 'ch-02-llm-tokens-context',
      },
      {
        id: 'step-ai-3',
        titleEn: 'Practise a 5-Part Prompt in the Playground',
        titleNe: 'प्र्याक्टिस प्लेग्राउन्डमा ५-चरणीय प्रम्प्ट अभ्यास गर्नुहोस्',
        reasonEn: 'Turns theory into reusable workplace prompts you can copy.',
        reasonNe: 'सिद्धान्तलाई दैनिक काममा उपयोगी प्रम्प्टमा बदल्छ।',
        effort: '20 min',
        targetType: 'hub',
        targetId: 'practice',
      },
      {
        id: 'step-ai-4',
        titleEn: 'Review Card-Free AI Models in Free AI Hub',
        titleNe: 'निःशुल्क AI हबमा डलर कार्ड बिनाका मोडल हेर्नुहोस्',
        reasonEn: 'Helps you pick reliable free tiers accessible directly from Nepal.',
        reasonNe: 'नेपालबाट सिधै चल्ने भरपर्दा निःशुल्क मोडल छान्न मद्दत गर्छ।',
        effort: '15 min',
        targetType: 'free',
        targetId: 'free',
      },
    ],
  },
  {
    id: 'cybersecurity',
    labelEn: 'Learn Cybersecurity & Safety',
    labelNe: 'साइबर सुरक्षा र अनलाइन सावधानी',
    descEn: 'Spot phishing, protect wallets, learn defensive security fundamentals.',
    descNe: 'फिसिङ चिन्ने, वालेट जोगाउने र रक्षात्मक साइबर सुरक्षा सिक्ने।',
    defaultSteps: [
      {
        id: 'step-cyb-1',
        titleEn: 'Try the Nepal Phishing Spotter Scenarios',
        titleNe: 'नेपाल फिसिङ स्पटर अभ्यास गर्नुहोस्',
        reasonEn: 'Trains you to recognise fake KYC, eSewa & bank alerts immediately.',
        reasonNe: 'नक्कली KYC, eSewa र बैंक अलर्ट तुरुन्त चिन्न सिकाउँछ।',
        effort: '15 min',
        targetType: 'hub',
        targetId: 'cyber',
      },
      {
        id: 'step-cyb-2',
        titleEn: 'Complete the Personal Digital Safety Checklist',
        titleNe: 'व्यक्तिगत डिजिटल सुरक्षा सूची पूरा गर्नुहोस्',
        reasonEn: 'Secures 2FA, device locks, and privacy settings step by step.',
        reasonNe: '2FA, डिभाइस लक र गोपनीयता सेटिङ चरणबद्ध रूपमा सुरक्षित बनाउँछ।',
        effort: '20 min',
        targetType: 'hub',
        targetId: 'cyber',
      },
      {
        id: 'step-cyb-3',
        titleEn: 'Review Academy AI Red-Zone Safety Rules',
        titleNe: 'एकेडेमीको एआई सुरक्षा (रातो क्षेत्र) नियम पढ्नुहोस्',
        reasonEn: 'Clarifies what private data should never be pasted into AI chats.',
        reasonNe: 'एआई च्याटमा कुन निजी विवरण कहिल्यै हाल्नु हुँदैन भन्ने स्पष्ट पार्छ।',
        effort: '25 min',
        targetType: 'academy',
        targetId: 'ch-05-mastering-ai-prompting',
      },
      {
        id: 'step-cyb-4',
        titleEn: 'Read the Free LLM & Safety Guide',
        titleNe: 'निःशुल्क LLM र सुरक्षा गाइड अध्ययन गर्नुहोस्',
        reasonEn: 'Connects practical habits with long-term cyber hygiene.',
        reasonNe: 'दैनिक बानीलाई दीर्घकालीन साइबर सुरक्षासँग जोड्छ।',
        effort: '15 min',
        targetType: 'guides',
        targetId: '/guides',
      },
    ],
  },
  {
    id: 'coding',
    labelEn: 'Build Coding & Web Skills',
    labelNe: 'कोडिङ र वेब निर्माण सिक्नुहोस्',
    descEn: 'Experiment safely with HTML/CSS/JS, JSON APIs & AI agents.',
    descNe: 'HTML/CSS/JS, JSON API र AI एजेन्ट सुरक्षित रूपमा अभ्यास गर्नुहोस्।',
    defaultSteps: [
      {
        id: 'step-code-1',
        titleEn: 'Build a Live Snippet in Practice Playground',
        titleNe: 'प्र्याक्टिस प्लेग्राउन्डमा लाइभ कोड चलाउनुहोस्',
        reasonEn: 'Safe browser sandbox gives immediate visual feedback.',
        reasonNe: 'सुरक्षित ब्राउजर स्यान्डबक्समा तुरुन्त नतिजा देखिन्छ।',
        effort: '25 min',
        targetType: 'hub',
        targetId: 'practice',
      },
      {
        id: 'step-code-2',
        titleEn: 'Explore Lesson 10: Agents & Automation Pipelines',
        titleNe: 'पाठ १०: एजेन्ट र अटोमेसन पाइपलाइन सिक्नुहोस्',
        reasonEn: 'Connects deterministic code with LLM reasoning cleanly.',
        reasonNe: 'कोड र LLM तर्कलाई व्यवस्थित रूपमा जोड्न सिकाउँछ।',
        effort: '35 min',
        targetType: 'academy',
        targetId: 'ch-10-build-automation-project',
      },
      {
        id: 'step-code-3',
        titleEn: 'Save Your First Project to Digital Portfolio',
        titleNe: 'आफ्नो पहिलो प्रोजेक्ट डिजिटल पोर्टफोलियोमा राख्नुहोस्',
        reasonEn: 'Turns practice work into verifiable evidence for opportunities.',
        reasonNe: 'अभ्यासलाई रोजगार र अवसरका लागि प्रमाणमा बदल्छ।',
        effort: '20 min',
        targetType: 'hub',
        targetId: 'projects',
      },
    ],
  },
  {
    id: 'career-ready',
    labelEn: 'Get Job-Ready & Career Growth',
    labelNe: 'जागिर र करियर तयारी',
    descEn: 'Map target role skills, draft an honest CV & practise interviews.',
    descNe: 'लक्ष्य भूमिकाको सीप जाँच्नुहोस्, स्पष्ट CV बनाउनुहोस् र अन्तर्वार्ता अभ्यास गर्नुहोस्।',
    defaultSteps: [
      {
        id: 'step-car-1',
        titleEn: 'Compare Target Roles in Career Centre',
        titleNe: 'करियर सेन्टरमा लक्ष्य भूमिका तुलना गर्नुहोस्',
        reasonEn: 'Shows real tasks and skills expected before you apply.',
        reasonNe: 'आवेदन दिनुअघि चाहिने वास्तविक सीप र काम देखाउँछ।',
        effort: '15 min',
        targetType: 'hub',
        targetId: 'career',
      },
      {
        id: 'step-car-2',
        titleEn: 'Draft Your CV & Cover Letter',
        titleNe: 'आफ्नो CV र कभर लेटर तयार गर्नुहोस्',
        reasonEn: 'Creates a clean, printable resume using only confirmed facts.',
        reasonNe: 'प्रमाणित विवरण मात्र राखेर सफा प्रिन्ट गर्न मिल्ने CV बनाउँछ।',
        effort: '30 min',
        targetType: 'hub',
        targetId: 'career',
      },
      {
        id: 'step-car-3',
        titleEn: 'Rehearse 5 Bilingual Interview Questions',
        titleNe: '५ द्विभाषिक अन्तर्वार्ता प्रश्नको अभ्यास गर्नुहोस्',
        reasonEn: 'Builds calm, structured answers for Nepali and global teams.',
        reasonNe: 'नेपाली र अन्तर्राष्ट्रिय टोलीका लागि स्पष्ट उत्तर दिन मद्दत गर्छ।',
        effort: '20 min',
        targetType: 'hub',
        targetId: 'career',
      },
      {
        id: 'step-car-4',
        titleEn: 'Check Section 95Ka IT Export 5% Tax Rules',
        titleNe: 'दफा ९५(क) IT निर्यात ५% कर नियम बुझ्नुहोस्',
        reasonEn: 'Essential compliance step for freelancers earning internationally.',
        reasonNe: 'विदेशबाट आम्दानी गर्ने फ्रिल्यान्सरका लागि आवश्यक नियम हो।',
        effort: '10 min',
        targetType: 'daily',
        targetId: 'it_export',
      },
    ],
  },
  {
    id: 'small-business',
    labelEn: 'Grow a Small Business',
    labelNe: 'साना व्यवसाय डिजिटल बनाउनुहोस्',
    descEn: 'Use Khata OCR, tax calculators, templates & AI marketing workflows.',
    descNe: 'खाता OCR, कर क्याल्कुलेटर, टेम्प्लेट र AI कार्यप्रणाली प्रयोग गर्नुहोस्।',
    defaultSteps: [
      {
        id: 'step-biz-1',
        titleEn: 'Try Khata & VAT Bill OCR Scanner',
        titleNe: 'खाता र भ्याट बिल OCR स्क्यानर प्रयोग गर्नुहोस्',
        reasonEn: 'Digitises paper invoices and credit ledgers in seconds.',
        reasonNe: 'कागजी बिल र उधारो खातालाई सेकेन्डमै डिजिटल बनाउँछ।',
        effort: '10 min',
        targetType: 'daily',
        targetId: 'khata',
      },
      {
        id: 'step-biz-2',
        titleEn: 'Audit Tax & Profit with IRD Calculator',
        titleNe: 'IRD आयकर क्याल्कुलेटरबाट कर जाँच गर्नुहोस्',
        reasonEn: 'Helps small founders plan cashflow accurately.',
        reasonNe: 'साना व्यवसायलाई सही नगद योजना बनाउन सहयोग गर्छ।',
        effort: '10 min',
        targetType: 'daily',
        targetId: 'tax',
      },
      {
        id: 'step-biz-3',
        titleEn: 'Organise Weekly Operations in Productivity Studio',
        titleNe: 'प्रोडक्टिभिटी स्टुडियोमा साप्ताहिक कार्य योजना बनाउनुहोस्',
        reasonEn: 'Keeps goals, notes, and follow-up checklists in one private space.',
        reasonNe: 'लक्ष्य, नोट र कार्यसूची एउटै निजी स्थानमा राख्छ।',
        effort: '15 min',
        targetType: 'hub',
        targetId: 'productivity',
      },
    ],
  },
  {
    id: 'english-comm',
    labelEn: 'Improve English & Communication',
    labelNe: 'अंग्रेजी र संवाद सुधार गर्नुहोस्',
    descEn: 'Practise bilingual vocabulary, workplace emails & Roman Nepali.',
    descNe: 'द्विभाषिक शब्दावली, कार्यालय इमेल र रोमन नेपाली अभ्यास गर्नुहोस्।',
    defaultSteps: [
      {
        id: 'step-lang-1',
        titleEn: 'Complete 8 Flashcards in Language Lab',
        titleNe: 'ल्याङ्ग्वेज ल्याबमा ८ फ्ल्यासकार्ड अभ्यास गर्नुहोस्',
        reasonEn: 'Builds clear English ↔ Nepali workplace and tech vocabulary.',
        reasonNe: 'कार्यालय र प्रविधिमा प्रयोग हुने शब्दभण्डार बढाउँछ।',
        effort: '10 min',
        targetType: 'hub',
        targetId: 'language',
      },
      {
        id: 'step-lang-2',
        titleEn: 'Draft a Polite Email Using Templates',
        titleNe: 'टेम्प्लेट प्रयोग गरी शिष्ट इमेल मस्यौदा गर्नुहोस्',
        reasonEn: 'Ready-to-edit formats for job applications and client updates.',
        reasonNe: 'जागिर आवेदन र ग्राहक संवादका लागि तुरुन्त प्रयोग गर्न मिल्ने ढाँचा।',
        effort: '15 min',
        targetType: 'hub',
        targetId: 'language',
      },
      {
        id: 'step-lang-3',
        titleEn: 'Test Roman-to-Devanagari Typing Pad',
        titleNe: 'रोमन-देखि-देवनागरी टाइपिङ अभ्यास गर्नुहोस्',
        reasonEn: 'Makes writing official Nepali applications much faster.',
        reasonNe: 'आधिकारिक नेपाली निवेदन र सन्देश छिटो लेख्न सघाउँछ।',
        effort: '10 min',
        targetType: 'hub',
        targetId: 'language',
      },
    ],
  },
  {
    id: 'data-productivity',
    labelEn: 'Boost Daily Productivity',
    labelNe: 'दैनिक उत्पादकता बढाउनुहोस्',
    descEn: 'Plan study blocks, notes, and AI-assisted daily routines.',
    descNe: 'अध्ययन तालिका, नोट र एआई-सहायता दैनिक बानी व्यवस्थित गर्नुहोस्।',
    defaultSteps: [
      {
        id: 'step-prod-1',
        titleEn: 'Set 3 Priority Tasks in Productivity Studio',
        titleNe: 'प्रोडक्टिभिटी स्टुडियोमा ३ मुख्य कार्य थप्नुहोस्',
        reasonEn: 'Focusing on 3 outcomes keeps momentum calm and sustainable.',
        reasonNe: '३ मुख्य नतिजामा केन्द्रित हुँदा काम सहज र निरन्तर हुन्छ।',
        effort: '10 min',
        targetType: 'hub',
        targetId: 'productivity',
      },
      {
        id: 'step-prod-2',
        titleEn: 'Try BS↔AD Date & Tax Deadline Calendar',
        titleNe: 'नेपाली मिति (BS↔AD) र कर पात्रो हेर्नुहोस्',
        reasonEn: 'Aligns study and work schedules with Nepali calendar dates.',
        reasonNe: 'नेपाली मिति र कर म्याद अनुसार योजना मिलाउन मद्दत गर्छ।',
        effort: '5 min',
        targetType: 'daily',
        targetId: 'date',
      },
      {
        id: 'step-prod-3',
        titleEn: 'Check Lesson 01 & Build Study Routine',
        titleNe: 'पाठ ०१ हेरी दैनिक सिकाइ तालिका बनाउनुहोस्',
        reasonEn: 'Connects daily habits straight into structured learning.',
        reasonNe: 'दैनिक बानीलाई व्यवस्थित सिकाइसँग जोड्छ।',
        effort: '20 min',
        targetType: 'academy',
        targetId: 'ch-01-what-is-ai-history',
      },
    ],
  },
];

export const DEFAULT_CV_DRAFT: CvDraft = {
  fullName: '',
  roleTitle: '',
  location: '',
  email: '',
  phone: '',
  summary: '',
  skills: '',
  experience: '',
  education: '',
  coverLetterNote: '',
};

export function getGoalDefinition(goalId: LearnerGoalId): GoalDefinition {
  return LEARNER_GOALS.find((g) => g.id === goalId) || LEARNER_GOALS[0];
}

export function buildDefaultGrowthState(goalId: LearnerGoalId = 'ai-literacy'): LearnerGrowthState {
  const goal = getGoalDefinition(goalId);
  return {
    goalId: goal.id,
    assessmentScore: null,
    assessmentCompletedAt: null,
    roadmapSteps: goal.defaultSteps.map((s) => ({ ...s, completed: false })),
    portfolio: [],
    tasks: [
      {
        id: 'task-seed-1',
        text: 'Complete first free lesson in NepalAI Academy',
        priority: 'high',
        day: 'Today',
        done: false,
      },
      {
        id: 'task-seed-2',
        text: 'Take the 5-question Skills Self-Check',
        priority: 'medium',
        day: 'This Week',
        done: false,
      },
    ],
    notes: '',
    masteredFlashcards: [],
    completedSafetyChecks: [],
    careerSkillChecks: [],
    cvDraft: { ...DEFAULT_CV_DRAFT },
    savedQuestions: [],
    dismissedRecommendations: [],
    updatedAt: new Date().toISOString(),
  };
}

export function getGrowthStorageKey(uid?: string | null): string {
  return `nepalai_growth_v1_${uid ? uid.slice(0, 32) : 'guest'}`;
}

export function loadGrowthState(uid?: string | null): LearnerGrowthState {
  try {
    const raw = localStorage.getItem(getGrowthStorageKey(uid));
    if (!raw) return buildDefaultGrowthState('ai-literacy');
    const parsed = JSON.parse(raw) as Partial<LearnerGrowthState>;
    const goalId = (parsed.goalId && LEARNER_GOALS.some((g) => g.id === parsed.goalId)
      ? parsed.goalId
      : 'ai-literacy') as LearnerGoalId;
    const base = buildDefaultGrowthState(goalId);
    return {
      ...base,
      ...parsed,
      goalId,
      roadmapSteps: Array.isArray(parsed.roadmapSteps) && parsed.roadmapSteps.length > 0
        ? parsed.roadmapSteps
        : base.roadmapSteps,
      portfolio: Array.isArray(parsed.portfolio) ? parsed.portfolio : [],
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : base.tasks,
      masteredFlashcards: Array.isArray(parsed.masteredFlashcards) ? parsed.masteredFlashcards : [],
      completedSafetyChecks: Array.isArray(parsed.completedSafetyChecks) ? parsed.completedSafetyChecks : [],
      careerSkillChecks: Array.isArray(parsed.careerSkillChecks) ? parsed.careerSkillChecks : [],
      cvDraft: { ...DEFAULT_CV_DRAFT, ...(parsed.cvDraft || {}) },
      savedQuestions: Array.isArray(parsed.savedQuestions) ? parsed.savedQuestions : [],
      dismissedRecommendations: Array.isArray(parsed.dismissedRecommendations)
        ? parsed.dismissedRecommendations
        : [],
    };
  } catch {
    return buildDefaultGrowthState('ai-literacy');
  }
}

export function saveGrowthState(state: LearnerGrowthState, uid?: string | null): void {
  try {
    const next: LearnerGrowthState = {
      ...state,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(getGrowthStorageKey(uid), JSON.stringify(next));
  } catch {
    // ignore quota errors gracefully
  }
}

export function clearGrowthState(uid?: string | null): LearnerGrowthState {
  try {
    localStorage.removeItem(getGrowthStorageKey(uid));
  } catch {
    // ignore
  }
  return buildDefaultGrowthState('ai-literacy');
}

export function getGuestCompletedChapters(): string[] {
  try {
    const raw = localStorage.getItem('nepalai_guest_completed_chapters');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}
