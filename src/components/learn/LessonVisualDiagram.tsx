import React from 'react';
import { Language, ThemeMode } from '../../types';

interface FlowStep {
  badge: string;
  labelEn: string;
  labelNe: string;
  subEn: string;
  subNe: string;
  accent?: string;
}

interface LessonDiagramConfig {
  titleEn: string;
  titleNe: string;
  captionEn: string;
  captionNe: string;
  layout: 'flow' | 'compare' | 'rings';
  steps: FlowStep[];
}

const CHAPTER_DIAGRAMS: Record<string, LessonDiagramConfig> = {
  '0.1': {
    titleEn: 'How Every Computer Works (IPSO Cycle)',
    titleNe: 'कम्प्युटरले कसरी काम गर्छ (IPSO चक्र)',
    captionEn: 'From tapping your phone screen to seeing the final message sent.',
    captionNe: 'फोनको स्क्रिन छुँदादेखि सन्देश देखिनुसम्मको सरल यात्रा।',
    layout: 'flow',
    steps: [
      { badge: '1', labelEn: 'Input', labelNe: 'इनपुट', subEn: 'Keyboard / Touch', subNe: 'किबोर्ड / टच', accent: '#0E63E5' },
      { badge: '2', labelEn: 'Process (CPU/RAM)', labelNe: 'प्रोसेस (CPU/RAM)', subEn: 'Runs instructions', subNe: 'नियम चलाउँछ', accent: '#0A3572' },
      { badge: '3', labelEn: 'Storage (SSD)', labelNe: 'स्टोरेज (SSD)', subEn: 'Saves files safely', subNe: 'फाइल सुरक्षित', accent: '#059669' },
      { badge: '4', labelEn: 'Output', labelNe: 'आउटपुट', subEn: 'Screen / Sound', subNe: 'स्क्रिन / आवाज', accent: '#D97706' },
    ],
  },
  '0.3': {
    titleEn: 'Structured vs. Unstructured Data',
    titleNe: 'व्यवस्थित बनाम अव्यवस्थित डाटा',
    captionEn: 'Spreadsheets store tidy rows; PDFs, photos, and voice notes need AI to interpret.',
    captionNe: 'स्प्रेडसिटमा सफा तालिका हुन्छ; PDF, फोटो र आवाज बुझ्न AI चाहिन्छ।',
    layout: 'compare',
    steps: [
      { badge: 'A', labelEn: 'Structured Data', labelNe: 'व्यवस्थित डाटा', subEn: 'Excel, SQL Tables, Bills', subNe: 'Excel, SQL तालिका, बिल', accent: '#0E63E5' },
      { badge: 'B', labelEn: 'Semi-Structured', labelNe: 'अर्ध-व्यवस्थित', subEn: 'JSON, API Responses', subNe: 'JSON, API नतिजा', accent: '#7C3AED' },
      { badge: 'C', labelEn: 'Unstructured Data', labelNe: 'अव्यवस्थित डाटा', subEn: 'Photos, PDFs, Voice', subNe: 'फोटो, PDF, अडियो', accent: '#059669' },
    ],
  },
  '0.7': {
    titleEn: 'Safe AI Assistant Workflow',
    titleNe: 'सुरक्षित AI प्रयोग गर्ने तरिका',
    captionEn: 'Always verify facts and remove private passwords or IDs before pasting.',
    captionNe: 'पासवर्ड वा गोप्य विवरण नराख्नुहोस् र नतिजा सधैं जाँच गर्नुहोस्।',
    layout: 'flow',
    steps: [
      { badge: '1', labelEn: 'Remove Secrets', labelNe: 'गोप्य विवरण हटाउने', subEn: 'No OTP / Passwords', subNe: 'OTP / पासवर्ड नराख्ने', accent: '#DC2626' },
      { badge: '2', labelEn: 'Clear Prompt', labelNe: 'स्पष्ट प्रश्न', subEn: 'Goal + Context + Format', subNe: 'लक्ष्य + सन्दर्भ + ढाँचा', accent: '#0E63E5' },
      { badge: '3', labelEn: 'AI Draft', labelNe: 'AI को मस्यौदा', subEn: 'Gemini / GPT / Claude', subNe: 'Gemini / GPT / Claude', accent: '#0A3572' },
      { badge: '4', labelEn: 'Human Check', labelNe: 'मानव जाँच', subEn: 'Verify dates & math', subNe: 'मिति र हिसाब जाँच', accent: '#059669' },
    ],
  },
  '1.1': {
    titleEn: 'AI, Machine Learning & LLMs Inside Each Other',
    titleNe: 'AI, मेसिन लर्निङ र LLM बीचको सम्बन्ध',
    captionEn: 'LLMs are a specialized modern family inside Deep Learning, ML, and AI.',
    captionNe: 'LLM भनेको AI र मेसिन लर्निङ भित्रकै आधुनिक भाषा प्रविधि हो।',
    layout: 'rings',
    steps: [
      { badge: 'AI', labelEn: 'Artificial Intelligence', labelNe: 'कृत्रिम बुद्धिमत्ता (AI)', subEn: 'Rules + Search + Learning', subNe: 'नियम + खोज + सिकाइ', accent: '#0A3572' },
      { badge: 'ML', labelEn: 'Machine Learning', labelNe: 'मेसिन लर्निङ (ML)', subEn: 'Learns patterns from data', subNe: 'डाटाबाट ढाँचा सिक्छ', accent: '#0E63E5' },
      { badge: 'DL', labelEn: 'Deep Learning', labelNe: 'डिप लर्निङ (DL)', subEn: 'Multi-layer neural nets', subNe: 'बहु-तह न्युरल नेट', accent: '#0284C7' },
      { badge: 'LLM', labelEn: 'Generative LLMs', labelNe: 'जेनेरेटिभ LLM', subEn: 'Predicts language tokens', subNe: 'भाषा टोकन अनुमान गर्छ', accent: '#059669' },
    ],
  },
  '1.9': {
    titleEn: 'Responsible AI Guardrail Loop',
    titleNe: 'जिम्मेवार AI सुरक्षा चक्र',
    captionEn: 'High-stakes decisions in health, finance, or law always require human sign-off.',
    captionNe: 'स्वास्थ्य, वित्त वा कानून जस्ता संवेदनशील निर्णयमा मानव जाँच अनिवार्य हुन्छ।',
    layout: 'flow',
    steps: [
      { badge: '1', labelEn: 'Fair Data', labelNe: 'निष्पक्ष डाटा', subEn: 'Check bias & gaps', subNe: 'पक्षपात र कमी जाँच', accent: '#0E63E5' },
      { badge: '2', labelEn: 'Privacy Filter', labelNe: 'गोपनीयता सुरक्षा', subEn: 'Minimize personal data', subNe: 'निजी डाटा सुरक्षित', accent: '#7C3AED' },
      { badge: '3', labelEn: 'Human Review', labelNe: 'मानव स्वीकृति', subEn: 'Approve key actions', subNe: 'मुख्य निर्णय जाँच', accent: '#D97706' },
      { badge: '4', labelEn: 'Audit & Improve', labelNe: 'निगरानी र सुधार', subEn: 'Track errors openly', subNe: 'त्रुटि रेकर्ड र सुधार', accent: '#059669' },
    ],
  },
  '1.10': {
    titleEn: 'Why AI Hallucinates & How to Fix It',
    titleNe: 'AI ले किन गलत अनुमान (Hallucination) गर्छ?',
    captionEn: 'Grounding AI with real documents turns guessing into cited answers.',
    captionNe: 'वास्तविक कागजात जोडेपछि AI को अनुमान प्रमाणित उत्तरमा बदलिन्छ।',
    layout: 'compare',
    steps: [
      { badge: '!', labelEn: 'Un-grounded Prompt', labelNe: 'कागजात बिना प्रश्न', subEn: 'May invent dates/facts', subNe: 'गलत मिति/तथ्य लेख्न सक्छ', accent: '#DC2626' },
      { badge: '+', labelEn: 'Attach Real Source', labelNe: 'सही स्रोत जोड्नुहोस्', subEn: 'PDF / Official Notice', subNe: 'PDF / आधिकारिक सूचना', accent: '#0E63E5' },
      { badge: '✓', labelEn: 'Cited Answer', labelNe: 'प्रमाणित उत्तर', subEn: 'Accurate & verifiable', subNe: 'सटीक र जाँच गर्न मिल्ने', accent: '#059669' },
    ],
  },
  '2.4': {
    titleEn: 'Probability & Bayes Update Flow',
    titleNe: 'सम्भाव्यता (Bayes) अपडेट प्रवाह',
    captionEn: 'Start with a prior belief, observe new evidence, and update your confidence.',
    captionNe: 'पुरानो अनुमानमा नयाँ प्रमाण जोडेर अझ सही सम्भाव्यता निकालिन्छ।',
    layout: 'flow',
    steps: [
      { badge: 'P', labelEn: 'Prior Belief', labelNe: 'प्रारम्भिक अनुमान', subEn: 'Before new clue', subNe: 'नयाँ संकेत अघिको', accent: '#0A3572' },
      { badge: 'E', labelEn: 'New Evidence', labelNe: 'नयाँ प्रमाण', subEn: 'Test / SMS word', subNe: 'जाँच / SMS शब्द', accent: '#0E63E5' },
      { badge: '×', labelEn: 'Bayes Update', labelNe: 'Bayes गणना', subEn: 'Combines both odds', subNe: 'दुवै सम्भाव्यता जोड्छ', accent: '#7C3AED' },
      { badge: 'P\'', labelEn: 'Updated Odds', labelNe: 'नयाँ सम्भाव्यता', subEn: 'Smarter decision', subNe: 'अझ भरपर्दो निर्णय', accent: '#059669' },
    ],
  },
  '2.9': {
    titleEn: 'How Python Processes Data Step-by-Step',
    titleNe: 'Python ले डाटा कसरी प्रोसेस गर्छ',
    captionEn: 'Variables store values, conditions choose paths, and output displays results.',
    captionNe: 'Variable मा डाटा राखिन्छ, शर्तले निर्णय गर्छ र आउटपुट नतिजा देखाउँछ।',
    layout: 'flow',
    steps: [
      { badge: 'x=', labelEn: 'Variables', labelNe: 'Variables', subEn: 'price = 500, qty = 3', subNe: 'मूल्य = ५००, संख्या = ३', accent: '#0E63E5' },
      { badge: 'if', labelEn: 'Logic / Rules', labelNe: 'तर्क र नियम', subEn: 'total = price * qty', subNe: 'जम्मा = मूल्य × संख्या', accent: '#0A3572' },
      { badge: 'fn', labelEn: 'Reusable Function', labelNe: 'फंक्सन (Function)', subEn: 'add_vat(total, 0.13)', subNe: 'भ्याट थप्नुहोस् (१३%)', accent: '#7C3AED' },
      { badge: '→', labelEn: 'Output', labelNe: 'आउटपुट', subEn: 'Print NPR 1,695', subNe: 'रु १,६९५ देखाउँछ', accent: '#059669' },
    ],
  },
  '2.15': {
    titleEn: 'How REST APIs Connect Your App to AI',
    titleNe: 'REST API ले एप र AI कसरी जोड्छ',
    captionEn: 'Your frontend sends a JSON request; the backend securely calls AI and replies.',
    captionNe: 'तपाईंको एपले JSON अनुरोध पठाउँछ; सर्भरले सुरक्षित रूपमा AI सँग उत्तर ल्याउँछ।',
    layout: 'flow',
    steps: [
      { badge: 'UI', labelEn: 'Your Browser / App', labelNe: 'ब्राउजर / एप', subEn: 'User clicks button', subNe: 'प्रयोगकर्ताले क्लिक गर्छ', accent: '#0E63E5' },
      { badge: '→', labelEn: 'JSON Request', labelNe: 'JSON अनुरोध', subEn: 'POST /api/endpoint', subNe: 'POST /api/endpoint', accent: '#0A3572' },
      { badge: 'API', labelEn: 'Secure Server', labelNe: 'सुरक्षित सर्भर', subEn: 'Hides API keys', subNe: 'API Key सुरक्षित राख्छ', accent: '#D97706' },
      { badge: '←', labelEn: 'JSON Response', labelNe: 'JSON जवाफ', subEn: '200 OK + Result', subNe: '200 OK + नतिजा', accent: '#059669' },
    ],
  },
  '3.3': {
    titleEn: 'Supervised Learning Pipeline',
    titleNe: 'सुपरभाइज्ड लर्निङ प्रक्रिया',
    captionEn: 'Models study labeled past examples, then predict labels on brand-new inputs.',
    captionNe: 'पहिले उत्तर थाहा भएका उदाहरणबाट सिकेर नयाँ डाटाको अनुमान गरिन्छ।',
    layout: 'flow',
    steps: [
      { badge: '1', labelEn: 'Labeled Data', labelNe: 'लेबल गरिएको डाटा', subEn: 'Input + Known Answer', subNe: 'डाटा + सही उत्तर', accent: '#0E63E5' },
      { badge: '2', labelEn: 'Train Model', labelNe: 'मोडल तालिम', subEn: 'Learns math weights', subNe: 'सम्बन्ध र ढाँचा सिक्छ', accent: '#0A3572' },
      { badge: '3', labelEn: 'Test Accuracy', labelNe: 'परीक्षण', subEn: 'Hidden test rows', subNe: 'नदेखेको डाटामा जाँच', accent: '#D97706' },
      { badge: '4', labelEn: 'Predict New', labelNe: 'नयाँ अनुमान', subEn: 'Spam / Price / Grade', subNe: 'स्पाम / मूल्य / श्रेणी', accent: '#059669' },
    ],
  },
  '3.9': {
    titleEn: 'Confusion Matrix & Evaluation Metrics',
    titleNe: 'मोडल मूल्याङ्कन मेट्रिक्स (Precision & Recall)',
    captionEn: 'Accuracy alone misleads on rare diseases or fraud — check Recall and Precision.',
    captionNe: 'दुर्लभ रोग वा ठगी पत्ता लगाउन Accuracy मात्र पर्याप्त हुँदैन; Recall जाँच गर्नुहोस्।',
    layout: 'compare',
    steps: [
      { badge: 'TP', labelEn: 'True Positive', labelNe: 'सही पहिचान (TP)', subEn: 'Caught real fraud/disease', subNe: 'साँचो समस्या पत्ता लाग्यो', accent: '#059669' },
      { badge: 'FP', labelEn: 'False Alarm (FP)', labelNe: 'झुटो चेतावनी (FP)', subEn: 'Flagged a safe item', subNe: 'सही कुरालाई शंका गर्यो', accent: '#D97706' },
      { badge: 'FN', labelEn: 'Missed Case (FN)', labelNe: 'छुटेको समस्या (FN)', subEn: 'Costly! Lower with Recall', subNe: 'खतरनाक! Recall बढाउनुहोस्', accent: '#DC2626' },
    ],
  },
  '3.10': {
    titleEn: 'Underfitting vs. Balanced vs. Overfitting',
    titleNe: 'Underfitting, सन्तुलित र Overfitting',
    captionEn: 'Aim for a model that generalizes cleanly to fresh real-world data.',
    captionNe: 'डाटा रट्ने होइन, नयाँ वास्तविक परिस्थितिमा राम्रो चल्ने मोडल उत्तम हुन्छ।',
    layout: 'compare',
    steps: [
      { badge: '✗', labelEn: 'Underfitting', labelNe: 'Underfitting', subEn: 'Too simple, misses pattern', subNe: 'अत्यन्त सरल, सिक्न सकेन', accent: '#D97706' },
      { badge: '✓', labelEn: 'Just Right (Generalizes)', labelNe: 'सन्तुलित मोडल (उत्तम)', subEn: 'Works on new data', subNe: 'नयाँ डाटामा पनि सटीक', accent: '#059669' },
      { badge: '✗', labelEn: 'Overfitting', labelNe: 'Overfitting', subEn: 'Memorized training noise', subNe: 'तालिम डाटा मात्र रट्यो', accent: '#DC2626' },
    ],
  },
  '4.11': {
    titleEn: 'How LLMs Break Text Into Tokens',
    titleNe: 'LLM ले शब्दलाई कसरी टोकन (Tokens) बनाउँछ',
    captionEn: 'English splits into subwords; Devanagari scripts often use more tokens per word.',
    captionNe: 'अङ्ग्रेजी भन्दा देवनागरी नेपाली पाठमा प्रायः बढी टोकन खर्च हुन्छ।',
    layout: 'flow',
    steps: [
      { badge: 'T', labelEn: 'Raw Sentence', labelNe: 'मूल वाक्य', subEn: '"Namaste Kathmandu"', subNe: '"नमस्ते काठमाडौं"', accent: '#0E63E5' },
      { badge: '[]', labelEn: 'Tokenizer Split', labelNe: 'टुक्रा पार्ने प्रक्रिया', subEn: '["Nam", "aste", " Kath"...]', subNe: 'अक्षर/मात्रा अनुसार टुक्रा', accent: '#0A3572' },
      { badge: '#', labelEn: 'Token IDs', labelNe: 'टोकन नम्बर', subEn: '[1842, 9120, 4412]', subNe: '[5210, 8812, 3104...]', accent: '#7C3AED' },
      { badge: '→', labelEn: 'Model Reads IDs', labelNe: 'LLM ले गणना गर्छ', subEn: 'Predicts next token', subNe: 'अर्को टोकन अनुमान गर्छ', accent: '#059669' },
    ],
  },
  '4.12': {
    titleEn: 'Semantic Embeddings Vector Map',
    titleNe: 'इम्बेडिङ (Embeddings) अर्थ नक्सा',
    captionEn: 'Words with similar meanings land close together as numerical vectors.',
    captionNe: 'समान अर्थ भएका शब्दहरू नक्सामा नजिकै संख्यात्मक बिन्दुमा बस्छन्।',
    layout: 'compare',
    steps: [
      { badge: '↗', labelEn: 'Cluster: Food', labelNe: 'समूह: खाना', subEn: '"Momo" ≈ "Thukpa" ≈ "Dal Bhat"', subNe: '"म:म" ≈ "थुक्पा" ≈ "दाल भात"', accent: '#0E63E5' },
      { badge: '→', labelEn: 'Cluster: Travel', labelNe: 'समूह: यात्रा', subEn: '"Pokhara" ≈ "Lumbini" ≈ "Trek"', subNe: '"पोखरा" ≈ "लुम्बिनी" ≈ "ट्रेक"', accent: '#059669' },
      { badge: '↘', labelEn: 'Cluster: Finance', labelNe: 'समूह: वित्त', subEn: '"VAT" ≈ "Invoice" ≈ "Tax"', subNe: '"भ्याट" ≈ "बिल" ≈ "कर"', accent: '#7C3AED' },
    ],
  },
  '4.13': {
    titleEn: 'Self-Attention: How Context Changes Meaning',
    titleNe: 'सेल्फ-अटेन्सन (Q / K / V): सन्दर्भले अर्थ बदल्छ',
    captionEn: 'The model scores every other word so "bank" knows whether it means river or money.',
    captionNe: 'वरिपरिका शब्दको महत्व नापेर "बैंक" नदी हो कि पैसा राख्ने संस्था हो भन्ने बुझ्छ।',
    layout: 'flow',
    steps: [
      { badge: 'Q', labelEn: 'Query (Q)', labelNe: 'प्रश्न (Query)', subEn: 'What am I looking for?', subNe: 'म के खोज्दैछु?', accent: '#0E63E5' },
      { badge: 'K', labelEn: 'Key (K)', labelNe: 'कुञ्जी (Key)', subEn: 'Matches nearby clues', subNe: 'वरिपरिका शब्दसँग दाँज्छ', accent: '#0A3572' },
      { badge: '%', labelEn: 'Attention Weights', labelNe: 'ध्यान प्रतिशत', subEn: '"cash" gets 82% focus', subNe: '"नगद" ले ८२% ध्यान पाउँछ', accent: '#D97706' },
      { badge: 'V', labelEn: 'Value (V)', labelNe: 'अर्थ नतिजा (Value)', subEn: 'Updates word meaning', subNe: 'सही सन्दर्भ अर्थ तयार', accent: '#059669' },
    ],
  },
};

const DEFAULT_BLUEPRINT_DIAGRAM: LessonDiagramConfig = {
  titleEn: '5-Step Guided Learning Blueprint',
  titleNe: '५-चरणीय सरल सिकाइ चित्र',
  captionEn: 'Move step by step from simple intuition to real-world practice and assessment.',
  captionNe: 'सरल बुझाइबाट सुरु गरी उदाहरण, अभ्यास र क्विज हुँदै अघि बढ्नुहोस्।',
  layout: 'flow',
  steps: [
    { badge: '1', labelEn: 'Simple Idea', labelNe: 'सरल व्याख्या', subEn: 'Plain language first', subNe: 'सहज भाषामा बुझाइ', accent: '#0E63E5' },
    { badge: '2', labelEn: 'Nepal Analogy', labelNe: 'नेपाल उदाहरण', subEn: 'Connect to daily life', subNe: 'दैनिक जीवनसँग जोडाइ', accent: '#D97706' },
    { badge: '3', labelEn: 'Deep Dive', labelNe: 'प्राविधिक ज्ञान', subEn: 'Core mechanism', subNe: 'मुख्य कार्यप्रणाली', accent: '#0A3572' },
    { badge: '4', labelEn: 'Practice & Quiz', labelNe: 'अभ्यास र क्विज', subEn: 'Test at studio.nepalai.tech', subNe: 'studio.nepalai.tech मा अभ्यास', accent: '#059669' },
  ],
};

interface LessonVisualDiagramProps {
  chapterId: string;
  theme: ThemeMode;
  language: Language;
  customSteps?: FlowStep[];
  titleEn?: string;
  titleNe?: string;
}

export const LessonVisualDiagram: React.FC<LessonVisualDiagramProps> = ({
  chapterId,
  theme,
  language,
  customSteps,
  titleEn,
  titleNe,
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const config: LessonDiagramConfig = customSteps && customSteps.length > 0
    ? {
        titleEn: titleEn || 'Visual Process Flowchart',
        titleNe: titleNe || 'दृश्य कार्यप्रवाह चित्र',
        captionEn: 'Follow the connected steps from left to right to understand how this works.',
        captionNe: 'यो कसरी काम गर्छ भन्ने बुझ्न बायाँबाट दायाँ चरणहरू हेर्नुहोस्।',
        layout: 'flow',
        steps: customSteps,
      }
    : CHAPTER_DIAGRAMS[chapterId] || DEFAULT_BLUEPRINT_DIAGRAM;

  const boxBg = isDark ? 'bg-[#071225] border-blue-300/15' : 'bg-white border-[#CFE1F9]';
  const nodeBg = isDark ? 'bg-[#0F2040] border-blue-300/20 text-white' : 'bg-[#F5F9FF] border-[#CFE1F9] text-[#0A254E]';

  return (
    <figure className={`rounded-xl border p-4 sm:p-5 space-y-3.5 ${boxBg}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-bold text-[#0A3572] dark:text-blue-200 flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-[#0E63E5]" aria-hidden="true" />
          <span>{isNe ? config.titleNe : config.titleEn}</span>
        </div>
        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
          {config.layout === 'rings'
            ? isNe ? 'संरचना चित्र' : 'Concept Layers'
            : config.layout === 'compare'
              ? isNe ? 'तुलना चित्र' : 'Visual Comparison'
              : isNe ? 'प्रवाह चित्र' : 'Flowchart'}
        </span>
      </div>

      {config.layout === 'rings' ? (
        <div className="rounded-xl p-3 sm:p-4 bg-[#EEF5FE] dark:bg-[#0A1933] flex flex-col gap-2">
          {config.steps.map((step, idx) => (
            <div
              key={idx}
              style={{
                marginLeft: `${idx * 14}px`,
                borderColor: step.accent || '#0E63E5',
              }}
              className="rounded-xl border-2 px-3.5 py-2.5 bg-white dark:bg-[#0F2040] flex flex-wrap items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2.5">
                <span
                  style={{ backgroundColor: step.accent || '#0E63E5' }}
                  className="px-2 py-0.5 rounded text-[11px] font-mono font-bold text-white shrink-0"
                >
                  {step.badge}
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#0A254E] dark:text-white">
                  {isNe ? step.labelNe : step.labelEn}
                </span>
              </div>
              <span className="text-[11px] text-slate-600 dark:text-slate-300">
                {isNe ? step.subNe : step.subEn}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div
          className={`grid gap-2.5 items-stretch ${
            config.steps.length === 3
              ? 'grid-cols-1 sm:grid-cols-3'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {config.steps.map((step, idx) => (
            <div key={idx} className="relative flex flex-col">
              <div className={`flex-1 rounded-xl border p-3.5 space-y-1.5 ${nodeBg}`}>
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{ backgroundColor: step.accent || '#0E63E5' }}
                    className="h-6 min-w-6 px-1.5 rounded-md inline-flex items-center justify-center text-[11px] font-mono font-bold text-white"
                  >
                    {step.badge}
                  </span>
                  {config.layout === 'flow' && idx < config.steps.length - 1 && (
                    <svg
                      className="h-4 w-5 text-[#0E63E5] dark:text-sky-400 hidden sm:block"
                      viewBox="0 0 24 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M2 8h16m0 0-5-5m5 5-5 5"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
                <div className="text-xs sm:text-sm font-bold leading-snug pt-0.5">
                  {isNe ? step.labelNe : step.labelEn}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                  {isNe ? step.subNe : step.subEn}
                </div>
              </div>
              {config.layout === 'flow' && idx < config.steps.length - 1 && (
                <div className="flex justify-center py-0.5 sm:hidden text-[#0E63E5] dark:text-sky-400" aria-hidden="true">
                  <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M8 2v10m0 0-4-4m4 4 4-4"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <figcaption className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
        {isNe ? config.captionNe : config.captionEn}
      </figcaption>
    </figure>
  );
};
