/**
 * Complete Academic Curriculum & Platform Blueprint Data
 * Source: AI & LLM Professional Academy — Master Academic & Product Blueprint v1.0 (Dec 2026)
 *
 * Covers Levels 0–8 (9 stages, 45 weeks, 230 chapters), 8 Practical Projects,
 * 5 Learning Pathways, 9 Verifiable Credentials, 100-Mark Comprehensive Exam,
 * 8 Sample Knowledge-Check Questions, 5-Step Teaching Pattern, and Bilingual Glossary.
 */

export interface BlueprintChapter {
  id: string; // e.g. "0.1", "4.11"
  moduleCode?: string; // e.g. "4A", "6B"
  titleEn: string;
  titleNe: string;
  subtopics: string;
  subtopicsNe?: string;
  /** Optional link to one of the 12 interactive classroom modules in aiAcademyCurriculum.ts */
  interactiveChapterId?: string;
}

export interface BlueprintModuleGroup {
  code: string;
  titleEn: string;
  titleNe: string;
  chapters: BlueprintChapter[];
}

export interface BlueprintLevel {
  level: number;
  id: string;
  stageEn: string;
  stageNe: string;
  titleEn: string;
  titleNe: string;
  durationWeeks: number;
  objectiveEn: string;
  objectiveNe: string;
  assessmentSummaryEn: string;
  assessmentSummaryNe: string;
  practicalsEn: string[];
  practicalsNe: string[];
  credentialEn: string;
  credentialNe: string;
  modules: BlueprintModuleGroup[];
}

export interface BlueprintProject {
  number: string;
  levelRange: string;
  titleEn: string;
  titleNe: string;
  outcomesEn: string;
  outcomesNe: string;
  evidenceEn: string;
  evidenceNe: string;
}

export interface BlueprintPathway {
  id: string;
  titleEn: string;
  titleNe: string;
  sequence: string;
  outcomeEn: string;
  outcomeNe: string;
  levels: number[];
}

export interface BlueprintCredential {
  id: string;
  titleEn: string;
  titleNe: string;
  evidenceEn: string;
  evidenceNe: string;
  levelTag: string;
}

export interface BlueprintExamDomain {
  domainEn: string;
  domainNe: string;
  marks: number;
}

export interface BlueprintSampleQuestion {
  id: string;
  questionEn: string;
  questionNe: string;
  optionsEn: string[];
  optionsNe: string[];
  correctIndex: number;
  explanationEn: string;
  explanationNe: string;
  topicTag: string;
}

export interface BlueprintGlossaryItem {
  termEn: string;
  termNe: string;
  definitionEn: string;
  definitionNe: string;
  levelTag: string;
}

export interface BlueprintTeachingStep {
  step: number;
  titleEn: string;
  titleNe: string;
  approachEn: string;
  approachNe: string;
  exampleEn: string;
  exampleNe: string;
}

export const STUDY_MODES = [
  {
    id: 'foundation',
    labelEn: 'Foundation',
    labelNe: 'आधारभूत (Foundation)',
    hoursEn: '5–7 hrs / week',
    hoursNe: '५–७ घण्टा / हप्ता',
    descEn: 'Balanced pace for learners working or studying full-time.',
    descNe: 'काम वा कलेज सँगै सिक्ने विद्यार्थीहरूका लागि सन्तुलित गति।',
  },
  {
    id: 'professional',
    labelEn: 'Professional',
    labelNe: 'व्यावसायिक (Professional)',
    hoursEn: '10–15 hrs / week',
    hoursNe: '१०–१५ घण्टा / हप्ता',
    descEn: 'Targeting job-ready applied AI engineering capability.',
    descNe: 'जागिर र व्यावहारिक एआई इन्जिनियरिङ दक्षताका लागि।',
  },
  {
    id: 'intensive',
    labelEn: 'Intensive',
    labelNe: 'तीव्र (Intensive)',
    hoursEn: '20–25 hrs / week',
    hoursNe: '२०–२५ घण्टा / हप्ता',
    descEn: 'Accelerated project and product completion sprint.',
    descNe: 'छिटो प्रोजेक्ट र उत्पादन निर्माण पूरा गर्ने तीव्र गति।',
  },
] as const;

export const TEACHING_METHODOLOGY_STEPS: BlueprintTeachingStep[] = [
  {
    step: 1,
    titleEn: 'Simple Explanation',
    titleNe: 'सरल व्याख्या',
    approachEn: 'Explain in everyday plain language before introducing jargon.',
    approachNe: 'प्राविधिक शब्दअघि दैनिक जीवनको सरल भाषामा बुझाउनुहोस्।',
    exampleEn: 'Embeddings represent text as numbers so computers can compare meaning.',
    exampleNe: 'Embeddings ले शब्दलाई अंकमा रूपान्तरण गर्छ ताकि कम्प्युटरले अर्थ तुलना गर्न सकोस्।',
  },
  {
    step: 2,
    titleEn: 'Real-World Analogy',
    titleNe: 'वास्तविक जीवनको उदाहरण',
    approachEn: 'Connect the concept to a familiar everyday experience.',
    approachNe: 'विषयवस्तुलाई परिचित नेपाली/दैनिक अनुभवसँग जोड्नुहोस्।',
    exampleEn: 'Like a map placing nearby cities close together, embeddings place similar meanings nearby.',
    exampleNe: 'नक्सामा नजिकका सहर सँगै भएझैँ, समान अर्थ भएका शब्दहरू नजिक रहन्छन्।',
  },
  {
    step: 3,
    titleEn: 'Technical Explanation',
    titleNe: 'प्राविधिक व्याख्या',
    approachEn: 'Introduce accurate terminology, architecture, and formulas.',
    approachNe: 'सही प्राविधिक शब्दावली, संरचना र गणितीय सिद्धान्त प्रस्तुत गर्नुहोस्।',
    exampleEn: 'A dense vector encoder maps tokens into an n-dimensional semantic space.',
    exampleNe: 'डान्स भेक्टर इन्कोडरले टोकनहरूलाई बहु-आयामिक अर्थगत स्थानमा राख्छ।',
  },
  {
    step: 4,
    titleEn: 'Practical Demonstration',
    titleNe: 'व्यावहारिक प्रयोगशाला',
    approachEn: 'Run an experiment, inspect outputs, or build a working prototype.',
    approachNe: 'प्रयोग चलाउनुहोस्, नतिजा हेर्नुहोस् र सानो प्रणाली बनाउनुहोस्।',
    exampleEn: 'Generate embeddings for English & Nepali sentences and compute cosine similarity.',
    exampleNe: 'नेपाली र अंग्रेजी वाक्यको भेक्टर बनाएर समानता स्कोर नाप्नुहोस्।',
  },
  {
    step: 5,
    titleEn: 'Assessment & Transfer',
    titleNe: 'मूल्याङ्कन र अभ्यास',
    approachEn: 'Check understanding via quizzes, scenarios, and applied tasks.',
    approachNe: 'क्विज र व्यावहारिक चुनौतीद्वारा बुझाइको परीक्षण गर्नुहोस्।',
    exampleEn: 'Explain why synonyms share nearby vectors and test a new Nepali query pair.',
    exampleNe: 'पर्यायवाची शब्द किन नजिक हुन्छन् भनी व्याख्या गरी नयाँ उदाहरण जाँच्नुहोस्।',
  },
];

export const BLUEPRINT_LEVELS: BlueprintLevel[] = [
  {
    level: 0,
    id: 'level-0',
    stageEn: 'Beginner',
    stageNe: 'प्रारम्भिक',
    titleEn: 'Digital Literacy, Computing & AI Orientation',
    titleNe: 'डिजिटल साक्षरता, कम्प्युटिङ र एआई परिचय',
    durationWeeks: 1,
    objectiveEn: 'Prepare learners with no technical background to understand computers, software, data, the internet, and AI tools.',
    objectiveNe: 'प्राविधिक पृष्ठभूमि नभएका विद्यार्थीलाई कम्प्युटर, सफ्टवेयर, डेटा, इन्टरनेट र एआई उपकरण बुझ्न तयार पार्नु।',
    assessmentSummaryEn: '20-question orientation quiz · Suggested pass mark 70%',
    assessmentSummaryNe: '२० प्रश्नको परिचयात्मक क्विज · उत्तीर्ण अंक ७०%',
    practicalsEn: [
      'Create a personal AI productivity toolkit.',
      'Compare responses from two AI assistants and document strengths and limitations.',
      'Use AI to draft a message, summarize a document, and organize a simple spreadsheet.',
    ],
    practicalsNe: [
      'व्यक्तिगत एआई उत्पादकता टुलकिट तयार पार्नुहोस्।',
      'दुई एआई सहायकका उत्तर तुलना गरी सबल पक्ष र सीमा लेख्नुहोस्।',
      'एआईबाट सन्देश मस्यौदा, कागजात सारांश र साधारण स्प्रेडसिट तयार गर्नुहोस्।',
    ],
    credentialEn: 'AI Foundations Certificate (with Level 1)',
    credentialNe: 'एआई फाउन्डेसन प्रमाणपत्र (तह १ सहित)',
    modules: [
      {
        code: 'L0',
        titleEn: 'Computing & AI Orientation',
        titleNe: 'कम्प्युटिङ र एआई अभिमुखीकरण',
        chapters: [
          { id: '0.1', titleEn: 'Introduction to Computing', titleNe: 'कम्प्युटिङ परिचय', subtopics: 'Computers, hardware, software, OS, input & output', interactiveChapterId: 'ch-01-what-is-ai-history' },
          { id: '0.2', titleEn: 'Internet Fundamentals', titleNe: 'इन्टरनेटका आधारभूत पक्ष', subtopics: 'Internet, websites, browsers, servers, DNS, cloud computing' },
          { id: '0.3', titleEn: 'Digital Information', titleNe: 'डिजिटल सूचना र डेटा', subtopics: 'Files, formats, databases, structured & unstructured data' },
          { id: '0.4', titleEn: 'Programming Concepts', titleNe: 'प्रोग्रामिङ अवधारणा', subtopics: 'Logic, algorithms, variables, conditions, loops, debugging' },
          { id: '0.5', titleEn: 'Understanding AI', titleNe: 'एआई बुझाइ', subtopics: 'Definition, history, evolution, AI vs automation', interactiveChapterId: 'ch-01-what-is-ai-history' },
          { id: '0.6', titleEn: 'AI Industry Overview', titleNe: 'एआई उद्योग परिदृश्य', subtopics: 'AI companies, products, roles, careers, opportunities' },
          { id: '0.7', titleEn: 'AI Tools Introduction', titleNe: 'एआई उपकरण परिचय', subtopics: 'ChatGPT, Gemini, Claude, Copilot, Hugging Face, safe use', interactiveChapterId: 'ch-06-free-apis-openrouter' },
          { id: '0.8', titleEn: 'AI Learning Methodology', titleNe: 'एआई सिकाइ विधि', subtopics: 'Experimentation, note-taking, source checking, documentation' },
        ],
      },
    ],
  },
  {
    level: 1,
    id: 'level-1',
    stageEn: 'Beginner',
    stageNe: 'प्रारम्भिक',
    titleEn: 'Artificial Intelligence Fundamentals',
    titleNe: 'कृत्रिम बुद्धिमत्ता (AI) का आधारभूत सिद्धान्त',
    durationWeeks: 2,
    objectiveEn: 'Understand what AI is, how it is categorized, what problems it solves, and where it can fail.',
    objectiveNe: 'एआई के हो, यसका प्रकार, समाधान गर्ने समस्याहरू र यसका सीमाहरू स्पष्ट रूपमा बुझ्नु।',
    assessmentSummaryEn: '25-question quiz · Applied case study · Short explanation of 5 AI apps',
    assessmentSummaryNe: '२५ प्रश्नको क्विज · व्यावहारिक केस स्टडी · ५ एआई प्रयोगको व्याख्या',
    practicalsEn: [
      'Design an AI solution for a real business problem.',
      'Map a customer-support process and identify automatable vs human steps.',
      'Create an AI use-case proposal with risks and human review checkpoints.',
    ],
    practicalsNe: [
      'वास्तविक व्यावसायिक समस्याका लागि एआई समाधान तयार गर्नुहोस्।',
      'ग्राहक सेवा प्रक्रियामा स्वचालित हुने र नहुने चरण छुट्याउनुहोस्।',
      'जोखिम र मानव समीक्षा सहितको एआई प्रस्तावना बनाउनुहोस्।',
    ],
    credentialEn: 'AI Foundations Certificate',
    credentialNe: 'एआई फाउन्डेसन प्रमाणपत्र',
    modules: [
      {
        code: 'L1',
        titleEn: 'Core AI Foundations',
        titleNe: 'मुख्य एआई आधारहरू',
        chapters: [
          { id: '1.1', titleEn: 'Introduction to Artificial Intelligence', titleNe: 'एआईको परिचय', subtopics: 'Definition, history, evolution, AI milestones', interactiveChapterId: 'ch-01-what-is-ai-history' },
          { id: '1.2', titleEn: 'Types of AI', titleNe: 'एआईका प्रकारहरू', subtopics: 'Narrow AI, AGI research concept, superintelligence' },
          { id: '1.3', titleEn: 'AI Categories & Capabilities', titleNe: 'एआई वर्ग र क्षमता', subtopics: 'Reactive systems, limited memory, taxonomy limits' },
          { id: '1.4', titleEn: 'Traditional AI', titleNe: 'परम्परागत एआई', subtopics: 'Rule-based systems, expert systems, search, decision trees' },
          { id: '1.5', titleEn: 'Machine Intelligence', titleNe: 'मेसिन बुद्धिमत्ता', subtopics: 'Reasoning, learning, perception, language, problem solving' },
          { id: '1.6', titleEn: 'AI vs Human Intelligence', titleNe: 'एआई बनाम मानव बुद्धिमत्ता', subtopics: 'Strengths, limits, context, creativity, judgment', interactiveChapterId: 'ch-04-where-ai-fails-redzone' },
          { id: '1.7', titleEn: 'AI Applications', titleNe: 'एआईका उपयोग क्षेत्रहरू', subtopics: 'Healthcare, finance, education, hospitality, agriculture, retail, govt' },
          { id: '1.8', titleEn: 'AI Ecosystem', titleNe: 'एआई इकोसिस्टम', subtopics: 'Models, datasets, compute, infrastructure, applications, providers' },
          { id: '1.9', titleEn: 'Responsible AI', titleNe: 'जिम्मेवार एआई', subtopics: 'Fairness, bias, privacy, transparency, accountability, oversight', interactiveChapterId: 'ch-04-where-ai-fails-redzone' },
          { id: '1.10', titleEn: 'AI Limitations', titleNe: 'एआईका सीमा र जोखिम', subtopics: 'Hallucinations, unreliable outputs, bias, brittleness, outdated knowledge', interactiveChapterId: 'ch-04-where-ai-fails-redzone' },
        ],
      },
    ],
  },
  {
    level: 2,
    id: 'level-2',
    stageEn: 'Beginner → Intermediate',
    stageNe: 'प्रारम्भिक → मध्यम',
    titleEn: 'Mathematics, Programming & Data Science for AI',
    titleNe: 'गणित, पाइथन प्रोग्रामिङ र डेटा साइन्स',
    durationWeeks: 6,
    objectiveEn: 'Build the mathematical, programming, and data foundations needed to understand and develop AI applications.',
    objectiveNe: 'एआई विकास र विश्लेषणका लागि आवश्यक गणित, पाइथन प्रोग्रामिङ र डेटा आधार बलियो बनाउनु।',
    assessmentSummaryEn: 'Python coding assessment · Data interpretation · Math quiz · Mini-project',
    assessmentSummaryNe: 'पाइथन कोडिङ परीक्षा · डेटा विश्लेषण · गणित क्विज · मिनी-प्रोजेक्ट',
    practicalsEn: [
      'Python-based sales analysis system.',
      'Customer data analytics dashboard.',
      'Automated Excel/CSV report generator.',
      'Analyze anonymized booking or sales data and explain findings.',
    ],
    practicalsNe: [
      'पाइथनमा आधारित बिक्री विश्लेषण प्रणाली।',
      'ग्राहक डेटा एनालिटिक्स ड्यासबोर्ड।',
      'स्वचालित Excel/CSV रिपोर्ट जेनेरेटर।',
      'डेटाको विश्लेषण गरी मुख्य निष्कर्ष प्रस्तुत गर्नुहोस्।',
    ],
    credentialEn: 'AI & Data Foundations Certificate',
    credentialNe: 'एआई र डेटा फाउन्डेसन प्रमाणपत्र',
    modules: [
      {
        code: 'L2',
        titleEn: 'Math, Python & Data Foundations',
        titleNe: 'गणित, पाइथन र डेटा विज्ञान',
        chapters: [
          { id: '2.1', titleEn: 'Mathematical Foundations', titleNe: 'गणितीय आधारहरू', subtopics: 'Numbers, equations, functions, notation, units' },
          { id: '2.2', titleEn: 'Algebra', titleNe: 'बीजगणित (Algebra)', subtopics: 'Variables, expressions, equations, rearranging formulas' },
          { id: '2.3', titleEn: 'Statistics', titleNe: 'तथ्याङ्कशास्त्र', subtopics: 'Mean, median, mode, variance, std deviation, sampling' },
          { id: '2.4', titleEn: 'Probability', titleNe: 'सम्भावनाशास्त्र', subtopics: 'Events, distributions, conditional probability, Bayes intuition' },
          { id: '2.5', titleEn: 'Linear Algebra', titleNe: 'रेखीय बीजगणित', subtopics: 'Scalars, vectors, matrices, dimensions, matrix operations' },
          { id: '2.6', titleEn: 'Calculus', titleNe: 'क्याल्कुलस', subtopics: 'Derivatives, gradients, partial derivatives, intuition for change' },
          { id: '2.7', titleEn: 'Optimization', titleNe: 'अनुकूलन (Optimization)', subtopics: 'Loss functions, gradient descent, learning rates, local minima' },
          { id: '2.8', titleEn: 'Python Introduction', titleNe: 'पाइथन परिचय', subtopics: 'Installation, notebooks, IDEs, running scripts' },
          { id: '2.9', titleEn: 'Python Basics', titleNe: 'पाइथन आधारभूत', subtopics: 'Variables, types, operators, strings, input & output' },
          { id: '2.10', titleEn: 'Control Structures', titleNe: 'नियन्त्रण संरचना', subtopics: 'If/else, loops, conditions, iteration' },
          { id: '2.11', titleEn: 'Data Structures', titleNe: 'डेटा संरचनाहरू', subtopics: 'Lists, dictionaries, tuples, sets, indexing' },
          { id: '2.12', titleEn: 'Functions', titleNe: 'फंक्सनहरू', subtopics: 'Parameters, return values, scope, reusable code' },
          { id: '2.13', titleEn: 'Object-Oriented Programming', titleNe: 'अब्जेक्ट-ओरिएन्टेड प्रोग्रामिङ', subtopics: 'Classes, objects, methods, inheritance, composition' },
          { id: '2.14', titleEn: 'Python Libraries', titleNe: 'पाइथन लाइब्रेरीहरू', subtopics: 'NumPy, Pandas, Matplotlib, environments' },
          { id: '2.15', titleEn: 'API Fundamentals', titleNe: 'API आधारभूत', subtopics: 'HTTP, REST, JSON, requests, authentication', interactiveChapterId: 'ch-06-free-apis-openrouter' },
          { id: '2.16', titleEn: 'Git & GitHub', titleNe: 'Git र GitHub', subtopics: 'Version control, commits, branches, repositories, collaboration' },
          { id: '2.17', titleEn: 'Data Collection', titleNe: 'डेटा संकलन', subtopics: 'CSV, Excel, APIs, databases, collection ethics' },
          { id: '2.18', titleEn: 'Data Cleaning', titleNe: 'डेटा सफाइ', subtopics: 'Missing values, duplicates, inconsistencies, validation' },
          { id: '2.19', titleEn: 'Data Processing', titleNe: 'डेटा प्रशोधन', subtopics: 'Normalization, transformation, encoding, pipelines' },
          { id: '2.20', titleEn: 'Data Visualization', titleNe: 'डेटा भिजुअलाइजेसन', subtopics: 'Charts, graphs, dashboards, communicating uncertainty' },
          { id: '2.21', titleEn: 'Exploratory Data Analysis', titleNe: 'खोजी डेटा विश्लेषण (EDA)', subtopics: 'Distributions, correlations, patterns, outliers' },
          { id: '2.22', titleEn: 'Data Quality', titleNe: 'डेटा गुणस्तर', subtopics: 'Accuracy, completeness, consistency, timeliness, lineage' },
        ],
      },
    ],
  },
  {
    level: 3,
    id: 'level-3',
    stageEn: 'Intermediate',
    stageNe: 'मध्यम',
    titleEn: 'Machine Learning & Deep Learning',
    titleNe: 'मेसिन लर्निङ र डिप लर्निङ',
    durationWeeks: 6,
    objectiveEn: 'Understand how machines learn patterns from data and how neural networks underpin modern AI.',
    objectiveNe: 'मेसिनले डेटाबाट कसरी सिक्छ र न्यूरल नेटवर्कले आधुनिक एआई कसरी चलाउँछ भन्ने बुझ्नु।',
    assessmentSummaryEn: 'ML theory test · Coding lab · Model evaluation report · Project demo',
    assessmentSummaryNe: 'ML सिद्धान्त परीक्षा · कोडिङ ल्याब · मोडेल मूल्याङ्कन रिपोर्ट · डेमो',
    practicalsEn: [
      'Customer churn prediction model.',
      'Image classification application.',
      'Sales forecasting model.',
      'Compare at least two models and justify the selected metric.',
    ],
    practicalsNe: [
      'ग्राहक छोड्ने जोखिम (Churn) अनुमान मोडेल।',
      'छवि वर्गीकरण (Image Classification) अनुप्रयोग।',
      'बिक्री पूर्वानुमान मोडेल।',
      'कम्तीमा दुई मोडेल तुलना गरी सही मूल्याङ्कन सूचक चयन गर्नुहोस्।',
    ],
    credentialEn: 'Machine Learning Foundations Certificate',
    credentialNe: 'मेसिन लर्निङ फाउन्डेसन प्रमाणपत्र',
    modules: [
      {
        code: 'L3',
        titleEn: 'ML Algorithms & Deep Neural Networks',
        titleNe: 'ML एल्गोरिदम र न्यूरल नेटवर्क',
        chapters: [
          { id: '3.1', titleEn: 'ML Fundamentals', titleNe: 'ML आधारभूत', subtopics: 'Definition, learning process, training vs inference' },
          { id: '3.2', titleEn: 'ML Architecture', titleNe: 'ML संरचना', subtopics: 'Datasets, features, labels, models, training, evaluation' },
          { id: '3.3', titleEn: 'Supervised Learning', titleNe: 'सुपरभाइज्ड लर्निङ', subtopics: 'Labeled data, regression, classification, examples' },
          { id: '3.4', titleEn: 'Unsupervised Learning', titleNe: 'अनसुपरभाइज्ड लर्निङ', subtopics: 'Clustering, dimensionality reduction, pattern discovery' },
          { id: '3.5', titleEn: 'Reinforcement Learning', titleNe: 'रिइन्फोर्समेन्ट लर्निङ', subtopics: 'Agent, environment, actions, rewards, policy' },
          { id: '3.6', titleEn: 'Regression', titleNe: 'रिग्रेसन', subtopics: 'Linear regression, polynomial regression, assumptions' },
          { id: '3.7', titleEn: 'Classification', titleNe: 'क्लासिफिकेसन', subtopics: 'Logistic regression, decision trees, classifiers' },
          { id: '3.8', titleEn: 'Clustering', titleNe: 'क्लस्टरिङ', subtopics: 'K-means, hierarchical clustering, choosing cluster counts' },
          { id: '3.9', titleEn: 'Model Evaluation', titleNe: 'मोडेल मूल्याङ्कन', subtopics: 'Accuracy, precision, recall, F1, ROC-AUC, confusion matrix' },
          { id: '3.10', titleEn: 'Overfitting & Underfitting', titleNe: 'ओभरफिटिङ र अन्डरफिटिङ', subtopics: 'Generalization, regularization, data leakage' },
          { id: '3.11', titleEn: 'Feature Engineering', titleNe: 'फिचर इन्जिनियरिङ', subtopics: 'Creation, selection, encoding, scaling' },
          { id: '3.12', titleEn: 'Model Optimization', titleNe: 'मोडेल अनुकूलन', subtopics: 'Hyperparameters, cross-validation, search strategies' },
          { id: '3.13', titleEn: 'Neural Network Fundamentals', titleNe: 'न्यूरल नेटवर्क आधार', subtopics: 'Neurons, layers, weights, biases, tensors' },
          { id: '3.14', titleEn: 'Activation Functions', titleNe: 'एक्टिभेसन फंक्सन', subtopics: 'ReLU, sigmoid, tanh, softmax' },
          { id: '3.15', titleEn: 'Forward Propagation', titleNe: 'फरवार्ड प्रोपागेसन', subtopics: 'Inputs, hidden layers, outputs, computation' },
          { id: '3.16', titleEn: 'Backpropagation', titleNe: 'ब्याकप्रोपागेसन', subtopics: 'Gradients, chain rule intuition, error propagation' },
          { id: '3.17', titleEn: 'Loss Functions', titleNe: 'लस फंक्सन', subtopics: 'Cross-entropy, mean squared error, task alignment' },
          { id: '3.18', titleEn: 'Optimizers', titleNe: 'अप्टिमाइजरहरू', subtopics: 'SGD, Adam, learning rates, schedules' },
          { id: '3.19', titleEn: 'CNN', titleNe: 'कन्भोलुसनल नेटवर्क (CNN)', subtopics: 'Convolution, filters, pooling, image applications' },
          { id: '3.20', titleEn: 'RNN', titleNe: 'रिकरेन्ट नेटवर्क (RNN)', subtopics: 'Sequences, recurrent state, limitations' },
          { id: '3.21', titleEn: 'LSTM & GRU', titleNe: 'LSTM र GRU', subtopics: 'Gates, long-range dependencies, use cases' },
          { id: '3.22', titleEn: 'GPU Computing', titleNe: 'GPU कम्प्युटिङ', subtopics: 'Parallel processing, GPU memory, CUDA concepts' },
        ],
      },
    ],
  },
  {
    level: 4,
    id: 'level-4',
    stageEn: 'Intermediate',
    stageNe: 'मध्यम',
    titleEn: 'Generative AI & Large Language Models',
    titleNe: 'जेनेरेटिभ एआई र लार्ज ल्याङ्ग्वेज मोडल (LLM)',
    durationWeeks: 6,
    objectiveEn: 'Understand the technology powering modern generative AI systems, including LLMs, multimodal AI, and model ecosystems.',
    objectiveNe: 'आधुनिक जेनेरेटिभ एआई, LLM, मल्टिमोडल प्रणाली र खुला/व्यावसायिक मोडल इकोसिस्टम बुझ्नु।',
    assessmentSummaryEn: '30-question quiz · Practical LLM lab · Model comparison report · Final exam',
    assessmentSummaryNe: '३० प्रश्नको क्विज · व्यावहारिक LLM ल्याब · मोडल तुलना रिपोर्ट · परीक्षा',
    practicalsEn: [
      'Compare three models on the same task using a documented evaluation rubric.',
      'Inspect tokenization of English and Nepali text and compare token counts.',
      'Visualize embeddings and test semantic similarity.',
      'Run an open-weight model locally with Ollama where hardware permits.',
    ],
    practicalsNe: [
      'एउटै कार्यमा तीनवटा मोडलको मूल्याङ्कन रुब्रिक अनुसार तुलना गर्नुहोस्।',
      'अंग्रेजी र नेपाली पाठको टोकनाइजेसन र टोकन संख्या परीक्षण गर्नुहोस्।',
      'Embeddings र समानता स्कोर (similarity) को परीक्षण गर्नुहोस्।',
      'सम्भव भए Ollama मार्फत आफ्नै ल्यापटपमा खुला मोडल चलाउनुहोस्।',
    ],
    credentialEn: 'Generative AI & LLM Certificate',
    credentialNe: 'जेनेरेटिभ एआई र LLM प्रमाणपत्र',
    modules: [
      {
        code: '4A',
        titleEn: 'Generative AI Fundamentals',
        titleNe: 'जेनेरेटिभ एआई आधारहरू',
        chapters: [
          { id: '4.1', moduleCode: '4A', titleEn: 'Introduction to Generative AI', titleNe: 'जेनेरेटिभ एआई परिचय', subtopics: 'Definition, evolution, applications, outputs' },
          { id: '4.2', moduleCode: '4A', titleEn: 'Discriminative vs Generative AI', titleNe: 'डिस्क्रिमिनेटिभ बनाम जेनेरेटिभ', subtopics: 'Classification/prediction vs generation' },
          { id: '4.3', moduleCode: '4A', titleEn: 'Foundation Models', titleNe: 'फाउन्डेसन मोडलहरू', subtopics: 'Pretraining, broad capabilities, adaptation' },
          { id: '4.4', moduleCode: '4A', titleEn: 'Generative AI Architecture', titleNe: 'जेनेरेटिभ एआई संरचना', subtopics: 'Inputs, representations, inference, outputs' },
          { id: '4.5', moduleCode: '4A', titleEn: 'AI Modalities', titleNe: 'एआई मोडालिटीहरू', subtopics: 'Text, image, audio, video, code, structured data', interactiveChapterId: 'ch-09-multimodal-media-ai' },
          { id: '4.6', moduleCode: '4A', titleEn: 'Multimodal AI', titleNe: 'मल्टिमोडल एआई', subtopics: 'Cross-modal inputs, fusion, limitations, evaluation', interactiveChapterId: 'ch-09-multimodal-media-ai' },
          { id: '4.7', moduleCode: '4A', titleEn: 'Open vs Proprietary Models', titleNe: 'खुला बनाम व्यावसायिक मोडल', subtopics: 'Open weights, hosted APIs, licensing, governance' },
          { id: '4.8', moduleCode: '4A', titleEn: 'Model Selection', titleNe: 'मोडल छनोट', subtopics: 'Quality, latency, cost, privacy, context, task fit' },
        ],
      },
      {
        code: '4B',
        titleEn: 'Large Language Model Fundamentals',
        titleNe: 'लार्ज ल्याङ्ग्वेज मोडल (LLM) आधारहरू',
        chapters: [
          { id: '4.9', moduleCode: '4B', titleEn: 'Introduction to LLMs', titleNe: 'LLM को परिचय', subtopics: 'Capabilities, typical use cases', interactiveChapterId: 'ch-02-llm-tokens-context' },
          { id: '4.10', moduleCode: '4B', titleEn: 'NLP Fundamentals', titleNe: 'NLP आधारभूत', subtopics: 'Text processing, language representation, tasks' },
          { id: '4.11', moduleCode: '4B', titleEn: 'Tokenization', titleNe: 'टोकनाइजेसन (Tokenization)', subtopics: 'Tokens, vocabulary, token IDs, English vs Nepali counts', interactiveChapterId: 'ch-02-llm-tokens-context' },
          { id: '4.12', moduleCode: '4B', titleEn: 'Embeddings', titleNe: 'Embeddings (भेक्टर)', subtopics: 'Vector representations, semantic similarity, dimensions' },
          { id: '4.13', moduleCode: '4B', titleEn: 'Attention Mechanism', titleNe: 'अटेन्सन मेकानिज्म', subtopics: 'Queries, keys, values, self-attention, attention weights' },
          { id: '4.14', moduleCode: '4B', titleEn: 'Transformer Architecture', titleNe: 'ट्रान्सफर्मर संरचना', subtopics: 'Encoder, decoder, encoder-decoder, blocks' },
          { id: '4.15', moduleCode: '4B', titleEn: 'Positional Information', titleNe: 'पोजिसनल इन्कोडिङ', subtopics: 'Position embeddings, sequence order' },
          { id: '4.16', moduleCode: '4B', titleEn: 'Context Window', titleNe: 'कन्टेक्स्ट विन्डो', subtopics: 'Context limits, truncation, context management', interactiveChapterId: 'ch-02-llm-tokens-context' },
          { id: '4.17', moduleCode: '4B', titleEn: 'Next-Token Prediction', titleNe: 'अर्को टोकन अनुमान', subtopics: 'Probability distributions, decoding, generation' },
          { id: '4.18', moduleCode: '4B', titleEn: 'LLM Training', titleNe: 'LLM तालिम', subtopics: 'Pretraining, objectives, datasets, compute' },
          { id: '4.19', moduleCode: '4B', titleEn: 'Fine-tuning', titleNe: 'फाइन-ट्युनिङ', subtopics: 'Task adaptation, supervised fine-tuning, limits' },
          { id: '4.20', moduleCode: '4B', titleEn: 'Alignment', titleNe: 'अलाइनमेन्ट र सुरक्षा', subtopics: 'Instruction tuning, preference optimization, safety' },
          { id: '4.21', moduleCode: '4B', titleEn: 'Inference', titleNe: 'इन्फरेन्स र स्याम्प्लिङ', subtopics: 'Temperature, top-k, top-p, deterministic decoding' },
          { id: '4.22', moduleCode: '4B', titleEn: 'LLM Limitations', titleNe: 'LLM का सीमाहरू', subtopics: 'Hallucination, knowledge limits, reasoning reliability', interactiveChapterId: 'ch-04-where-ai-fails-redzone' },
        ],
      },
      {
        code: '4C',
        titleEn: 'Model Ecosystems',
        titleNe: 'मोडल इकोसिस्टम',
        chapters: [
          { id: '4.23', moduleCode: '4C', titleEn: 'OpenAI Models & APIs', titleNe: 'OpenAI मोडल र API', subtopics: 'Model families, API concepts, usage controls' },
          { id: '4.24', moduleCode: '4C', titleEn: 'Google Gemini Ecosystem', titleNe: 'Google Gemini इकोसिस्टम', subtopics: 'Multimodality, capabilities, API integration', interactiveChapterId: 'ch-06-free-apis-openrouter' },
          { id: '4.25', moduleCode: '4C', titleEn: 'Anthropic Claude Ecosystem', titleNe: 'Anthropic Claude इकोसिस्टम', subtopics: 'Context, tool use, API integration' },
          { id: '4.26', moduleCode: '4C', titleEn: 'Open-Weight Models', titleNe: 'खुला-वेट मोडलहरू', subtopics: 'Llama, Qwen, Mistral, model cards, licensing', interactiveChapterId: 'ch-07-local-ollama-privacy' },
          { id: '4.27', moduleCode: '4C', titleEn: 'Hugging Face', titleNe: 'Hugging Face प्लेटफर्म', subtopics: 'Model Hub, Transformers, Datasets, Spaces' },
          { id: '4.28', moduleCode: '4C', titleEn: 'Local AI Models', titleNe: 'स्थानीय (अफलाइन) एआई', subtopics: 'Ollama, local inference, hardware constraints', interactiveChapterId: 'ch-07-local-ollama-privacy' },
          { id: '4.29', moduleCode: '4C', titleEn: 'Model Benchmarking', titleNe: 'मोडल बेन्चमार्किङ', subtopics: 'Task-specific evaluation, caveats, human review' },
          { id: '4.30', moduleCode: '4C', titleEn: 'AI Model Economics', titleNe: 'एआई मोडल अर्थशास्त्र', subtopics: 'Tokens, inference costs, throughput, trade-offs' },
        ],
      },
    ],
  },
  {
    level: 5,
    id: 'level-5',
    stageEn: 'Intermediate → Advanced',
    stageNe: 'मध्यम → उच्च',
    titleEn: 'Prompt Engineering, LLM APIs & AI App Engineering',
    titleNe: 'प्रम्प्ट इन्जिनियरिङ, API र एआई एप्लिकेसन विकास',
    durationWeeks: 6,
    objectiveEn: 'Convert LLM knowledge into usable, tested, and maintainable software applications.',
    objectiveNe: 'LLM ज्ञानलाई भरपर्दो, परीक्षण गरिएको र दिगो सफ्टवेयर एप्लिकेसनमा रूपान्तरण गर्नु।',
    assessmentSummaryEn: 'API integration lab · Prompt evaluation report · Secure app demo',
    assessmentSummaryNe: 'API ल्याब · प्रम्प्ट मूल्याङ्कन रिपोर्ट · सुरक्षित एप डेमो',
    practicalsEn: [
      'AI chatbot with conversation history, accounts, and streaming responses.',
      'Core Assignment: PDF Q&A web app grounded with source references & safe upload handling.',
      'Multilingual customer support assistant with human escalation.',
    ],
    practicalsNe: [
      'संवाद इतिहास र स्ट्रिमिङ उत्तर सहितको एआई च्याटबोट।',
      'मुख्य असाइनमेन्ट: स्रोत सन्दर्भ सहितको सुरक्षित PDF प्रश्नोत्तर वेब एप।',
      'मानव हस्तान्तरण सहितको बहुभाषिक ग्राहक सेवा सहायक।',
    ],
    credentialEn: 'LLM Application Developer Certificate',
    credentialNe: 'LLM एप्लिकेसन डेभलपर प्रमाणपत्र',
    modules: [
      {
        code: '5A',
        titleEn: 'Professional Prompt Engineering',
        titleNe: 'व्यावसायिक प्रम्प्ट इन्जिनियरिङ',
        chapters: [
          { id: '5.1', moduleCode: '5A', titleEn: 'Prompt Fundamentals', titleNe: 'प्रम्प्ट आधारभूत', subtopics: 'Instructions, context, task, constraints, output format', interactiveChapterId: 'ch-03-prompt-engineering-rtcf' },
          { id: '5.2', moduleCode: '5A', titleEn: 'Zero-shot Prompting', titleNe: 'जेरो-सट प्रम्प्टिङ', subtopics: 'Direct instructions, task clarity, limitations' },
          { id: '5.3', moduleCode: '5A', titleEn: 'Few-shot Prompting', titleNe: 'फ्यु-सट प्रम्प्टिङ', subtopics: 'Examples, demonstrations, example selection', interactiveChapterId: 'ch-03-prompt-engineering-rtcf' },
          { id: '5.4', moduleCode: '5A', titleEn: 'Reasoning-Oriented Prompting', titleNe: 'तार्किक प्रम्प्टिङ', subtopics: 'Task decomposition, eliciting explanations' },
          { id: '5.5', moduleCode: '5A', titleEn: 'Role & System Instructions', titleNe: 'भूमिका र सिस्टम निर्देशन', subtopics: 'Roles, behavior, policies, priorities, constraints', interactiveChapterId: 'ch-03-prompt-engineering-rtcf' },
          { id: '5.6', moduleCode: '5A', titleEn: 'Context Engineering', titleNe: 'कन्टेक्स्ट इन्जिनियरिङ', subtopics: 'Relevant context, retrieval, window quality' },
          { id: '5.7', moduleCode: '5A', titleEn: 'Structured Outputs', titleNe: 'संरचित आउटपुट (JSON)', subtopics: 'JSON, schemas, validation, constrained formats' },
          { id: '5.8', moduleCode: '5A', titleEn: 'Prompt Optimization', titleNe: 'प्रम्प्ट अनुकूलन', subtopics: 'Testing, iteration, versioning, regression tests' },
          { id: '5.9', moduleCode: '5A', titleEn: 'Prompt Injection', titleNe: 'प्रम्प्ट इन्जेक्सन सुरक्षा', subtopics: 'Untrusted input, indirect injection, defensive design' },
          { id: '5.10', moduleCode: '5A', titleEn: 'Prompt Evaluation', titleNe: 'प्रम्प्ट मूल्याङ्कन', subtopics: 'Accuracy, consistency, relevance, robustness' },
        ],
      },
      {
        code: '5B',
        titleEn: 'LLM APIs & Integration',
        titleNe: 'LLM API र एकीकरण',
        chapters: [
          { id: '5.11', moduleCode: '5B', titleEn: 'API Architecture', titleNe: 'API संरचना', subtopics: 'Providers, endpoints, requests, responses' },
          { id: '5.12', moduleCode: '5B', titleEn: 'API Authentication', titleNe: 'API प्रमाणीकरण', subtopics: 'API keys, secrets, env vars, least privilege' },
          { id: '5.13', moduleCode: '5B', titleEn: 'Text Generation APIs', titleNe: 'टेक्स्ट जेनेरेसन API', subtopics: 'Messages, parameters, response parsing' },
          { id: '5.14', moduleCode: '5B', titleEn: 'Streaming Responses', titleNe: 'स्ट्रिमिङ उत्तर', subtopics: 'Server-sent events, streaming interfaces' },
          { id: '5.15', moduleCode: '5B', titleEn: 'Function & Tool Calling', titleNe: 'फंक्सन र टुल कलिङ', subtopics: 'Tool schemas, validation, execution, result handling' },
          { id: '5.16', moduleCode: '5B', titleEn: 'Structured Generation', titleNe: 'संरचित जेनेरेसन', subtopics: 'Typed outputs, schema enforcement, validation' },
          { id: '5.17', moduleCode: '5B', titleEn: 'Conversation Management', titleNe: 'संवाद व्यवस्थापन', subtopics: 'Sessions, history, state, retention' },
          { id: '5.18', moduleCode: '5B', titleEn: 'Error Handling', titleNe: 'त्रुटि व्यवस्थापन', subtopics: 'Rate limits, retries, timeouts, idempotency' },
          { id: '5.19', moduleCode: '5B', titleEn: 'API Cost Management', titleNe: 'API लागत व्यवस्थापन', subtopics: 'Token tracking, budgets, quotas, cost controls' },
          { id: '5.20', moduleCode: '5B', titleEn: 'Provider Abstraction', titleNe: 'प्रोभाइडर एब्स्ट्र्याक्सन', subtopics: 'Adapters, routing, fallback, portability', interactiveChapterId: 'ch-06-free-apis-openrouter' },
        ],
      },
      {
        code: '5C',
        titleEn: 'AI Application Development',
        titleNe: 'एआई एप्लिकेसन विकास',
        chapters: [
          { id: '5.21', moduleCode: '5C', titleEn: 'AI Application Architecture', titleNe: 'एआई एप आर्किटेक्चर', subtopics: 'Frontend, backend, model, database, storage' },
          { id: '5.22', moduleCode: '5C', titleEn: 'Python AI Backend', titleNe: 'पाइथन एआई ब्याकएन्ड', subtopics: 'FastAPI, Pydantic, async patterns' },
          { id: '5.23', moduleCode: '5C', titleEn: 'JavaScript AI Backend', titleNe: 'जाभास्क्रिप्ट एआई ब्याकएन्ड', subtopics: 'Node.js, API integration, validation' },
          { id: '5.24', moduleCode: '5C', titleEn: 'Web Frontend', titleNe: 'वेब फ्रन्टएन्ड', subtopics: 'React, Next.js, forms, streaming UI' },
          { id: '5.25', moduleCode: '5C', titleEn: 'Database Integration', titleNe: 'डेटाबेस एकीकरण', subtopics: 'PostgreSQL, Supabase, data modeling' },
          { id: '5.26', moduleCode: '5C', titleEn: 'Authentication', titleNe: 'प्रमाणीकरण र सुरक्षा', subtopics: 'Users, roles, sessions, authorization' },
          { id: '5.27', moduleCode: '5C', titleEn: 'File Processing', titleNe: 'फाइल प्रशोधन', subtopics: 'PDF, DOCX, CSV, images, extraction pipelines' },
          { id: '5.28', moduleCode: '5C', titleEn: 'AI Chat Interfaces', titleNe: 'एआई च्याट इन्टरफेस', subtopics: 'Conversations, citations, history, feedback' },
          { id: '5.29', moduleCode: '5C', titleEn: 'Deployment', titleNe: 'डिप्लोयमेन्ट', subtopics: 'Hosting, secrets, CI/CD, environments' },
          { id: '5.30', moduleCode: '5C', titleEn: 'Production Testing', titleNe: 'उत्पादन परीक्षण', subtopics: 'Unit, integration, E2E, load & failure tests' },
        ],
      },
    ],
  },
  {
    level: 6,
    id: 'level-6',
    stageEn: 'Advanced',
    stageNe: 'उच्च',
    titleEn: 'Advanced LLM Engineering, RAG & Autonomous AI Agents',
    titleNe: 'उच्च LLM इन्जिनियरिङ, RAG र स्वायत्त एआई एजेन्ट',
    durationWeeks: 8,
    objectiveEn: 'Develop AI systems that retrieve knowledge, use tools, execute multi-step workflows, and operate with explicit safeguards.',
    objectiveNe: 'ज्ञान खोज्ने (RAG), उपकरण चलाउने र सुरक्षित रूपमा बहु-चरणीय कार्य गर्ने एआई एजेन्ट प्रणाली विकास गर्नु।',
    assessmentSummaryEn: 'RAG evaluation report · Agent safety review · Automation lab · Advanced exam',
    assessmentSummaryNe: 'RAG मूल्याङ्कन रिपोर्ट · एजेन्ट सुरक्षा समीक्षा · अटोमेसन ल्याब · उच्च परीक्षा',
    practicalsEn: [
      'Company knowledge-base RAG assistant with access controls & citations.',
      'Multi-agent research assistant with planning and source verification.',
      '8-step controlled customer-support agent with human approval gate.',
      'Business workflow automation platform with monitoring & retries.',
    ],
    practicalsNe: [
      'पहुँच नियन्त्रण र स्रोत उद्धरण सहितको कम्पनी RAG सहायक।',
      'योजना र स्रोत प्रमाणीकरण सहितको बहु-एजेन्ट अनुसन्धान प्रणाली।',
      'मानव स्वीकृति सहितको ८-चरणीय नियन्त्रित ग्राहक सेवा एजेन्ट।',
      'निगरानी र पुनःप्रयास सहितको व्यवसाय अटोमेसन प्लेटफर्म।',
    ],
    credentialEn: 'Advanced AI Systems Certificate',
    credentialNe: 'उच्च एआई प्रणाली प्रमाणपत्र',
    modules: [
      {
        code: '6A',
        titleEn: 'Retrieval-Augmented Generation (RAG)',
        titleNe: 'रिट्रिभल-अग्मेन्टेड जेनेरेसन (RAG)',
        chapters: [
          { id: '6.1', moduleCode: '6A', titleEn: 'RAG Fundamentals', titleNe: 'RAG आधारभूत', subtopics: 'Motivation, architecture, retrieval vs memory' },
          { id: '6.2', moduleCode: '6A', titleEn: 'Data Ingestion', titleNe: 'डेटा इन्जेसन', subtopics: 'Documents, websites, databases, connectors, permissions' },
          { id: '6.3', moduleCode: '6A', titleEn: 'Document Parsing', titleNe: 'कागजात पार्सिङ र OCR', subtopics: 'Text extraction, OCR, layout, metadata' },
          { id: '6.4', moduleCode: '6A', titleEn: 'Chunking Strategies', titleNe: 'चङ्किङ रणनीतिहरू', subtopics: 'Fixed, recursive, semantic, overlap, trade-offs' },
          { id: '6.5', moduleCode: '6A', titleEn: 'Embedding Models', titleNe: 'इम्बेडिङ मोडलहरू', subtopics: 'Dense embeddings, model choice, multilingual' },
          { id: '6.6', moduleCode: '6A', titleEn: 'Vector Databases', titleNe: 'भेक्टर डेटाबेसहरू', subtopics: 'pgvector, Pinecone, Qdrant, Weaviate, indexing' },
          { id: '6.7', moduleCode: '6A', titleEn: 'Similarity Search', titleNe: 'समानता खोज (Similarity)', subtopics: 'Cosine similarity, nearest neighbors, distance metrics' },
          { id: '6.8', moduleCode: '6A', titleEn: 'Retrieval Optimization', titleNe: 'रिट्रिभल अनुकूलन', subtopics: 'Hybrid search, filters, query expansion' },
          { id: '6.9', moduleCode: '6A', titleEn: 'Reranking', titleNe: 'रिर्‍याङ्किङ', subtopics: 'Candidate retrieval, reranker models, relevance' },
          { id: '6.10', moduleCode: '6A', titleEn: 'RAG Generation', titleNe: 'RAG उत्तर उत्पादन', subtopics: 'Context construction, grounded answers, citations' },
          { id: '6.11', moduleCode: '6A', titleEn: 'Advanced RAG', titleNe: 'उच्च RAG', subtopics: 'Query rewriting, multi-query, hierarchical retrieval' },
          { id: '6.12', moduleCode: '6A', titleEn: 'RAG Evaluation', titleNe: 'RAG मूल्याङ्कन', subtopics: 'Recall, precision, faithfulness, answer relevance' },
        ],
      },
      {
        code: '6B',
        titleEn: 'AI Agents',
        titleNe: 'एआई एजेन्ट प्रणाली',
        chapters: [
          { id: '6.13', moduleCode: '6B', titleEn: 'Agent Fundamentals', titleNe: 'एजेन्ट आधारभूत', subtopics: 'Agents vs chatbots, autonomy, bounded tasks', interactiveChapterId: 'ch-08-ai-agents-automation' },
          { id: '6.14', moduleCode: '6B', titleEn: 'Agent Architecture', titleNe: 'एजेन्ट संरचना', subtopics: 'Model, tools, state, environment, policy' },
          { id: '6.15', moduleCode: '6B', titleEn: 'Planning', titleNe: 'कार्य योजना (Planning)', subtopics: 'Task decomposition, plan generation, revision' },
          { id: '6.16', moduleCode: '6B', titleEn: 'Tool Calling', titleNe: 'टुल कलिङ', subtopics: 'APIs, browser tools, databases, permissions' },
          { id: '6.17', moduleCode: '6B', titleEn: 'Agent Memory', titleNe: 'एजेन्ट मेमोरी', subtopics: 'Short-term, long-term, retrieval, retention' },
          { id: '6.18', moduleCode: '6B', titleEn: 'Agent State', titleNe: 'एजेन्ट स्टेट', subtopics: 'Persistence, checkpoints, recovery' },
          { id: '6.19', moduleCode: '6B', titleEn: 'Agent Workflows', titleNe: 'एजेन्ट वर्कफ्लो', subtopics: 'Sequential, conditional, parallel, loops' },
          { id: '6.20', moduleCode: '6B', titleEn: 'Multi-Agent Systems', titleNe: 'बहु-एजेन्ट प्रणाली', subtopics: 'Specialists, delegation, coordination, failure modes' },
          { id: '6.21', moduleCode: '6B', titleEn: 'Agent Orchestration', titleNe: 'एजेन्ट अर्केस्ट्रेसन', subtopics: 'LangGraph & stateful orchestration patterns' },
          { id: '6.22', moduleCode: '6B', titleEn: 'Human-in-the-Loop', titleNe: 'मानव-इन-द-लुप (HITL)', subtopics: 'Approvals, supervision, intervention, escalation' },
          { id: '6.23', moduleCode: '6B', titleEn: 'Agent Reliability', titleNe: 'एजेन्ट विश्वसनीयता', subtopics: 'Limits, stop conditions, retries, idempotency' },
          { id: '6.24', moduleCode: '6B', titleEn: 'Agent Security', titleNe: 'एजेन्ट सुरक्षा', subtopics: 'Permissions, tool allowlists, isolation, audit trails' },
        ],
      },
      {
        code: '6C',
        titleEn: 'AI Automation Engineering',
        titleNe: 'एआई अटोमेसन इन्जिनियरिङ',
        chapters: [
          { id: '6.25', moduleCode: '6C', titleEn: 'Automation Fundamentals', titleNe: 'अटोमेसन आधारभूत', subtopics: 'Events, triggers, actions, state', interactiveChapterId: 'ch-08-ai-agents-automation' },
          { id: '6.26', moduleCode: '6C', titleEn: 'Workflow Automation', titleNe: 'वर्कफ्लो अटोमेसन (n8n)', subtopics: 'n8n, webhooks, integrations, credentials', interactiveChapterId: 'ch-08-ai-agents-automation' },
          { id: '6.27', moduleCode: '6C', titleEn: 'Business Process Automation', titleNe: 'व्यावसायिक प्रक्रिया अटोमेसन', subtopics: 'CRM, ERP, support, approvals' },
          { id: '6.28', moduleCode: '6C', titleEn: 'WhatsApp Automation', titleNe: 'WhatsApp अटोमेसन', subtopics: 'Meta APIs, templates, webhooks, policy constraints' },
          { id: '6.29', moduleCode: '6C', titleEn: 'Email Automation', titleNe: 'इमेल अटोमेसन', subtopics: 'Classification, drafting, routing, approval' },
          { id: '6.30', moduleCode: '6C', titleEn: 'Browser Automation', titleNe: 'ब्राउजर अटोमेसन', subtopics: 'Browser tasks, authorization, limits' },
          { id: '6.31', moduleCode: '6C', titleEn: 'AI Workflow Orchestration', titleNe: 'एआई वर्कफ्लो अर्केस्ट्रेसन', subtopics: 'Models, APIs, deterministic rules, state' },
          { id: '6.32', moduleCode: '6C', titleEn: 'Autonomous Business Ops', titleNe: 'स्वायत्त व्यावसायिक सञ्चालन', subtopics: 'Boundaries, approvals, rollback, escalation' },
          { id: '6.33', moduleCode: '6C', titleEn: 'Automation Monitoring', titleNe: 'अटोमेसन निगरानी', subtopics: 'Logs, failures, alerts, metrics' },
          { id: '6.34', moduleCode: '6C', titleEn: 'Automation Security', titleNe: 'अटोमेसन सुरक्षा', subtopics: 'Secrets, scopes, access control, data handling' },
        ],
      },
      {
        code: '6D',
        titleEn: 'Advanced AI Engineering',
        titleNe: 'उच्च एआई इन्जिनियरिङ',
        chapters: [
          { id: '6.35', moduleCode: '6D', titleEn: 'Fine-tuning Techniques', titleNe: 'फाइन-ट्युनिङ प्रविधि', subtopics: 'Supervised fine-tuning, data quality, evaluation' },
          { id: '6.36', moduleCode: '6D', titleEn: 'Parameter-Efficient Fine-tuning', titleNe: 'PEFT / LoRA / QLoRA', subtopics: 'LoRA, QLoRA, adapters' },
          { id: '6.37', moduleCode: '6D', titleEn: 'Quantization', titleNe: 'क्वान्टाइजेसन (INT8/INT4)', subtopics: 'INT8, INT4, quality & memory trade-offs' },
          { id: '6.38', moduleCode: '6D', titleEn: 'Local Model Deployment', titleNe: 'स्थानीय मोडल डिप्लोयमेन्ट', subtopics: 'GPUs, VRAM, serving, batching', interactiveChapterId: 'ch-07-local-ollama-privacy' },
          { id: '6.39', moduleCode: '6D', titleEn: 'LLM Evaluation', titleNe: 'LLM मूल्याङ्कन', subtopics: 'Benchmarks, test sets, human eval, task metrics' },
          { id: '6.40', moduleCode: '6D', titleEn: 'LLMOps', titleNe: 'LLMOps व्यवस्थापन', subtopics: 'Versioning, tracing, monitoring, release mgmt' },
          { id: '6.41', moduleCode: '6D', titleEn: 'Model Optimization', titleNe: 'मोडेल गति अनुकूलन', subtopics: 'Latency, throughput, caching, batching' },
          { id: '6.42', moduleCode: '6D', titleEn: 'AI Security & Governance', titleNe: 'एआई सुरक्षा र शासन', subtopics: 'Data leakage, injection, governance, incident response' },
        ],
      },
    ],
  },
  {
    level: 7,
    id: 'level-7',
    stageEn: 'Advanced / Professional',
    stageNe: 'उच्च / व्यावसायिक',
    titleEn: 'AI Product Engineering, SaaS & Commercial Platforms',
    titleNe: 'एआई उत्पादन इन्जिनियरिङ र SaaS प्लेटफर्म निर्माण',
    durationWeeks: 6,
    objectiveEn: 'Turn AI capabilities into secure, maintainable, and commercially usable software products.',
    objectiveNe: 'एआई क्षमतालाई सुरक्षित, दिगो र व्यावसायिक रूपमा प्रयोगयोग्य सफ्टवेयर उत्पादनमा बदल्नु।',
    assessmentSummaryEn: 'PRD · Architecture · DB schema · Working app · Tests · Security checklist · Demo',
    assessmentSummaryNe: 'PRD · आर्किटेक्चर · डेटाबेस स्किमा · चालु एप · परीक्षण · सुरक्षा जाँच · डेमो',
    practicalsEn: [
      'Multi-tenant AI chatbot SaaS with tenant isolation & usage limits.',
      'Document intelligence SaaS with file permissions & citations.',
      'Commercial AI API service with keys, quotas, billing & analytics.',
    ],
    practicalsNe: [
      'टेनान्ट आइसोलेसन र सीमा सहितको बहु-प्रयोगकर्ता AI च्याटबोट SaaS।',
      'फाइल अनुमति र स्रोत उद्धरण सहितको डकुमेन्ट इन्टेलिजेन्स SaaS।',
      'कुञ्जी, कोटा, बिलिङ र एनालिटिक्स सहितको व्यावसायिक AI API सेवा।',
    ],
    credentialEn: 'AI Product Engineer Certificate',
    credentialNe: 'एआई प्रोडक्ट इन्जिनियर प्रमाणपत्र',
    modules: [
      {
        code: '7A',
        titleEn: 'Product Planning & Architecture',
        titleNe: 'उत्पादन योजना र आर्किटेक्चर',
        chapters: [
          { id: '7.1', moduleCode: '7A', titleEn: 'Product Discovery', titleNe: 'उत्पादन खोजी', subtopics: 'Customer problems, interviews, unmet needs, evidence' },
          { id: '7.2', moduleCode: '7A', titleEn: 'Market Research', titleNe: 'बजार अनुसन्धान', subtopics: 'Competitors, sizing, segmentation, validation' },
          { id: '7.3', moduleCode: '7A', titleEn: 'Product Requirements', titleNe: 'उत्पादन आवश्यकताहरू (PRD)', subtopics: 'PRD, user stories, acceptance criteria, NFRs' },
          { id: '7.4', moduleCode: '7A', titleEn: 'MVP Development', titleNe: 'MVP विकास', subtopics: 'Scope, prioritization, release criteria, iteration' },
          { id: '7.5', moduleCode: '7A', titleEn: 'System Architecture', titleNe: 'सिस्टम आर्किटेक्चर', subtopics: 'Monolith, modular monolith, microservices, events' },
          { id: '7.6', moduleCode: '7A', titleEn: 'Multi-Tenant Architecture', titleNe: 'मल्टी-टेनान्ट संरचना', subtopics: 'Tenant isolation, context, configuration' },
          { id: '7.7', moduleCode: '7A', titleEn: 'Database Design', titleNe: 'डेटाबेस डिजाइन', subtopics: 'Schemas, relationships, indexing, migrations' },
          { id: '7.8', moduleCode: '7A', titleEn: 'API Design', titleNe: 'API डिजाइन', subtopics: 'REST, webhooks, versioning, idempotency' },
          { id: '7.9', moduleCode: '7A', titleEn: 'AI Model Architecture', titleNe: 'एआई मोडल संरचना', subtopics: 'Provider abstraction, routing, fallback, policies' },
        ],
      },
      {
        code: '7B',
        titleEn: 'Full-Stack AI Development',
        titleNe: 'फुल-स्ट्याक एआई विकास',
        chapters: [
          { id: '7.10', moduleCode: '7B', titleEn: 'Frontend Engineering', titleNe: 'फ्रन्टएन्ड इन्जिनियरिङ', subtopics: 'Next.js, React, responsive & accessible UI' },
          { id: '7.11', moduleCode: '7B', titleEn: 'Backend Engineering', titleNe: 'ब्याकएन्ड इन्जिनियरिङ', subtopics: 'Node.js, FastAPI, domain logic, queues' },
          { id: '7.12', moduleCode: '7B', titleEn: 'Database Engineering', titleNe: 'डेटाबेस इन्जिनियरिङ', subtopics: 'PostgreSQL, Supabase, RLS, backups' },
          { id: '7.13', moduleCode: '7B', titleEn: 'Storage Architecture', titleNe: 'स्टोरेज संरचना (R2)', subtopics: 'R2, object storage, lifecycle, secure file access' },
          { id: '7.14', moduleCode: '7B', titleEn: 'Authentication & Authorization', titleNe: 'प्रमाणीकरण र RBAC', subtopics: 'Login, RBAC, MFA, sessions, least privilege' },
          { id: '7.15', moduleCode: '7B', titleEn: 'Payment Integration', titleNe: 'भुक्तानी एकीकरण', subtopics: 'Subscriptions, invoices, webhooks, reconciliation' },
          { id: '7.16', moduleCode: '7B', titleEn: 'Usage Metering', titleNe: 'प्रयोग मापन (Metering)', subtopics: 'Token usage, quotas, credits, tenant limits' },
          { id: '7.17', moduleCode: '7B', titleEn: 'Admin Dashboard', titleNe: 'एडमिन ड्यासबोर्ड', subtopics: 'Users, tenants, plans, configuration, moderation' },
          { id: '7.18', moduleCode: '7B', titleEn: 'Customer Dashboard', titleNe: 'ग्राहक ड्यासबोर्ड', subtopics: 'Usage, integrations, billing, settings' },
          { id: '7.19', moduleCode: '7B', titleEn: 'Security Engineering', titleNe: 'सुरक्षा इन्जिनियरिङ', subtopics: 'Encryption, access control, audit logs, threat modeling' },
          { id: '7.20', moduleCode: '7B', titleEn: 'Testing', titleNe: 'परीक्षण (Testing)', subtopics: 'Unit, integration, E2E, security, load tests' },
          { id: '7.21', moduleCode: '7B', titleEn: 'Deployment', titleNe: 'डिप्लोयमेन्ट र CI/CD', subtopics: 'CI/CD, domains, hosting, secrets, backups' },
          { id: '7.22', moduleCode: '7B', titleEn: 'Scalability', titleNe: 'स्केलेबिलिटी', subtopics: 'Queues, workers, caching, observability, capacity' },
        ],
      },
      {
        code: '7C',
        titleEn: 'AI Product Categories',
        titleNe: 'एआई उत्पादनका प्रकारहरू',
        chapters: [
          { id: '7.23', moduleCode: '7C', titleEn: 'AI Chatbot SaaS', titleNe: 'AI च्याटबोट SaaS', subtopics: 'Tenant chatbot builder, channels, knowledge sources' },
          { id: '7.24', moduleCode: '7C', titleEn: 'AI Writing SaaS', titleNe: 'AI लेखन SaaS', subtopics: 'Content workflows, templates, brand voice, review' },
          { id: '7.25', moduleCode: '7C', titleEn: 'AI Document SaaS', titleNe: 'AI कागजात SaaS', subtopics: 'Ingestion, extraction, question answering' },
          { id: '7.26', moduleCode: '7C', titleEn: 'AI Image Platform', titleNe: 'AI छवि प्लेटफर्म', subtopics: 'Generation APIs, editing workflows, moderation' },
          { id: '7.27', moduleCode: '7C', titleEn: 'AI Voice Platform', titleNe: 'AI आवाज प्लेटफर्म', subtopics: 'Speech recognition, synthesis, consent, latency' },
          { id: '7.28', moduleCode: '7C', titleEn: 'AI Video Platform', titleNe: 'AI भिडियो प्लेटफर्म', subtopics: 'Generation, processing, storage, rights' },
          { id: '7.29', moduleCode: '7C', titleEn: 'AI Agent Platform', titleNe: 'AI एजेन्ट प्लेटफर्म', subtopics: 'Agent config, tools, policies, logs' },
          { id: '7.30', moduleCode: '7C', titleEn: 'AI Automation SaaS', titleNe: 'AI अटोमेसन SaaS', subtopics: 'Workflow builder, execution, retries, integrations' },
          { id: '7.31', moduleCode: '7C', titleEn: 'AI Analytics Platform', titleNe: 'AI एनालिटिक्स प्लेटफर्म', subtopics: 'Reporting, prediction, dashboards, governance' },
          { id: '7.32', moduleCode: '7C', titleEn: 'Vertical AI Products', titleNe: 'विशिष्ट क्षेत्रीय AI उत्पादन', subtopics: 'Hospitality, retail, education, professional services', interactiveChapterId: 'ch-10-nepal-ai-industries' },
        ],
      },
    ],
  },
  {
    level: 8,
    id: 'level-8',
    stageEn: 'Professional / Entrepreneurial',
    stageNe: 'व्यावसायिक / उद्यमशील',
    titleEn: 'AI Entrepreneurship, Monetization & Business Scaling',
    titleNe: 'एआई उद्यमशीलता, मुद्रीकरण र व्यवसाय विस्तार',
    durationWeeks: 4,
    objectiveEn: 'Identify real customer problems, create a viable AI offering, price it responsibly, acquire customers, and scale sustainably.',
    objectiveNe: 'वास्तविक ग्राहक समस्या पहिचान गरी दिगो एआई उत्पादन/सेवा निर्माण, मूल्य निर्धारण र विस्तार गर्नु।',
    assessmentSummaryEn: 'Final Business Project: Validated MVP, cost model, pricing & go-to-market plan',
    assessmentSummaryNe: 'अन्तिम व्यावसायिक प्रोजेक्ट: प्रमाणित MVP, लागत मोडेल र बजार योजना',
    practicalsEn: [
      'Validate customer problem with real interviews and build a working MVP.',
      'Prepare token unit-economics, cost calculation, and tiered NPR/USD pricing.',
      'Deliver live commercial pitch & go-to-market proposal.',
    ],
    practicalsNe: [
      'ग्राहक अन्तर्वार्ता मार्फत समस्या प्रमाणित गरी MVP तयार गर्नुहोस्।',
      'टोकन लागत र NPR/USD मूल्य निर्धारण मोडेल तयार गर्नुहोस्।',
      'व्यावसायिक प्रस्तुति र बजार विस्तार योजना पेश गर्नुहोस्।',
    ],
    credentialEn: 'AI Entrepreneur Certificate & Programme Diploma',
    credentialNe: 'एआई उद्यमी प्रमाणपत्र र कार्यक्रम डिप्लोमा',
    modules: [
      {
        code: '8A',
        titleEn: 'AI Business Models',
        titleNe: 'एआई व्यावसायिक मोडेलहरू',
        chapters: [
          { id: '8.1', moduleCode: '8A', titleEn: 'AI Business Opportunities', titleNe: 'एआई व्यवसाय अवसरहरू', subtopics: 'Market gaps, customer pain, problem selection', interactiveChapterId: 'ch-11-business-monetization-plan' },
          { id: '8.2', moduleCode: '8A', titleEn: 'AI Consulting', titleNe: 'एआई परामर्श सेवा', subtopics: 'AI audits, strategy, implementation, advisory' },
          { id: '8.3', moduleCode: '8A', titleEn: 'AI Development Agency', titleNe: 'एआई विकास एजेन्सी', subtopics: 'Custom apps, delivery, maintenance' },
          { id: '8.4', moduleCode: '8A', titleEn: 'AI Automation Agency', titleNe: 'एआई अटोमेसन एजेन्सी', subtopics: 'Workflow discovery, integrations, managed ops' },
          { id: '8.5', moduleCode: '8A', titleEn: 'SaaS Business', titleNe: 'SaaS व्यवसाय मोडेल', subtopics: 'Recurring revenue, PMF, retention' },
          { id: '8.6', moduleCode: '8A', titleEn: 'AI API Business', titleNe: 'AI API व्यवसाय', subtopics: 'Usage-based billing, DX, quotas' },
          { id: '8.7', moduleCode: '8A', titleEn: 'AI Marketplace', titleNe: 'AI मार्केटप्लेस', subtopics: 'Templates, agents, integrations, QC' },
          { id: '8.8', moduleCode: '8A', titleEn: 'AI Education Business', titleNe: 'एआई शिक्षा व्यवसाय', subtopics: 'Courses, cohorts, certification, corporate training' },
          { id: '8.9', moduleCode: '8A', titleEn: 'White-Label AI', titleNe: 'ह्वाइट-लेबल एआई', subtopics: 'Branded deployments, licensing, support boundaries' },
          { id: '8.10', moduleCode: '8A', titleEn: 'Enterprise AI', titleNe: 'इन्टरप्राइज एआई', subtopics: 'Contracts, deployment, security, procurement' },
        ],
      },
      {
        code: '8B',
        titleEn: 'Pricing & Revenue Engineering',
        titleNe: 'मूल्य निर्धारण र राजस्व इन्जिनियरिङ',
        chapters: [
          { id: '8.11', moduleCode: '8B', titleEn: 'Pricing Models', titleNe: 'मूल्य निर्धारण मोडेल', subtopics: 'Subscription, usage-based, licensing, retainers' },
          { id: '8.12', moduleCode: '8B', titleEn: 'Token Economics', titleNe: 'टोकन अर्थशास्त्र', subtopics: 'Input/output costs, model mix, usage patterns' },
          { id: '8.13', moduleCode: '8B', titleEn: 'Cost Calculation', titleNe: 'लागत गणना', subtopics: 'API, compute, hosting, storage, support, fees' },
          { id: '8.14', moduleCode: '8B', titleEn: 'Pricing Strategy', titleNe: 'मूल्य रणनीति', subtopics: 'Free, Basic, Pro, Enterprise, value-based pricing' },
          { id: '8.15', moduleCode: '8B', titleEn: 'Unit Economics', titleNe: 'युनिट इकोनोमिक्स', subtopics: 'CAC, LTV, gross margin, churn, payback' },
          { id: '8.16', moduleCode: '8B', titleEn: 'Billing Systems', titleNe: 'बिलिङ प्रणाली', subtopics: 'Payments, invoices, renewals, refunds, reconciliation' },
          { id: '8.17', moduleCode: '8B', titleEn: 'Revenue Analytics', titleNe: 'राजस्व विश्लेषण', subtopics: 'MRR, ARR, retention, expansion, cohort analysis' },
          { id: '8.18', moduleCode: '8B', titleEn: 'Financial Planning', titleNe: 'वित्तीय योजना', subtopics: 'Forecasting, cash flow, scenarios, profitability' },
        ],
      },
      {
        code: '8C',
        titleEn: 'Marketing & Sales',
        titleNe: 'मार्केटिङ र बिक्री',
        chapters: [
          { id: '8.19', moduleCode: '8C', titleEn: 'Brand Development', titleNe: 'ब्रान्ड विकास', subtopics: 'Positioning, differentiation, trust, messaging' },
          { id: '8.20', moduleCode: '8C', titleEn: 'Website & Landing Pages', titleNe: 'वेबसाइट र ल्यान्डिङ पेज', subtopics: 'Value prop, conversion, proof, accessibility' },
          { id: '8.21', moduleCode: '8C', titleEn: 'Lead Generation', titleNe: 'लिड जेनेरेसन', subtopics: 'SEO, content, social, partnerships, outbound' },
          { id: '8.22', moduleCode: '8C', titleEn: 'Sales Strategy', titleNe: 'बिक्री रणनीति', subtopics: 'B2B, B2C, discovery, qualification, proposals' },
          { id: '8.23', moduleCode: '8C', titleEn: 'Demos & Proposals', titleNe: 'डेमो र प्रस्तावना', subtopics: 'Demos, scope, ROI, commercial terms' },
          { id: '8.24', moduleCode: '8C', titleEn: 'Customer Onboarding', titleNe: 'ग्राहक अनबोर्डिङ', subtopics: 'Activation, setup, training, time-to-value' },
          { id: '8.25', moduleCode: '8C', titleEn: 'Customer Success', titleNe: 'ग्राहक सफलता', subtopics: 'Support, adoption, renewals, feedback' },
          { id: '8.26', moduleCode: '8C', titleEn: 'International Expansion', titleNe: 'अन्तर्राष्ट्रिय विस्तार', subtopics: 'Localization, payments, support, market entry' },
        ],
      },
      {
        code: '8D',
        titleEn: 'Scaling & Enterprise Operations',
        titleNe: 'विस्तार र इन्टरप्राइज सञ्चालन',
        chapters: [
          { id: '8.27', moduleCode: '8D', titleEn: 'Business Operations', titleNe: 'व्यवसाय सञ्चालन', subtopics: 'Processes, SOPs, service levels, quality' },
          { id: '8.28', moduleCode: '8D', titleEn: 'Hiring', titleNe: 'जनशक्ति भर्ती', subtopics: 'AI engineers, devs, product, sales, support' },
          { id: '8.29', moduleCode: '8D', titleEn: 'Partnership Development', titleNe: 'साझेदारी विकास', subtopics: 'Technology, distribution, channel, institutional' },
          { id: '8.30', moduleCode: '8D', titleEn: 'Legal & Compliance', titleNe: 'कानूनी र अनुपालन', subtopics: 'Contracts, privacy, IP, licensing', interactiveChapterId: 'ch-12-sovereign-capstone-blueprint' },
          { id: '8.31', moduleCode: '8D', titleEn: 'Enterprise Security', titleNe: 'इन्टरप्राइज सुरक्षा', subtopics: 'Governance, audits, vendor review, incident response' },
          { id: '8.32', moduleCode: '8D', titleEn: 'Scaling Infrastructure', titleNe: 'पूर्वाधार विस्तार', subtopics: 'Reliability, capacity, disaster recovery' },
          { id: '8.33', moduleCode: '8D', titleEn: 'Product Portfolio', titleNe: 'उत्पादन पोर्टफोलियो', subtopics: 'Multiple products, shared platform, risk' },
          { id: '8.34', moduleCode: '8D', titleEn: 'Long-Term Strategy', titleNe: 'दीर्घकालीन रणनीति', subtopics: 'Competitive advantage, innovation, defensibility', interactiveChapterId: 'ch-12-sovereign-capstone-blueprint' },
        ],
      },
    ],
  },
];

export const TOTAL_BLUEPRINT_WEEKS = BLUEPRINT_LEVELS.reduce((sum, l) => sum + l.durationWeeks, 0);
export const TOTAL_BLUEPRINT_CHAPTERS = BLUEPRINT_LEVELS.reduce(
  (sum, l) => sum + l.modules.reduce((ms, m) => ms + m.chapters.length, 0),
  0
);

export const BLUEPRINT_PROJECTS: BlueprintProject[] = [
  {
    number: '01',
    levelRange: 'Level 0–1',
    titleEn: 'Personal AI Assistant',
    titleNe: 'व्यक्तिगत एआई सहायक',
    outcomesEn: 'Prompting, model use, limitations',
    outcomesNe: 'प्रम्प्टिङ, मोडल प्रयोग र सीमाहरू',
    evidenceEn: 'Prompt log, comparison, reflection',
    evidenceNe: 'प्रम्प्ट लग, तुलना र अनुभव समीक्षा',
  },
  {
    number: '02',
    levelRange: 'Level 2',
    titleEn: 'AI Data Analyst',
    titleNe: 'एआई डेटा विश्लेषक',
    outcomesEn: 'Python, data cleaning, visualization',
    outcomesNe: 'पाइथन, डेटा सफाइ र चार्टिङ',
    evidenceEn: 'Notebook, dataset description, report',
    evidenceNe: 'नोटबुक, डेटा विवरण र रिपोर्ट',
  },
  {
    number: '03',
    levelRange: 'Level 5',
    titleEn: 'Document AI',
    titleNe: 'डकुमेन्ट एआई (PDF QA)',
    outcomesEn: 'File parsing, LLM API, grounded answers',
    outcomesNe: 'फाइल पार्सिङ, API र स्रोतमा आधारित उत्तर',
    evidenceEn: 'Working app, tests, source references',
    evidenceNe: 'चालु एप, परीक्षण र स्रोत सन्दर्भ',
  },
  {
    number: '04',
    levelRange: 'Level 6',
    titleEn: 'RAG Knowledge Assistant',
    titleNe: 'RAG ज्ञान सहायक',
    outcomesEn: 'Chunking, embeddings, retrieval, citations',
    outcomesNe: 'चङ्किङ, भेक्टर, खोज र उद्धरण',
    evidenceEn: 'Architecture, retrieval tests, evaluation',
    evidenceNe: 'संरचना, रिट्रिभल परीक्षण र मूल्याङ्कन',
  },
  {
    number: '05',
    levelRange: 'Level 6',
    titleEn: 'AI Agent',
    titleNe: 'एआई एजेन्ट प्रणाली',
    outcomesEn: 'Tools, state, planning, permissions',
    outcomesNe: 'उपकरण, स्टेट, योजना र अनुमति सुरक्षा',
    evidenceEn: 'Agent trace, safety tests, demo',
    evidenceNe: 'एजेन्ट ट्रेस, सुरक्षा परीक्षण र डेमो',
  },
  {
    number: '06',
    levelRange: 'Level 6',
    titleEn: 'Business Automation',
    titleNe: 'व्यावसायिक अटोमेसन',
    outcomesEn: 'Triggers, APIs, workflow state, monitoring',
    outcomesNe: 'ट्रिगर, API, वर्कफ्लो र निगरानी',
    evidenceEn: 'Workflow export, logs, failure tests',
    evidenceNe: 'वर्कफ्लो फाइल, लग र त्रुटि परीक्षण',
  },
  {
    number: '07',
    levelRange: 'Level 7',
    titleEn: 'Multi-Tenant AI SaaS',
    titleNe: 'मल्टी-टेनान्ट AI SaaS',
    outcomesEn: 'Auth, tenant isolation, metering, billing',
    outcomesNe: 'लग-इन, आइसोलेसन, कोटा र बिलिङ',
    evidenceEn: 'PRD, schema, test & security reports',
    evidenceNe: 'PRD, स्किमा, परीक्षण र सुरक्षा रिपोर्ट',
  },
  {
    number: '08',
    levelRange: 'Level 8',
    titleEn: 'Commercial AI Startup',
    titleNe: 'व्यावसायिक एआई स्टार्टअप',
    outcomesEn: 'Validation, pricing, sales, operations',
    outcomesNe: 'प्रमाणीकरण, मूल्य, बिक्री र सञ्चालन',
    evidenceEn: 'MVP, customer evidence, business plan',
    evidenceNe: 'MVP, ग्राहक प्रमाण र व्यवसाय योजना',
  },
];

export const PROJECT_RUBRIC = [
  {
    criterionEn: 'Problem definition & user value',
    criterionNe: 'समस्या पहिचान र उपयोगकर्ता मूल्य',
    weight: 15,
    evidenceEn: 'Clear problem, user and success criteria',
    evidenceNe: 'स्पष्ट समस्या, प्रयोगकर्ता र सफलता मापदण्ड',
  },
  {
    criterionEn: 'Technical correctness',
    criterionNe: 'प्राविधिक शुद्धता र संरचना',
    weight: 25,
    evidenceEn: 'Architecture, implementation and integration',
    evidenceNe: 'आर्किटेक्चर, कार्यान्वयन र एकीकरण',
  },
  {
    criterionEn: 'Functionality & usability',
    criterionNe: 'कार्यक्षमता र सहज प्रयोग',
    weight: 20,
    evidenceEn: 'Working flows and understandable interface',
    evidenceNe: 'चल्ने कार्यप्रवाह र सरल इन्टरफेस',
  },
  {
    criterionEn: 'Testing & reliability',
    criterionNe: 'परीक्षण र विश्वसनीयता',
    weight: 15,
    evidenceEn: 'Tests, error handling and reproducibility',
    evidenceNe: 'परीक्षण, त्रुटि व्यवस्थापन र पुनःउत्पादनयोग्यता',
  },
  {
    criterionEn: 'Security & responsible AI',
    criterionNe: 'सुरक्षा र जिम्मेवार एआई',
    weight: 15,
    evidenceEn: 'Privacy, permissions, safety and limitations',
    evidenceNe: 'गोपनीयता, अनुमति, सुरक्षा र सीमाहरू',
  },
  {
    criterionEn: 'Documentation & presentation',
    criterionNe: 'डकुमेन्टेसन र प्रस्तुति',
    weight: 10,
    evidenceEn: 'Clear setup, decisions and demonstration',
    evidenceNe: 'स्पष्ट सेटअप, निर्णय र प्रस्तुति',
  },
];

export const PROJECT_SUBMISSION_ITEMS = [
  { en: 'Problem statement and intended users', ne: 'समस्या विवरण र लक्षित प्रयोगकर्ता' },
  { en: 'Product Requirements Document (PRD) & acceptance criteria', ne: 'उत्पादन आवश्यकता दस्तावेज (PRD) र मापदण्ड' },
  { en: 'Architecture diagram & technology decisions', ne: 'आर्किटेक्चर चित्र र प्रविधि निर्णय' },
  { en: 'Source code repository with setup instructions', ne: 'सेटअप निर्देशन सहितको सोर्स कोड' },
  { en: 'Database schema, migrations & data handling', ne: 'डेटाबेस स्किमा र डेटा व्यवस्थापन' },
  { en: 'Working application or reproducible prototype', ne: 'चालु एप्लिकेसन वा प्रोटोटाइप' },
  { en: 'Test report covering expected & failure scenarios', ne: 'अपेक्षित र त्रुटि अवस्थाको परीक्षण रिपोर्ट' },
  { en: 'Security and privacy checklist', ne: 'सुरक्षा र गोपनीयता चेकलिस्ट' },
  { en: 'Deployment and operations documentation', ne: 'डिप्लोयमेन्ट र सञ्चालन दस्तावेज' },
  { en: 'Demonstration video or live presentation', ne: 'डेमो भिडियो वा प्रत्यक्ष प्रस्तुति' },
];

export const BLUEPRINT_PATHWAYS: BlueprintPathway[] = [
  {
    id: 'ai-literacy',
    titleEn: 'AI Literacy',
    titleNe: 'एआई साक्षरता',
    sequence: '0 → 1 → selected 4',
    outcomeEn: 'AI use-case portfolio & responsible-use plan',
    outcomeNe: 'एआई प्रयोग पोर्टफोलियो र जिम्मेवार उपयोग योजना',
    levels: [0, 1, 4],
  },
  {
    id: 'ai-developer',
    titleEn: 'AI Developer',
    titleNe: 'एआई डेभलपर',
    sequence: '0 → 2 → 3 → 4 → 5 → selected 6–7',
    outcomeEn: 'Working LLM applications & engineering projects',
    outcomeNe: 'चालु LLM एप र इन्जिनियरिङ प्रोजेक्टहरू',
    levels: [0, 2, 3, 4, 5, 6, 7],
  },
  {
    id: 'ai-automation',
    titleEn: 'AI Automation Engineer',
    titleNe: 'एआई अटोमेसन इन्जिनियर',
    sequence: '0 → 1 → 2 foundations → 4 → 5 → 6 → 7',
    outcomeEn: 'Automated workflows & controlled agent systems',
    outcomeNe: 'स्वचालित वर्कफ्लो र सुरक्षित एजेन्ट प्रणाली',
    levels: [0, 1, 2, 4, 5, 6, 7],
  },
  {
    id: 'ai-product-builder',
    titleEn: 'AI Product Builder',
    titleNe: 'एआई उत्पादन निर्माता',
    sequence: '1 → 4 → 5 → 6 → 7 → 8',
    outcomeEn: 'Deployed SaaS MVP & commercial product plan',
    outcomeNe: 'डिप्लोय गरिएको SaaS MVP र उत्पादन योजना',
    levels: [1, 4, 5, 6, 7, 8],
  },
  {
    id: 'ai-entrepreneur',
    titleEn: 'AI Entrepreneur',
    titleNe: 'एआई उद्यमी',
    sequence: '1 → 4 → 6 → 7 → 8',
    outcomeEn: 'Validated business offer & commercial demo',
    outcomeNe: 'प्रमाणित व्यावसायिक प्रस्ताव र डेमो',
    levels: [1, 4, 6, 7, 8],
  },
];

export const BLUEPRINT_CREDENTIALS: BlueprintCredential[] = [
  { id: 'c1', levelTag: 'Level 0–1', titleEn: 'AI Foundations Certificate', titleNe: 'एआई फाउन्डेसन प्रमाणपत्र', evidenceEn: 'Pass Levels 0–1 assessments & applied AI use-case', evidenceNe: 'तह ०–१ परीक्षा उत्तीर्ण र व्यावहारिक केस स्टडी' },
  { id: 'c2', levelTag: 'Level 2', titleEn: 'AI & Data Foundations Certificate', titleNe: 'एआई र डेटा फाउन्डेसन प्रमाणपत्र', evidenceEn: 'Pass Level 2 assessments & data analysis project', evidenceNe: 'तह २ परीक्षा र डेटा विश्लेषण प्रोजेक्ट' },
  { id: 'c3', levelTag: 'Level 3', titleEn: 'Machine Learning Foundations Certificate', titleNe: 'मेसिन लर्निङ प्रमाणपत्र', evidenceEn: 'Pass Level 3 exam & ML model project', evidenceNe: 'तह ३ परीक्षा र ML मोडेल प्रोजेक्ट' },
  { id: 'c4', levelTag: 'Level 4', titleEn: 'Generative AI & LLM Certificate', titleNe: 'जेनेरेटिभ एआई र LLM प्रमाणपत्र', evidenceEn: 'Pass Level 4 exam & LLM laboratory', evidenceNe: 'तह ४ परीक्षा र LLM प्रयोगशाला' },
  { id: 'c5', levelTag: 'Level 5', titleEn: 'LLM Application Developer Certificate', titleNe: 'LLM एप डेभलपर प्रमाणपत्र', evidenceEn: 'Pass Level 5 exam & deployed AI application', evidenceNe: 'तह ५ परीक्षा र डिप्लोय गरिएको AI एप' },
  { id: 'c6', levelTag: 'Level 6', titleEn: 'Advanced AI Systems Certificate', titleNe: 'उच्च एआई प्रणाली प्रमाणपत्र', evidenceEn: 'Pass Level 6 exam & RAG/agent project', evidenceNe: 'तह ६ परीक्षा र RAG/एजेन्ट प्रोजेक्ट' },
  { id: 'c7', levelTag: 'Level 7', titleEn: 'AI Product Engineer Certificate', titleNe: 'एआई प्रोडक्ट इन्जिनियर प्रमाणपत्र', evidenceEn: 'Pass Level 7 assessment & production product', evidenceNe: 'तह ७ मूल्याङ्कन र व्यावसायिक उत्पादन' },
  { id: 'c8', levelTag: 'Level 8', titleEn: 'AI Entrepreneur Certificate', titleNe: 'एआई उद्यमी प्रमाणपत्र', evidenceEn: 'Pass Level 8 capstone & business pitch', evidenceNe: 'तह ८ क्यापस्टोन र व्यवसाय प्रस्तुति' },
  { id: 'c9', levelTag: 'Full Programme', titleEn: 'Professional AI & LLM Programme Certificate', titleNe: 'व्यावसायिक AI र LLM कार्यक्रम डिप्लोमा', evidenceEn: 'Complete required levels, capstone, viva & thresholds', evidenceNe: 'सबै आवश्यक तह, क्यापस्टोन र भाइभा उत्तीर्ण' },
];

export const COMPREHENSIVE_EXAM_DOMAINS: BlueprintExamDomain[] = [
  { domainEn: 'AI & ML Fundamentals', domainNe: 'AI र ML आधारभूत', marks: 10 },
  { domainEn: 'Generative AI & LLMs', domainNe: 'जेनेरेटिभ AI र LLM', marks: 15 },
  { domainEn: 'Prompt Engineering & APIs', domainNe: 'प्रम्प्ट इन्जिनियरिङ र API', marks: 10 },
  { domainEn: 'RAG & AI Agents', domainNe: 'RAG र AI एजेन्ट', marks: 15 },
  { domainEn: 'Automation & Integration', domainNe: 'अटोमेसन र एकीकरण', marks: 10 },
  { domainEn: 'Product Development', domainNe: 'उत्पादन विकास (SaaS)', marks: 15 },
  { domainEn: 'Security, Testing & Deployment', domainNe: 'सुरक्षा, परीक्षण र डिप्लोयमेन्ट', marks: 10 },
  { domainEn: 'Monetization & Entrepreneurship', domainNe: 'मुद्रीकरण र उद्यमशीलता', marks: 15 },
];

export const GRADING_SCALE = [
  { score: '90–100', gradeEn: 'Distinction', gradeNe: 'विशिष्ट (Distinction)', meaningEn: 'Excellent', meaningNe: 'उत्कृष्ट' },
  { score: '80–89', gradeEn: 'Merit', gradeNe: 'मेरिट (Merit)', meaningEn: 'Very Good', meaningNe: 'अति उत्तम' },
  { score: '70–79', gradeEn: 'Pass', gradeNe: 'उत्तीर्ण (Pass)', meaningEn: 'Competent', meaningNe: 'सक्षम' },
  { score: 'Below 70', gradeEn: 'Not Passed', gradeNe: 'अनुत्तीर्ण', meaningEn: 'Remediation required', meaningNe: 'पुनः अभ्यास आवश्यक' },
];

export const BLUEPRINT_SAMPLE_QUESTIONS: BlueprintSampleQuestion[] = [
  {
    id: 'bp-q1',
    topicTag: 'Level 4 · LLMs',
    questionEn: 'What is the primary purpose of a Large Language Model?',
    questionNe: 'लार्ज ल्याङ्ग्वेज मोडल (LLM) को मुख्य उद्देश्य के हो?',
    optionsEn: ['Store files', 'Predict and generate language tokens', 'Operate computer hardware', 'Replace every database'],
    optionsNe: ['फाइलहरू भण्डारण गर्नु', 'भाषाका टोकनहरू अनुमान र उत्पादन गर्नु', 'कम्प्युटर हार्डवेयर चलाउनु', 'सबै डेटाबेस विस्थापित गर्नु'],
    correctIndex: 1,
    explanationEn: 'LLMs generate token sequences based on learned patterns and their input context.',
    explanationNe: 'LLM ले सिकेको ढाँचा र इनपुट सन्दर्भको आधारमा अर्को टोकन अनुमान र उत्पादन गर्छ।',
  },
  {
    id: 'bp-q2',
    topicTag: 'Level 6 · RAG',
    questionEn: 'What does RAG stand for?',
    questionNe: 'RAG को पूरा रूप के हो?',
    optionsEn: ['Random AI Generation', 'Retrieval-Augmented Generation', 'Recursive Agent Gateway', 'Real-time Algorithm Generator'],
    optionsNe: ['Random AI Generation', 'Retrieval-Augmented Generation', 'Recursive Agent Gateway', 'Real-time Algorithm Generator'],
    correctIndex: 1,
    explanationEn: 'RAG retrieves relevant external information and supplies it to a generative model.',
    explanationNe: 'RAG ले बाह्य विश्वसनीय स्रोतबाट सान्दर्भिक जानकारी खोजेर जेनेरेटिभ मोडललाई उपलब्ध गराउँछ।',
  },
  {
    id: 'bp-q3',
    topicTag: 'Level 6 · Vectors',
    questionEn: 'Which technology is commonly used to store and search vector embeddings?',
    questionNe: 'भेक्टर Embeddings भण्डारण र खोज गर्न कुन प्रविधि प्रयोग हुन्छ?',
    optionsEn: ['Vector database', 'Image editor', 'Spreadsheet only', 'Web browser'],
    optionsNe: ['भेक्टर डेटाबेस (Vector Database)', 'छवि सम्पादक', 'केवल स्प्रेडसिट', 'वेब ब्राउजर'],
    correctIndex: 0,
    explanationEn: 'Vector databases support similarity search over numerical representations.',
    explanationNe: 'भेक्टर डेटाबेसले अंकमा रूपान्तरित अर्थगत समानता खोजलाई छिटो बनाउँछ।',
  },
  {
    id: 'bp-q4',
    topicTag: 'Level 4 · Fine-Tuning',
    questionEn: 'What is the main purpose of fine-tuning?',
    questionNe: 'फाइन-ट्युनिङ (Fine-tuning) को मुख्य उद्देश्य के हो?',
    optionsEn: ['Increase screen resolution', 'Adapt a pretrained model to a task or behavior', 'Back up a database', 'Improve internet speed'],
    optionsNe: ['स्क्रिन रेजोलुसन बढाउनु', 'पहिल्यै तालिम पाएको मोडललाई निश्चित कार्यमा अनुकूल बनाउनु', 'डेटाबेस ब्याकअप राख्नु', 'इन्टरनेट गति बढाउनु'],
    correctIndex: 1,
    explanationEn: 'Fine-tuning further trains a pretrained model using task-specific examples or objectives.',
    explanationNe: 'फाइन-ट्युनिङले विशिष्ट उदाहरणहरू प्रयोग गरी मोडललाई निश्चित कार्य वा शैलीमा परिमार्जन गर्छ।',
  },
  {
    id: 'bp-q5',
    topicTag: 'Level 7 · Security',
    questionEn: 'Why should student code run in an isolated sandbox?',
    questionNe: 'विद्यार्थीले लेखेको कोडलाई किन आइसोलेटेड स्यान्डबक्समा चलाउनु पर्छ?',
    optionsEn: ['To make code look professional', 'To prevent untrusted code from compromising the main application', 'To increase font size', 'To avoid version control'],
    optionsNe: ['कोड राम्रो देखाउन', 'अविश्वसनीय कोडले मुख्य प्रणालीलाई असर नगरोस् भनेर', 'फन्ट साइज बढाउन', 'भर्सन कन्ट्रोल हटाउन'],
    correctIndex: 1,
    explanationEn: 'Isolation limits the impact of malicious or faulty code and enables resource controls.',
    explanationNe: 'आइसोलेसनले जोखिमपूर्ण वा त्रुटिपूर्ण कोडबाट मुख्य प्रणाली जोगाउँछ र स्रोत नियन्त्रण गर्छ।',
  },
  {
    id: 'bp-q6',
    topicTag: 'Level 6 · Agents',
    questionEn: 'What is a key difference between a chatbot and a tool-using agent?',
    questionNe: 'साधारण च्याटबोट र टुल चलाउने एजेन्टबीच मुख्य भिन्नता के हो?',
    optionsEn: ['Agents may select and execute permitted tools as part of a task', 'Chatbots always use databases', 'Agents never need permissions', 'There is no possible difference'],
    optionsNe: ['एजेन्टले कार्य पूरा गर्न अनुमति प्राप्त उपकरण छान्न र चलाउन सक्छ', 'च्याटबोटले सधैं डेटाबेस प्रयोग गर्छ', 'एजेन्टलाई अनुमति चाहिँदैन', 'कुनै भिन्नता हुँदैन'],
    correctIndex: 0,
    explanationEn: 'Agents can use tools within a defined architecture, but must still be bounded and supervised.',
    explanationNe: 'एजेन्टले सुरक्षित सीमा र निगरानीभित्र रहेर API वा अन्य उपकरण चलाउन सक्छ।',
  },
  {
    id: 'bp-q7',
    topicTag: 'Level 3 · Metrics',
    questionEn: 'Which metric is especially relevant when false negatives are costly?',
    questionNe: 'गलत नकारात्मक (False Negative) महँगो हुँदा कुन मूल्याङ्कन सूचक विशेष महत्त्वपूर्ण हुन्छ?',
    optionsEn: ['Recall', 'Screen resolution', 'File size', 'Number of code comments'],
    optionsNe: ['Recall (रिकल)', 'स्क्रिन रेजोलुसन', 'फाइल साइज', 'कोड कमेन्टको संख्या'],
    correctIndex: 0,
    explanationEn: 'Recall measures the proportion of actual positives that are correctly identified.',
    explanationNe: 'Recall ले वास्तविक सकारात्मक केसहरूमध्ये कति सही पहिचान भए भन्ने मापन गर्छ।',
  },
  {
    id: 'bp-q8',
    topicTag: 'Level 6 · Grounding',
    questionEn: 'What should a RAG assistant do when the retrieved evidence does not support an answer?',
    questionNe: 'खोजिएको प्रमाणले उत्तरलाई समर्थन नगर्दा RAG सहायकले के गर्नुपर्छ?',
    optionsEn: ['Invent a likely answer', 'State that the evidence is insufficient or ask for clarification', 'Hide all sources', 'Claim certainty'],
    optionsNe: ['सम्भावित उत्तर आफैँ बनाउनु', 'प्रमाण अपर्याप्त छ भनी स्पष्ट भन्नु वा थप विवरण माग्नु', 'सबै स्रोत लुकाउनु', 'निश्चितता दाबी गर्नु'],
    correctIndex: 1,
    explanationEn: 'Grounded systems should communicate uncertainty rather than fabricate unsupported claims.',
    explanationNe: 'स्रोतमा आधारित एआईले गलत अनुमान गर्नुको साटो अपर्याप्त प्रमाण भएको स्पष्ट जानकारी दिनुपर्छ।',
  },
];

export const AI_GLOSSARY_ITEMS: BlueprintGlossaryItem[] = [
  { termEn: 'Token', termNe: 'टोकन (Token)', definitionEn: 'A small piece of text (word or subword) processed by an LLM.', definitionNe: 'LLM ले पढ्ने वा लेख्ने शब्द वा उप-शब्दको सानो एकाइ।', levelTag: 'Level 4' },
  { termEn: 'Embedding', termNe: 'इम्बेडिङ (Embedding)', definitionEn: 'Numerical vector representing the meaning of text for similarity search.', definitionNe: 'पाठको अर्थलाई अंकको सूची (भेक्टर) मा बदल्ने विधि।', levelTag: 'Level 4' },
  { termEn: 'Context Window', termNe: 'कन्टेक्स्ट विन्डो', definitionEn: 'Maximum number of tokens an LLM can consider in one conversation step.', definitionNe: 'मोडलले एकै पटकमा सम्झन सक्ने अधिकतम टोकन सीमा।', levelTag: 'Level 4' },
  { termEn: 'RAG', termNe: 'RAG (स्रोतमा आधारित उत्तर)', definitionEn: 'Retrieval-Augmented Generation: grounding answers in retrieved documents.', definitionNe: 'बाह्य कागजातबाट सान्दर्भिक जानकारी खोजेर सही उत्तर दिने प्रविधि।', levelTag: 'Level 6' },
  { termEn: 'Prompt Injection', termNe: 'प्रम्प्ट इन्जेक्सन', definitionEn: 'Security attack hiding instructions inside untrusted input to hijack a model.', definitionNe: 'अविश्वसनीय इनपुटमा गोप्य निर्देशन लुकाएर एआईलाई भड्काउने आक्रमण।', levelTag: 'Level 5' },
  { termEn: 'Hallucination', termNe: 'ह्यालुसिनेसन (भ्रमपूर्ण उत्तर)', definitionEn: 'Confident but factually incorrect or unsupported output from an AI model.', definitionNe: 'एआईले आत्मविश्वाससाथ दिएको तर तथ्यहीन वा गलत उत्तर।', levelTag: 'Level 1' },
  { termEn: 'Fine-tuning', termNe: 'फाइन-ट्युनिङ', definitionEn: 'Training a pretrained model further on task-specific examples.', definitionNe: 'निश्चित कार्य वा भाषाका लागि मोडललाई थप विशेष तालिम दिनु।', levelTag: 'Level 6' },
  { termEn: 'AI Agent', termNe: 'एआई एजेन्ट', definitionEn: 'An AI system that plans steps and executes permitted tools under supervision.', definitionNe: 'निगरानीमा रही योजना बनाएर उपकरण चलाउन सक्ने स्वायत्त एआई प्रणाली।', levelTag: 'Level 6' },
  { termEn: 'Human-in-the-Loop', termNe: 'मानव-इन-द-लुप', definitionEn: 'Keeping human approval checkpoints for sensitive or consequential AI actions.', definitionNe: 'संवेदनशील वा महत्त्वपूर्ण निर्णयमा मानव स्वीकृति अनिवार्य राख्ने पद्धति।', levelTag: 'Level 6' },
  { termEn: 'LoRA / QLoRA', termNe: 'LoRA / QLoRA', definitionEn: 'Parameter-efficient fine-tuning methods reducing GPU memory requirements.', definitionNe: 'कम GPU मेमोरीमै मोडल फाइन-ट्युन गर्ने प्रभावकारी प्रविधिहरू।', levelTag: 'Level 6' },
  { termEn: 'Multi-Tenancy', termNe: 'मल्टी-टेनान्सी', definitionEn: 'Software architecture securely isolating data across multiple customer accounts.', definitionNe: 'धेरै ग्राहक वा संस्थाको डेटा सुरक्षित रूपमा अलग राख्ने प्रणाली।', levelTag: 'Level 7' },
  { termEn: 'Unit Economics', termNe: 'युनिट इकोनोमिक्स', definitionEn: 'Measuring revenue and cost (API tokens, hosting) per customer or request.', definitionNe: 'प्रति ग्राहक वा प्रति अनुरोधको लागत र नाफाको हिसाब।', levelTag: 'Level 8' },
];
