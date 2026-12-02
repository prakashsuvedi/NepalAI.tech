import React, { useMemo, useState } from 'react';
import {
  Play,
  RotateCcw,
  Copy,
  Check,
  ShieldAlert,
  CheckCircle2,
  Sliders,
  Cpu,
  Terminal,
  Sparkles,
  ArrowRight,
  Layers,
  DollarSign,
} from 'lucide-react';
import { Language, ThemeMode } from '../../types';
import { InteractiveLabId } from '../../data/aiAcademyCurriculum';

interface InteractiveLabProps {
  labId: InteractiveLabId;
  theme: ThemeMode;
  language: Language;
  onApplyToProject?: (snippet: string) => void;
}

export const AcademyInteractiveLab: React.FC<InteractiveLabProps> = ({
  labId,
  theme,
  language,
  onApplyToProject,
}) => {
  const isDark = theme === 'dark';
  const isNe = language === 'ne';

  const cardBg = isDark
    ? 'border-white/10 bg-[#080A0F] text-slate-100'
    : 'border-stone-200 bg-[#FAF9F6] text-slate-950';

  const subPanelBg = isDark
    ? 'border-white/10 bg-[#0F131C] text-slate-200'
    : 'border-stone-200 bg-white text-slate-800';

  const inputBg = isDark
    ? 'border-white/15 bg-[#0F131C] text-white placeholder:text-slate-500'
    : 'border-stone-300 bg-white text-slate-950 placeholder:text-slate-400';

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  // -------------------------------------------------------------------------
  // 1. HISTORY TIMELINE LAB
  // -------------------------------------------------------------------------
  const [eraIndex, setEraIndex] = useState(2);
  const eras = [
    {
      year: '1950',
      labelEn: 'Symbolic Rules',
      labelNe: '१९५० · नियम प्रणाली',
      brainEn: 'Hand-coded If / Else rules (~100 rules)',
      brainNe: 'हातैले लेखिएका १०० नियम',
      canDoEn: 'Play simple checkers, calculate rigid math tables.',
      canDoNe: 'साधारण हिसाब र चेस नियम मात्र चलाउन सक्ने।',
      limitEn: 'Failed completely on everyday Nepali or English sentences.',
      limitNe: 'साधारण बोलीचालीको भाषा पटक्कै नबुझ्ने।',
    },
    {
      year: '2012',
      labelEn: 'Deep Learning',
      labelNe: '२०१२ · डिप लर्निङ',
      brainEn: 'Multi-layer neural networks learning from labeled photos/text',
      brainNe: 'हजारौं फोटो र डेटाबाट ढाँचा सिक्ने न्युरल नेटवर्क',
      canDoEn: 'Recognize faces in photos, detect spam emails, translate basic phrases.',
      canDoNe: 'फोटोमा अनुहार चिन्ने, स्प्याम इमेल छुट्याउने।',
      limitEn: 'Read slowly word-by-word; forgot context in long paragraphs.',
      limitNe: 'लामो अनुच्छेद पढ्दा सुरुको सन्दर्भ बिर्सने समस्या।',
    },
    {
      year: '2017',
      labelEn: 'Transformers (LLM Era)',
      labelNe: '२०१७ · ट्रान्सफर्मर (LLM युग)',
      brainEn: 'Self-Attention reading entire documents at once (Billions of weights)',
      brainNe: 'पूरा किताब र सन्दर्भ एकैपटक जोड्ने Attention प्रविधि',
      canDoEn: 'Write essays, code full websites, translate Nepali naturally.',
      canDoNe: 'निबन्ध, कोडिङ र प्राकृतिक नेपाली/अंग्रेजी संवाद गर्ने।',
      limitEn: 'Still predicts next tokens—needs grounding for real-time math & files.',
      limitNe: 'अनुमानमा चल्ने भएकाले कहिलेकाहीं गलत तथ्य बनाउन सक्ने।',
    },
    {
      year: '2026',
      labelEn: 'Multimodal Agents',
      labelNe: '२०२६ · बहु-माध्यम एजेन्ट',
      brainEn: 'Reasoning + Vision + Voice + Tool Execution Loops',
      brainNe: 'तर्क + फोटो/आवाज + औजार चलाउने स्वायत्त क्षमता',
      canDoEn: 'Read handwritten khata bills, call APIs, edit videos, run offline on laptops.',
      canDoNe: 'हस्तलिखित बिल पढ्ने, अटोमेसन चलाउने र ल्यापटपमै अफलाइन चल्ने।',
      limitEn: 'Requires human governance on high-risk medical/legal/money decisions.',
      limitNe: 'कानुनी, स्वास्थ्य र वित्तीय निर्णयमा मानव निगरानी अझै अनिवार्य।',
    },
  ];

  // -------------------------------------------------------------------------
  // 2. LIVE TOKEN SPLITTER LAB
  // -------------------------------------------------------------------------
  const [tokenSample, setTokenSample] = useState(
    isNe
      ? 'नमस्ते नेपालएआई! आज म AI टोकन र लागत सिकिरहेको छु।'
      : 'Namaste NepalAI! Learning how tokens work saves 60% API cost.'
  );
  const simulatedTokens = useMemo(() => {
    const pieces: Array<{ text: string; isDevanagari: boolean }> = [];
    const words = tokenSample.trim().split(/\s+/).filter(Boolean);
    for (const w of words) {
      const hasDevanagari = /[\u0900-\u097F]/.test(w);
      if (hasDevanagari) {
        // Devanagari splits more finely in standard BPE tokenizers (~2-3 chars per token)
        for (let i = 0; i < w.length; i += 2) {
          pieces.push({ text: w.slice(i, i + 2), isDevanagari: true });
        }
      } else if (w.length > 6) {
        pieces.push({ text: w.slice(0, 4), isDevanagari: false });
        pieces.push({ text: w.slice(4), isDevanagari: false });
      } else {
        pieces.push({ text: w, isDevanagari: false });
      }
    }
    return pieces;
  }, [tokenSample]);

  // -------------------------------------------------------------------------
  // 3. PROJECT-TO-MODEL MATCHER LAB
  // -------------------------------------------------------------------------
  const [matchGoal, setMatchGoal] = useState<'coding' | 'ocr_pdf' | 'math_tax' | 'voice' | 'private'>('coding');
  const matchConfigs = {
    coding: {
      bestEn: 'Claude 3.7 Sonnet / Cursor AI',
      bestNe: 'Claude 3.7 Sonnet वा Cursor AI',
      freeEn: 'DeepSeek V3 / Qwen 2.5 Coder (via OpenRouter :free)',
      freeNe: 'DeepSeek V3 / Qwen Coder (OpenRouter :free बाट $०)',
      whyEn: 'Unmatched multi-file TypeScript/React reasoning and clean refactoring.',
      whyNe: 'बहु-फाइल सफ्टवेयर कोडिङ र गल्ती पत्ता लगाउन सर्वोत्कृष्ट।',
    },
    ocr_pdf: {
      bestEn: 'Google Gemini 2.5 Pro / Flash',
      bestNe: 'Google Gemini 2.5 Pro वा Flash',
      freeEn: 'Google AI Studio Free Tier (1,500 req/day at $0)',
      freeNe: 'Google AI Studio Free Tier (दैनिक १,५०० पटक निःशुल्क)',
      whyEn: 'Reads messy Devanagari handwritten bills, 1,000+ page PDFs, and long audio natively.',
      whyNe: 'नेपाली हस्तलिखित बिल, ठूलो PDF र देवनागरी अक्षर पढ्नमा विश्वमै अग्रणी।',
    },
    math_tax: {
      bestEn: 'OpenAI o3 / Gemini Thinking',
      bestNe: 'OpenAI o3 वा Gemini Thinking',
      freeEn: 'DeepSeek R1 (Open-Weights Reasoning)',
      freeNe: 'DeepSeek R1 (खुला र निःशुल्क तार्किक मोडल)',
      whyEn: 'Thinks silently through verification branches before committing to numbers.',
      whyNe: 'हिसाब, कर र जटिल तार्किक प्रश्नमा उत्तर दिनुअघि भित्रै जाँच गर्छ।',
    },
    voice: {
      bestEn: 'ChatGPT (GPT-4o Realtime Voice)',
      bestNe: 'ChatGPT (GPT-4o Voice)',
      freeEn: 'Gemini Live Mobile App ($0)',
      freeNe: 'Gemini Live मोबाइल एप ($०)',
      whyEn: 'Natural conversational flow—helpful for parents, travelers, and brainstorming.',
      whyNe: 'टाइप नगरीकनै साथीसँग जस्तो सजिलै बोलेर सिक्न र कुरा गर्न मिल्छ।',
    },
    private: {
      bestEn: 'Self-Hosted Llama 3.3 / Qwen 2.5 (Ollama)',
      bestNe: 'आफ्नै कम्प्युटरमा Llama 3.3 वा Qwen 2.5 (Ollama)',
      freeEn: '100% Free Forever Offline on 8GB–16GB RAM PC',
      freeNe: 'आफ्नै ल्यापटपमा सधैंको लागि १००% निःशुल्क र अफलाइन',
      whyEn: 'Zero data ever leaves your computer—safe for banks, clinics, and private ledgers.',
      whyNe: 'कुनै पनि डेटा इन्टरनेटमा नजाने हुँदा बैंक र अस्पतालका लागि पूर्ण सुरक्षित।',
    },
  };

  // -------------------------------------------------------------------------
  // 4. TEMPERATURE SIMULATOR LAB
  // -------------------------------------------------------------------------
  const [simTemp, setSimTemp] = useState<number>(0.1);
  const [simSysPromptOn, setSimSysPromptOn] = useState<boolean>(true);
  const getSimulatedOutput = () => {
    if (simTemp <= 0.25) {
      return isNe
        ? simSysPromptOn
          ? '• दर्ता शुल्क: रू ५००\n• कर दर: १% (सामाजिक सुरक्षा कर)\n• आवश्यक कागजात: नागरिकता प्रतिलिपि र PAN नम्बर।\n[तथ्यमा आधारित सटिक उत्तर — दोहोरोपन र गल्ती न्यूनतम]'
          : 'नेपालमा साधारण कर दर १% देखि ३६% सम्म स्ल्याब अनुसार लागू हुन्छ।'
        : simSysPromptOn
          ? '• Registration Fee: NPR 500\n• Floor Slab: 1% Social Security Tax\n• Required Docs: Citizenship copy + PAN.\n[Deterministic low-temperature output — exact every run]'
          : 'Income tax in Nepal starts at 1% for the first slab up to NPR 500,000.';
    }
    if (simTemp <= 0.65) {
      return isNe
        ? 'तपाईंको वार्षिक आम्दानी र वैवाहिक अवस्था अनुसार कर गणना फरक पर्छ। यदि तपाईंको तलब ५ लाखभित्र छ भने केवल १% कर लाग्छ। कृपया प्यान नम्बर र नागरिकता तयार राख्नुहोला!'
        : 'Depending on whether you file as an individual or couple, the first NPR 500,000 is taxed at just 1%. Having your PAN card ready makes e-filing smooth and stress-free.';
    }
    return isNe
      ? 'कल्पना गर्नुहोस्—हरेक बिहान हिमालको हावासँगै तपाईंको व्यवसाय फक्रँदैछ! कर भनेको देश निर्माणको सुनौलो इँटा हो; आजै तपाईंको प्यान र रसिदलाई सिर्जनात्मक ढंगले व्यवस्थित गरौं!'
      : 'Picture your Kathmandu venture soaring like a Himalayan eagle! Finance is a living story—let us weave crisp tax discipline into bold creative growth this season!';
  };

  // -------------------------------------------------------------------------
  // 5. PROMPT BUILDER LAB
  // -------------------------------------------------------------------------
  const [promptPreset, setPromptPreset] = useState<'student' | 'elder' | 'business' | 'coder'>('business');
  const promptTemplates = {
    student: {
      roleEn: 'Patient Nepali & English Science Tutor',
      roleNe: 'धैर्यशील विज्ञान शिक्षक',
      contextEn: 'Helping a Class 9 student understand Electricity & Ohm’s Law.',
      contextNe: 'कक्षा ९ को विद्यार्थीलाई बिजुली र ओमको नियम सरल भाषामा बुझाउन।',
      taskEn: 'Explain using 1 household water-pipe analogy and give 3 practice questions.',
      taskNe: 'घरको पानीको पाइपको उदाहरण दिएर बुझाऊ र ३ अभ्यास प्रश्न देऊ।',
      formatEn: 'Short Nepali bullets + tiny comparison chart.',
      formatNe: 'सरल नेपाली बुँदा र सानो तालिका।',
    },
    elder: {
      roleEn: 'Compassionate Family Health & Tech Translator',
      roleNe: 'सरल र विनम्र पारिवारिक सहायक',
      contextEn: 'Assisting a 65-year-old parent reading an English lab report or suspicious SMS.',
      contextNe: '६५ वर्षीय बुबाआमालाई अंग्रेजी स्वास्थ्य रिपोर्ट र शंकास्पद SMS बुझाइदिन।',
      taskEn: 'Summarize in plain spoken Nepali, highlight any warning values calmly, remind to consult a doctor.',
      taskNe: 'सरल बोलीचालीको नेपालीमा अर्थ भन, अत्ताल्लिने नबनाई डाक्टरसँग सल्लाह लिन सम्झाऊ।',
      formatEn: '4 short numbered points, large-friendly clarity.',
      formatNe: '४ वटा छोटा र स्पष्ट नेपाली बुँदा।',
    },
    business: {
      roleEn: 'Kathmandu Growth & Digital Operations Strategist',
      roleNe: 'नेपाली व्यवसाय तथा डिजिटल अपरेसन सल्लाहकार',
      contextEn: 'Running a local café/retail shop with Rs 10,000 monthly promotion budget.',
      contextNe: 'मासिक रू १०,००० प्रचार बजेट भएको स्थानीय पसल वा क्याफे सञ्चालन।',
      taskEn: 'Think step-by-step and draft 2 WhatsApp promo messages + 1 weekly stock checklist.',
      taskNe: 'चरणबद्ध सोची २ ह्वाट्सएप अफर म्यासेज र १ साप्ताहिक सामान सूची बनाऊ।',
      formatEn: 'Bilingual table + ready-to-send WhatsApp copy.',
      formatNe: 'तालिका र सिधै कपी गर्न मिल्ने ह्वाट्सएप सन्देश।',
    },
    coder: {
      roleEn: 'Senior TypeScript & Security Architect',
      roleNe: 'वरिष्ठ सफ्टवेयर र सुरक्षा आर्किटेक्ट',
      contextEn: 'Building an Express + React app with strict user data isolation.',
      contextNe: 'प्रयोगकर्ताको डेटा अलग राख्ने Express + React एप निर्माण।',
      taskEn: 'Review this endpoint step-by-step for auth bypass risks and suggest clean unit tests.',
      taskNe: 'यो API कोडमा सुरक्षा कमजोरी चरणबद्ध जाँच गरी युनिट टेस्ट लेख।',
      formatEn: 'Concise numbered audit + TypeScript code block.',
      formatNe: 'क्रमबद्ध अडिट बुँदा र सफा कोड ब्लक।',
    },
  };
  const activePromptParts = promptTemplates[promptPreset];
  const assembledPrompt = isNe
    ? `भूमिका: ${activePromptParts.roleNe}\nसन्दर्भ: ${activePromptParts.contextNe}\nकार्य: ${activePromptParts.taskNe}\nढाँचा: ${activePromptParts.formatNe}\nसीमा: उत्तर दिनुअघि चरणबद्ध सोच, तथ्य नभएको कुरा अनुमान नगर।`
    : `Role: ${activePromptParts.roleEn}\nContext: ${activePromptParts.contextEn}\nTask: ${activePromptParts.taskEn}\nFormat: ${activePromptParts.formatEn}\nConstraint: Think step-by-step; never invent unverified facts.`;

  // -------------------------------------------------------------------------
  // 6. COST & SUBSCRIPTION ROI CALCULATOR LAB
  // -------------------------------------------------------------------------
  const [dailyReqs, setDailyReqs] = useState(40);
  const [avgInputTok, setAvgInputTok] = useState(800);
  const [avgOutputTok, setAvgOutputTok] = useState(350);
  const monthlyInputM = (dailyReqs * 30 * avgInputTok) / 1_000_000;
  const monthlyOutputM = (dailyReqs * 30 * avgOutputTok) / 1_000_000;
  const flashCostUsd = monthlyInputM * 0.075 + monthlyOutputM * 0.30;
  const sonnetCostUsd = monthlyInputM * 3.0 + monthlyOutputM * 15.0;
  const proSubUsd = 20;
  const nprRate = 148.97;

  // -------------------------------------------------------------------------
  // 7. EARNING PLANNER LAB
  // -------------------------------------------------------------------------
  const [ageProfile, setAgeProfile] = useState<'youth' | 'pro' | 'elder' | 'entrepreneur'>('pro');
  const earningProfiles = {
    youth: {
      dailyEn: 'Turn school chapters into bilingual flashcards & debug Python/JS step-by-step.',
      dailyNe: 'स्कुल/कलेजको पाठबाट प्रश्नोत्तर र कोडिङ अभ्यास बनाउने।',
      incomeEn: 'Start building 3 local shop showcase websites or short AI educational reels (रू 10k–30k/mo part-time).',
      incomeNe: 'पढाइसँगै पसलका वेबसाइट र शैक्षिक भिडियो बनाएर मासिक रू १०,०००–३०,००० सम्म कमाइ सुरु गर्न सकिन्छ।',
    },
    pro: {
      dailyEn: 'Cut email/proposal drafting time by 70%; build personal prompt templates for meetings & Excel.',
      dailyNe: 'इमेल, प्रस्ताव र एक्सेल रिपोर्ट बनाउने समय ७०% घटाउने।',
      incomeEn: 'Offer n8n Workflow & WhatsApp Automation freelancing globally under Nepal 5% Sec 95Ka IT tax.',
      incomeNe: 'विदेशी ग्राहकलाई n8n अटोमेसन र AI बोट सेवा दिएर ५% कर सहुलियतमा डलर आम्दानी गर्ने।',
    },
    elder: {
      dailyEn: 'Use voice chat to explain hospital prescriptions in clear Nepali & check suspicious banking SMS scams.',
      dailyNe: 'आवाजमार्फत औषधि पुर्जी नेपालीमा बुझ्ने र नक्कली ठगी SMS/लिङ्क तुरुन्तै जाँच्ने।',
      incomeEn: 'Document family recipes, local heritage stories, or community newsletters effortlessly via dictation.',
      incomeNe: 'आफ्नो जीवन अनुभव, पुराना कथा र परम्परागत रेसिपी बोलेरै किताब वा ब्लगको रूप दिने।',
    },
    entrepreneur: {
      dailyEn: 'Translate menus/catalogs, snap handwritten khata bills into tables, track supplier price hikes.',
      dailyNe: 'मेनु/क्याटलग अनुवाद गर्ने, हस्तलिखित खाता बिल स्क्यान गरी हिसाब राख्ने।',
      incomeEn: 'Deploy a 24/7 bilingual customer inquiry concierge—capturing leads even after shop closing hours.',
      incomeNe: 'पसल बन्द भएपछि पनि रातभर ग्राहकको अर्डर लिने २४/७ AI सहायक जडान गर्ने।',
    },
  };

  // -------------------------------------------------------------------------
  // 8. INDUSTRY RADAR & SAFE VS AVOID GAME LAB
  // -------------------------------------------------------------------------
  const [selectedIndustry, setSelectedIndustry] = useState<'gov' | 'corp' | 'const' | 'mkt' | 'rest' | 'soft'>('rest');
  const industryCards = {
    gov: {
      nameEn: 'Government / Ward',
      nameNe: 'सरकारी / वडा कार्यालय',
      safeEn: 'Drafting Ward recommendation letters (सिफारिस), digital citizen FAQ chat, searching archival notices.',
      safeNe: 'वडा सिफारिस पत्रको मस्यौदा, नागरिक सूचना बोट र पुराना सूचना खोज्ने काम।',
      avoidEn: 'Never auto-issue official citizenship/land transfers without verified officer stamp & physical ID.',
      avoidNe: 'अधिकृतको हस्ताक्षर र नागरिकता जाँच बिना स्वचालित रूपमा सरकारी प्रमाणपत्र जारी नगर्ने।',
    },
    corp: {
      nameEn: 'Corporate & Finance',
      nameNe: 'कर्पोरेट र बैंकिङ',
      safeEn: 'Summarizing 60-page board PDFs, drafting client emails, generating Excel/SQL reporting queries.',
      safeNe: 'लामो बोर्ड रिपोर्ट सारांश, इमेल मस्यौदा र एक्सेल सूत्र बनाउने।',
      avoidEn: 'Never upload unmasked customer bank balances/PINs to public chats or file unverified tax returns.',
      avoidNe: 'ग्राहकको गोप्य बैंक विवरण पब्लिक च्याटमा नहाल्ने र जाँच बिना कर फाइल नगर्ने।',
    },
    const: {
      nameEn: 'Construction',
      nameNe: 'निर्माण र रियल इस्टेट',
      safeEn: 'Checking BOQ material list completeness, site progress summaries, Ropani/Bigha unit math.',
      safeNe: 'निर्माण सामग्री (BOQ) सूची जाँच, दैनिक साइट रिपोर्ट र रोपनी/बिघा नाप मिलान।',
      avoidEn: 'Never approve pillar rebar steel thickness or bridge load-bearing specs solely from an AI guess.',
      avoidNe: 'भवन/पुलको छड र भूकम्पीय भार क्षमतामा इञ्जिनियर बिना AI को अनुमान पास नगर्ने।',
    },
    mkt: {
      nameEn: 'Marketing & Retail',
      nameNe: 'मार्केटिङ र व्यापार',
      safeEn: 'Dashain/Tihar campaign ideas, bilingual Facebook ad variants, product photo lifestyle concepts.',
      safeNe: 'चाडपर्व विज्ञापन आइडिया, नेपाली/अंग्रेजी फेसबुक कपी र प्रोडक्ट प्रचार योजना।',
      avoidEn: 'Avoid publishing unedited generic AI clichés or false health claims on skincare/food products.',
      avoidNe: 'खाद्य वा औषधि प्रोडक्टमा AI ले बनाएको झूटा स्वास्थ्य दाबी जाँच नगरी प्रकाशन नगर्ने।',
    },
    rest: {
      nameEn: 'Restaurant & Café',
      nameNe: 'रेस्टुरेन्ट र आतिथ्य',
      safeEn: 'Tourist QR menu translation (Nepali/EN/ZH/JP), WhatsApp table booking bot, waste tracking.',
      safeNe: 'पर्यटकका लागि बहुभाषी मेनु अनुवाद, ह्वाट्सएप टेबल बुकिङ र मौज्दात अनुगमन।',
      avoidEn: 'Never let AI guarantee severe nut/allergy ingredient safety without the chef confirming kitchen prep.',
      avoidNe: 'गम्भीर फुड एलर्जी बारे भान्छेसँग सोधे बिना AI बाट पक्का ग्यारेन्टी नदिने।',
    },
    soft: {
      nameEn: 'Software Engineering',
      nameNe: 'सफ्टवेयर विकास',
      safeEn: 'Unit tests, TypeScript interfaces, explaining error stack traces, scaffolding CRUD forms.',
      safeNe: 'युनिट टेस्ट लेखन, इरर समाधान र प्रारम्भिक कोड ढाँचा निर्माण।',
      avoidEn: 'Never blindly run AI-generated `DROP TABLE` / auth-bypass code in production without review.',
      avoidNe: 'डेटाबेस मेटाउने वा सुरक्षा नियम हेरफेर गर्ने कोड जाँच नगरी लाइभ सर्भरमा नचलाउने।',
    },
  };

  // -------------------------------------------------------------------------
  // 9. AGENT ANATOMY LAB
  // -------------------------------------------------------------------------
  const [activeAgentNode, setActiveAgentNode] = useState<'trigger' | 'brain' | 'tools' | 'guardrail'>('brain');
  const agentNodes = {
    trigger: {
      titleEn: '1. Event Trigger (Deterministic)',
      titleNe: '१. घटना ट्रिगर (निश्चित)',
      descEn: 'Wakes the agent only when needed: Webhook arrival, WhatsApp message, or 9 AM daily schedule.',
      descNe: 'आवश्यक पर्दा मात्र चल्छ: ग्राहक म्यासेज आउँदा, फारम भरिँदा वा बिहान ९ बजे।',
    },
    brain: {
      titleEn: '2. LLM Planner & Memory',
      titleNe: '२. AI योजनाकार र स्मृति',
      descEn: 'Breaks user intent into concrete steps ("First check stock -> Then calculate tax -> Then draft reply").',
      descNe: 'कामलाई चरणमा बाँड्छ ("पहिले स्टक हेर -> त्यसपछि मूल्य जोड -> अनि उत्तर लेख")।',
    },
    tools: {
      titleEn: '3. Connected Tools (APIs / DB)',
      titleNe: '३. बाहिरी औजार (Database / API)',
      descEn: 'Reads real inventory prices, live NRB forex, or Google Calendar instead of making up guesses.',
      descNe: 'अनुमान गर्नुको सट्टा असली डेटाबेस, NRB विनिमय दर वा क्यालेन्डरबाट तथ्य निकाल्छ।',
    },
    guardrail: {
      titleEn: '4. Human Safety Gate',
      titleNe: '४. मानव सुरक्षा गेट',
      descEn: 'Replies automatically to safe FAQ queries, but pauses for owner approval if money or deletions are involved.',
      descNe: 'सामान्य सोधपुछ आफैं पठाउँछ, तर रकम वा महत्वपूर्ण निर्णयमा मालिकको स्वीकृति माग्छ।',
    },
  };

  // -------------------------------------------------------------------------
  // 10. LIVE 4-NODE AUTOMATION PROJECT SIMULATOR
  // -------------------------------------------------------------------------
  const [simMessage, setSimMessage] = useState('hi dai 25 jana ko momo ra thakali catering kati parxa pokhara ma?');
  const [simStep, setSimStep] = useState<number>(4);

  const parsedAutomationResult = useMemo(() => {
    const lower = simMessage.toLowerCase();
    const numMatch = simMessage.match(/\d+/);
    const guests = numMatch ? Math.min(500, Math.max(1, Number(numMatch[0]))) : 10;
    const isPokhara = lower.includes('pokhara');
    const isThakali = lower.includes('thakali') || lower.includes('catering');
    const unitRate = isThakali ? 850 : 280;
    const subtotal = guests * unitRate;
    return {
      webhookSource: 'WhatsApp Business Cloud API',
      extractedJson: {
        intent: 'catering_quote_request',
        guests,
        city: isPokhara ? 'Pokhara' : lower.includes('lalitpur') ? 'Lalitpur' : 'Kathmandu',
        menuType: isThakali ? 'Thakali + Momo Set' : 'Momo Combo',
        languageDetected: /dai|kati|parxa|jana|हजुर|कति/.test(lower) ? 'Romanized / Nepali' : 'English',
      },
      unitRate,
      subtotal,
      replyNe: `नमस्ते! ${guests} जनाको लागि ${isThakali ? 'थकाली र म:म' : 'म:म'} सेट प्रति व्यक्ति रू ${unitRate} का दरले जम्मा अनुमानित रू ${subtotal.toLocaleString()} पर्न आउँछ। मिति पक्का गर्न कृपया पुष्टि गर्नुहोला।`,
      replyEn: `Namaste! For ${guests} guests, our ${isThakali ? 'Thakali + Momo' : 'Momo'} package is NPR ${unitRate}/person (Total: NPR ${subtotal.toLocaleString()}). Reply CONFIRM to lock your date.`,
    };
  }, [simMessage]);

  // -------------------------------------------------------------------------
  // 11. GENERATIVE MEDIA STUDIO LAB
  // -------------------------------------------------------------------------
  const [mediaSubject, setMediaSubject] = useState(
    isNe ? 'मुस्ताङको चिया पसलमा चिया खन्याउँदै गरेकी हजुरआमा' : 'Elderly Nepali tea maker pouring steaming masala chiya in Mustang'
  );
  const [mediaStyle, setMediaStyle] = useState('Editorial Documentary 35mm');
  const [mediaLighting, setMediaLighting] = useState('Warm Golden Hour Sunbeams');
  const [mediaRatio, setMediaRatio] = useState<'16:9' | '9:16' | '1:1'>('9:16');
  const generatedMediaPrompt = `${mediaSubject}, ${mediaLighting}, ${mediaStyle}, rich authentic textures, crisp depth of field, aspect ratio ${mediaRatio}, zero distorted text or watermarks.`;

  // -------------------------------------------------------------------------
  // 12. LOCAL COMPUTER HARDWARE SIZER LAB
  // -------------------------------------------------------------------------
  const [pcTier, setPcTier] = useState<'8gb' | '16gb' | '32gb'>('16gb');
  const hardwareRecs = {
    '8gb': {
      titleEn: '8 GB RAM Student / Office Laptop',
      titleNe: '८ GB RAM साधारण ल्यापटप',
      chatCmd: 'ollama run qwen2.5:3b',
      modelsEn: 'Llama 3.2 (3B), Qwen 2.5 (3B), Gemma 2 (2B) — runs smoothly at ~25 tok/sec',
      modelsNe: 'Llama 3.2 (3B), Qwen 2.5 (3B), Gemma 2 (2B) — अड्किँदैन',
      imageNoteEn: 'Use Cloud Free APIs (Flux on HuggingFace / OpenRouter) for images.',
      imageNoteNe: 'तस्विर बनाउन क्लाउड निःशुल्क API प्रयोग गर्नुहोस्।',
    },
    '16gb': {
      titleEn: '16 GB RAM (Mac M1–M4 or 8 GB GPU)',
      titleNe: '१६ GB RAM वा ८ GB ग्राफिक्स कार्ड',
      chatCmd: 'ollama run llama3.1:8b',
      modelsEn: 'Llama 3.1 (8B), Qwen 2.5 Coder (7B), DeepSeek R1 Distill (8B) — strong daily coding & Nepali support',
      modelsNe: 'Llama 3.1 (8B), Qwen 2.5 Coder (7B), DeepSeek R1 (8B) — कोडिङ र लेखनमा उत्कृष्ट',
      imageNoteEn: 'Can run SDXL & Quantized Flux Schnell locally via ComfyUI!',
      imageNoteNe: 'ComfyUI मार्फत ल्यापटपमै अफलाइन तस्विर मोडल पनि चल्छ!',
    },
    '32gb': {
      titleEn: '32 GB+ RAM or 24 GB RTX GPU Workstation',
      titleNe: '३२ GB+ RAM वा २४ GB RTX GPU सर्भर',
      chatCmd: 'ollama run qwen2.5:32b',
      modelsEn: 'Qwen 2.5 (32B), DeepSeek R1 (32B), Gemma 2 (27B) — near-cloud GPT quality 100% offline',
      modelsNe: 'Qwen 2.5 (32B), DeepSeek R1 (32B) — क्लाउड जत्तिकै शक्तिशाली र शतप्रतिशत अफलाइन',
      imageNoteEn: 'Full Flux.1 Dev + Local Video Generation (Wan 2.1) at high speed!',
      imageNoteNe: 'पूर्ण Flux.1 Dev र अफलाइन भिडियो जेनेरेशन तीव्र गतिमा चल्छ!',
    },
  };

  return (
    <section className={`rounded-xl border p-5 sm:p-6 space-y-5 ${cardBg}`} aria-label="Interactive Lesson Lab">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <Sliders className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
          <h4 className="text-sm font-bold font-display">
            {isNe ? 'अन्तरक्रियात्मक अभ्यास ल्याब (Interactive Mini-Lab)' : 'Interactive Lesson Mini-Lab'}
          </h4>
        </div>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
          {isNe ? 'आफैं चलाएर प्रयोग गर्नुहोस्' : 'Hands-on Sandbox'}
        </span>
      </div>

      {/* LAB 1: HISTORY TIMELINE */}
      {labId === 'history_timeline' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {eras.map((era, idx) => (
              <button
                key={era.year}
                type="button"
                onClick={() => setEraIndex(idx)}
                className={`px-3 py-2.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer text-left ${
                  eraIndex === idx
                    ? 'bg-slate-950 text-white border-slate-950 dark:bg-white dark:text-slate-950 dark:border-white'
                    : isDark
                      ? 'border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300'
                }`}
              >
                <div className="font-mono font-bold tabular-nums">{era.year}</div>
                <div className="truncate mt-0.5">{isNe ? era.labelNe : era.labelEn}</div>
              </button>
            ))}
          </div>
          <div className={`p-4 rounded-xl border space-y-2.5 text-xs sm:text-sm ${subPanelBg}`}>
            <div className="font-bold text-cyan-700 dark:text-cyan-300">
              {eras[eraIndex].year} — {isNe ? eras[eraIndex].labelNe : eras[eraIndex].labelEn}
            </div>
            <div>
              <span className="font-semibold">{isNe ? 'मस्तिष्क संरचना: ' : 'How It Worked: '}</span>
              {isNe ? eras[eraIndex].brainNe : eras[eraIndex].brainEn}
            </div>
            <div>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">{isNe ? 'क्षमता: ' : 'Breakthrough: '}</span>
              {isNe ? eras[eraIndex].canDoNe : eras[eraIndex].canDoEn}
            </div>
            <div>
              <span className="font-semibold text-amber-700 dark:text-amber-400">{isNe ? 'सीमा: ' : 'Limitation: '}</span>
              {isNe ? eras[eraIndex].limitNe : eras[eraIndex].limitEn}
            </div>
          </div>
        </div>
      )}

      {/* LAB 2: LIVE TOKEN SPLITTER */}
      {labId === 'token_splitter' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <label htmlFor="token-lab-input" className="font-semibold">
              {isNe ? 'कुनै पनि नेपाली वा अंग्रेजी वाक्य लेख्नुहोस्:' : 'Type any Nepali or English sentence:'}
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTokenSample('नमस्ते नेपालएआई! आज म AI टोकन र लागत सिकिरहेको छु।')}
                className={`px-2.5 py-1 rounded border text-[11px] font-semibold cursor-pointer ${subPanelBg}`}
              >
                नेपाली उदाहरण
              </button>
              <button
                type="button"
                onClick={() => setTokenSample('Hello Kathmandu! Prompt compaction lowers our API cost significantly.')}
                className={`px-2.5 py-1 rounded border text-[11px] font-semibold cursor-pointer ${subPanelBg}`}
              >
                English Sample
              </button>
            </div>
          </div>

          <input
            id="token-lab-input"
            type="text"
            value={tokenSample}
            onChange={(e) => setTokenSample(e.target.value)}
            className={`w-full rounded-lg border px-3.5 py-2.5 text-sm ${inputBg}`}
          />

          <div className={`p-4 rounded-xl border space-y-3 ${subPanelBg}`}>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tabular-nums">
              <span>
                {isNe ? 'अनुमानित टोकन संख्या: ' : 'Estimated Tokens: '}
                <strong className="text-cyan-700 dark:text-cyan-300 text-sm">{simulatedTokens.length}</strong>
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                {isNe ? `अक्षर संख्या: ${tokenSample.length}` : `Characters: ${tokenSample.length}`}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {simulatedTokens.map((tok, i) => (
                <span
                  key={i}
                  className={`px-2 py-1 rounded border text-xs font-mono ${
                    tok.isDevanagari
                      ? isDark
                        ? 'bg-rose-500/15 border-rose-500/40 text-rose-200'
                        : 'bg-rose-50 border-rose-200 text-rose-900'
                      : isDark
                        ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-200'
                        : 'bg-cyan-50 border-cyan-200 text-cyan-900'
                  }`}
                >
                  {tok.text}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* LAB 3: MODEL MATCHER */}
      {labId === 'model_matcher' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'coding', en: 'Code & Website', ne: 'कोडिङ र एप' },
                { id: 'ocr_pdf', en: 'Nepali PDF & Bills', ne: 'नेपाली PDF र बिल' },
                { id: 'math_tax', en: 'Math & Tax Logic', ne: 'गणित र कर' },
                { id: 'voice', en: 'Daily Voice Help', ne: 'दैनिक आवाज मद्दत' },
                { id: 'private', en: '100% Secret Data', ne: 'अति गोप्य फाइल' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMatchGoal(opt.id)}
                className={`px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                  matchGoal === opt.id
                    ? 'bg-slate-950 text-white border-slate-950 dark:bg-white dark:text-slate-950 dark:border-white'
                    : isDark
                      ? 'border-slate-800 bg-slate-900 text-slate-300'
                      : 'border-slate-200 bg-white text-slate-800'
                }`}
              >
                {isNe ? opt.ne : opt.en}
              </button>
            ))}
          </div>

          <div className={`p-4 rounded-xl border space-y-2.5 text-xs sm:text-sm ${subPanelBg}`}>
            <div>
              <span className="font-semibold text-cyan-700 dark:text-cyan-300">
                {isNe ? 'सर्वोत्कृष्ट मोडल: ' : 'Best Model: '}
              </span>
              <span className="font-bold">{isNe ? matchConfigs[matchGoal].bestNe : matchConfigs[matchGoal].bestEn}</span>
            </div>
            <div>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {isNe ? 'निःशुल्क / सस्तो विकल्प: ' : 'Free / Budget Alternative: '}
              </span>
              <span>{isNe ? matchConfigs[matchGoal].freeNe : matchConfigs[matchGoal].freeEn}</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 pt-1">
              {isNe ? matchConfigs[matchGoal].whyNe : matchConfigs[matchGoal].whyEn}
            </p>
          </div>
        </div>
      )}

      {/* LAB 4: TEMPERATURE & SYSTEM PROMPT SIMULATOR */}
      {labId === 'temp_simulator' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                <label htmlFor="temp-slider" className="font-semibold">
                  {isNe ? 'तापक्रम (Temperature)' : 'Temperature'}
                </label>
                <span className="font-bold text-cyan-700 dark:text-cyan-300">
                  {simTemp.toFixed(1)} ·{' '}
                  {simTemp <= 0.25
                    ? isNe ? 'कठोर / सटिक' : 'Strict / Factual'
                    : simTemp <= 0.65
                      ? isNe ? 'सन्तुलित' : 'Balanced'
                      : isNe ? 'सिर्जनशील' : 'Creative'}
                </span>
              </div>
              <input
                id="temp-slider"
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={simTemp}
                onChange={(e) => setSimTemp(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </div>

            <button
              type="button"
              onClick={() => setSimSysPromptOn(!simSysPromptOn)}
              className={`px-3.5 py-2.5 rounded-lg border text-xs font-semibold cursor-pointer flex items-center justify-between ${
                simSysPromptOn
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : isDark
                    ? 'border-slate-700 bg-slate-900 text-slate-300'
                    : 'border-slate-300 bg-white text-slate-800'
              }`}
            >
              <span>
                {isNe
                  ? `सिस्टम प्रम्प्ट: ${simSysPromptOn ? 'सक्रिय (ON)' : 'बन्द (OFF)'}`
                  : `System Prompt Guardrail: ${simSysPromptOn ? 'ON' : 'OFF'}`}
              </span>
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            </button>
          </div>

          <div className={`p-4 rounded-xl border space-y-2 ${subPanelBg}`}>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              {isNe ? 'प्रश्न: "नेपालमा साधारण आयकर र PAN दर्ता बुझाइदिनुहोस्"' : 'Prompt: "Explain basic Nepal tax & PAN registration"'}
            </div>
            <p className="text-xs sm:text-sm whitespace-pre-line font-medium leading-relaxed">
              {getSimulatedOutput()}
            </p>
          </div>
        </div>
      )}

      {/* LAB 5: 5-PART PROMPT BUILDER */}
      {labId === 'prompt_builder' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'student', en: 'Student Tutor', ne: 'विद्यार्थी सिकाइ' },
                { id: 'elder', en: 'Parent / Elder Care', ne: 'ज्येष्ठ नागरिक मद्दत' },
                { id: 'business', en: 'Local Business', ne: 'व्यवसाय र पसल' },
                { id: 'coder', en: 'Software Code', ne: 'सफ्टवेयर कोडिङ' },
              ] as const
            ).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPromptPreset(p.id)}
                className={`px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer whitespace-nowrap ${
                  promptPreset === p.id
                    ? 'bg-slate-950 text-white border-slate-950 dark:bg-white dark:text-slate-950 dark:border-white'
                    : isDark
                      ? 'border-slate-800 bg-slate-900 text-slate-300'
                      : 'border-slate-200 bg-white text-slate-800'
                }`}
              >
                {isNe ? p.ne : p.en}
              </button>
            ))}
          </div>

          <div className={`p-4 rounded-xl border space-y-3 ${subPanelBg}`}>
            <pre className="text-xs whitespace-pre-wrap font-sans leading-relaxed">{assembledPrompt}</pre>
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => handleCopy('prompt-copy', assembledPrompt)}
                className="px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-stone-100 dark:text-slate-950 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                {copiedId === 'prompt-copy' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedId === 'prompt-copy' ? (isNe ? 'कपी भयो!' : 'Copied!') : (isNe ? 'प्रम्प्ट कपी गर्नुहोस्' : 'Copy Master Prompt')}</span>
              </button>
              {onApplyToProject && (
                <button
                  type="button"
                  onClick={() => onApplyToProject(assembledPrompt)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${subPanelBg}`}
                >
                  {isNe ? 'मेरो प्रोजेक्ट नोटमा राख्नुहोस्' : 'Save to My Project Notes'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* LAB 6: TOKEN COST & SUBSCRIPTION ROI CALCULATOR */}
      {labId === 'cost_calculator' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-mono tabular-nums mb-1">
                <span>{isNe ? 'दैनिक प्रश्न संख्या (Requests/Day)' : 'Daily Prompts / Requests'}</span>
                <strong className="text-cyan-600 dark:text-cyan-400">{dailyReqs} / day</strong>
              </div>
              <input
                type="range"
                min="5"
                max="300"
                step="5"
                value={dailyReqs}
                onChange={(e) => setDailyReqs(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono tabular-nums mb-1">
                <span>{isNe ? 'औसत इनपुट टोकन (Input)' : 'Avg Input Tokens'}</span>
                <strong className="text-cyan-600 dark:text-cyan-400">{avgInputTok} tok</strong>
              </div>
              <input
                type="range"
                min="100"
                max="8000"
                step="100"
                value={avgInputTok}
                onChange={(e) => setAvgInputTok(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono tabular-nums mb-1">
                <span>{isNe ? 'औसत आउटपुट टोकन (Output)' : 'Avg Output Tokens'}</span>
                <strong className="text-cyan-600 dark:text-cyan-400">{avgOutputTok} tok</strong>
              </div>
              <input
                type="range"
                min="100"
                max="3000"
                step="50"
                value={avgOutputTok}
                onChange={(e) => setAvgOutputTok(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </div>
          </div>

          <div className={`p-4 rounded-xl border space-y-3 font-mono tabular-nums text-xs ${subPanelBg}`}>
            <div className="font-sans font-bold text-sm flex items-center gap-1.5">
              <DollarSign className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              <span>{isNe ? 'मासिक लागत तुलना (नेरु र डलर)' : 'Monthly Cost Comparison (USD & NPR)'}</span>
            </div>

            <div className="space-y-2">
              <div>
                <div className="flex justify-between mb-1">
                  <span>Gemini Flash API ({isNe ? 'सस्तो API' : 'Fast API'})</span>
                  <strong>${flashCostUsd.toFixed(2)} (रू {Math.round(flashCostUsd * nprRate).toLocaleString()})</strong>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-emerald-500" style={{ width: `${Math.min(100, Math.max(4, (flashCostUsd / 25) * 100))}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span>Pro Web Sub ($20/mo Plus/Pro)</span>
                  <strong>${proSubUsd.toFixed(2)} (रू {Math.round(proSubUsd * nprRate).toLocaleString()})</strong>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-cyan-600" style={{ width: '80%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span>Claude Sonnet API ({isNe ? 'प्रिमियम API' : 'Premium API'})</span>
                  <strong>${sonnetCostUsd.toFixed(2)} (रू {Math.round(sonnetCostUsd * nprRate).toLocaleString()})</strong>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-rose-500" style={{ width: `${Math.min(100, Math.max(4, (sonnetCostUsd / 25) * 100))}%` }} />
                </div>
              </div>
            </div>

            <p className="font-sans text-[11px] text-slate-600 dark:text-slate-400 pt-1">
              {flashCostUsd < 5
                ? (isNe ? 'सुझाव: तपाईंको प्रयोगको लागि $२० सदस्यता किन्नु भन्दा Pay-as-you-go API वा Free Tier ले हजारौं रुपैयाँ बचाउँछ!' : 'Tip: At this volume, API pay-as-you-go or Free Tiers save you 75%+ vs a $20 fixed subscription!')
                : (isNe ? 'सुझाव: भारी दैनिक प्रयोगको लागि $२० वेब सदस्यता वा ८०/२० राउटिङ किफायती हुन्छ।' : 'Tip: At heavy daily volume, consider routing 80% tasks to Flash and 20% to Sonnet.')}
            </p>
          </div>
        </div>
      )}

      {/* LAB 7: EARNING & DAILY LIFE PLANNER */}
      {labId === 'earning_planner' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'youth', en: 'Students & Youth', ne: 'विद्यार्थी / युवा' },
                { id: 'pro', en: 'Freelancers & Office', ne: 'जागिरे / फ्रिल्यान्सर' },
                { id: 'elder', en: 'Parents & Seniors', ne: 'अभिभावक / ज्येष्ठ नागरिक' },
                { id: 'entrepreneur', en: 'Shop & Business', ne: 'व्यापारी / उद्यमी' },
              ] as const
            ).map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setAgeProfile(a.id)}
                className={`px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                  ageProfile === a.id
                    ? 'bg-slate-950 text-white border-slate-950 dark:bg-white dark:text-slate-950 dark:border-white'
                    : isDark
                      ? 'border-slate-800 bg-slate-900 text-slate-300'
                      : 'border-slate-200 bg-white text-slate-800'
                }`}
              >
                {isNe ? a.ne : a.en}
              </button>
            ))}
          </div>
          <div className={`p-4 rounded-xl border space-y-2.5 text-xs sm:text-sm ${subPanelBg}`}>
            <div>
              <strong className="text-cyan-700 dark:text-cyan-300">{isNe ? 'दैनिक जीवन सजिलो बनाउने: ' : 'Daily Life Superpower: '}</strong>
              {isNe ? earningProfiles[ageProfile].dailyNe : earningProfiles[ageProfile].dailyEn}
            </div>
            <div>
              <strong className="text-emerald-700 dark:text-emerald-400">{isNe ? 'आम्दानी र मूल्य सिर्जना: ' : 'Earning & Output Potential: '}</strong>
              {isNe ? earningProfiles[ageProfile].incomeNe : earningProfiles[ageProfile].incomeEn}
            </div>
          </div>
        </div>
      )}

      {/* LAB 8: 6-INDUSTRY RADAR & RED ZONE CHECKER */}
      {labId === 'industry_radar' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'gov', en: 'Government', ne: 'सरकारी' },
                { id: 'corp', en: 'Corporate', ne: 'कर्पोरेट' },
                { id: 'const', en: 'Construction', ne: 'निर्माण' },
                { id: 'mkt', en: 'Marketing', ne: 'मार्केटिङ' },
                { id: 'rest', en: 'Restaurant', ne: 'रेस्टुरेन्ट' },
                { id: 'soft', en: 'Software', ne: 'सफ्टवेयर' },
              ] as const
            ).map((ind) => (
              <button
                key={ind.id}
                type="button"
                onClick={() => setSelectedIndustry(ind.id)}
                className={`px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                  selectedIndustry === ind.id
                    ? 'bg-slate-950 text-white border-slate-950 dark:bg-white dark:text-slate-950 dark:border-white'
                    : isDark
                      ? 'border-slate-800 bg-slate-900 text-slate-300'
                      : 'border-slate-200 bg-white text-slate-800'
                }`}
              >
                {isNe ? ind.ne : ind.en}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className={`p-4 rounded-xl border ${isDark ? 'border-emerald-500/30 bg-emerald-500/10' : 'border-emerald-200 bg-emerald-50'}`}>
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-1.5">
                <CheckCircle2 className="h-4 w-4" />
                <span>{isNe ? 'गर्नैपर्ने (Green Zone)' : 'Best High-ROI Use (Green Zone)'}</span>
              </div>
              <p className="text-xs leading-relaxed">
                {isNe ? industryCards[selectedIndustry].safeNe : industryCards[selectedIndustry].safeEn}
              </p>
            </div>
            <div className={`p-4 rounded-xl border ${isDark ? 'border-rose-500/30 bg-rose-500/10' : 'border-rose-200 bg-rose-50'}`}>
              <div className="flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-400 mb-1.5">
                <ShieldAlert className="h-4 w-4" />
                <span>{isNe ? 'बच्नुपर्ने (Where to AVOID AI)' : 'Where to AVOID Blind AI (Red Zone)'}</span>
              </div>
              <p className="text-xs leading-relaxed">
                {isNe ? industryCards[selectedIndustry].avoidNe : industryCards[selectedIndustry].avoidEn}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* LAB 9: AGENT ANATOMY EXPLORER */}
      {labId === 'agent_anatomy' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(['trigger', 'brain', 'tools', 'guardrail'] as const).map((node) => (
              <button
                key={node}
                type="button"
                onClick={() => setActiveAgentNode(node)}
                className={`p-3 rounded-lg border text-xs font-semibold cursor-pointer text-left transition-colors ${
                  activeAgentNode === node
                    ? 'bg-slate-950 text-white border-slate-950 dark:bg-white dark:text-slate-950 dark:border-white'
                    : isDark
                      ? 'border-slate-800 bg-slate-900 text-slate-300'
                      : 'border-slate-200 bg-white text-slate-800'
                }`}
              >
                {isNe ? agentNodes[node].titleNe : agentNodes[node].titleEn}
              </button>
            ))}
          </div>
          <div className={`p-4 rounded-xl border text-xs sm:text-sm ${subPanelBg}`}>
            <div className="font-bold text-cyan-700 dark:text-cyan-300 mb-1">
              {isNe ? agentNodes[activeAgentNode].titleNe : agentNodes[activeAgentNode].titleEn}
            </div>
            <p>{isNe ? agentNodes[activeAgentNode].descNe : agentNodes[activeAgentNode].descEn}</p>
          </div>
        </div>
      )}

      {/* LAB 10: LIVE 4-NODE AUTOMATION PROJECT SIMULATOR */}
      {labId === 'automation_sim' && (
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <label htmlFor="auto-sim-input" className="font-semibold">
                {isNe ? 'ग्राहकको अस्पष्ट म्यासेज पठाएर पाइपलाइन परीक्षण गर्नुहोस्:' : 'Test any messy customer message through the 4-node workflow:'}
              </label>
              <button
                type="button"
                onClick={() => {
                  setSimMessage('Hello we need 40 plates momo combo in Lalitpur tomorrow');
                  setSimStep(4);
                }}
                className={`px-2.5 py-1 rounded border text-[11px] font-semibold cursor-pointer ${subPanelBg}`}
              >
                {isNe ? 'अर्को नमूना राख्नुहोस्' : 'Load Lalitpur Sample'}
              </button>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                id="auto-sim-input"
                type="text"
                value={simMessage}
                onChange={(e) => setSimMessage(e.target.value)}
                className={`flex-1 rounded-lg border px-3.5 py-2 text-xs sm:text-sm ${inputBg}`}
              />
              <button
                type="button"
                onClick={() => setSimStep((prev) => (prev >= 4 ? 1 : prev + 1))}
                className="px-4 py-2 rounded-lg bg-slate-950 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-stone-100 dark:text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Play className="h-3.5 w-3.5" />
                <span>{isNe ? `चरण ${simStep}/4 · अर्को नोड हेर्नुहोस्` : `Step ${simStep}/4 · Next Node`}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className={`p-3 rounded-xl border ${simStep >= 1 ? subPanelBg : 'opacity-40 ' + subPanelBg}`}>
              <div className="font-mono font-bold text-cyan-700 dark:text-cyan-400 mb-1">
                Node 1 · Webhook Trigger
              </div>
              <div className="text-[11px] font-mono">Source: {parsedAutomationResult.webhookSource}</div>
              <div className="mt-1 truncate text-slate-500">"{simMessage}"</div>
            </div>

            <div className={`p-3 rounded-xl border ${simStep >= 2 ? subPanelBg : 'opacity-40 ' + subPanelBg}`}>
              <div className="font-mono font-bold text-cyan-700 dark:text-cyan-400 mb-1">
                Node 2 · AI JSON Extractor (Temp 0.1)
              </div>
              <pre className="text-[11px] font-mono whitespace-pre-wrap">
                {JSON.stringify(parsedAutomationResult.extractedJson)}
              </pre>
            </div>

            <div className={`p-3 rounded-xl border ${simStep >= 3 ? subPanelBg : 'opacity-40 ' + subPanelBg}`}>
              <div className="font-mono font-bold text-emerald-700 dark:text-emerald-400 mb-1">
                Node 3 · Sheet Math + CRM Save
              </div>
              <div className="font-mono tabular-nums">
                {parsedAutomationResult.extractedJson.guests} × NPR {parsedAutomationResult.unitRate} ={' '}
                <strong>NPR {parsedAutomationResult.subtotal.toLocaleString()}</strong>
              </div>
            </div>

            <div className={`p-3 rounded-xl border ${simStep >= 4 ? subPanelBg : 'opacity-40 ' + subPanelBg}`}>
              <div className="font-mono font-bold text-rose-700 dark:text-rose-400 mb-1">
                Node 4 · Auto WhatsApp Dispatch
              </div>
              <p className="text-xs leading-relaxed">
                {isNe ? parsedAutomationResult.replyNe : parsedAutomationResult.replyEn}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* LAB 11: GENERATIVE MEDIA PROMPT STUDIO */}
      {labId === 'media_prompter' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block font-semibold mb-1">{isNe ? 'मुख्य विषय (Subject)' : 'Subject'}</label>
              <input
                type="text"
                value={mediaSubject}
                onChange={(e) => setMediaSubject(e.target.value)}
                className={`w-full rounded-lg border px-3 py-2 text-xs ${inputBg}`}
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">{isNe ? 'प्रकाश (Lighting)' : 'Lighting'}</label>
              <select
                value={mediaLighting}
                onChange={(e) => setMediaLighting(e.target.value)}
                className={`w-full rounded-lg border px-3 py-2 text-xs ${inputBg}`}
              >
                <option value="Warm Golden Hour Sunbeams">Golden Hour Sunbeams</option>
                <option value="Soft Studio Diffused Daylight">Soft Studio Daylight</option>
                <option value="Dramatic Mountain Twilight">Dramatic Twilight</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">{isNe ? 'साइज (Aspect Ratio)' : 'Aspect Ratio'}</label>
              <select
                value={mediaRatio}
                onChange={(e) => setMediaRatio(e.target.value as any)}
                className={`w-full rounded-lg border px-3 py-2 text-xs ${inputBg}`}
              >
                <option value="9:16">9:16 (Reels / TikTok / Shorts)</option>
                <option value="16:9">16:9 (YouTube / Banner)</option>
                <option value="1:1">1:1 (Instagram / Product)</option>
              </select>
            </div>
          </div>

          <div className={`p-4 rounded-xl border space-y-2 ${subPanelBg}`}>
            <div className="text-[11px] font-mono text-slate-500">
              {isNe ? 'तयार तस्विर/भिडियो दृश्य प्रम्प्ट:' : 'Assembled Studio Scene Prompt:'}
            </div>
            <p className="text-xs font-medium">{generatedMediaPrompt}</p>
            <button
              type="button"
              onClick={() => handleCopy('media-prompt', generatedMediaPrompt)}
              className="px-3 py-1.5 rounded-lg bg-cyan-600 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              {copiedId === 'media-prompt' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedId === 'media-prompt' ? (isNe ? 'कपी भयो!' : 'Copied!') : (isNe ? 'दृश्य प्रम्प्ट कपी गर्नुहोस्' : 'Copy Scene Prompt')}</span>
            </button>
          </div>
        </div>
      )}

      {/* LAB 12: LOCAL COMPUTER HARDWARE SIZER */}
      {labId === 'local_hardware' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: '8gb', label: '8 GB RAM Laptop' },
                { id: '16gb', label: '16 GB RAM / 8 GB GPU' },
                { id: '32gb', label: '32 GB+ RAM / 24 GB GPU' },
              ] as const
            ).map((hw) => (
              <button
                key={hw.id}
                type="button"
                onClick={() => setPcTier(hw.id)}
                className={`px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                  pcTier === hw.id
                    ? 'bg-slate-950 text-white border-slate-950 dark:bg-white dark:text-slate-950 dark:border-white'
                    : isDark
                      ? 'border-slate-800 bg-slate-900 text-slate-300'
                      : 'border-slate-200 bg-white text-slate-800'
                }`}
              >
                {hw.label}
              </button>
            ))}
          </div>

          <div className={`p-4 rounded-xl border space-y-2.5 text-xs ${subPanelBg}`}>
            <div className="font-bold text-sm flex items-center gap-2 text-cyan-700 dark:text-cyan-300">
              <Cpu className="h-4 w-4" />
              <span>{isNe ? hardwareRecs[pcTier].titleNe : hardwareRecs[pcTier].titleEn}</span>
            </div>
            <div>
              <strong>{isNe ? 'चल्ने Chat मोडल: ' : 'Compatible Chat Models: '}</strong>
              {isNe ? hardwareRecs[pcTier].modelsNe : hardwareRecs[pcTier].modelsEn}
            </div>
            <div>
              <strong>{isNe ? 'तस्विर (Image) क्षमता: ' : 'Local Image Capability: '}</strong>
              {isNe ? hardwareRecs[pcTier].imageNoteNe : hardwareRecs[pcTier].imageNoteEn}
            </div>
            <div className={`p-2.5 rounded-lg border flex items-center justify-between gap-2 font-mono ${isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-slate-50'}`}>
              <span className="flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5 text-cyan-500" />
                <code>{hardwareRecs[pcTier].chatCmd}</code>
              </span>
              <button
                type="button"
                onClick={() => handleCopy('ollama-cmd', hardwareRecs[pcTier].chatCmd)}
                className="text-cyan-600 dark:text-cyan-400 font-semibold cursor-pointer"
              >
                {copiedId === 'ollama-cmd' ? (isNe ? 'कपी भयो' : 'Copied') : (isNe ? 'कपी' : 'Copy')}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
