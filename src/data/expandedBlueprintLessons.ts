import { EXPANDED_CORE_LEVELS_0_TO_4_EXTRA } from './expandedCoreLevels0To4Lessons';
import { EXPANDED_CORE_LEVELS_5_TO_8_EXTRA } from './expandedCoreLevels5To8Lessons';

export interface CurriculumQuizQuestion {
  id: string;
  questionEn: string;
  questionNe: string;
  optionsEn: string[];
  optionsNe: string[];
  correctIndex: number;
  explanationEn: string;
  explanationNe: string;
}

export interface CurriculumLessonRecord {
  chapterId: string;
  level: number;
  titleEn: string;
  titleNe: string;
  subtitleEn: string;
  subtitleNe: string;
  estimatedMinutes: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  status: 'published' | 'draft';
  version: string;
  instructorName: string;
  simpleExplanationEn: string;
  simpleExplanationNe: string;
  analogyEn: string;
  analogyNe: string;
  technicalDeepDiveEn: string;
  technicalDeepDiveNe: string;
  workedExampleEn: string;
  workedExampleNe: string;
  checklistEn: string[];
  checklistNe: string[];
  quiz: CurriculumQuizQuestion[];
  isCustomOverride?: boolean;
  updatedAt: string;
  updatedBy?: string;
}

export interface AcademyPricingConfig {
  accessMode: 'free_launch' | 'nominal_paid';
  launchNoticeEn: string;
  launchNoticeNe: string;
  levelFeesNpr: Record<string, number>;
  levelFeesUsd: Record<string, number>;
  supportedGateways: {
    fonepayQr: boolean;
    visaCard: boolean;
  };
  fonepayMerchantLabel: string;
  visaSettlementCurrency: 'USD' | 'NPR';
}

export const DEFAULT_ACADEMY_PRICING: AcademyPricingConfig = {
  accessMode: 'free_launch',
  launchNoticeEn: '100% Free during Launch Access · Future nominal fee via Fonepay QR & Visa Card',
  launchNoticeNe: 'सुरुवाती चरणमा पूर्ण निःशुल्क · भविष्यमा सस्तो शुल्क (Fonepay QR र Visa Card)',
  levelFeesNpr: {
    '0': 0,
    '1': 199,
    '2': 299,
    '3': 399,
    '4': 499,
    '5': 599,
    '6': 699,
    '7': 799,
    '8': 999,
  },
  levelFeesUsd: {
    '0': 0,
    '1': 2,
    '2': 3,
    '3': 4,
    '4': 5,
    '5': 6,
    '6': 7,
    '7': 8,
    '8': 9,
  },
  supportedGateways: {
    fonepayQr: true,
    visaCard: true,
  },
  fonepayMerchantLabel: 'NepalAI Learning Academy',
  visaSettlementCurrency: 'USD',
};

export interface CurriculumSettings {
  defaultInstructorName: string;
  defaultInstructorRoleEn: string;
  defaultInstructorRoleNe: string;
  pricing?: AcademyPricingConfig;
  updatedAt: string;
}

export const DEFAULT_CURRICULUM_SETTINGS: CurriculumSettings = {
  defaultInstructorName: 'Prakash Suvedi',
  defaultInstructorRoleEn: 'Platform Owner · NepalAI Academy',
  defaultInstructorRoleNe: 'संस्थापक तथा मुख्य प्रशिक्षक · नेपालएआई एकेडेमी',
  pricing: DEFAULT_ACADEMY_PRICING,
  updatedAt: '2026-12-21T00:00:00.000Z',
};

const RAW_LEVEL_0_4_LESSONS: CurriculumLessonRecord[] = [
  // ===================== LEVEL 0 =====================
  {
    chapterId: '0.1',
    level: 0,
    titleEn: 'Introduction to Computing',
    titleNe: 'कम्प्युटिङको परिचय',
    subtitleEn: 'Hardware, software, operating systems, and how computers turn instructions into results.',
    subtitleNe: 'हार्डवेयर, सफ्टवेयर, अपरेटिङ सिस्टम र कम्प्युटरले निर्देशनलाई नतिजामा कसरी बदल्छ।',
    estimatedMinutes: 15,
    difficulty: 'beginner',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'Every computer—whether a desktop, laptop, or smartphone—does four simple jobs: it receives input, processes it using rules, stores information, and shows output. Hardware is the physical body you can touch, while software is the set of instructions that tells it what to do.',
    simpleExplanationNe:
      'हरेक कम्प्युटर, ल्यापटप वा स्मार्टफोनले चार साधारण काम गर्छ: इनपुट लिने, नियम अनुसार प्रोसेस गर्ने, जानकारी भण्डारण गर्ने र आउटपुट देखाउने। तपाईंले छुन सक्ने भौतिक भाग हार्डवेयर हो भने त्यसलाई काम गर्न सिकाउने निर्देशनहरू सफ्टवेयर हुन्।',
    analogyEn:
      'Think of a busy Kathmandu momo kitchen: the stove, steamer, and bowls are hardware; the recipe book is software; and the head chef coordinating orders between waiters and cooks is the operating system (Windows, macOS, Android, or Linux).',
    analogyNe:
      'काठमाडौंको म:म पसलको भान्सा सम्झिनुहोस्: चुलो, म:म भाँडा र थाल हार्डवेयर हुन्; पकाउने विधि (रेसिपी) सफ्टवेयर हो; अनि वेटर र भान्सेबीच काम मिलाउने मुख्य सेफ अपरेटिङ सिस्टम (Windows, macOS, Android वा Linux) हो।',
    technicalDeepDiveEn:
      'Inside hardware, the CPU executes instructions step by step, RAM holds active working data for instant access, and SSD/HDD storage keeps files permanently. Operating systems manage memory, permissions, files, and device drivers so apps can share hardware safely without crashing each other.',
    technicalDeepDiveNe:
      'हार्डवेयरभित्र CPU ले निर्देशनहरू क्रमशः चलाउँछ, RAM ले हाल चलिरहेको काम अस्थायी रूपमा छिटो उपलब्ध गराउँछ र SSD/HDD ले फाइलहरू स्थायी रूपमा सुरक्षित राख्छ। अपरेटिङ सिस्टमले मेमोरी, फाइल र सुरक्षा अनुमतिहरू व्यवस्थापन गर्छ।',
    workedExampleEn:
      'Typing a message on a phone: touchscreen (input) → OS reads touch coordinates → messaging app renders Devanagari text in RAM (processing) → sends over internet & saves chat history to storage (storage) → screen displays sent tick (output).',
    workedExampleNe:
      'मोबाइलमा सन्देश पठाउँदा: टचस्क्रिन (इनपुट) → OS ले अक्षर चिन्छ → म्यासेजिङ एपले RAM मा सन्देश तयार गर्छ (प्रोसेसिङ) → इन्टरनेटबाट पठाएर स्टोरेजमा सेभ गर्छ → स्क्रिनमा सेन्ट टिक देखिन्छ (आउटपुट)।',
    checklistEn: [
      'List 3 hardware parts and 3 software apps on the device you use today.',
      'Check how much RAM and free storage your phone or laptop currently has.',
      'Identify the operating system version running on your primary device.',
    ],
    checklistNe: [
      'तपाईंले आज प्रयोग गर्ने डिभाइसका ३ हार्डवेयर र ३ सफ्टवेयर एप लेख्नुहोस्।',
      'आफ्नो मोबाइल वा ल्यापटपमा कति RAM र खाली स्टोरेज छ जाँच गर्नुहोस्।',
      'आफ्नो डिभाइसमा कुन अपरेटिङ सिस्टम र भर्सन चलिरहेको छ पत्ता लगाउनुहोस्।',
    ],
    quiz: [
      {
        id: 'q0-1-1',
        questionEn: 'Which component holds data temporarily so active apps run fast?',
        questionNe: 'चालु एपहरू छिटो चलाउन अस्थायी रूपमा डेटा कुन भागले राख्छ?',
        optionsEn: ['RAM', 'Power cable', 'Monitor frame', 'Keyboard'],
        optionsNe: ['RAM', 'पावर केबल', 'मोनिटर फ्रेम', 'किबोर्ड'],
        correctIndex: 0,
        explanationEn: 'RAM is fast temporary working memory; turning the device off clears it.',
        explanationNe: 'RAM छिटो काम गर्ने अस्थायी मेमोरी हो; डिभाइस बन्द हुँदा यो खाली हुन्छ।',
      },
      {
        id: 'q0-1-2',
        questionEn: 'What role does an operating system play?',
        questionNe: 'अपरेटिङ सिस्टमको मुख्य काम के हो?',
        optionsEn: [
          'Only draws pictures',
          'Coordinates hardware, files, and apps safely',
          'Replaces electricity',
          'Prints paper directly',
        ],
        optionsNe: [
          'चित्र मात्र बनाउने',
          'हार्डवेयर, फाइल र एपहरू सुरक्षित रूपमा समन्वय गर्ने',
          'बिजुलीको सट्टा काम गर्ने',
          'सिधै कागज प्रिन्ट गर्ने',
        ],
        correctIndex: 1,
        explanationEn: 'The OS acts as the manager connecting apps with CPU, memory, storage, and security.',
        explanationNe: 'अपरेटिङ सिस्टमले एपहरू र CPU, मेमोरी, स्टोरेजबीच व्यवस्थापकको काम गर्छ।',
      },
      {
        id: 'q0-1-3',
        questionEn: 'Which of these is software?',
        questionNe: 'तलका मध्ये सफ्टवेयर कुन हो?',
        optionsEn: ['SSD chip', 'USB port', 'Web browser', 'Cooling fan'],
        optionsNe: ['SSD चिप', 'USB पोर्ट', 'वेब ब्राउजर', 'कुलिङ फ्यान'],
        correctIndex: 2,
        explanationEn: 'A web browser is an installed program (software); the others are physical hardware.',
        explanationNe: 'वेब ब्राउजर इन्स्टल गरिएको प्रोग्राम (सफ्टवेयर) हो; अरू भौतिक हार्डवेयर हुन्।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '0.3',
    level: 0,
    titleEn: 'Digital Information & Data Formats',
    titleNe: 'डिजिटल जानकारी र डेटा ढाँचा',
    subtitleEn: 'Files, CSV, JSON, PDF, and structured vs. unstructured data for AI.',
    subtitleNe: 'फाइल, CSV, JSON, PDF र AI का लागि संरचित तथा असंरचित डेटा।',
    estimatedMinutes: 15,
    difficulty: 'beginner',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'Data is raw information stored digitally—numbers, text, photos, or audio. Structured data fits neatly into rows and columns like an Excel sheet or khata ledger, while unstructured data includes PDFs, voice notes, emails, and photos.',
    simpleExplanationNe:
      'डेटा भनेको डिजिटल रूपमा राखिएको जानकारी हो—संख्या, पाठ, फोटो वा अडियो। एक्सेल वा खाता जस्तै पङ्क्ति र स्तम्भमा मिल्ने डेटा संरचित (structured) हो भने PDF, भ्वाइस नोट र फोटो असंरचित (unstructured) डेटा हुन्।',
    analogyEn:
      'A neat kirana shop ledger with columns for Date, Item, Quantity, and Price is structured data. A shoebox full of handwritten paper receipts and phone photos of bills is unstructured data.',
    analogyNe:
      'किराना पसलको मिति, सामान, परिमाण र मूल्य भएको सफा खाता संरचित डेटा हो। हस्तलिखित रसिद र बिलका फोटोहरू मिसिएको बाकस चाहिँ असंरचित डेटा हो।',
    technicalDeepDiveEn:
      'AI apps commonly exchange structured records using CSV (tables) and JSON (nested key-value objects). Databases index structured fields for fast search, while vector databases and OCR help transform unstructured PDFs and images into usable AI inputs.',
    technicalDeepDiveNe:
      'AI एप्लिकेसनहरूले सामान्यतया CSV (तालिका) र JSON (key-value संरचना) प्रयोग गरी डेटा साटासाट गर्छन्। OCR र भेक्टर डेटाबेसले असंरचित PDF र फोटोलाई AI ले बुझ्न सक्ने रूपमा रूपान्तरण गर्छन्।',
    workedExampleEn:
      'JSON example for a Pokhara hotel booking: {"guest":"Sita Gurung","nights":2,"room":"Deluxe","paid":true}. Both software APIs and LLMs can parse this reliably without confusion.',
    workedExampleNe:
      'पोखरा होटल बुकिङको JSON उदाहरण: {"guest":"Sita Gurung","nights":2,"room":"Deluxe","paid":true}। सफ्टवेयर API र LLM दुवैले यसलाई स्पष्ट रूपमा पढ्न सक्छन्।',
    checklistEn: [
      'Save one sample table as CSV and open it in a plain text editor to inspect commas.',
      'Identify 2 structured and 2 unstructured data sources in your workplace or studies.',
      'Practice reading a simple JSON object with 4 key-value pairs.',
    ],
    checklistNe: [
      'एउटा सानो तालिका CSV मा सेभ गरी नोटप्याडमा खोलेर अल्पविराम संरचना हेर्नुहोस्।',
      'आफ्नो काम वा पढाइका २ संरचित र २ असंरचित डेटा स्रोत पहिचान गर्नुहोस्।',
      '४ key-value जोडी भएको सरल JSON पढ्ने अभ्यास गर्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q0-3-1',
        questionEn: 'Which is an example of unstructured data?',
        questionNe: 'असंरचित (unstructured) डेटाको उदाहरण कुन हो?',
        optionsEn: [
          'A clean Excel sales table',
          'A SQL customer table',
          'A scanned handwritten receipt photo',
          'A CSV price sheet',
        ],
        optionsNe: [
          'सफा एक्सेल बिक्री तालिका',
          'SQL ग्राहक तालिका',
          'हस्तलिखित रसिदको स्क्यान फोटो',
          'CSV मूल्य सूची',
        ],
        correctIndex: 2,
        explanationEn: 'Scanned photos lack fixed rows and columns, so they are unstructured until processed (e.g., via OCR).',
        explanationNe: 'स्क्यान फोटोमा निश्चित पङ्क्ति र स्तम्भ नहुने भएकाले यो असंरचित डेटा हो।',
      },
      {
        id: 'q0-3-2',
        questionEn: 'Why is JSON popular in AI APIs?',
        questionNe: 'AI API मा JSON किन लोकप्रिय छ?',
        optionsEn: [
          'It replaces internet cables',
          'It is lightweight and structured for both humans and code',
          'It stores only videos',
          'It removes all bugs automatically',
        ],
        optionsNe: [
          'यसले इन्टरनेट केबल हटाउँछ',
          'यो हल्का, मानव र कोड दुवैले सजिलै बुझ्ने संरचित ढाँचा हो',
          'यसमा भिडियो मात्र राखिन्छ',
          'यसले सबै त्रुटि आफैँ हटाउँछ',
        ],
        correctIndex: 1,
        explanationEn: 'JSON cleanly encodes nested fields, arrays, numbers, and booleans for reliable API integration.',
        explanationNe: 'JSON ले संख्या, सूची र पाठलाई स्पष्ट संरचनामा राख्छ जसले API एकीकरण भरपर्दो बनाउँछ।',
      },
      {
        id: 'q0-3-3',
        questionEn: 'What does CSV stand for?',
        questionNe: 'CSV को पूरा रूप के हो?',
        optionsEn: [
          'Computer Safe Video',
          'Comma-Separated Values',
          'Cloud Storage Vault',
          'Core System Verification',
        ],
        optionsNe: [
          'Computer Safe Video',
          'Comma-Separated Values',
          'Cloud Storage Vault',
          'Core System Verification',
        ],
        correctIndex: 1,
        explanationEn: 'CSV stores tabular rows in plain text with values separated by commas.',
        explanationNe: 'CSV ले तालिकाका पङ्क्तिहरूलाई अल्पविरामले छुट्याएर साधारण पाठमा राख्छ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '0.7',
    level: 0,
    titleEn: 'AI Tools Introduction & Safe Use',
    titleNe: 'एआई उपकरणको परिचय र सुरक्षित प्रयोग',
    subtitleEn: 'Comparing ChatGPT, Gemini, Claude, Copilot, and safe data habits.',
    subtitleNe: 'ChatGPT, Gemini, Claude र Copilot को तुलना तथा सुरक्षित प्रयोगका नियमहरू।',
    estimatedMinutes: 18,
    difficulty: 'beginner',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'Modern AI assistants help you draft messages, summarize documents, brainstorm ideas, translate between English and Nepali, and explain difficult topics step by step. Always verify important facts and avoid pasting private passwords, citizenship numbers, or banking secrets.',
    simpleExplanationNe:
      'आधुनिक एआई सहायकहरूले सन्देश लेख्न, कागजातको सारांश निकाल्न, विचार खोज्न, नेपाली–अंग्रेजी अनुवाद गर्न र कठिन विषय बुझ्न मद्दत गर्छन्। तर महत्वपूर्ण तथ्य सधैं जाँच्नुहोस् र पासवर्ड, नागरिकता वा बैंक विवरण कहिल्यै नराख्नुहोस्।',
    analogyEn:
      'An AI assistant is like a very fast junior research intern: brilliant at first drafts, translations, and organizing notes—but you are still the senior editor who checks accuracy before signing and sending.',
    analogyNe:
      'एआई सहायक एउटा छिटो काम गर्ने जुनियर सहयोगी जस्तै हो: मस्यौदा लेख्न र अनुवाद गर्न माहिर—तर पठाउनुअघि सत्यता जाँच्ने जिम्मेवारी मुख्य सम्पादक अर्थात् तपाईंको हो।',
    technicalDeepDiveEn:
      'Different assistants excel at different tasks: Gemini integrates strong multimodal/long-context workflows, Claude shines on structured coding and careful writing, ChatGPT provides broad general tools, and Hugging Face hosts open-weight models for self-hosting and privacy-sensitive apps.',
    technicalDeepDiveNe:
      'फरक एआई उपकरणका आ–आफ्नै विशेषता हुन्छन्: Gemini मल्टिमोडल र लामो सन्दर्भमा बलियो छ, Claude कोडिङ र स्पष्ट लेखनमा उत्कृष्ट छ, ChatGPT सामान्य कामका लागि बहुउपयोगी छ र Hugging Face मा ओपन-वेट मोडलहरू पाइन्छन्।',
    workedExampleEn:
      'Prompt test: Ask two assistants to draft a polite 4-line Nepali leave request for a school teacher. Compare tone, Devanagari spelling accuracy, and conciseness—then edit the final version yourself.',
    workedExampleNe:
      'प्रयोगात्मक अभ्यास: दुई एआई सहायकलाई विद्यालयका शिक्षकका लागि ४ हरफको नम्र बिदा निवेदन नेपालीमा लेख्न लगाउनुहोस्। भाषा, हिज्जे र स्पष्टता तुलना गरी अन्तिम रूप आफैँ सम्पादन गर्नुहोस्।',
    checklistEn: [
      'Compare one identical prompt across two different AI assistants.',
      'Document at least 1 strength and 1 mistake/hallucination you spotted.',
      'Create a personal "Never Paste" privacy rule list (OTP, PAN, passwords, IDs).',
    ],
    checklistNe: [
      'एउटै प्रम्प्ट दुई फरक एआई सहायकमा राखेर नतिजा तुलना गर्नुहोस्।',
      'तपाईंले देख्नुभएको कम्तीमा १ सबल पक्ष र १ त्रुटि टिप्नुहोस्।',
      'कहिल्यै नराख्ने गोप्य जानकारी (OTP, पासवर्ड, नागरिकता, बैंक पिन) को सूची बनाउनुहोस्।',
    ],
    quiz: [
      {
        id: 'q0-7-1',
        questionEn: 'Which data should you NEVER paste into a public AI chat?',
        questionNe: 'सार्वजनिक एआई च्याटमा कुन जानकारी कहिल्यै राख्नुहुँदैन?',
        optionsEn: [
          'A recipe question',
          'Passwords, OTPs, and private bank details',
          'Public historical dates',
          'Study schedule ideas',
        ],
        optionsNe: [
          'खाना पकाउने विधि',
          'पासवर्ड, OTP र निजी बैंक विवरण',
          'सार्वजनिक ऐतिहासिक मिति',
          'अध्ययन तालिका सुझाव',
        ],
        correctIndex: 1,
        explanationEn: 'Never share credentials, financial tokens, or confidential citizen records with external AI chats.',
        explanationNe: 'कुनै पनि बाह्य एआई च्याटमा पासवर्ड, OTP वा गोप्य व्यक्तिगत विवरण साझा गर्नु जोखिमपूर्ण हुन्छ।',
      },
      {
        id: 'q0-7-2',
        questionEn: 'What should you do when an AI gives a legal or medical answer?',
        questionNe: 'एआईले कानुनी वा स्वास्थ्य सम्बन्धी उत्तर दिएमा के गर्नुपर्छ?',
        optionsEn: [
          'Follow it blindly',
          'Verify with qualified professionals and primary official sources',
          'Delete your notes',
          'Share it as guaranteed advice',
        ],
        optionsNe: [
          'आँखा चिम्लेर मान्ने',
          'आधिकारिक स्रोत र योग्य विशेषज्ञसँग प्रमाणित गर्ने',
          'सबै नोट मेटाउने',
          'ग्यारेन्टी सल्लाहको रूपमा बाँड्ने',
        ],
        correctIndex: 1,
        explanationEn: 'AI supports education and drafting, not professional licensing or guaranteed high-stakes advice.',
        explanationNe: 'एआई शिक्षा र मस्यौदाका लागि हो; उच्च जोखिमका निर्णयमा विशेषज्ञको सल्लाह अनिवार्य हुन्छ।',
      },
      {
        id: 'q0-7-3',
        questionEn: 'Where can developers explore open-weight AI models?',
        questionNe: 'डेभलपरहरूले ओपन-वेट एआई मोडल कहाँ खोज्न सक्छन्?',
        optionsEn: ['Hugging Face', 'Only paper books', 'Calculator app', 'Print shop'],
        optionsNe: ['Hugging Face', 'कागजी किताब मात्र', 'क्यालकुलेटर एप', 'प्रिन्ट पसल'],
        correctIndex: 0,
        explanationEn: 'Hugging Face is the primary hub for open-weight models, tokenizers, and datasets.',
        explanationNe: 'Hugging Face ओपन-वेट मोडल, टोकनाइजर र डेटासेटको प्रमुख केन्द्र हो।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },

  // ===================== LEVEL 1 =====================
  {
    chapterId: '1.1',
    level: 1,
    titleEn: 'Introduction to Artificial Intelligence',
    titleNe: 'आर्टिफिसियल इन्टेलिजेन्स (AI) को परिचय',
    subtitleEn: 'Definition, key milestones, and how AI differs from fixed automation.',
    subtitleNe: 'परिभाषा, प्रमुख ऐतिहासिक मोडहरू र सामान्य अटोमेसनसँग AI को फरक।',
    estimatedMinutes: 16,
    difficulty: 'beginner',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'Artificial Intelligence is the science of building software that learns patterns from examples and handles tasks that normally require human reasoning—such as understanding Nepali speech, recognizing objects in photos, or summarizing reports.',
    simpleExplanationNe:
      'आर्टिफिसियल इन्टेलिजेन्स भनेको उदाहरणहरूबाट ढाँचा (patterns) सिकेर मानव बुद्धि चाहिने काम—जस्तै नेपाली आवाज बुझ्ने, फोटो चिन्ने वा प्रतिवेदन सारांश गर्ने—सफ्टवेयर बनाउने विज्ञान हो।',
    analogyEn:
      'Regular automation is like a traffic light timer that switches every 60 seconds no matter what. AI is like an experienced traffic officer at New Baneshwor who looks at actual road congestion and adjusts timing dynamically.',
    analogyNe:
      'सामान्य अटोमेसन हरेक ६० सेकेन्डमा बत्ती फेर्ने टाइमर जस्तै हो। AI चाहिँ नयाँ बानेश्वरको अनुभवी ट्राफिक प्रहरी जस्तै हो जसले वास्तविक भिड हेरेर निर्णय बदल्छ।',
    technicalDeepDiveEn:
      'Traditional software follows hand-coded if/else rules written by programmers. Machine learning and modern AI learn statistical weights directly from labeled or large-scale data, enabling generalization to unseen inputs—at the cost of probabilistic uncertainty.',
    technicalDeepDiveNe:
      'परम्परागत सफ्टवेयर प्रोग्रामरले लेखेका निश्चित if/else नियममा चल्छ। आधुनिक AI ले डेटाबाट तथ्याङ्कीय तौल (weights) सिक्छ, जसले गर्दा पहिले नदेखिएका इनपुटमा पनि काम गर्न सक्छ।',
    workedExampleEn:
      'Rule-based email filter: blocks only exact word "lottery". AI spam filter: learns from thousands of spam examples to catch clever new scams written in Nepali, Roman Nepali, or English.',
    workedExampleNe:
      'नियममा आधारित फिल्टरले "lottery" शब्द मात्र रोक्छ। AI स्प्याम फिल्टरले हजारौं उदाहरणबाट सिकेर नेपाली वा रोमन नेपालीका नयाँ ठगी सन्देश पनि पहिचान गर्छ।',
    checklistEn: [
      'Write down 3 everyday tools in Nepal that already use AI (maps, spam, translation).',
      'Explain the difference between rule-based automation and learning-based AI in 2 sentences.',
      'Spot one business task best solved by simple rules instead of AI.',
    ],
    checklistNe: [
      'नेपालमा दैनिक प्रयोग हुने ३ AI उपकरण लेख्नुहोस् (म्याप्स, स्प्याम फिल्टर, अनुवाद)।',
      'सामान्य अटोमेसन र AI बीचको फरक २ वाक्यमा लेख्नुहोस्।',
      'AI बिना साधारण नियमले नै छिटो समाधान हुने एउटा काम छान्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q1-1-1',
        questionEn: 'How does AI mainly differ from traditional rule-based automation?',
        questionNe: 'AI र परम्परागत नियममा आधारित अटोमेसनबीच मुख्य फरक के हो?',
        optionsEn: [
          'AI learns patterns from data instead of only fixed rules',
          'AI never uses electricity',
          'AI cannot handle text',
          'Automation always understands photos',
        ],
        optionsNe: [
          'AI ले निश्चित नियम मात्र नभई डेटाबाट ढाँचा सिक्छ',
          'AI लाई बिजुली चाहिँदैन',
          'AI ले पाठ बुझ्न सक्दैन',
          'सामान्य अटोमेसनले सधैं फोटो बुझ्छ',
        ],
        correctIndex: 0,
        explanationEn: 'Machine learning models adapt by training on examples rather than solely hand-written conditions.',
        explanationNe: 'मेसिन लर्निङ मोडलले हातले लेखिएका सर्तभन्दा उदाहरण र डेटाबाट सिकेर काम गर्छ।',
      },
      {
        id: 'q1-1-2',
        questionEn: 'Which statement about AI outputs is true?',
        questionNe: 'AI आउटपुटको बारेमा कुन भनाइ सत्य हो?',
        optionsEn: [
          'AI is always 100% certain and error-free',
          'AI outputs are probabilistic and should be evaluated',
          'AI replaces all human judgment',
          'AI works only on Sundays',
        ],
        optionsNe: [
          'AI सधैं १००% निश्चित र त्रुटिरहित हुन्छ',
          'AI नतिजा सम्भावनामा आधारित हुन्छ र मूल्याङ्कन गर्नुपर्छ',
          'AI ले सबै मानव निर्णय प्रतिस्थापन गर्छ',
          'AI ले एकै दिन मात्र काम गर्छ',
        ],
        correctIndex: 1,
        explanationEn: 'Modern AI predicts likely answers, which makes testing, verification, and human review essential.',
        explanationNe: 'आधुनिक AI ले सम्भावित उत्तर अनुमान गर्छ, त्यसैले परीक्षण र मानव समीक्षा आवश्यक हुन्छ।',
      },
      {
        id: 'q1-1-3',
        questionEn: 'A fixed alarm clock ringing at 6:00 AM daily is an example of:',
        questionNe: 'हरेक बिहान ६ बजे बज्ने अलार्म घडी केको उदाहरण हो?',
        optionsEn: ['Rule-based automation', 'AGI', 'Generative image AI', 'Vector search'],
        optionsNe: ['नियममा आधारित अटोमेसन', 'AGI', 'इमेज AI', 'भेक्टर सर्च'],
        correctIndex: 0,
        explanationEn: 'It executes a fixed schedule without learning or adapting from new data.',
        explanationNe: 'यसले नयाँ डेटाबाट नसिकी निश्चित समयमा मात्र काम दोहोर्याउँछ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '1.9',
    level: 1,
    titleEn: 'Responsible AI & Human Oversight',
    titleNe: 'जिम्मेवार एआई र मानव निगरानी',
    subtitleEn: 'Fairness, bias, privacy, transparency, and keeping humans accountable.',
    subtitleNe: 'निष्पक्षता, पक्षपात, गोपनीयता, पारदर्शिता र मानव उत्तरदायित्व।',
    estimatedMinutes: 16,
    difficulty: 'beginner',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'Responsible AI means designing tools that respect people’s privacy, treat different communities fairly, explain their limits honestly, and keep a real human responsible for important decisions like loans, hiring, or healthcare.',
    simpleExplanationNe:
      'जिम्मेवार एआई भन्नाले व्यक्तिको गोपनीयता जोगाउने, सबै समुदायलाई निष्पक्ष व्यवहार गर्ने, आफ्नो सीमा स्पष्ट बताउने र ऋण, जागिर वा स्वास्थ्य जस्ता महत्वपूर्ण निर्णयमा मानव निगरानी राख्ने प्रणाली हो।',
    analogyEn:
      'Airbags and seatbelts do not slow a car down for no reason—they are what make driving at highway speed safe enough for families to trust.',
    analogyNe:
      'गाडीको सिटबेल्ट र एयरब्यागले यात्रालाई अवरोध गर्दैनन्—तिनले नै परिवारलाई सुरक्षित र विश्वासका साथ यात्रा गर्न सक्षम बनाउँछन्।',
    technicalDeepDiveEn:
      'Bias enters systems through imbalanced training datasets, proxy features, or skewed evaluation benchmarks. Responsible governance enforces data minimization, role-based access control (RBAC), audit logs, red-teaming for prompt injection, and human-in-the-loop escalation.',
    technicalDeepDiveNe:
      'असन्तुलित तालिम डेटा र गलत मूल्याङ्कन मापदण्डबाट प्रणालीमा पक्षपात पस्छ। जिम्मेवार व्यवस्थापनमा डेटा न्यूनीकरण, अनुमति नियन्त्रण (RBAC), अडिट लग र मानव स्वीकृति अनिवार्य हुन्छ।',
    workedExampleEn:
      'Customer support refund bot: AI drafts a polite reply for refunds under NPR 1,000, but automatically escalates any larger refund or complaint to a human manager for approval.',
    workedExampleNe:
      'ग्राहक सेवा बोट: रु १,००० भन्दा कमको फिर्ता सन्देश एआईले तयार गर्छ, तर त्योभन्दा ठूलो रकम वा संवेदनशील उजुरी सिधै मानव प्रबन्धकको स्वीकृतिमा पठाउँछ।',
    checklistEn: [
      'List 2 ways an AI model trained mostly on English could disadvantage Nepali users.',
      'Mark one decision in your workflow that must always keep human approval.',
      'Write a short transparency notice telling users when AI assisted an answer.',
    ],
    checklistNe: [
      'अंग्रेजीमा मात्र तालिम पाएको AI ले नेपाली प्रयोगकर्तालाई कसरी पछि पार्न सक्छ, २ कारण लेख्नुहोस्।',
      'आफ्नो कामको एक निर्णय छान्नुहोस् जहाँ मानव स्वीकृति अनिवार्य हुन्छ।',
      'उत्तरमा AI को सहायता लिइएको स्पष्ट सूचना १ वाक्यमा लेख्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q1-9-1',
        questionEn: 'What does "human-in-the-loop" mean?',
        questionNe: '"ह्युमन-इन-द-लूप" (human-in-the-loop) को अर्थ के हो?',
        optionsEn: [
          'Removing humans from every task',
          'Requiring human review/approval for sensitive AI decisions',
          'Running loops forever in Python',
          'Hiding model errors',
        ],
        optionsNe: [
          'हरेक कामबाट मानव हटाउने',
          'संवेदनशील AI निर्णयमा मानव समीक्षा र स्वीकृति अनिवार्य गर्ने',
          'पाइथनमा अनन्त लुप चलाउने',
          'मोडलका त्रुटि लुकाउने',
        ],
        correctIndex: 1,
        explanationEn: 'Human-in-the-loop ensures consequential actions receive qualified human judgment before execution.',
        explanationNe: 'यसले महत्वपूर्ण निर्णय कार्यान्वयन हुनुअघि योग्य मानवले जाँच्ने सुनिश्चित गर्छ।',
      },
      {
        id: 'q1-9-2',
        questionEn: 'What is data minimization?',
        questionNe: 'डेटा न्यूनीकरण (data minimization) भनेको के हो?',
        optionsEn: [
          'Collecting only the personal data strictly needed for the task',
          'Deleting all backups daily',
          'Sharing user spreadsheets publicly',
          'Ignoring security rules',
        ],
        optionsNe: [
          'कामको लागि अत्यावश्यक व्यक्तिगत डेटा मात्र संकलन गर्ने',
          'सबै ब्याकअप दैनिक मेटाउने',
          'ग्राहकको डेटा सार्वजनिक गर्ने',
          'सुरक्षा नियम बेवास्ता गर्ने',
        ],
        correctIndex: 0,
        explanationEn: 'Collecting less sensitive data shrinks privacy and breach risk.',
        explanationNe: 'कम संवेदनशील डेटा राख्दा गोपनीयता उल्लंघनको जोखिम घट्छ।',
      },
      {
        id: 'q1-9-3',
        questionEn: 'Why should AI systems disclose their limitations?',
        questionNe: 'एआई प्रणालीले आफ्नो सीमा किन स्पष्ट बताउनुपर्छ?',
        optionsEn: [
          'So users trust blindly',
          'To help users judge reliability and avoid harmful over-reliance',
          'To slow down servers',
          'To avoid writing docs',
        ],
        optionsNe: [
          'प्रयोगकर्ताले आँखा चिम्लेर विश्वास गर्न',
          'भरपर्दोपन बुझ्न र गलत निर्भरता रोक्न',
          'सर्भर ढिलो बनाउन',
          'दस्तावेज नलेख्न',
        ],
        correctIndex: 1,
        explanationEn: 'Honest disclosures prevent users from treating uncertain drafts as absolute truth.',
        explanationNe: 'स्पष्ट सीमाले प्रयोगकर्तालाई अनुमानित उत्तरलाई पूर्ण सत्य मान्नबाट बचाउँछ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '1.10',
    level: 1,
    titleEn: 'AI Limitations & Hallucinations',
    titleNe: 'एआईका सीमाहरू र भ्रमपूर्ण उत्तर (Hallucinations)',
    subtitleEn: 'Why confident models still fabricate facts, dates, and citations.',
    subtitleNe: 'विश्वस्त देखिने मोडलहरूले पनि गलत तथ्य र सन्दर्भ किन बनाउँछन्।',
    estimatedMinutes: 15,
    difficulty: 'beginner',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'A hallucination happens when an AI confidently writes something false—like a fake law section, an invented citation, or an outdated tax rate—because it predicts plausible-sounding words rather than verifying live facts.',
    simpleExplanationNe:
      'जब एआईले पूर्ण आत्मविश्वासका साथ गलत तथ्य—जस्तै काल्पनिक कानुन दफा, नभएको सन्दर्भ वा पुरानो कर दर—लेख्छ, त्यसलाई हलुसिनेसन (भ्रमपूर्ण उत्तर) भनिन्छ।',
    analogyEn:
      'It is like a smooth storyteller who forgot one detail from a true story and smoothly fills the gap with something that sounds believable instead of saying "I am not sure."',
    analogyNe:
      'यो एउटा कुशल कथावाचक जस्तै हो जसले सत्य कथाको एक विवरण बिर्सेपछि "मलाई थाहा छैन" नभनी मिल्दोजुल्दो काल्पनिक वाक्य जोडिदिन्छ।',
    technicalDeepDiveEn:
      'Next-token prediction optimizes linguistic plausibility, not factual truth. Outdated training cutoffs, ambiguous prompts, and weak retrieval cause errors. Engineering mitigations include RAG grounding with source citations, schema validation, temperature reduction, and explicit refusal instructions.',
    technicalDeepDiveNe:
      'नेक्स्ट-टोकन अनुमानले भाषिक स्वाभाविकतालाई प्राथमिकता दिन्छ, सत्यतालाई होइन। पुरानो तालिम मिति र अस्पष्ट प्रम्प्टले त्रुटि बढाउँछ। RAG, उद्धरण, तापक्रम घटाउने र स्पष्ट अस्वीकार निर्देशनले यो जोखिम घटाउँछ।',
    workedExampleEn:
      'Weak prompt: "Tell me Nepal tax rate." Grounded prompt: "Answer ONLY using the provided FY 2081/82 Nepal Finance Act excerpt. If missing, reply: Evidence insufficient."',
    workedExampleNe:
      'कमजोर प्रम्प्ट: "नेपालको कर दर भन।" सुरक्षित प्रम्प्ट: "दिइएको आर्थिक ऐनको अंशबाट मात्र उत्तर देऊ। नभएको खण्डमा प्रमाण अपर्याप्त छ भन।"',
    checklistEn: [
      'Ask an AI for 3 recent local statistics and verify every single number against an official website.',
      'Add "If unsure, state that evidence is insufficient" to one of your regular prompts.',
      'Check if a generated URL or citation actually exists before sharing it.',
    ],
    checklistNe: [
      'एआईलाई ३ पछिल्ला स्थानीय तथ्याङ्क सोधेर आधिकारिक वेबसाइटसँग भिडाउनुहोस्।',
      'आफ्नो एक प्रम्प्टमा "निश्चित नभए प्रमाण अपर्याप्त छ भन" वाक्य थप्नुहोस्।',
      'एआईले दिएको लिङ्क वा सन्दर्भ साँच्चै छ कि छैन सेयर गर्नुअघि जाँच्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q1-10-1',
        questionEn: 'What best reduces hallucinations in factual Q&A apps?',
        questionNe: 'तथ्यात्मक प्रश्नोत्तर एपमा हलुसिनेसन घटाउने उत्तम उपाय के हो?',
        optionsEn: [
          'Raising creativity/temperature to maximum',
          'Grounding answers in verified retrieved documents (RAG) with citations',
          'Hiding sources from users',
          'Asking shorter vague prompts',
        ],
        optionsNe: [
          'सिर्जनशीलता/टेम्परेचर अधिकतम राख्ने',
          'प्रमाणित कागजात (RAG) र उद्धरणमा आधारित उत्तर दिने',
          'स्रोतहरू लुकाउने',
          'अस्पष्ट छोटा प्रम्प्ट मात्र सोध्ने',
        ],
        correctIndex: 1,
        explanationEn: 'RAG supplies real source passages so the model answers from evidence instead of memory alone.',
        explanationNe: 'RAG ले वास्तविक प्रमाण उपलब्ध गराउँछ जसले मोडललाई स्मरणबाट अनुमान गर्न रोक्छ।',
      },
      {
        id: 'q1-10-2',
        questionEn: 'Why might an LLM give last year’s tax rate?',
        questionNe: 'LLM ले गत वर्षको पुरानो कर दर किन बताउन सक्छ?',
        optionsEn: [
          'Its training data has a fixed knowledge cutoff',
          'It dislikes math',
          'Your screen brightness is low',
          'PDFs erase numbers',
        ],
        optionsNe: [
          'यसको तालिम डेटामा निश्चित समयसीमा (cutoff) हुन्छ',
          'यसलाई गणित मन पर्दैन',
          'स्क्रिनको उज्यालो कम छ',
          'PDF ले संख्या मेटाउँछ',
        ],
        correctIndex: 0,
        explanationEn: 'Static pretraining weights do not automatically know new laws passed after training.',
        explanationNe: 'तालिमपछि पारित भएका नयाँ कानुन वा दरहरू स्थिर मोडललाई आफैँ थाहा हुँदैन।',
      },
      {
        id: 'q1-10-3',
        questionEn: 'If retrieved context lacks the answer, the assistant should:',
        questionNe: 'खोजिएको सन्दर्भमा उत्तर नभेटिए एआई सहायकले के गर्नुपर्छ?',
        optionsEn: [
          'Guess confidently',
          'State clearly that the provided evidence is insufficient',
          'Make up a citation',
          'Delete the document',
        ],
        optionsNe: [
          'आत्मविश्वासका साथ अनुमान गर्ने',
          'उपलब्ध प्रमाण अपर्याप्त छ भनी स्पष्ट बताउने',
          'काल्पनिक सन्दर्भ बनाउने',
          'कागजात मेटाउने',
        ],
        correctIndex: 1,
        explanationEn: 'Transparent abstention protects user trust and prevents costly misinformation.',
        explanationNe: 'स्पष्ट रूपमा थाहा नभएको स्वीकार्दा गलत सूचनाबाट बचिन्छ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },

  // ===================== LEVEL 2 =====================
  {
    chapterId: '2.4',
    level: 2,
    titleEn: 'Probability & Bayes Intuition for AI',
    titleNe: 'AI का लागि सम्भाव्यता (Probability) र बेयस नियम',
    subtitleEn: 'Conditional probability, uncertainty, and why models output confidence scores.',
    subtitleNe: 'ससर्त सम्भाव्यता, अनिश्चितता र मोडलले विश्वास स्तर (score) किन दिन्छ।',
    estimatedMinutes: 20,
    difficulty: 'intermediate',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'AI models rarely say absolute yes or no—they calculate probabilities like "85% chance this message is spam." Conditional probability asks: given a clue we just observed, how likely is the outcome?',
    simpleExplanationNe:
      'AI मोडलहरूले सिधै हुन्छ वा हुँदैन भन्दैनन्—"यो सन्देश स्प्याम हुने ८५% सम्भावना छ" जस्ता गणना गर्छन्। ससर्त सम्भाव्यताले नयाँ संकेत देखेपछि नतिजा कति सम्भावित छ भनी मापन गर्छ।',
    analogyEn:
      'During Kathmandu’s monsoon, seeing dark clouds over Shivapuri immediately raises your updated belief that it will rain within an hour—that mental update is Bayes’ rule in action.',
    analogyNe:
      'वर्षायाममा शिवपुरीतिर कालो बादल देख्दा अब एक घण्टाभित्र पानी पर्ने अनुमान ह्वात्तै बढ्छ—यही नयाँ प्रमाण अनुसार अनुमान अद्यावधिक गर्ने तरिका बेयस नियम हो।',
    technicalDeepDiveEn:
      'Bayes’ Theorem states P(A|B) = [P(B|A) × P(A)] / P(B). In AI classifiers, P(A) is the prior base rate, P(B|A) is the likelihood of observing a clue given the class, and P(A|B) is the updated posterior probability.',
    technicalDeepDiveNe:
      'बेयस प्रमेय: P(A|B) = [P(B|A) × P(A)] / P(B)। यसमा P(A) पूर्व अनुमान (prior), P(B|A) संकेतको सम्भाव्यता (likelihood) र P(A|B) अद्यावधिक नतिजा (posterior) हो।',
    workedExampleEn:
      'Spam filter example: Messages containing "win free cash" appear in 40% of spam emails but only 1% of normal emails. Observing that phrase sharply increases posterior spam probability.',
    workedExampleNe:
      'स्प्याम उदाहरण: "निःशुल्क पुरस्कार जित्नुहोस्" वाक्य ४०% स्प्याममा तर १% सामान्य इमेलमा मात्र हुन्छ। यो वाक्य देख्दा स्प्याम हुने सम्भावना निकै बढ्छ।',
    checklistEn: [
      'Write one real-life prior belief and one clue that updates it.',
      'Explain why base rate matters when testing for a rare condition.',
      'Compute a simple coin/dice probability as a fraction and percentage.',
    ],
    checklistNe: [
      'दैनिक जीवनको एउटा पूर्व अनुमान र त्यसलाई बदल्ने संकेत लेख्नुहोस्।',
      'दुर्लभ अवस्थाको परीक्षण गर्दा आधारभूत दर (base rate) किन महत्वपूर्ण हुन्छ बुझ्नुहोस्।',
      'एउटा सरल सिक्का वा पासा सम्भाव्यता प्रतिशतमा निकाल्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q2-4-1',
        questionEn: 'What does P(Rain | Dark Clouds) represent?',
        questionNe: 'P(वर्षा | कालो बादल) ले के जनाउँछ?',
        optionsEn: [
          'Probability of rain given dark clouds are already observed',
          'Total number of clouds in the world',
          'Exact rainfall in millimeters',
          'Probability that clouds never move',
        ],
        optionsNe: [
          'कालो बादल देखिसकेपछि वर्षा हुने ससर्त सम्भाव्यता',
          'विश्वमा भएका जम्मा बादल',
          'वर्षाको मिलिमिटर नाप',
          'बादल कहिल्यै नसर्ने सम्भाव्यता',
        ],
        correctIndex: 0,
        explanationEn: 'The vertical bar `|` means "given that the second event occurred."',
        explanationNe: 'ठाडो चिन्ह `|` को अर्थ "दोस्रो अवस्था भइसकेको खण्डमा" भन्ने हुन्छ।',
      },
      {
        id: 'q2-4-2',
        questionEn: 'All valid probability values lie between:',
        questionNe: 'कुनै पनि सही सम्भाव्यताको मान कति बीचमा हुन्छ?',
        optionsEn: ['0 and 1 (0% to 100%)', '-10 and 10', '1 and 1000', 'Only whole integers'],
        optionsNe: ['० र १ (०% देखि १००%)', '-१० र १०', '१ र १०००', 'पूर्णांक मात्र'],
        correctIndex: 0,
        explanationEn: '0 means impossible and 1 means certain.',
        explanationNe: '० को अर्थ असम्भव र १ को अर्थ निश्चित हुन्छ।',
      },
      {
        id: 'q2-4-3',
        questionEn: 'In Bayes’ rule, the initial belief before seeing new evidence is called the:',
        questionNe: 'बेयस नियममा नयाँ प्रमाण देख्नुअघिको सुरुवाती अनुमानलाई के भनिन्छ?',
        optionsEn: ['Prior', 'Pixel', 'Token', 'Firewall'],
        optionsNe: ['प्रायर (Prior)', 'पिक्सेल', 'टोकन', 'फायरवाल'],
        correctIndex: 0,
        explanationEn: 'New evidence updates the prior probability into a posterior probability.',
        explanationNe: 'नयाँ प्रमाणले पूर्व अनुमान (Prior) लाई अद्यावधिक नतिजा (Posterior) मा बदल्छ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '2.9',
    level: 2,
    titleEn: 'Python Basics for AI Builders',
    titleNe: 'एआई निर्माताका लागि पाइथन आधारभूत',
    subtitleEn: 'Variables, data types, f-strings, and writing clean readable scripts.',
    subtitleNe: 'भेरिएबल, डेटा प्रकार, f-string र सफा पाइथन स्क्रिप्ट लेख्ने तरिका।',
    estimatedMinutes: 22,
    difficulty: 'intermediate',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'Python is the main language of AI because it reads almost like plain English. With just a few lines you can clean Excel sales sheets, call LLM APIs, analyze numbers, and automate repetitive office reports.',
    simpleExplanationNe:
      'पाइथन अंग्रेजी वाक्य जस्तै सरल भएकाले एआईको प्रमुख भाषा हो। थोरै लाइन कोडले नै एक्सेल बिक्री डेटा सफा गर्न, LLM API कल गर्न र दैनिक प्रतिवेदन स्वचालित बनाउन सकिन्छ।',
    analogyEn:
      'Variables are labeled spice jars in your kitchen: the label (`salt`, `turmeric`) stays the same while you can replace or measure what is inside anytime.',
    analogyNe:
      'भेरिएबलहरू भान्सामा नाम लेखिएका मसलाका बट्टा जस्तै हुन्: बाहिरको नाम उस्तै रहन्छ तर भित्रको मात्रा वा सामग्री आवश्यकताअनुसार फेर्न सकिन्छ।',
    technicalDeepDiveEn:
      'Core primitive types include `str` (text), `int` (whole numbers), `float` (decimals), and `bool` (True/False). Use descriptive snake_case names, convert input strings explicitly before arithmetic, and format output cleanly with f-strings (`f"Total: {amount:.2f}"`).',
    technicalDeepDiveNe:
      'मुख्य डेटा प्रकारमा `str` (पाठ), `int` (पूर्णांक), `float` (दशमलव) र `bool` (True/False) पर्छन्। गणितीय गणनाअघि पाठलाई संख्यामा बदल्नुहोस् र f-string ले सफा आउटपुट बनाउनुहोस्।',
    workedExampleEn:
      'price = 450; qty = 3; vat = 0.13; total = price * qty * (1 + vat); print(f"NPR {total:.2f}") → prints NPR 1525.50.',
    workedExampleNe:
      'price = 450; qty = 3; vat = 0.13; total = price * qty * (1 + vat); print(f"NPR {total:.2f}") → आउटपुट: NPR 1525.50।',
    checklistEn: [
      'Write a 5-line script calculating a shop bill with 13% VAT.',
      'Test adding a `str` and `int` to see the TypeError and fix it with `int()`.',
      'Store a learner name, level, and completion boolean in 3 clean variables.',
    ],
    checklistNe: [
      '१३% भ्याट सहित पसलको बिल निकाल्ने ५ लाइनको पाइथन स्क्रिप्ट लेख्नुहोस्।',
      '`str` र `int` जोडेर आउने TypeError हेर्नुहोस् र `int()` बाट समाधान गर्नुहोस्।',
      'विद्यार्थीको नाम, तह र उत्तीर्ण अवस्था ३ भेरिएबलमा राख्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q2-9-1',
        questionEn: 'Which Python data type represents True or False?',
        questionNe: 'True वा False जनाउने पाइथन डेटा प्रकार कुन हो?',
        optionsEn: ['bool', 'str', 'float', 'list'],
        optionsNe: ['bool', 'str', 'float', 'list'],
        correctIndex: 0,
        explanationEn: 'Booleans (`bool`) hold logical truth values used in conditions and flags.',
        explanationNe: '`bool` ले तार्किक सत्य वा असत्य मान भण्डारण गर्छ।',
      },
      {
        id: 'q2-9-2',
        questionEn: 'What does `print(f"Hi {name}")` do?',
        questionNe: '`print(f"Hi {name}")` ले के गर्छ?',
        optionsEn: [
          'Inserts the value of variable `name` inside the printed string',
          'Deletes the variable',
          'Installs a library',
          'Creates a PDF',
        ],
        optionsNe: [
          '`name` भेरिएबलको मान पाठभित्र राखेर छाप्छ',
          'भेरिएबल मेटाउँछ',
          'लाइब्रेरी इन्स्टल गर्छ',
          'PDF बनाउँछ',
        ],
        correctIndex: 0,
        explanationEn: 'f-strings cleanly interpolate variables and expressions directly into text.',
        explanationNe: 'f-string ले भेरिएबल र गणनाको नतिजा सिधै पाठभित्र सफासँग राख्छ।',
      },
      {
        id: 'q2-9-3',
        questionEn: 'Which type stores decimal prices like 199.75?',
        questionNe: '199.75 जस्ता दशमलव संख्या कुन प्रकारमा राखिन्छ?',
        optionsEn: ['float', 'int', 'bool', 'None'],
        optionsNe: ['float', 'int', 'bool', 'None'],
        correctIndex: 0,
        explanationEn: 'Floating-point numbers (`float`) represent fractional decimal values.',
        explanationNe: 'दशमलव सहितका संख्याहरू `float` प्रकारमा भण्डारण हुन्छन्।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '2.15',
    level: 2,
    titleEn: 'API Fundamentals: HTTP, REST & JSON',
    titleNe: 'API आधारभूत: HTTP, REST र JSON',
    subtitleEn: 'How web apps securely call AI models, payment gateways, and data feeds.',
    subtitleNe: 'वेब एपहरूले AI मोडल, पेमेन्ट गेटवे र डेटा फिड कसरी सुरक्षित रूपमा कल गर्छन्।',
    estimatedMinutes: 20,
    difficulty: 'intermediate',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'An API is a structured door that lets two software programs talk over the internet—for example, your website asking an AI server to summarize Nepali text or checking today’s NRB exchange rate.',
    simpleExplanationNe:
      'API भनेको दुई सफ्टवेयर प्रोग्रामलाई इन्टरनेटबाट कुराकानी गराउने व्यवस्थित ढोका हो—जस्तै तपाईंको वेबसाइटले AI सर्भरलाई पाठ सारांश गर्न वा NRB को विनिमय दर ल्याउन पठाउने अनुरोध।',
    analogyEn:
      'In a restaurant, you (frontend) do not walk straight into the kitchen (server/database). You hand an order to the waiter (API), who brings back the prepared meal (JSON response) or tells you politely if a dish is sold out (404 error).',
    analogyNe:
      'रेस्टुरेन्टमा ग्राहक (फ्रन्टएन्ड) सिधै भान्सा (सर्भर) मा पस्दैनन्। वेटर (API) मार्फत अर्डर पठाइन्छ र वेटरले तयार खाना (JSON उत्तर) वा उपलब्ध नभएको सूचना (404 त्रुटि) ल्याउँछ।',
    technicalDeepDiveEn:
      'REST APIs use HTTP verbs (`GET` read, `POST` create/invoke, `PUT`/`PATCH` update, `DELETE` remove), status codes (`200` OK, `400` bad input, `401` unauthorized, `429` rate limit, `500` server error), and secret Bearer API keys kept strictly on the server—never in browser code.',
    technicalDeepDiveNe:
      'REST API मा `GET`, `POST`, `PUT`, `DELETE` विधि र `200`, `400`, `401`, `429`, `500` स्टेटस कोड हुन्छन्। गोप्य API Key सधैं सर्भरमै सुरक्षित राखिन्छ, ब्राउजर कोडमा कहिल्यै राखिँदैन।',
    workedExampleEn:
      '`POST /api/tts/narrate` with JSON `{"text":"Namaste","language":"en"}` → server validates input, calls Gemini speech service using server env key, and returns `200 OK` with `audioBase64`.',
    workedExampleNe:
      '`POST /api/tts/narrate` मा `{"text":"नमस्ते","language":"ne"}` पठाउँदा सर्भरले जाँच गरी Gemini बाट अडियो ल्याएर `200 OK` सहित पठाउँछ।',
    checklistEn: [
      'List what HTTP status codes 200, 400, 401, 404, and 429 mean.',
      'Check one public JSON endpoint (e.g., `/api/academy/cohort`) in your browser.',
      'Confirm you keep API secrets inside `.env` on the server, never frontend JSX.',
    ],
    checklistNe: [
      'HTTP स्टेटस कोड 200, 400, 401, 404 र 429 को अर्थ लेख्नुहोस्।',
      'ब्राउजरमा एउटा सार्वजनिक JSON API (जस्तै `/api/academy/cohort`) खोलेर संरचना हेर्नुहोस्।',
      'API कुञ्जी सधैं सर्भर `.env` फाइलमा मात्र राख्ने नियम पालना गर्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q2-15-1',
        questionEn: 'Which HTTP status code means "Unauthorized / missing login token"?',
        questionNe: 'लगइन टोकन नभएको वा अनधिकृत अनुरोध जनाउने HTTP कोड कुन हो?',
        optionsEn: ['401', '200', '301', '404'],
        optionsNe: ['401', '200', '301', '404'],
        correctIndex: 0,
        explanationEn: '401 indicates authentication is missing or invalid.',
        explanationNe: '401 ले प्रमाणीकरण (login token) नभएको वा अमान्य भएको जनाउँछ।',
      },
      {
        id: 'q2-15-2',
        questionEn: 'Where should private AI API keys ALWAYS be stored?',
        questionNe: 'गोप्य AI API Key सधैं कहाँ राख्नुपर्छ?',
        optionsEn: [
          'In server-side environment variables',
          'Inside public React buttons',
          'In a public GitHub README',
          'In URL query strings',
        ],
        optionsNe: [
          'सर्भर-साइड environment variable मा',
          'सार्वजनिक React कोडमा',
          'सार्वजनिक GitHub README मा',
          'URL को लिङ्कमा',
        ],
        correctIndex: 0,
        explanationEn: 'Keeping keys server-side prevents abuse, billing theft, and credential leaks.',
        explanationNe: 'सर्भरमा मात्र कुञ्जी राख्दा दुरुपयोग र बिलिङ चोरीबाट बचिन्छ।',
      },
      {
        id: 'q2-15-3',
        questionEn: 'Which HTTP method is normally used to retrieve read-only data?',
        questionNe: 'डेटा मात्र पढ्न सामान्यतया कुन HTTP विधि प्रयोग हुन्छ?',
        optionsEn: ['GET', 'DELETE', 'PATCH', 'DROP'],
        optionsNe: ['GET', 'DELETE', 'PATCH', 'DROP'],
        correctIndex: 0,
        explanationEn: '`GET` requests fetch resources without modifying server state.',
        explanationNe: '`GET` अनुरोधले सर्भरको डेटा नबदली जानकारी मात्र ल्याउँछ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },

  // ===================== LEVEL 3 =====================
  {
    chapterId: '3.3',
    level: 3,
    titleEn: 'Supervised Learning: Regression & Classification',
    titleNe: 'सुपरभाइज्ड लर्निङ: रिग्रेसन र क्लासिफिकेसन',
    subtitleEn: 'Teaching models with labeled examples to predict numbers or categories.',
    subtitleNe: 'लेबल गरिएको डेटाबाट संख्या वा वर्ग अनुमान गर्न मोडललाई सिकाउने विधि।',
    estimatedMinutes: 22,
    difficulty: 'intermediate',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'In supervised learning, every training example comes with the right answer attached (a label). If you predict a continuous number like house price or monthly sales, it is regression; if you pick a category like spam vs. normal, it is classification.',
    simpleExplanationNe:
      'सुपरभाइज्ड लर्निङमा हरेक तालिम उदाहरणसँगै सही उत्तर (लेबल) दिइन्छ। घरको मूल्य वा मासिक बिक्री जस्तो संख्या अनुमान गर्नु रिग्रेसन हो भने स्प्याम/सामान्य जस्तो वर्ग छान्नु क्लासिफिकेसन हो।',
    analogyEn:
      'Like a student preparing for SEE with solved past question papers: inputs are the questions, labels are the answer key, and the exam tests how well the student generalizes to brand-new questions.',
    analogyNe:
      'SEE परीक्षाको हल गरिएका पुराना प्रश्नपत्रबाट पढ्ने विद्यार्थी जस्तै: प्रश्न इनपुट हो, उत्तरकुञ्जिका लेबल हो र अन्तिम परीक्षा नयाँ प्रश्नमा सिकेको ज्ञानको जाँच हो।',
    technicalDeepDiveEn:
      'Always split data into training, validation, and held-out test sets to measure real generalization. Common algorithms include linear/logistic regression, decision trees, random forests, gradient boosting (XGBoost), and neural networks.',
    technicalDeepDiveNe:
      'वास्तविक प्रदर्शन नाप्न डेटालाई सधैं Train, Validation र Test सेटमा बाँड्नुपर्छ। लोकप्रिय एल्गोरिदममा Linear/Logistic Regression, Decision Tree, Random Forest र Gradient Boosting पर्छन्।',
    workedExampleEn:
      'Hotel booking task: Predict next week’s room revenue in NPR → Regression. Predict whether a booking will cancel (Yes/No) → Classification.',
    workedExampleNe:
      'होटल बुकिङ उदाहरण: अर्को हप्ताको आम्दानी (रु) अनुमान गर्नु → रिग्रेसन। बुकिङ रद्द हुन्छ कि हुँदैन (हो/होइन) अनुमान गर्नु → क्लासिफिकेसन।',
    checklistEn: [
      'Write 2 regression problems and 2 classification problems from your industry.',
      'Identify the input features and target label for one of them.',
      'Explain why testing on the exact same training data gives misleadingly high scores.',
    ],
    checklistNe: [
      'आफ्नो क्षेत्रका २ रिग्रेसन र २ क्लासिफिकेसन समस्या लेख्नुहोस्।',
      'कुनै एक समस्याको इनपुट फिचर र लक्ष्य लेबल छुट्याउनुहोस्।',
      'तालिम दिएकै डेटामा परीक्षण गर्दा नतिजा किन भ्रामक हुन्छ १ वाक्यमा लेख्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q3-3-1',
        questionEn: 'Predicting the exact selling price of an apartment in Lalitpur is:',
        questionNe: 'ललितपुरमा अपार्टमेन्टको बिक्री मूल्य अनुमान गर्नु कुन समस्या हो?',
        optionsEn: ['Regression', 'Clustering', 'Reinforcement', 'Tokenization'],
        optionsNe: ['रिग्रेसन (Regression)', 'क्लस्टरिङ', 'रिइन्फोर्समेन्ट', 'टोकनाइजेसन'],
        correctIndex: 0,
        explanationEn: 'Price is a continuous numerical output, which is regression.',
        explanationNe: 'मूल्य निरन्तर संख्यात्मक मान भएकाले यो रिग्रेसन हो।',
      },
      {
        id: 'q3-3-2',
        questionEn: 'Classifying a customer review as Positive, Neutral, or Negative is:',
        questionNe: 'ग्राहकको प्रतिक्रियालाई सकारात्मक, तटस्थ वा नकारात्मक छुट्याउनु के हो?',
        optionsEn: ['Classification', 'Regression', 'Compression', 'Encryption'],
        optionsNe: ['क्लासिफिकेसन (Classification)', 'रिग्रेसन', 'कम्प्रेसन', 'इन्क्रिप्सन'],
        correctIndex: 0,
        explanationEn: 'Discrete labeled categories are classification tasks.',
        explanationNe: 'निश्चित श्रेणी वा वर्ग अनुमान गर्नु क्लासिफिकेसन हो।',
      },
      {
        id: 'q3-3-3',
        questionEn: 'Why do we keep a separate test dataset?',
        questionNe: 'छुट्टै Test डेटासेट किन राखिन्छ?',
        optionsEn: [
          'To measure performance fairly on unseen data',
          'To make files bigger',
          'To skip coding',
          'To avoid labels',
        ],
        optionsNe: [
          'नदेखेको डेटामा वास्तविक प्रदर्शन निष्पक्ष नाप्न',
          'फाइल ठूलो बनाउन',
          'कोड नलेख्न',
          'लेबल हटाउन',
        ],
        correctIndex: 0,
        explanationEn: 'Held-out test data reveals whether the model truly generalized instead of memorizing.',
        explanationNe: 'छुट्टै टेस्ट डेटाले मोडलले कण्ठ पारेको हो कि साँच्चै सिकेको हो देखाउँछ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '3.9',
    level: 3,
    titleEn: 'Model Evaluation: Precision, Recall & F1',
    titleNe: 'मोडल मूल्याङ्कन: प्रिसिजन, रिकल र F1 स्कोर',
    subtitleEn: 'Why accuracy alone hides expensive errors in imbalanced real-world data.',
    subtitleNe: 'असन्तुलित डेटामा साधारण Accuracy मात्र हेर्दा ठूला त्रुटि किन लुक्छन्।',
    estimatedMinutes: 20,
    difficulty: 'intermediate',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'If only 1 in 100 transactions is fraud, a lazy model that always says "not fraud" gets 99% accuracy yet catches zero scammers! Precision checks how many flagged alerts were actually real; Recall checks how many real problems you caught.',
    simpleExplanationNe:
      '१०० मध्ये १ कारोबार मात्र ठगी भएमा सधैं "ठगी होइन" भन्ने मोडलले ९९% Accuracy पाउँछ तर शून्य ठग समात्छ! Precision ले समातिएका मध्ये कति साँच्चै गलत थिए र Recall ले जम्मा गलत मध्ये कति समातिए नाप्छ।',
    analogyEn:
      'Like a fishing net at Phewa Lake: Recall measures how many of the real fish in the area you caught; Precision measures how much of what ended up in your net is fish instead of driftwood.',
    analogyNe:
      'फेवातालको जाल जस्तै: Recall ले पानीमा भएका कति माछा जालमा परे नाप्छ भने Precision ले जालमा परेका मध्ये कति साँच्चै माछा हुन् (काठ/फोहोर होइनन्) नाप्छ।',
    technicalDeepDiveEn:
      'From a confusion matrix (TP, FP, TN, FN): Precision = TP / (TP + FP); Recall = TP / (TP + FN); F1 = 2 × (P × R) / (P + R). Optimize Recall when false negatives are costly (cancer screening, fraud) and Precision when false alarms are costly (blocking legit accounts).',
    technicalDeepDiveNe:
      'कन्फ्युजन म्याट्रिक्सबाट: Precision = TP/(TP+FP), Recall = TP/(TP+FN) र F1 = दुवैको हार्मोनिक औसत। रोग पत्ता लगाउने वा ठगी रोक्ने काममा Recall र गलत अलार्म महँगो हुने ठाउँमा Precision मुख्य हुन्छ।',
    workedExampleEn:
      '10 real frauds exist. Model flags 8 alerts: 6 are real fraud (TP=6), 2 are innocent (FP=2), 4 real frauds missed (FN=4). Precision = 6/8 = 75%. Recall = 6/10 = 60%.',
    workedExampleNe:
      'जम्मा १० ठगी छन्। मोडलले ८ अलार्म देखायो: ६ वास्तविक (TP=6), २ निर्दोष (FP=2), ४ छुटे (FN=4)। Precision = 6/8 = 75% र Recall = 6/10 = 60%।',
    checklistEn: [
      'Draw a 2×2 confusion matrix for a spam or fraud detection scenario.',
      'Calculate Precision, Recall, and F1 from your own numbers.',
      'Justify whether your project prioritizes Precision or Recall.',
    ],
    checklistNe: [
      'स्प्याम वा ठगी पहिचानको २×२ कन्फ्युजन म्याट्रिक्स बनाउनुहोस्।',
      'आफ्नै संख्याबाट Precision, Recall र F1 गणना गर्नुहोस्।',
      'आफ्नो प्रोजेक्टमा Precision कि Recall महत्वपूर्ण छ कारण सहित लेख्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q3-9-1',
        questionEn: 'When missing real disease cases (false negatives) is dangerous, prioritize:',
        questionNe: 'वास्तविक रोगी छुट्नु (false negative) खतरनाक हुँदा कुन मेट्रिक महत्वपूर्ण हुन्छ?',
        optionsEn: ['Recall', 'Font size', 'File name', 'Storage color'],
        optionsNe: ['रिकल (Recall)', 'फन्ट साइज', 'फाइल नाम', 'स्टोरेज रङ'],
        correctIndex: 0,
        explanationEn: 'High recall maximizes the proportion of actual positive cases detected.',
        explanationNe: 'उच्च Recall ले वास्तविक सकारात्मक केसहरू अधिकतम पत्ता लगाउन मद्दत गर्छ।',
      },
      {
        id: 'q3-9-2',
        questionEn: 'Which score balances Precision and Recall into a single number?',
        questionNe: 'Precision र Recall दुवैलाई सन्तुलित रूपमा एउटै अंकमा देखाउने स्कोर कुन हो?',
        optionsEn: ['F1 Score', 'Bytes', 'Latency', 'Cache Hit'],
        optionsNe: ['F1 स्कोर', 'बाइट्स', 'लेटेन्सी', 'क्यास हिट'],
        correctIndex: 0,
        explanationEn: 'F1 is the harmonic mean of Precision and Recall, punishing extreme imbalance.',
        explanationNe: 'F1 स्कोर Precision र Recall को हार्मोनिक औसत हो।',
      },
      {
        id: 'q3-9-3',
        questionEn: 'Why is raw accuracy risky on 99:1 imbalanced fraud data?',
        questionNe: '९९:१ असन्तुलित ठगी डेटामा साधारण Accuracy मात्र किन जोखिमपूर्ण हुन्छ?',
        optionsEn: [
          'Predicting "never fraud" still scores 99% while catching zero fraud',
          'Accuracy cannot exceed 50%',
          'Fraud has no labels',
          'Computers hate percentages',
        ],
        optionsNe: [
          'सधैं "ठगी होइन" भन्दा पनि ९९% Accuracy आउँछ तर ठगी शून्य समातिन्छ',
          'Accuracy ५०% नाघ्दैन',
          'ठगीमा लेबल हुँदैन',
          'कम्प्युटरले प्रतिशत बुझ्दैन',
        ],
        correctIndex: 0,
        explanationEn: 'Always check confusion matrices and class-specific metrics on imbalanced problems.',
        explanationNe: 'असन्तुलित समस्यामा सधैं कन्फ्युजन म्याट्रिक्स र Precision/Recall हेर्नुपर्छ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '3.10',
    level: 3,
    titleEn: 'Overfitting, Underfitting & Data Leakage',
    titleNe: 'ओभरफिटिङ, अन्डरफिटिङ र डेटा लिकेज',
    subtitleEn: 'Why a model shines in notebooks yet fails on real users—and how to fix it.',
    subtitleNe: 'नोटबुकमा उत्कृष्ट देखिने मोडल वास्तविक प्रयोगकर्तामा किन असफल हुन्छ।',
    estimatedMinutes: 18,
    difficulty: 'intermediate',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'Underfitting means a model is too simple and misses the real pattern. Overfitting means it memorized every quirk and noise of the training data, so it stumbles on new real-world inputs.',
    simpleExplanationNe:
      'अन्डरफिटिङ भनेको मोडल ज्यादै सरल भएर मुख्य ढाँचा नै नसिक्नु हो। ओभरफिटिङ भनेको तालिम डेटाको हरेक सानो त्रुटि समेत कण्ठ पारेर नयाँ डेटामा असफल हुनु हो।',
    analogyEn:
      'A student who skips studying underfits. A student who memorizes exact multiple-choice letters ("1=B, 2=A") without understanding concepts overfits—and fails as soon as the teacher shuffles the options.',
    analogyNe:
      'नपढ्ने विद्यार्थी अन्डरफिट हुन्छ। अर्थ नबुझी उत्तरको अक्षर मात्र ("१=B, २=A") कण्ठ पार्ने विद्यार्थी ओभरफिट हुन्छ—विकल्प साट्नासाथ असफल हुन्छ।',
    technicalDeepDiveEn:
      'Combat overfitting with more diverse data, simpler model capacity, dropout, L1/L2 regularization, early stopping, and k-fold cross-validation. Prevent data leakage by fitting scalers, encoders, and feature selectors strictly on training splits only.',
    technicalDeepDiveNe:
      'ओभरफिटिङ घटाउन विविध डेटा, रेगुलराइजेसन (L1/L2), ड्रपआउट, अर्ली स्टपिङ र क्रस-भ्यालिडेसन प्रयोग गरिन्छ। डेटा लिकेज रोक्न स्केलिङ र फिचर छनोट सधैं Train सेटमा मात्र फिट गर्नुहोस्।',
    workedExampleEn:
      'Train accuracy 99%, validation accuracy 62% → classic overfitting. Fix: simplify model depth, add regularization, collect cleaner balanced samples.',
    workedExampleNe:
      'Train Accuracy ९९% तर Validation Accuracy ६२% → स्पष्ट ओभरफिटिङ। समाधान: मोडल सरल बनाउने, रेगुलराइजेसन थप्ने र सन्तुलित डेटा बढाउने।',
    checklistEn: [
      'Compare train vs. validation error to diagnose underfitting vs. overfitting.',
      'Audit one pipeline to confirm test data never leaks into preprocessing.',
      'Document 2 regularization methods used to improve generalization.',
    ],
    checklistNe: [
      'Train र Validation त्रुटि तुलना गरी अन्डरफिट/ओभरफिट पत्ता लगाउनुहोस्।',
      'Test डेटा प्रि-प्रोसेसिङमा लिक नभएको सुनिश्चित गर्नुहोस्।',
      'समान्यीकरण (generalization) सुधार्ने २ उपाय लेख्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q3-10-1',
        questionEn: '99% train score and 61% test score usually signals:',
        questionNe: '९९% Train स्कोर र ६१% Test स्कोरले के जनाउँछ?',
        optionsEn: ['Overfitting', 'Perfect generalization', 'Data backup', 'Fast Wi-Fi'],
        optionsNe: ['ओभरफिटिङ (Overfitting)', 'उत्कृष्ट सामान्यीकरण', 'डेटा ब्याकअप', 'छिटो वाइफाइ'],
        correctIndex: 0,
        explanationEn: 'A huge gap between train and unseen test scores shows memorization instead of generalization.',
        explanationNe: 'Train र Test स्कोरबीच ठूलो अन्तर हुँदा मोडलले कण्ठ पारेको बुझिन्छ।',
      },
      {
        id: 'q3-10-2',
        questionEn: 'What is data leakage?',
        questionNe: 'डेटा लिकेज (data leakage) भनेको के हो?',
        optionsEn: [
          'Future or test-set information accidentally sneaking into training',
          'Cleaning missing values',
          'Saving a CSV file',
          'Restarting a laptop',
        ],
        optionsNe: [
          'भविष्य वा टेस्ट सेटको जानकारी गल्तीले तालिममा मिसिनु',
          'खाली मान सफा गर्नु',
          'CSV फाइल सेभ गर्नु',
          'ल्यापटप रिस्टार्ट गर्नु',
        ],
        correctIndex: 0,
        explanationEn: 'Leakage creates unrealistically high scores that collapse immediately in production.',
        explanationNe: 'लिकेजले परीक्षणमा झुटो उच्च स्कोर देखाउँछ तर वास्तविक प्रयोगमा असफल हुन्छ।',
      },
      {
        id: 'q3-10-3',
        questionEn: 'Which technique directly helps curb overfitting?',
        questionNe: 'कुन प्रविधिले ओभरफिटिङ घटाउन प्रत्यक्ष मद्दत गर्छ?',
        optionsEn: ['Regularization & diverse training data', 'Duplicating the exact same row 100x', 'Removing the test set', 'Increasing error rate'],
        optionsNe: ['रेगुलराइजेसन र विविध तालिम डेटा', 'एउटै पङ्क्ति १०० पटक कपी गर्ने', 'टेस्ट सेट हटाउने', 'त्रुटि दर बढाउने'],
        correctIndex: 0,
        explanationEn: 'Regularization penalizes overly complex weights while diverse data teaches durable patterns.',
        explanationNe: 'रेगुलराइजेसनले अनावश्यक जटिलता रोक्छ र विविध डेटाले दिगो ढाँचा सिकाउँछ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },

  // ===================== LEVEL 4 =====================
  {
    chapterId: '4.11',
    level: 4,
    titleEn: 'Tokenization: English vs. Nepali Text',
    titleNe: 'टोकनाइजेसन: अंग्रेजी बनाम नेपाली पाठ',
    subtitleEn: 'How LLMs break text into subword tokens—and why Devanagari costs more.',
    subtitleNe: 'LLM ले पाठलाई टोकनमा कसरी टुक्र्याउँछ र नेपाली देवनागरीमा किन बढी टोकन लाग्छ।',
    estimatedMinutes: 22,
    difficulty: 'intermediate',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'LLMs do not read full words or raw letters—they chop text into chunks called tokens (often parts of words) and convert each token into an integer ID. Because many tokenizers were trained mostly on English, Nepali Devanagari sentences often split into 2×–4× more tokens than equivalent English.',
    simpleExplanationNe:
      'LLM ले सिधै पूरा शब्द पढ्दैन—पाठलाई "टोकन" भनिने साना टुक्रामा बाँडेर संख्यात्मक ID मा बदल्छ। धेरै टोकनाइजर अंग्रेजीमा बढी तालिम पाएका हुनाले उही अर्थको नेपाली देवनागरी वाक्यमा अंग्रेजीभन्दा २–४ गुणा बढी टोकन लाग्न सक्छ।',
    analogyEn:
      'Think of shipping packages by box count: an English word fits neatly in 1 small box, while a Nepali word with matras and conjuncts sometimes requires 3 smaller boxes—so freight cost and context space fill faster.',
    analogyNe:
      'सामानको बाकस गणना जस्तै: अंग्रेजी शब्द १ सानो बाकसमा अटाउँछ तर मात्रा र संयुक्त अक्षर भएको नेपाली शब्दलाई कहिलेकाहीँ ३ बाकस लाग्छ—त्यसैले खर्च र कन्टेक्स्ट छिटो भरिन्छ।',
    technicalDeepDiveEn:
      'Modern LLMs use Byte-Pair Encoding (BPE) or SentencePiece subword vocabularies. Token count directly governs: (1) API input/output billing, (2) context window capacity, and (3) generation latency. Always benchmark real Nepali corpora with the target provider’s tokenizer before estimating budgets.',
    technicalDeepDiveNe:
      'आधुनिक LLM ले BPE वा SentencePiece सबवर्ड भोक्याबुलरी प्रयोग गर्छन्। टोकन संख्याले (१) API खर्च, (२) कन्टेक्स्ट विन्डो क्षमता र (३) गति (latency) सिधै निर्धारण गर्छ।',
    workedExampleEn:
      'Compare "Kathmandu is beautiful." (~5 tokens) vs. "काठमाडौं धेरै सुन्दर छ।" (~12–18 tokens depending on tokenizer vocabulary). Cost planning for Nepali apps must measure actual Devanagari tokens!',
    workedExampleNe:
      '"Kathmandu is beautiful." (~५ टोकन) बनाम "काठमाडौं धेरै सुन्दर छ।" (~१२–१८ टोकन)। नेपाली एपको बजेट बनाउँदा वास्तविक देवनागरी टोकन गन्नु अनिवार्य हुन्छ।',
    checklistEn: [
      'Compare token counts for 3 matched English & Nepali sentences in the Academy Token Lab.',
      'Estimate monthly API cost when Nepali prompts take 2.5× more tokens than English.',
      'Record 2 ways to keep prompts concise without losing clarity.',
    ],
    checklistNe: [
      'एकेडेमी टोकन ल्याबमा ३ अंग्रेजी र नेपाली वाक्यको टोकन संख्या तुलना गर्नुहोस्।',
      'नेपाली प्रम्प्टले २.५ गुणा बढी टोकन खाँदा मासिक API खर्च अनुमान गर्नुहोस्।',
      'स्पष्टता नगुमाई प्रम्प्ट छोटो राख्ने २ उपाय टिप्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q4-11-1',
        questionEn: 'What does a tokenizer turn text into before the LLM processes it?',
        questionNe: 'LLM ले प्रोसेस गर्नुअघि टोकनाइजरले पाठलाई केमा बदल्छ?',
        optionsEn: ['Numeric token IDs', 'Image pixels', 'Audio waves', 'ZIP backups'],
        optionsNe: ['संख्यात्मक टोकन ID', 'इमेज पिक्सेल', 'अडियो तरंग', 'ZIP ब्याकअप'],
        correctIndex: 0,
        explanationEn: 'Tokenizers map subword chunks to integer vocabulary IDs.',
        explanationNe: 'टोकनाइजरले सबवर्ड टुक्राहरूलाई शब्दकोशका पूर्णांक ID मा बदल्छ।',
      },
      {
        id: 'q4-11-2',
        questionEn: 'Why does Nepali text often use more tokens than English?',
        questionNe: 'नेपाली पाठमा अंग्रेजीभन्दा बढी टोकन किन लाग्ने गर्छ?',
        optionsEn: [
          'Most tokenizers allocate fewer merged subword tokens to Devanagari scripts',
          'Nepali words contain hidden videos',
          'Keyboards double letters',
          'Internet slows Devanagari',
        ],
        optionsNe: [
          'धेरै टोकनाइजरमा देवनागरी लिपिका लागि मर्ज भएका सबवर्ड टोकन कम हुन्छन्',
          'नेपाली शब्दमा भिडियो लुकेको हुन्छ',
          'किबोर्डले अक्षर दोहोर्याउँछ',
          'इन्टरनेटले देवनागरी ढिलो पार्छ',
        ],
        correctIndex: 0,
        explanationEn: 'Lower vocabulary coverage forces words to split into smaller character/byte tokens.',
        explanationNe: 'भोक्याबुलरी कभरेज कम हुँदा शब्दहरू साना अक्षर वा बाइट टोकनमा टुक्रिन्छन्।',
      },
      {
        id: 'q4-11-3',
        questionEn: 'Higher token counts directly increase:',
        questionNe: 'बढी टोकन संख्याले प्रत्यक्ष रूपमा के बढाउँछ?',
        optionsEn: [
          'API cost, latency, and context window usage',
          'Monitor resolution',
          'Battery voltage',
          'Font sharpness',
        ],
        optionsNe: [
          'API खर्च, ढिलाइ (latency) र कन्टेक्स्ट विन्डो प्रयोग',
          'मोनिटर रेजोलुसन',
          'ब्याट्री भोल्टेज',
          'फन्ट तिखोपन',
        ],
        correctIndex: 0,
        explanationEn: 'LLM billing and context limits are measured in tokens.',
        explanationNe: 'LLM को बिलिङ र कन्टेक्स्ट सीमा टोकनमै नापिन्छ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '4.12',
    level: 4,
    titleEn: 'Embeddings & Semantic Similarity',
    titleNe: 'इम्बेडिङ (Embeddings) र अर्थगत समानता',
    subtitleEn: 'Turning meaning into vectors so AI searches ideas—not just exact keywords.',
    subtitleNe: 'अर्थलाई भेक्टरमा बदलेर शब्द मात्र होइन भाव र सन्दर्भ खोज्ने तरिका।',
    estimatedMinutes: 22,
    difficulty: 'intermediate',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'An embedding converts a word, sentence, or document into a list of numbers representing its meaning. Sentences with similar ideas end up close together—even if they use completely different words or languages like English and Nepali.',
    simpleExplanationNe:
      'इम्बेडिङले शब्द वा वाक्यलाई त्यसको अर्थ जनाउने संख्याको सूची (भेक्टर) मा बदल्छ। फरक शब्द वा फरक भाषा (नेपाली र अंग्रेजी) प्रयोग भए पनि उस्तै अर्थ भएका वाक्यहरू नजिकै पर्छन्।',
    analogyEn:
      'Imagine a map of Nepal: Pokhara and Fewa Lake sit right next to each other, while Everest sits far northeast. An embedding space is a "map of meanings" where related concepts live as neighbors.',
    analogyNe:
      'नेपालको नक्सा सम्झिनुहोस्: पोखरा र फेवाताल नजिकै छन्, सगरमाथा टाढा उत्तर–पूर्वमा छ। इम्बेडिङ भनेको "अर्थको नक्सा" हो जहाँ मिल्दाजुल्दा विचारहरू छिमेकीका रूपमा बस्छन्।',
    technicalDeepDiveEn:
      'Dense embedding models output vectors (e.g., 768–3072 dimensions). Similarity is commonly measured with cosine similarity (`1.0` = identical direction, `0` = unrelated). Vector databases (pgvector, Qdrant, Pinecone) index these vectors for fast Retrieval-Augmented Generation (RAG).',
    technicalDeepDiveNe:
      'इम्बेडिङ मोडलले ७६८ देखि ३०७२ डाइमेन्सनका भेक्टर बनाउँछ। समानता नाप्न Cosine Similarity प्रयोग हुन्छ (`1.0` = समान अर्थ)। pgvector वा Qdrant जस्ता भेक्टर डेटाबेसले RAG को लागि छिटो खोज गर्छन्।',
    workedExampleEn:
      'Query: "How do I renew my bluebook?" matches a Nepali guide titled "सवारी कर र बिलबुक नवीकरण प्रक्रिया" because multilingual embeddings place both meanings near each other.',
    workedExampleNe:
      'खोज: "How do I renew my bluebook?" ले "सवारी कर र बिलबुक नवीकरण प्रक्रिया" शीर्षकको नेपाली गाइड भेटाउँछ किनकि बहुभाषिक इम्बेडिङमा दुवैको अर्थ नजिकै पर्छ।',
    checklistEn: [
      'Write 2 pairs of sentences with different words but the same meaning.',
      'Explain why keyword search fails when one document is in Nepali and the query is in English.',
      'Name 2 vector databases commonly used for RAG apps.',
    ],
    checklistNe: [
      'फरक शब्द तर उस्तै अर्थ भएका २ जोडी वाक्य लेख्नुहोस्।',
      'कागजात नेपाली र खोज अंग्रेजीमा हुँदा सामान्य किवर्ड सर्च किन असफल हुन्छ लेख्नुहोस्।',
      'RAG मा प्रयोग हुने २ भेक्टर डेटाबेसको नाम लेख्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q4-12-1',
        questionEn: 'What does an embedding vector represent?',
        questionNe: 'इम्बेडिङ भेक्टरले के प्रतिनिधित्व गर्छ?',
        optionsEn: [
          'Numerical coordinates capturing semantic meaning',
          'Exact font family',
          'Wi-Fi password',
          'Paper size',
        ],
        optionsNe: [
          'अर्थगत भाव समेट्ने संख्यात्मक निर्देशाङ्क (vector)',
          'फन्टको नाम',
          'वाइफाइ पासवर्ड',
          'कागजको साइज',
        ],
        correctIndex: 0,
        explanationEn: 'Similar meanings map to nearby points in embedding space.',
        explanationNe: 'मिल्दोजुल्दा अर्थहरू इम्बेडिङ स्पेसमा नजिकै पर्छन्।',
      },
      {
        id: 'q4-12-2',
        questionEn: 'Which metric commonly measures similarity between two embeddings?',
        questionNe: 'दुई इम्बेडिङबीचको समानता नाप्न कुन विधि बढी प्रयोग हुन्छ?',
        optionsEn: ['Cosine similarity', 'File extension', 'Screen DPI', 'CPU clock'],
        optionsNe: ['कोसाइन समानता (Cosine similarity)', 'फाइल एक्सटेन्सन', 'स्क्रिन DPI', 'CPU गति'],
        correctIndex: 0,
        explanationEn: 'Cosine similarity measures the angle between normalized vectors regardless of length.',
        explanationNe: 'कोसाइन समानताले दुई भेक्टरबीचको कोण नापेर समानता बताउँछ।',
      },
      {
        id: 'q4-12-3',
        questionEn: 'Where are document embeddings usually stored for fast semantic lookup?',
        questionNe: 'छिटो अर्थगत खोजका लागि डकुमेन्ट इम्बेडिङ कहाँ राखिन्छ?',
        optionsEn: ['Vector database (e.g., pgvector, Qdrant)', 'Paint editor', 'Desktop wallpaper', 'BIOS'],
        optionsNe: ['भेक्टर डेटाबेस (जस्तै pgvector, Qdrant)', 'पेन्ट एडिटर', 'वालपेपर', 'BIOS'],
        correctIndex: 0,
        explanationEn: 'Vector databases index high-dimensional embeddings for fast nearest-neighbor retrieval.',
        explanationNe: 'भेक्टर डेटाबेसले छिटो नजिकैका अर्थगत उत्तर खोज्न मद्दत गर्छ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '4.13',
    level: 4,
    titleEn: 'Attention Mechanism & Transformers',
    titleNe: 'अटेन्सन मेकानिज्म र ट्रान्सफर्मर आर्किटेक्चर',
    subtitleEn: 'How Queries, Keys, and Values let LLMs connect meaning across long text.',
    subtitleNe: 'Query, Key र Value मार्फत LLM ले लामो वाक्यको अर्थ कसरी जोड्छ।',
    estimatedMinutes: 24,
    difficulty: 'advanced',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'Self-attention lets every word in a sentence look at every other word to figure out what matters most for its meaning—so the model knows whether "bank" means a river bank or a commercial bank.',
    simpleExplanationNe:
      'सेल्फ-अटेन्सनले वाक्यको हरेक शब्दलाई अरू शब्दहरूसँग सम्बन्धित गरी अर्थ बुझ्न सिकाउँछ—जसले गर्दा मोडलले "बैंक" नदीको किनार हो कि पैसा राख्ने बैंक हो भनेर छुट्याउँछ।',
    analogyEn:
      'When reading a busy Nepali legal document, your eyes quickly jump back to the name mentioned at the start of the paragraph whenever you see "उहाँले" (he/she). Attention weights are the mathematical version of that mental jump.',
    analogyNe:
      'लामो नेपाली निवेदन पढ्दा "उहाँले" शब्द देख्नासाथ तपाईंको आँखा अनुच्छेदको सुरुमा रहेको नाममा जान्छ। अटेन्सन वेट्स त्यही सम्बन्धको गणितीय रूप हो।',
    technicalDeepDiveEn:
      'Each token projects into Query (Q), Key (K), and Value (V) vectors. Scaled dot-product attention computes `softmax(QKᵀ / √d_k) V`. Multi-head attention runs several heads in parallel so one head tracks grammar, another tracks pronouns, and another tracks factual relations.',
    technicalDeepDiveNe:
      'हरेक टोकनबाट Query (Q), Key (K) र Value (V) भेक्टर बनाइन्छ। सूत्र `softmax(QKᵀ / √d_k) V` ले कुन शब्दमा कति ध्यान दिने तय गर्छ। मल्टि-हेड अटेन्सनले व्याकरण, सर्वनाम र तथ्य सम्बन्ध समानान्तर रूपमा बुझ्छ।',
    workedExampleEn:
      'Sentence: "The battery died so I charged it." When predicting meaning for "it", attention puts highest weight on "battery" rather than "died" or "charged".',
    workedExampleNe:
      'वाक्य: "ब्याट्री सकियो त्यसैले मैले त्यसलाई चार्ज गरें।" यहाँ "त्यसलाई" शब्दको अटेन्सन वेट सबैभन्दा बढी "ब्याट्री" मा जान्छ।',
    checklistEn: [
      'Explain Query, Key, and Value using a simple library-search analogy.',
      'Write a sentence with an ambiguous word and show which context words resolve it.',
      'Understand why longer context windows increase memory/compute quadratically in vanilla attention.',
    ],
    checklistNe: [
      'पुस्तकालय खोजको उदाहरण दिएर Query, Key र Value को अर्थ लेख्नुहोस्।',
      'द्विअर्थी शब्द भएको वाक्य लेखी कुन शब्दले अर्थ स्पष्ट पार्छ देखाउनुहोस्।',
      'लामो कन्टेक्स्टमा मेमोरी र गणना किन बढी लाग्छ बुझ्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q4-13-1',
        questionEn: 'What are the three vectors computed in scaled dot-product attention?',
        questionNe: 'सेल्फ-अटेन्सनमा प्रयोग हुने तीन मुख्य भेक्टर के–के हुन्?',
        optionsEn: ['Query, Key, Value', 'Red, Green, Blue', 'Host, Port, Path', 'Read, Write, Print'],
        optionsNe: ['Query, Key, Value', 'Red, Green, Blue', 'Host, Port, Path', 'Read, Write, Print'],
        correctIndex: 0,
        explanationEn: 'Q matches against K to compute attention weights applied over V.',
        explanationNe: 'Q र K तुलना गरी आएको भार V मा लागू गरिन्छ।',
      },
      {
        id: 'q4-13-2',
        questionEn: 'Why do Transformers use multi-head attention?',
        questionNe: 'ट्रान्सफर्मरमा मल्टि-हेड अटेन्सन किन प्रयोग गरिन्छ?',
        optionsEn: [
          'To capture multiple types of relationships (syntax, entities, context) simultaneously',
          'To erase punctuation',
          'To shrink screens',
          'To skip tokenization',
        ],
        optionsNe: [
          'व्याकरण, पात्र र सन्दर्भ जस्ता फरक सम्बन्ध एकैसाथ समात्न',
          'विरामचिन्ह मेटाउन',
          'स्क्रिन सानो बनाउन',
          'टोकनाइजेसन हटाउन',
        ],
        correctIndex: 0,
        explanationEn: 'Parallel heads learn complementary linguistic and semantic patterns.',
        explanationNe: 'समानान्तर हेडहरूले भाषाका फरक पक्षहरू एकैसाथ सिक्छन्।',
      },
      {
        id: 'q4-13-3',
        questionEn: 'How does attention resolve the word "bank" in "deposited cash at the bank"?',
        questionNe: '"बैंकमा नगद जम्मा गरें" मा अटेन्सनले "बैंक" को अर्थ कसरी बुझ्छ?',
        optionsEn: [
          'By assigning high weight to surrounding words like "deposited" and "cash"',
          'By picking randomly',
          'By deleting surrounding words',
          'By converting text to audio',
        ],
        optionsNe: [
          '"नगद" र "जम्मा" जस्ता वरिपरिका शब्दमा उच्च ध्यान (weight) दिएर',
          'अनियमित छानेर',
          'वरिपरिका शब्द मेटाएर',
          'अडियोमा बदलेर',
        ],
        correctIndex: 0,
        explanationEn: 'Context words shift the token’s contextual representation toward finance instead of geography.',
        explanationNe: 'वरिपरिका सन्दर्भ शब्दले टोकनको अर्थ वित्तीय संस्थातर्फ मोड्छ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  ...EXPANDED_CORE_LEVELS_0_TO_4_EXTRA,
  ...EXPANDED_CORE_LEVELS_5_TO_8_EXTRA,
];

export const EXPANDED_LEVEL_0_4_LESSONS: CurriculumLessonRecord[] = RAW_LEVEL_0_4_LESSONS.slice().sort(
  (a, b) => {
    if (a.level !== b.level) return a.level - b.level;
    const [am, an] = a.chapterId.split('.').map(Number);
    const [bm, bn] = b.chapterId.split('.').map(Number);
    return am === bm ? an - bn : am - bm;
  }
);

export const EXPANDED_LEVEL_0_8_LESSONS: CurriculumLessonRecord[] = EXPANDED_LEVEL_0_4_LESSONS;

export const SEEDED_LESSON_MAP: Record<string, CurriculumLessonRecord> = Object.fromEntries(
  EXPANDED_LEVEL_0_4_LESSONS.map((lesson) => [lesson.chapterId, lesson])
);

export function createEmptyLessonDraft(
  chapterId: string,
  level: number,
  titleEn = '',
  titleNe = '',
  defaultInstructor = 'Prakash Suvedi'
): CurriculumLessonRecord {
  return {
    chapterId,
    level,
    titleEn: titleEn || `Chapter ${chapterId}`,
    titleNe: titleNe || `अध्याय ${chapterId}`,
    subtitleEn: 'Practical bilingual lesson following the 5-step Academy standard.',
    subtitleNe: '५-चरणीय एकेडेमी मापदण्ड अनुसारको व्यावहारिक द्विभाषिक पाठ।',
    estimatedMinutes: 15,
    difficulty: level <= 1 ? 'beginner' : level <= 5 ? 'intermediate' : 'advanced',
    status: 'draft',
    version: '1.0',
    instructorName: defaultInstructor,
    simpleExplanationEn: '',
    simpleExplanationNe: '',
    analogyEn: '',
    analogyNe: '',
    technicalDeepDiveEn: '',
    technicalDeepDiveNe: '',
    workedExampleEn: '',
    workedExampleNe: '',
    checklistEn: [''],
    checklistNe: [''],
    quiz: [],
    updatedAt: new Date().toISOString(),
  };
}
