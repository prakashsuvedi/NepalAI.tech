import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Send, 
  Sparkles, 
  User, 
  Copy, 
  Check, 
  Volume2, 
  VolumeX, 
  RotateCcw, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Globe2, 
  Layers, 
  Code2, 
  Languages, 
  ExternalLink,
  ChevronRight,
  Calculator,
  MessageSquare,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useToast } from '../context/ToastContext';
import { ThemeMode, Language } from '../types';
import { transliterateRomanToDevanagari } from '../utils/nepaliTextConverter';
import { safeFetchJson } from '../utils/apiClient';
import { HamroAIAvatar } from './HamroAIAvatar';
import { buildStudioUrl } from '../utils/studioLink';
import { HorizontalScrollStrip } from './ui/HorizontalScrollStrip';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  languageMode?: 'romanized' | 'unicode' | 'english';
  timestamp: string;
  codeSnippet?: string;
  suggestedActions?: {
    label: string;
    actionType: 'consultation' | 'stack' | 'link';
    payload?: string;
  }[];
}

interface HamroAIChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme?: ThemeMode;
  language?: Language;
  onOpenConsultation?: (serviceTitle?: string) => void;
  onOpenStackCalculator?: () => void;
  initialPrompt?: { id: number; text: string } | null;
}

type AssistantPersona =
  | 'general'
  | 'student'
  | 'officer'
  | 'business'
  | 'corporate'
  | 'marketer'
  | 'homemaker';

interface PersonaConfig {
  id: AssistantPersona;
  labelEn: string;
  labelNe: string;
  prompts: Array<{
    chipEn: string;
    chipNe: string;
    promptRoman: string;
    promptUnicode: string;
    promptEn: string;
  }>;
  fallbackNe: string;
  fallbackEn: string;
}

const PERSONA_CONFIGS: PersonaConfig[] = [
  {
    id: 'general',
    labelEn: 'All',
    labelNe: 'सबै',
    prompts: [
      {
        chipEn: 'Draft Nepali Letter',
        chipNe: 'नेपाली निवेदन लेख',
        promptRoman: 'malai ward karyalaya ko lagi bida wa sifaris ko nibedan lekhidinu',
        promptUnicode: 'मलाई नेपाली निवेदनको सरल ढाँचा लेखिदिनुहोस्।',
        promptEn: 'Help me write a polite formal Nepali application letter.',
      },
      {
        chipEn: 'EV Tax vs Petrol',
        chipNe: 'ईभी कर र बचत',
        promptRoman: 'Nepal ma 100kW EV car ko road tax ra charging kharcha kati huncha?',
        promptUnicode: 'नेपालमा १०० किलोवाट ईभी गाडीको सडक कर र चार्जिङ खर्च कति हुन्छ?',
        promptEn: 'Explain Nepal EV road tax and monthly home charging savings vs petrol.',
      },
      {
        chipEn: 'IT Export 5% Tax',
        chipNe: 'आईटी निर्यात ५% कर',
        promptRoman: 'bidesh bata dollar aayema Section 95Ka 5% TDS ra bank letter kasari garne?',
        promptUnicode: 'विदेशबाट डलर आम्दानी हुँदा ५% टीडीएस र बैंक स्वघोषणा कसरी गर्ने?',
        promptEn: 'How does Nepal Section 95Ka 5% final TDS work for foreign freelance income?',
      },
    ],
    fallbackNe: `नमस्ते! म **हाम्रो एआई** हुँ — विद्यार्थी, सरकारी/वडा कर्मचारी, व्यापारी, कर्पोरेट, मार्केटर र गृहिणी सबैका लागि सरल सहायक।\n\nतपाईं रोमन नेपाली (जस्तै "kasto chha"), देवनागरी वा अंग्रेजीमा सिधै प्रश्न सोध्न सक्नुहुन्छ।`,
    fallbackEn: `Namaste! I am **Hamro AI** — a clean, everyday assistant for students, officers, business owners, corporate teams, marketers, and homemakers. Pick a role above or ask any question.`,
  },
  {
    id: 'student',
    labelEn: 'Student',
    labelNe: 'विद्यार्थी',
    prompts: [
      {
        chipEn: 'Daily Study Plan',
        chipNe: 'पढाइ तालिका',
        promptRoman: 'exam ko lagi din ko 4 ghanta ramro study routine banaidinu',
        promptUnicode: 'परीक्षा तयारीको लागि दैनिक ४ घण्टाको सरल अध्ययन तालिका बनाइदिनुहोस्।',
        promptEn: 'Create a practical 4-hour daily exam study routine with breaks and revision.',
      },
      {
        chipEn: 'Scholarship Essay',
        chipNe: 'छात्रवृत्ति निवेदन',
        promptRoman: 'college scholarship ko lagi ramro nibedan ra essay tip dinu',
        promptUnicode: 'कलेज छात्रवृत्ति निवेदन र निबन्ध लेख्ने सजिलो तरिका बताउनुहोस्।',
        promptEn: 'Give me a clear outline for a strong scholarship application letter.',
      },
      {
        chipEn: 'Learn Coding / AI',
        chipNe: 'कोडिङ सिक्न',
        promptRoman: 'beginner student le free AI ra coding kasari sikne Nepal ma?',
        promptUnicode: 'नेपालमा विद्यार्थीले नि:शुल्क कोडिङ र एआई कसरी सुरु गर्ने?',
        promptEn: 'How can a beginner student in Nepal start learning AI and coding for free?',
      },
    ],
    fallbackNe: `विद्यार्थी सहायक मोड:\n• **४५-१० नियम**: ४५ मिनेट ध्यान दिएर पढ्ने र १० मिनेट मुख्य बुँदा कण्ठ गर्ने।\n• **निवेदन र पत्र**: कलेज बिदा, चारित्रिक वा छात्रवृत्ति निवेदनका लागि "Daily Tools → Roman Letter Studio" बाट तुरुन्तै PDF बनाउनुहोस्।`,
    fallbackEn: `Student Assistant:\n• Study in 45-min focus blocks followed by a 10-min self-quiz.\n• Need a leave or scholarship application? Use our Letter Studio with Roman typing and click Save PDF directly.`,
  },
  {
    id: 'officer',
    labelEn: 'Officer',
    labelNe: 'कर्मचारी / वडा',
    prompts: [
      {
        chipEn: 'Office Tippani Draft',
        chipNe: 'टिप्पणी आदेश ढाँचा',
        promptRoman: 'karyalaya ma tippani aadesh lekhda ke ke kura rakhnu parcha?',
        promptUnicode: 'सरकारी कार्यालयमा टिप्पणी तथा आदेश लेख्दा मुख्य के बुँदा राख्नु पर्छ?',
        promptEn: 'Give me a clean 3-part structure for an official Nepali office Tippani memo.',
      },
      {
        chipEn: 'Citizen Notice',
        chipNe: 'सार्वजनिक सूचना',
        promptRoman: 'ward karyalaya bata sarbajanik suchana ko namuna banaidinu',
        promptUnicode: 'वडा कार्यालयबाट जारी गर्ने स्पष्ट सार्वजनिक सूचनाको नमुना लेखिदिनुहोस्।',
        promptEn: 'Draft a clear, polite public ward notice for document verification.',
      },
      {
        chipEn: 'Devanagari OCR Guide',
        chipNe: 'कागजात स्क्यान',
        promptRoman: 'purano nagarikta ra lalpurja bata text kasari nikalne?',
        promptUnicode: 'पुरानो नागरिकता र लालपुर्जाको फोटोबाट तुरुन्तै देवनागरी विवरण कसरी निकाल्ने?',
        promptEn: 'How can officers extract clean text from scanned Nagarikta & Lalpurja documents?',
      },
    ],
    fallbackNe: `सरकारी/कार्यालय सहायक:\n• **टिप्पणी लेखन**: १. पृष्ठभूमि, २. प्रचलित ऐन/नियमको आधार, ३. स्पष्ट प्रस्तावित निर्णय।\n• आधिकारिक वडा सिफारिस र रोमन-टु-प्रीति प्रिन्टको लागि Letter Studio प्रयोग गर्नुहोस्।`,
    fallbackEn: `Officer Desk Guide:\n• Structure every official memo (Tippani) into Background, Rule Citation, and Clear Action Proposal.\n• Use Letter Studio for print-ready A4 letters and Word (.doc) downloads.`,
  },
  {
    id: 'business',
    labelEn: 'Business',
    labelNe: 'व्यापार / उद्यम',
    prompts: [
      {
        chipEn: 'Pricing & Margin',
        chipNe: 'नाफा र मूल्य हिसाब',
        promptRoman: 'saman bechda 13% VAT ra delivery jodera sahi margin kasari rakhne?',
        promptUnicode: 'सामान बेच्दा १३% भ्याट र डेलिभरी खर्च जोडेर सही नाफा कसरी हिसाब गर्ने?',
        promptEn: 'How should a Nepal retail business price products after 13% VAT and delivery fees?',
      },
      {
        chipEn: 'Supplier WhatsApp',
        chipNe: 'सप्लायर सन्देश',
        promptRoman: 'supplier lai saman order garna polite Nepali ra English message banaidinu',
        promptUnicode: 'होलसेल सप्लायरलाई सामान अर्डर गर्न सभ्य सन्देश तयार गरिदिनुहोस्।',
        promptEn: 'Write a polite wholesale order inquiry message for my supplier.',
      },
      {
        chipEn: 'Accept QR / eSewa',
        chipNe: 'इसेवा / खल्ती भुक्तानी',
        promptRoman: 'mero pasal ko lagi online store ra eSewa/Khalti checkout kasari chalaune?',
        promptUnicode: 'मेरो पसलको लागि अनलाइन स्टोर र इसेवा/खल्ती भुक्तानी कसरी सुरु गर्ने?',
        promptEn: 'How can I list products and accept eSewa, Khalti, and FonePay in NepalAI Commerce?',
      },
    ],
    fallbackNe: `व्यवसाय सहायक:\n• खुद्रा मूल्य तय गर्दा खरिद लागत + ढुवानी + १३% भ्याट + प्याकेजिङ जोडेर मात्र नाफा निकाल्नुहोस्।\n• ग्राहक र सप्लायर बिलको लागि Commerce Portal वा Letter Studio प्रयोग गर्नुहोस्।`,
    fallbackEn: `Business Helper:\n• Always calculate true landed cost (item + shipping + 13% VAT + packaging) before setting retail prices.\n• Open Commerce Portal to manage products, QR invoices, and WhatsApp order alerts.`,
  },
  {
    id: 'corporate',
    labelEn: 'Corporate',
    labelNe: 'कर्पोरेट / क्लाइन्ट',
    prompts: [
      {
        chipEn: 'Client Proposal Email',
        chipNe: 'क्लाइन्ट प्रस्तावना',
        promptRoman: 'client lai project proposal ra quote pathaune professional email lekhidinu',
        promptUnicode: 'क्लाइन्टलाई सेवा प्रस्तावना र मूल्य कोटेसन पठाउने पेशागत इमेल लेखिदिनुहोस्।',
        promptEn: 'Write a crisp executive email to send a service proposal & quotation to a client.',
      },
      {
        chipEn: 'Salary & Tax TDS',
        chipNe: 'तलब र कर हिसाब',
        promptRoman: 'monthly salary ma SSF ra CIT rakhda income tax kati kam huncha?',
        promptUnicode: 'मासिक तलबमा SSF र नागरिक लगानी कोष (CIT) राख्दा आयकर कति जोगिन्छ?',
        promptEn: 'How do SSF and CIT deductions reduce monthly IRD income tax TDS?',
      },
      {
        chipEn: 'NRB $500 Card Audit',
        chipNe: 'डलर कार्ड अडिट',
        promptRoman: 'dollar card ma SaaS tool tirda 3% bank spread ra 2% DST kati parcha?',
        promptUnicode: 'डलर कार्डबाट विदेशी सफ्टवेयर तिर्दा बैंक शुल्क र २% डिजिटल कर कति लाग्छ?',
        promptEn: 'Explain the true NPR cost of SaaS subscriptions on a Nepal $500 dollar card.',
      },
    ],
    fallbackNe: `कर्पोरेट र क्लाइन्ट सहायक:\n• क्लाइन्ट प्रस्तावनामा मुख्य ३ कुरा स्पष्ट राख्नुहोस्: समाधान, समयसीमा र जम्मा रकम।\n• तलब कर र IT निर्यात दफा ९५क पत्रको लागि Daily Tools प्रयोग गर्नुहोस्।`,
    fallbackEn: `Corporate & Client Assistant:\n• Keep client proposals focused on Deliverable, Timeline, and Transparent Pricing.\n• Use Income Tax and IT Export 95Ka tools for instant PDF slips and bank letters.`,
  },
  {
    id: 'marketer',
    labelEn: 'Marketer',
    labelNe: 'मार्केटिङ',
    prompts: [
      {
        chipEn: 'TikTok / FB Ad Hook',
        chipNe: 'फेसबुक / टिकटक हुक',
        promptRoman: 'Nepal ko customer ko lagi TikTok ra Facebook ad ko 3 ota catchy Nepali hook dinu',
        promptUnicode: 'नेपाली ग्राहकका लागि फेसबुक र टिकटक विज्ञापनको ३ आकर्षक सुरुवाती लाइन दिनुहोस्।',
        promptEn: 'Give me 3 high-converting Facebook & TikTok ad hooks in Nepali and English.',
      },
      {
        chipEn: 'Festival Offer Copy',
        chipNe: 'चाडपर्व अफर प्रचार',
        promptRoman: 'chhadparba special 20% discount offer ko lagi chhoto post lekhidinu',
        promptUnicode: 'चाडपर्व विशेष २०% छुट अफरको लागि छोटो र आकर्षक पोस्ट लेखिदिनुहोस्।',
        promptEn: 'Write a short, attractive festive discount campaign post for Nepali shoppers.',
      },
      {
        chipEn: 'Ad Budget in NPR',
        chipNe: 'विज्ञापन डलर खर्च',
        promptRoman: 'Facebook boost ma $50 kharcha garda NRB rate ra tax jodera NPR kati parcha?',
        promptUnicode: 'फेसबुक बुस्टमा ५० डलर खर्च गर्दा बैंक शुल्क र कर सहित नेपाली कति पर्छ?',
        promptEn: 'How do I estimate my true NPR budget for USD digital ads in Nepal?',
      },
    ],
    fallbackNe: `मार्केटर सहायक:\n• **नेपाली हुक**: "अब महँगो खर्च नगरी घरमै बसी सहजै..." बाट सुरु गरी अन्त्यमा सिधा WhatsApp/Call बटन राख्नुहोस्।\n• डलर बुस्ट खर्च जाँच गर्न NRB Forex टुल प्रयोग गर्नुहोस्।`,
    fallbackEn: `Marketer Helper:\n• Open with a 1-line problem/benefit hook, show clear NPR pricing, and finish with a single direct action.\n• Use our NRB Forex Auditor to estimate true ad spend after FX spread and 2% DST.`,
  },
  {
    id: 'homemaker',
    labelEn: 'Homemaker',
    labelNe: 'गृहिणी / परिवार',
    prompts: [
      {
        chipEn: 'Weekly Meal Plan',
        chipNe: 'साप्ताहिक खाना योजना',
        promptRoman: 'pariwar ko lagi sasto ra swasthya weekly Nepali khana ra tiffin plan banaidinu',
        promptUnicode: 'परिवारको लागि सस्तो र स्वस्थ साप्ताहिक नेपाली खाना र खाजाको तालिका बनाइदिनुहोस्।',
        promptEn: 'Create a healthy, budget-friendly weekly Nepali family meal and school tiffin plan.',
      },
      {
        chipEn: 'Home Budget Tips',
        chipNe: 'घरायसी बजेट',
        promptRoman: 'ghar ko mahina ko tarkari ra kirana kharcha 20% kasari bachaune?',
        promptUnicode: 'घरको मासिक तरकारी र किराना खर्च २०% सम्म कसरी बचत गर्ने?',
        promptEn: 'Practical tips to save 20% on monthly Nepali household groceries and kitchen expenses.',
      },
      {
        chipEn: 'Gold Buying Check',
        chipNe: 'सुन किन्दा ध्यान',
        promptRoman: 'suna ko gahana kinda jyala jarti ra kar kasari check garne?',
        promptUnicode: 'सुनको गहना किन्दा ज्याला, जर्ती र कर ठिक छ कि छैन कसरी जाँच गर्ने?',
        promptEn: 'What should families check regarding jyala, jarti & tax before buying gold jewelry?',
      },
    ],
    fallbackNe: `परिवार तथा गृहिणी सहायक:\n• **मौसमी किनमेल**: कालिमाटीको ताजा दर हेरेर सिजन अनुसार तरकारी किन्दा मासिक २०% सम्म बचत हुन्छ।\n• **सुनचाँदी तथा बिदा पत्र**: गहनाको हिसाब Bullion टुलबाट र बच्चाको स्कुल बिदा पत्र Letter Studio बाट १ मिनेटमै बनाउनुहोस्।`,
    fallbackEn: `Homemaker & Family Helper:\n• Check seasonal Kalimati rates before weekly grocery shopping to save 15–20%.\n• Audit jewelry making charges (ज्याला/जर्ती) in our Bullion tool, or save school leave letters as PDF in Letter Studio.`,
  },
];

export const HamroAIChatModal: React.FC<HamroAIChatModalProps> = ({
  isOpen,
  onClose,
  theme = 'dark',
  language = 'en',
  onOpenConsultation,
  onOpenStackCalculator,
  initialPrompt,
}) => {
  const isDark = theme === 'dark';
  const { showToast } = useToast();
  const shouldReduceMotion = useReducedMotion();

  const [viewMode, setViewMode] = useState<'popup' | 'studio'>('popup');
  const [persona, setPersona] = useState<AssistantPersona>('general');
  const [inputMode, setInputMode] = useState<'romanized' | 'unicode' | 'english'>('romanized');
  const [inputText, setInputText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isAudioSpeaking, setIsAudioSpeaking] = useState<string | null>(null);

  const activePersonaConfig =
    PERSONA_CONFIGS.find((p) => p.id === persona) || PERSONA_CONFIGS[0];

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-msg',
      sender: 'assistant',
      text: language === 'ne'
        ? `नमस्ते! म **हाम्रो एआई** हुँ — सबै उमेर र पेशाका लागि सरल सहायक।\nमाथि आफ्नो भूमिका छान्नुहोस् (विद्यार्थी, कर्मचारी, व्यापार, कर्पोरेट, मार्केटिङ वा गृहिणी/परिवार) र रोमन नेपाली, देवनागरी वा अंग्रेजीमा सिधै सोध्नुहोस्।`
        : `Namaste! I am **Hamro AI** — simple, practical help for every role.\nPick your role above (Student, Officer, Business, Corporate, Marketer, or Homemaker) and ask in Roman Nepali, Devanagari, or English.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const lastHandledPromptIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 120);
    }
  }, [isOpen]);

  useEffect(() => {
    if (
      isOpen &&
      initialPrompt &&
      initialPrompt.text.trim() &&
      lastHandledPromptIdRef.current !== initialPrompt.id
    ) {
      lastHandledPromptIdRef.current = initialPrompt.id;
      handleSendMessage(initialPrompt.text);
    }
  }, [isOpen, initialPrompt]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isGenerating]);

  const buildSmartOfflineReply = (prompt: string, preferNe: boolean): string => {
    const q = prompt.toLowerCase();
    if (q.includes('khata') || q.includes('kirana') || q.includes('vat')) {
      return preferNe
        ? 'खाता विश्लेषण योजना:\n१. ग्राहक र सामान सूची अलग गर्नुहोस् (कुल + १३% भ्याट जाँच)।\n२. तिरेको रकम घटाएर बाँकी उधारो निकाल्नुहोस्।\n३. सभ्य ह्वाट्सएप सन्देश: "नमस्ते ज्यू, हजुरको खातामा रू [रकम] बाँकी रहेको जानकारी गराउँदछौँ। eSewa/FonePay बाट भुक्तानी गर्न सक्नुहुन्छ।"\n\nसजिलोको लागि Daily AI Copilots → Khata OCR Scanner खोल्नुहोस्।'
        : 'Khata & VAT Blueprint:\n1. Separate line items, verify 13% VAT math, and subtract paid amount for net due.\n2. Polite WhatsApp Nudge: "Namaste! Friendly reminder of pending balance NPR [amount]. You can settle via eSewa/FonePay QR. Dhanyabad!"\n\nTip: Open AI Copilots → Khata Scanner to run batch OCR on 10 ledger photos.';
    }
    if (q.includes('95ka') || q.includes('tds') || q.includes('remittance') || q.includes('dollar')) {
      return preferNe
        ? 'दफा ९५क (५% अन्तिम कर) गाइड:\n• विदेशमा सफ्टवेयर/एआई सेवा निर्यात गरी बैंकमा डलर भित्र्याउँदा बैंकले नै ५% अन्तिम टीडीएस काट्छ।\n• स्वघोषणा पत्र (Self-Declaration) र इन्भ्वाइस सुरक्षित राख्नुहोस्।\n• वास्तविक दर र कर हिसाबको लागि AI Copilots → NRB Forex & 95Ka Tool प्रयोग गर्नुहोस्।'
        : 'Nepal Section 95Ka (5% Final TDS) Guide:\n1. Commercial banks withhold a flat 5% final TDS when converting inward IT export USD.\n2. Keep signed client contract, monthly invoice, and NRB purpose declaration on file.\n3. Open AI Copilots → NRB Forex & Tax to calculate exact net NPR take-home.';
    }
    if (q.includes('$0') || q.includes('zero') || q.includes('dollar card') || q.includes('groq') || q.includes('ollama')) {
      return preferNe
        ? '$०/महिना एआई स्ट्याक:\n१. OCR र JSON को लागि Google AI Studio (Gemini Flash — दैनिक १,५०० निःशुल्क कल)।\n२. छिटो च्याटको लागि Groq Cloud (Llama 3.3 70B — निःशुल्क)।\n३. अफलाइन र गोप्य डेटाको लागि Ollama + Llama 3.2 आफ्नै सर्भरमा।\n\nकोड उदाहरण हेर्न AI Hub & News पृष्ठमा जानुहोस्।'
        : '$0/Month Sovereign AI Stack (No Dollar Card):\n1. Vision/JSON: Google AI Studio Gemini Flash (1,500 req/day free).\n2. Fast Chat: Groq LPU Inference (Llama 3.3 70B, 14,400 req/day free).\n3. Offline Privacy: Ollama (`ollama run llama3.2`) on local laptop/VPS.\n\nVisit AI Hub & News for copy-ready Node.js and cURL snippets.';
    }
    if (q.includes('muluki') || q.includes('contract') || q.includes('rental') || q.includes('tamasuk')) {
      return preferNe
        ? 'नेपाल सम्झौता/तमसुक जाँच:\n• मुलुकी देवानी संहिता अनुसार १०% भन्दा बढी ब्याज वा ३५ दिनभन्दा कम घर खाली सूचना जोखिमपूर्ण मानिन्छ।\n• पूर्ण जोखिम स्कोर र सुरक्षित अनुसूचीको लागि AI Copilots → Contract Risk AI प्रयोग गर्नुहोस्।'
        : 'Nepal Contract & Tamasuk Check:\n• Flag any interest clause above 10% simple interest p.a. or eviction notice under 35 days.\n• Open AI Copilots → Contract Risk AI to scan clauses and export a balanced addendum PDF.';
    }
    if (q.includes('exam') || q.includes('loksewa') || q.includes('syllabus') || q.includes('study')) {
      return preferNe
        ? 'स्मार्ट परीक्षा रणनीति:\n१. विगत ५ वर्षका प्रश्नमा २+ पटक दोहोरिएका च्याप्टर पहिले छान्नुहोस्।\n२. दैनिक ४५ मिनेट गहिरो अध्ययन + १५ मिनेट बिना हेरी अभ्यास गर्नुहोस्।\n३. तपाईं कुन विषयको तयारी गर्दै हुनुहुन्छ लेख्नुहोस्, म तालिका बनाइदिन्छु।'
        : 'Exam Strategy Blueprint:\n1. List topics appearing in 3+ past papers first — they usually cover 60–70% of marks.\n2. Split daily study into 45-min focus + 15-min closed-book active recall.\n3. Share your subject & exam date here if you want a custom 7-day drill.';
    }
    if (q.includes('metformin') || q.includes('rx') || q.includes('lab') || q.includes('medicine') || q.includes('parents')) {
      return preferNe
        ? 'औषधि तालिका सारांश:\n• Metformin 500mg (BD): बिहान र राति खानापछि १/१ चक्की।\n• Atorvastatin 10mg (HS): राति सुत्नुअघि १ चक्की।\n• सरल नेपाली आवाज गाइड र प्रिन्ट चार्टको लागि AI Copilots → Lab & Rx Guide खोल्नुहोस्।'
        : 'Medicine Guide Summary:\n• Metformin 500mg (BD): 1 tablet morning & night after meals.\n• Atorvastatin 10mg (HS): 1 tablet at bedtime.\n• Open AI Copilots → Lab & Rx Guide for spoken Nepali parent audio and printable charts.';
    }
    if (q.includes('tiktok') || q.includes('reels') || q.includes('hook') || q.includes('script')) {
      return preferNe
        ? '३-सेकेन्ड नेपाली टिकटक/रिल्स हुक:\n१. समस्या: "के दिनहुँ बत्ती जाँदा पढाइ वा काम रोकिएको छ?"\n२. समाधान: "अब मात्र रू १,९९९ मा १२ घण्टा ब्याट्री ब्याकअप!"\n३. आदेश: "आजै अर्डर गर्न बायोको ह्वाट्सएपमा मेसेज गर्नुहोस्।"'
        : '3 High-Converting Nepal Reels Hooks:\n1. Pain Hook: "Still struggling with power cuts during study or work?"\n2. Value Hook: "12-hour rechargeable desk lamp for just NPR 1,999 — tested in Kathmandu."\n3. Urgent CTA: "Tap bio or WhatsApp us today for same-day Valley delivery."';
    }
    if (q.includes('ward') || q.includes('nibedan') || q.includes('sifaris')) {
      return preferNe
        ? 'वडा सिफारिस निवेदन ढाँचा:\nश्रीमान् वडा अध्यक्षज्यू,\nवडा नं. ४ कार्यालय, काठमाडौं।\nविषय: व्यवसाय ठेगाना सिफारिस पाउँ।\nमहोदय, उपरोक्त विषयमा... (सम्पूर्ण A4 PDF र प्रीति कपीको लागि AI Copilots → Letter Studio खोल्नुहोस्।)'
        : 'Ward Recommendation Nibedan Outline:\nश्रीमान् वडा अध्यक्षज्यू, वडा नं. ४ कार्यालय, काठमाडौं।\nविषय: सिफारिस पाउँ।\nOpen AI Copilots → Letter Studio to fill your details by voice and download print-ready A4 PDF.';
    }
    return preferNe ? activePersonaConfig.fallbackNe : activePersonaConfig.fallbackEn;
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text || isGenerating) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      languageMode: inputMode,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsGenerating(true);

    // Call real /api/chat with safe HTML fallback detection
    const historyPayload = messages.slice(-5).map(m => ({
      role: m.sender === 'user' ? 'user' : 'model',
      text: m.text
    }));

    (async () => {
      let replyText = '';

      const res = await safeFetchJson<{ reply?: string }>('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          language: language,
          persona: persona,
          history: historyPayload
        })
      });

      if (res.ok && !res.isHtmlFallback && res.data?.reply) {
        replyText = res.data.reply;
      }

      if (!replyText) {
        const preferNe = language === 'ne' || inputMode === 'unicode';
        replyText = buildSmartOfflineReply(text, preferNe);
      }

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsGenerating(false);
    })();
  };

  const handleCopyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    showToast(language === 'ne' ? 'सन्देश प्रतिलिपि गरियो!' : 'Message copied to clipboard!', 'success');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSpeakMessage = (id: string, text: string) => {
    if ('speechSynthesis' in window) {
      if (isAudioSpeaking === id) {
        window.speechSynthesis.cancel();
        setIsAudioSpeaking(null);
        return;
      }
      window.speechSynthesis.cancel();
      const cleanText = text.replace(/[*#`]/g, '');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 0.95;
      utterance.onend = () => setIsAudioSpeaking(null);
      utterance.onerror = () => setIsAudioSpeaking(null);
      window.speechSynthesis.speak(utterance);
      setIsAudioSpeaking(id);
    } else {
      showToast('Speech synthesis not supported in this browser.', 'info');
    }
  };

  const handleQuickPrompt = (promptText: string) => {
    handleSendMessage(promptText);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'assistant',
        text: language === 'ne'
          ? 'कुराकानी रिसेट भयो। तपाईंलाई के विषयमा सहयोग चाहिन्छ?'
          : 'Chat session refreshed. What topic would you like to explore?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
    ]);
    showToast('Chat history refreshed', 'info');
  };

  const isPopup = viewMode === 'popup';
  const latestUserOrAssistantText =
    [...messages].reverse().find((m) => m.sender === 'user')?.text ||
    [...messages].reverse().find((m) => m.id !== 'welcome-msg')?.text ||
    inputText;
  const studioHeaderHref = buildStudioUrl({
    source: 'hamro_ai_chat',
    title: activePersonaConfig.labelEn,
    prompt: latestUserOrAssistantText,
    lang: language,
  });

  return (
    <div
      className={
        isPopup
          ? 'fixed bottom-20 right-4 sm:right-5 z-50 w-[calc(100vw-2rem)] sm:w-[440px] max-w-[460px] pointer-events-auto'
          : 'fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden'
      }
    >
      {/* Backdrop only in expanded studio mode */}
      {!isPopup && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.12 : 0.2 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          aria-hidden="true"
        />
      )}

      {/* Chat Pop-Up / Studio Container */}
      <motion.div
        layout
        initial={
          shouldReduceMotion
            ? { opacity: 0 }
            : isPopup
              ? { opacity: 0, scale: 0.86, y: 24 }
              : { opacity: 0, scale: 0.94, y: 16 }
        }
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={
          shouldReduceMotion
            ? { opacity: 0 }
            : isPopup
              ? { opacity: 0, scale: 0.88, y: 20 }
              : { opacity: 0, scale: 0.95, y: 14 }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0.14 }
            : { type: 'spring', stiffness: 380, damping: 28, mass: 0.85 }
        }
        className={`relative flex flex-col w-full border shadow-2xl overflow-hidden z-10 transition-colors ${
          isPopup
            ? 'h-[72vh] sm:h-[620px] max-h-[calc(100vh-110px)] rounded-2xl origin-bottom-right'
            : 'max-w-4xl h-[90vh] max-h-[840px] rounded-2xl sm:rounded-3xl origin-center'
        } ${
          isDark
            ? 'bg-[#0E1420] border-white/[0.12] text-white shadow-[0_25px_70px_rgba(0,0,0,0.85)]'
            : 'bg-[#FAF9F6] border-[#E4E2DC] text-slate-900 shadow-2xl'
        }`}
        role="dialog"
        aria-modal={!isPopup}
        aria-label="Hamro AI Vernacular Chat Assistant"
      >
        {/* Header */}
        <div className={`flex items-center justify-between px-4 sm:px-5 py-3 border-b backdrop-blur-md ${
          isDark ? 'border-white/[0.09] bg-[#070A12]/80' : 'border-[#E4E2DC] bg-white'
        }`}>
          <div className="flex items-center gap-2.5 min-w-0">
            <HamroAIAvatar size="md" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm sm:text-base font-bold tracking-tight truncate">
                  Hamro AI (हाम्रो एआई)
                </h2>
                <a
                  href={studioHeaderHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[11px] font-mono font-semibold transition-colors whitespace-nowrap ${
                    isDark
                      ? 'border-sky-500/35 bg-sky-500/10 text-sky-300 hover:bg-sky-500/20'
                      : 'border-sky-300 bg-sky-50 text-sky-800 hover:bg-sky-100'
                  }`}
                >
                  <span>studio.nepalai.tech</span>
                  <ExternalLink className="h-2.5 w-2.5" />
                </a>
              </div>
              <p className={`text-xs truncate ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                {language === 'ne'
                  ? 'रोमन नेपाली • देवनागरी • NRB तथा दैनिक मद्दत'
                  : 'Romanized & Devanagari Nepali • Daily Nepal Guide'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {/* Expand / Dock Toggle */}
            <button
              type="button"
              onClick={() => setViewMode((m) => (m === 'popup' ? 'studio' : 'popup'))}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                isDark
                  ? 'border-white/15 bg-white/[0.05] text-slate-200 hover:text-white hover:bg-white/[0.1]'
                  : 'border-slate-300 bg-white text-slate-700 hover:text-slate-950'
              }`}
              title={isPopup ? 'Expand to Full Studio View' : 'Dock to Pop-Up Corner'}
              aria-label={isPopup ? 'Expand Hamro AI' : 'Dock Hamro AI'}
            >
              {isPopup ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
            </button>

            {/* Reset */}
            <button
              type="button"
              onClick={handleResetChat}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                isDark
                  ? 'border-white/15 bg-white/[0.05] text-slate-200 hover:text-white hover:bg-white/[0.1]'
                  : 'border-slate-300 bg-white text-slate-700 hover:text-slate-950'
              }`}
              title="Reset Conversation"
              aria-label="Reset Conversation"
            >
              <RotateCcw className="h-4 w-4" />
            </button>

            {/* Close */}
            <button
              type="button"
              onClick={onClose}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                isDark
                  ? 'border-white/15 bg-white/[0.05] text-slate-200 hover:text-white hover:bg-white/[0.1]'
                  : 'border-slate-300 bg-white text-slate-700 hover:text-slate-950'
              }`}
              aria-label="Close Hamro AI Chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Clean Role Selector & Script Bar */}
        <div className={`px-4 sm:px-6 py-2.5 border-b space-y-2 text-xs ${
          isDark ? 'border-white/10 bg-black/30 text-slate-200' : 'border-slate-200 bg-slate-100 text-slate-800'
        }`}>
          <HorizontalScrollStrip
            ariaLabel={language === 'ne' ? 'तपाईंको भूमिका' : 'Persona selector'}
            fadeColor={isDark ? 'rgba(0,0,0,0.3)' : '#F1F5F9'}
            tone={isDark ? 'dark' : 'light'}
            contentClassName="gap-1.5 pr-2"
            leading={
              <span className={`font-semibold shrink-0 mr-2 whitespace-nowrap ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                {language === 'ne' ? 'तपाईंको भूमिका:' : 'Who are you?'}
              </span>
            }
          >
            {PERSONA_CONFIGS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPersona(p.id)}
                className={`px-2.5 py-1 rounded-lg font-semibold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  persona === p.id
                    ? 'bg-[#0E63E5] text-white border-[#0E63E5] shadow-xs'
                    : isDark
                      ? 'bg-white/5 text-slate-300 border-white/10 hover:text-white'
                      : 'bg-white text-slate-700 border-slate-300 hover:text-slate-950'
                }`}
              >
                {language === 'ne' ? p.labelNe : p.labelEn}
              </button>
            ))}
          </HorizontalScrollStrip>

          <div className="flex flex-wrap items-center justify-between gap-2 font-mono">
            <div className="flex items-center gap-2">
              <Languages className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-300" />
              <span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>Typing:</span>
              <div className={`inline-flex rounded-lg p-0.5 border ${isDark ? 'bg-black/40 border-white/15' : 'bg-white border-slate-300'}`}>
                <button
                  type="button"
                  onClick={() => setInputMode('romanized')}
                  className={`px-2 py-0.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
                    inputMode === 'romanized'
                      ? 'bg-cyan-600 text-white shadow-xs'
                      : isDark ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  Roman Nepali
                </button>
                <button
                  type="button"
                  onClick={() => setInputMode('unicode')}
                  className={`px-2 py-0.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
                    inputMode === 'unicode'
                      ? 'bg-cyan-600 text-white shadow-xs'
                      : isDark ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  देवनागरी
                </button>
                <button
                  type="button"
                  onClick={() => setInputMode('english')}
                  className={`px-2 py-0.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
                    inputMode === 'english'
                      ? 'bg-cyan-600 text-white shadow-xs'
                      : isDark ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  English
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 sm:space-y-6">
          {messages.map((msg) => {
            const isBot = msg.sender === 'assistant';
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 max-w-[90%] sm:max-w-[85%] ${
                  isBot ? 'mr-auto' : 'ml-auto flex-row-reverse'
                }`}
              >
                {/* Avatar */}
                {isBot ? (
                  <HamroAIAvatar size="sm" className="mt-0.5 shadow-sm" />
                ) : (
                  <div className="h-7 w-7 shrink-0 rounded-full flex items-center justify-center font-bold text-xs bg-sky-700 text-white">
                    <User className="h-3.5 w-3.5" />
                  </div>
                )}

                {/* Message Bubble */}
                <div className="space-y-2">
                  <div
                    className={`rounded-2xl p-4 sm:p-4.5 text-sm leading-relaxed ${
                      isBot
                        ? isDark
                          ? 'bg-white/[0.05] border border-white/15 text-slate-100 shadow-sm'
                          : 'bg-slate-100 border border-slate-200 text-slate-950'
                        : 'bg-cyan-600 text-white shadow-md'
                    }`}
                  >
                    <div className="whitespace-pre-wrap font-sans text-sm">
                      {msg.text}
                    </div>

                    {/* Code Snippet if present */}
                    {msg.codeSnippet && (
                      <div className="mt-3 rounded-xl overflow-hidden border border-white/15 bg-[#04060a] text-xs font-mono">
                        <div className="flex items-center justify-between px-3 py-1.5 bg-white/5 border-b border-white/10 text-slate-300">
                          <span className="flex items-center gap-1.5">
                            <Code2 className="h-3.5 w-3.5 text-cyan-400" />
                            <span>Architecture Snippet</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyMessage(`${msg.id}-code`, msg.codeSnippet || '')}
                            className="hover:text-white transition-colors cursor-pointer"
                          >
                            {copiedId === `${msg.id}-code` ? <Check className="h-3.5 w-3.5 text-cyan-400" /> : <Copy className="h-3.5 w-3.5" />}
                          </button>
                        </div>
                        <pre className="p-3 text-slate-100 overflow-x-auto text-xs leading-relaxed">
                          {msg.codeSnippet}
                        </pre>
                      </div>
                    )}
                  </div>

                  {/* Actions under bubble */}
                  {isBot && (
                    <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                      <button
                        type="button"
                        onClick={() => handleCopyMessage(msg.id, msg.text)}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs border transition-colors cursor-pointer ${
                          isDark
                            ? 'border-white/15 text-slate-200 hover:text-white hover:bg-white/10'
                            : 'border-slate-300 text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                        }`}
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-cyan-500" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSpeakMessage(msg.id, msg.text)}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs border transition-colors cursor-pointer ${
                          isAudioSpeaking === msg.id
                            ? 'border-sky-500 bg-sky-500/20 text-sky-300'
                            : isDark
                            ? 'border-white/15 text-slate-200 hover:text-white hover:bg-white/10'
                            : 'border-[#E4E2DC] text-slate-700 hover:text-slate-950 hover:bg-stone-100'
                        }`}
                      >
                        {isAudioSpeaking === msg.id ? (
                          <>
                            <VolumeX className="h-3.5 w-3.5 text-sky-400" />
                            <span>Stop Voice</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3.5 w-3.5" />
                            <span>Listen (Neural Voice)</span>
                          </>
                        )}
                      </button>

                      <a
                        href={buildStudioUrl({
                          source: 'hamro_ai_reply',
                          title: activePersonaConfig.labelEn,
                          prompt: msg.text,
                          lang: language,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs border transition-colors ${
                          isDark
                            ? 'border-sky-400/30 bg-sky-500/10 text-sky-300 hover:bg-sky-500/20'
                            : 'border-sky-200 bg-sky-50 text-sky-800 hover:bg-sky-100'
                        }`}
                      >
                        <span>Studio</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>

                      {msg.suggestedActions?.map((act, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => {
                            if (act.actionType === 'consultation' && onOpenConsultation) {
                              onOpenConsultation(act.payload);
                              onClose();
                            } else if (act.actionType === 'stack' && onOpenStackCalculator) {
                              onOpenStackCalculator();
                              onClose();
                            }
                          }}
                          className={`flex items-center gap-1 px-2.5 py-1 rounded-md border transition-colors text-xs font-semibold cursor-pointer ${
                            isDark
                              ? 'bg-cyan-500/15 border-cyan-500/35 text-cyan-300 hover:bg-cyan-500/25'
                              : 'bg-cyan-50 border-cyan-300 text-cyan-800 hover:bg-cyan-100'
                          }`}
                        >
                          <Sparkles className="h-3 w-3" />
                          <span>{act.label}</span>
                          <ChevronRight className="h-3 w-3" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}

          {isGenerating && (
            <div className="flex items-center gap-3 mr-auto">
              <HamroAIAvatar size="sm" className="animate-pulse" />
              <div className={`px-3.5 py-2.5 rounded-2xl border text-xs font-mono ${
                isDark ? 'border-white/15 bg-white/[0.04] text-cyan-300' : 'border-slate-200 bg-slate-100 text-cyan-800'
              }`}>
                <span>
                  {language === 'ne'
                    ? 'हाम्रो एआईले उत्तर तयार पार्दैछ...'
                    : `Drafting response (${inputMode})...`}
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Dynamic Persona Quick Suggestion Buttons */}
        <div className={`px-4 sm:px-5 py-2.5 border-t ${
          isDark ? 'border-white/10 bg-[#0A1324]' : 'border-slate-200 bg-slate-50'
        }`}>
          <HorizontalScrollStrip
            ariaLabel={language === 'ne' ? 'सुझावहरू' : 'Quick prompts'}
            fadeColor={isDark ? '#0A1324' : '#F8FAFC'}
            tone={isDark ? 'dark' : 'light'}
            contentClassName="gap-2 pr-2"
            leading={
              <span className={`text-xs font-medium shrink-0 pr-2 flex items-center gap-1 whitespace-nowrap ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                <span>{language === 'ne' ? 'सुझाव:' : 'Try:'}</span>
              </span>
            }
          >
            {activePersonaConfig.prompts.map((item, idx) => {
              const promptVal =
                inputMode === 'romanized'
                  ? item.promptRoman
                  : inputMode === 'unicode'
                  ? item.promptUnicode
                  : item.promptEn;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleQuickPrompt(promptVal)}
                  className={`text-xs px-2.5 py-1 rounded-lg border font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isDark
                      ? 'border-white/15 bg-white/5 text-slate-200 hover:text-white hover:bg-white/10'
                      : 'border-slate-300 bg-white text-slate-800 hover:text-slate-950'
                  }`}
                >
                  {language === 'ne' ? item.chipNe : item.chipEn}
                </button>
              );
            })}
          </HorizontalScrollStrip>
        </div>

        {/* Input Bar */}
        <div className={`p-3 sm:p-4 border-t ${
          isDark ? 'border-white/[0.09] bg-[#070A12]' : 'border-[#E4E2DC] bg-white'
        }`}>
          {/* Live Transliteration Preview Bar when typing in Romanized */}
          {inputMode === 'romanized' && inputText.trim().length > 1 && (
            <div className={`mb-2 px-3 py-1.5 rounded-lg border text-xs flex items-center justify-between gap-2 ${
              isDark ? 'border-sky-400/35 bg-sky-500/10 text-sky-200' : 'border-sky-300 bg-sky-50 text-sky-950'
            }`}>
              <div className="flex items-center gap-1.5 truncate">
                <span className={`text-xs font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>देवनागरी:</span>
                <span className={`font-semibold font-['Noto_Sans_Devanagari'] ${isDark ? 'text-white' : 'text-slate-950'}`}>
                  {transliterateRomanToDevanagari(inputText)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setInputText(transliterateRomanToDevanagari(inputText))}
                className="shrink-0 text-xs px-2.5 py-0.5 rounded bg-sky-700 text-white font-bold hover:bg-sky-600 cursor-pointer"
              >
                Apply नेपाली
              </button>
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-end gap-2"
          >
            <div className="relative flex-1">
              <textarea
                ref={inputRef}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                rows={2}
                placeholder={
                  inputMode === 'romanized'
                    ? 'Romanized Nepali ma type garnus (e.g. namaste, kasto cha, AI kasari deploy garne)...'
                    : inputMode === 'unicode'
                    ? 'शुद्ध देवनागरीमा लेख्नुहोस् (उदा: नमस्ते, नेपालमा एआई कन्सल्टिङ...)'
                    : 'Ask in English about sovereign AI, NRB compliance, pricing in NPR/USD...'
                }
                className={`w-full p-3 rounded-xl border text-sm resize-none focus:outline-hidden focus:ring-2 focus:ring-sky-500 transition-colors ${
                  isDark
                    ? 'border-white/15 bg-white/[0.05] text-white placeholder:text-slate-400'
                    : 'border-[#E4E2DC] bg-[#FAF9F6] text-slate-950 placeholder:text-slate-500'
                }`}
              />
            </div>

            <button
              type="submit"
              disabled={!inputText.trim() || isGenerating}
              className={`p-3.5 rounded-xl font-semibold transition-colors flex items-center justify-center cursor-pointer ${
                inputText.trim() && !isGenerating
                  ? 'bg-sky-700 hover:bg-sky-600 text-white shadow-md'
                  : isDark ? 'bg-white/10 text-slate-400 cursor-not-allowed' : 'bg-stone-200 text-slate-500 cursor-not-allowed'
              }`}
              aria-label="Send message to Hamro AI"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

          <div className={`flex flex-wrap items-center justify-between gap-2 mt-2 text-xs font-mono ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            <span>Enter to send • Shift+Enter new line</span>
            <a
              href={studioHeaderHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-sky-700 dark:text-sky-300 hover:underline transition-colors"
            >
              <span>{language === 'ne' ? 'नेपालएआई स्टुडियोमा खोल्नुहोस् (studio.nepalai.tech)' : 'Continue in Studio · studio.nepalai.tech'}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
