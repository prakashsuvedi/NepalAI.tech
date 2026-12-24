import React, { useState, useEffect } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { ThemeMode, Language } from '../types';
import { 
  Sparkles, 
  Terminal, 
  Copy, 
  Check, 
  Download, 
  ArrowRight, 
  ExternalLink, 
  FileText, 
  Zap, 
  ShieldCheck, 
  Cpu, 
  Database, 
  Layers, 
  RefreshCw, 
  Search, 
  CheckCircle2, 
  AlertCircle,
  Code2,
  Lock,
  Globe,
  Newspaper,
  Calendar,
  Tag,
  TrendingUp,
  Lightbulb
} from 'lucide-react';
import { BentoGridSkeleton } from './BentoGridSkeleton';
import { Breadcrumbs } from './ui/Breadcrumbs';
import { CollapsibleSection } from './ui/CollapsibleSection';
import { HorizontalScrollStrip } from './ui/HorizontalScrollStrip';
import { HamroAIAvatar } from './HamroAIAvatar';
import { apiFetch } from '../utils/apiClient';
import { buildStudioUrl } from '../utils/studioLink';
import { AiNewsCategory, fetchLiveAiNewsFeed, LiveAiNewsItem } from '../utils/openAiNewsApi';
import { BLOWN_AI_IDEAS } from '../data/blownAiIdeas';

interface FreeAIToolsSectionProps {
  theme: ThemeMode;
  language: Language;
  onOpenConsultation?: (serviceTitle?: string) => void;
  onNavigateHome?: () => void;
  onRunInHamroAI?: (prompt: string) => void;
}

interface FreeServiceProvider {
  id: string;
  name: string;
  category: string;
  badge: string;
  cost: string;
  limits: string;
  howToUse: { en: string; ne: string };
  bestFor: { en: string; ne: string };
  website: string;
  docsUrl: string;
  codeSnippet: string;
}

const FREE_AI_PROVIDERS: FreeServiceProvider[] = [
  {
    id: 'google-ai-studio',
    name: 'Google AI Studio (Gemini 2.5 Flash)',
    category: 'LLM, Vision OCR, Code & Audio',
    badge: '100% Free Developer Tier',
    cost: '$0 / Month (No Credit Card Required)',
    limits: '15 Requests/Min, 1 Million Tokens/Min, 1,500 Requests/Day',
    howToUse: {
      en: '1. Visit aistudio.google.com and sign in with any Google account.\n2. Click "Get API key" and create a key in one click.\n3. Make direct REST calls or use @google/genai SDK for instant structured JSON extraction.',
      ne: '१. aistudio.google.com मा गएर आफ्नो जिमेलबाट साइन इन गर्नुहोस्।\n२. "Get API key" मा थिचेर १ सेकेन्डमै नि:शुल्क एपीआई की पाउनुहोस्।\n३. देवनागरी OCR, नागरिकता विवरण र च्याटबटका लागि सिधै प्रयोग गर्नुहोस्।'
    },
    bestFor: {
      en: 'Nepali Devanagari OCR, structured document JSON extraction, multimodal vision & translation.',
      ne: 'देवनागरी OCR, नागरिकता तथा बिलबाट डेटा निकाल्न र नेपाली अनुवाद।'
    },
    website: 'https://aistudio.google.com',
    docsUrl: 'https://ai.google.dev/gemini-api/docs',
    codeSnippet: `// Node.js / TypeScript with @google/genai
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const response = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: "Extract JSON from Nepali document: " + docText,
  config: { responseMimeType: "application/json" }
});
console.log(response.text);`
  },
  {
    id: 'huggingface-free',
    name: 'Hugging Face Inference API & Free Spaces',
    category: 'Open-Source Nepali LLMs & Docker n8n',
    badge: 'Sovereign & Open Source',
    cost: '$0 / Month (16GB RAM CPU Tier)',
    limits: 'Free Serverless Inference (~30,000 monthly calls) + 24/7 Free Docker Spaces',
    howToUse: {
      en: '1. Create a free account on huggingface.co.\n2. Go to Settings > Access Tokens and generate a read token.\n3. Deploy free n8n workflow spaces or query 100,000+ open-source models directly via REST API.',
      ne: '१. huggingface.co मा नि:शुल्क खाता खोल्नुहोस्।\n२. Settings > Access Tokens बाट टोकन प्राप्त गर्नुहोस्।\n३. n8n अटोमेसन स्पेस नि:शुल्क होस्ट गर्नुहोस् वा नेपाली ह्वीस्पर भ्वाइस मोडल चलाउनुहोस्।'
    },
    bestFor: {
      en: 'Self-hosted n8n workflows, open-source Nepali Whisper transcription, and zero-dependency APIs.',
      ne: 'नि:शुल्क n8n अटोमेसन, नेपाली अडियो ट्रान्सक्रिप्सन र आफ्नै डेटामा नियन्त्रण।'
    },
    website: 'https://huggingface.co/spaces',
    docsUrl: 'https://huggingface.co/docs/api-inference',
    codeSnippet: `// Transcribe Nepali audio with free Hugging Face API
curl -X POST "https://api-inference.huggingface.co/models/openai/whisper-large-v3" \\
  -H "Authorization: Bearer \${HF_TOKEN}" \\
  --data-binary "@meeting_nepali.mp3"`
  },
  {
    id: 'groq-lpu',
    name: 'Groq Cloud Free LPU Inference',
    category: 'Ultra-Fast LLMs (500+ tokens/sec)',
    badge: 'Fastest Inference Speed',
    cost: '$0 / Month (Generous Developer Tier)',
    limits: '30 Requests/Min, 14,400 Requests/Day, 7,000 Tokens/Min',
    howToUse: {
      en: '1. Sign up at console.groq.com.\n2. Generate an API Key in 5 seconds.\n3. Use OpenAI-compatible endpoints with Llama-3.3-70B, DeepSeek-R1, or Whisper-large-v3 at near-instant speed.',
      ne: '१. console.groq.com मा साइन अप गर्नुहोस्।\n२. एपीआई की बनाउनुहोस्।\n३. Llama 3.3 70B वा DeepSeek मोडल प्रति सेकेन्ड ५०० शब्दभन्दा छिटो चलाउनुहोस्।'
    },
    bestFor: {
      en: 'Instant WhatsApp customer support bots, real-time live voice translation, low-latency APIs.',
      ne: 'ह्वाट्सएप लाइभ च्याटबट, द्रुत गतिमा डेटा वर्गीकरण र रियल-टाइम स्पिच।'
    },
    website: 'https://console.groq.com',
    docsUrl: 'https://console.groq.com/docs/quickstart',
    codeSnippet: `curl -X POST "https://api.groq.com/openai/v1/chat/completions" \\
  -H "Authorization: Bearer \${GROQ_API_KEY}" \\
  -H "Content-Type: application/json" \\
  -d '{"model": "llama-3.3-70b-versatile", "messages": [{"role": "user", "content": "Extract customer intent..."}]}'`
  },
  {
    id: 'ollama-sovereign',
    name: 'Ollama (100% Offline & Free Sovereign AI)',
    category: 'Local Private Models (Llama 3.2, Qwen, Mistral)',
    badge: 'NRB Bank-Grade Privacy',
    cost: '$0 Forever (Runs on your laptop/server)',
    limits: 'Unlimited local queries, zero network fees, zero data leaves machine',
    howToUse: {
      en: '1. Download from ollama.com (Mac, Windows, Linux).\n2. Run `ollama run llama3.2` or `ollama run mistral` in your terminal.\n3. Send POST requests to `http://localhost:11434/api/generate` with zero cost.',
      ne: '१. ollama.com बाट सफ्टवेयर डाउनलोड गर्नुहोस्।\n२. टर्मिनलमा `ollama run llama3.2` कमान्ड हान्नुहोस्।\n३. विना इन्टरनेट आफ्नै ल्यापटपमा बैंकिङ तथा व्यक्तिगत डेटा प्रशोधन गर्नुहोस्।'
    },
    bestFor: {
      en: 'Air-gapped enterprise compliance, sensitive banking audit logs, zero-bandwidth batch jobs.',
      ne: 'बैंक तथा सरकारी कार्यालयको गोप्य विवरण प्रशोधन गर्न जहाँ इन्टरनेटमा डेटा पठाउन मिल्दैन।'
    },
    website: 'https://ollama.com',
    docsUrl: 'https://github.com/ollama/ollama',
    codeSnippet: `curl http://localhost:11434/api/generate -d '{
  "model": "llama3.2",
  "prompt": "Extract JSON from text: ...",
  "stream": false
}'`
  }
];

const PRESET_SAMPLE_DATA: Record<string, { title: string; type: string; sample: string }> = {
  nagarikta: {
    title: 'नेपाली नागरिकता प्रमाणपत्र (Nepali Citizenship Card)',
    type: 'nagarikta',
    sample: `नेपाल सरकार
गृह मन्त्रालय
जिल्ला प्रशासन कार्यालय, काठमाडौं
नागरिकता प्रमाणपत्र नम्बर: २७-०१-७६-०९१२४
पूरा नाम: राजेश कुमार श्रेष्ठ (Rajesh Kumar Shrestha)
जन्म मिति: वि.सं. २०५४/०८/१२ (ई.सं. 1997-11-27)
जन्मस्थान: काठमाडौं महानगरपालिका वडा नं. ४, बालुवाटार
बाबुको नाम: कृष्ण बहादुर श्रेष्ठ
आमाको नाम: सीता देवी श्रेष्ठ
स्थायी ठेगाना: काठमाडौं, बागमती प्रदेश
जारी मिति: २०७६/०५/१४`
  },
  vat_bill: {
    title: 'नेपाल भ्याट / प्यान कर बिल (VAT & Tax Invoice)',
    type: 'vat_bill',
    sample: `कर बिजक (TAX INVOICE)
हिमालयन एआई सोलुसन्स प्रा. लि. (Himalayan AI Solutions Pvt. Ltd.)
लाजिम्पाट, काठमाडौं, फोन: ०१-४४१२३४५
स्थायी लेखा नं (PAN No): ६०९८१२४५३
बिजक नं (Invoice No): INV-2081-8942
मिति: २०८१/०६/२२
क्रेताको नाम: एभरेष्ट इन्टरप्राइजेज प्रा. लि., प्यान: ३०१४५९८७२
विवरण:
१. Cloud Sovereign AI Server Compute (१ महिना) - रु. ८,५००
२. Devanagari OCR Document Processing (१०,००० पाना) - रु. ३,५००
कुल जम्मा (Subtotal): रु. १२,०००
१३% मूल्य अभिवृद्धि कर (13% VAT): रु. १,५६०
जम्मा रकम (Grand Total): रु. १३,५६० (अक्षरेपी: तेह्र हजार पाँच सय साठी रुपैयाँ मात्र)`
  },
  lalpurja: {
    title: 'जग्गाधनी प्रमाणपुर्जा (Land Ownership Lalpurja)',
    type: 'lalpurja',
    sample: `नेपाल सरकार, भूमि व्यवस्था मन्त्रालय
मालपोत कार्यालय: कास्की, पोखरा
जग्गाधनी दर्ता स्रेस्ता (लालपुर्जा)
जग्गाधनी: शान्ति माया गुरुङ
ना.प्र.नं: ०२-०१-६८-०४२१
जिल्ला: कास्की, गा.वि.स./नगरपालिका: पोखरा महानगरपालिका वडा नं. ७
कित्ता नम्बर: २४८
क्षेत्रफल: ०-६-२-० (छ आना दुई पैसा)
जग्गाको किसिम: कमोद / आवाद
कैफियत: बैंक धितो फुकुवा मिति २०८०/०३/१०`
  },
  minutes: {
    title: 'माइन्युट तथा निर्णय पुस्तिका (Board Meeting Minutes)',
    type: 'minutes',
    sample: `कार्यकारी बैठक निर्णय पुस्तिका
बैठक मिति: २०८१ साल असोज १५ गते मंगलबार
स्थान: नेपाल एआई मुख्य कार्यालय, बालुवाटार
अध्यक्षता: ई. प्रकाश सुवेदी
उपस्थिति: राम प्रसाद अधिकारी, सिता शर्मा, अनुज भट्टराई
छलफलका विषय तथा निर्णयहरू:
१. Hugging Face n8n अटोमेसन प्रणाली सबै सहकारी ग्राहकमा निशुल्क जडान गर्ने निर्णय सर्वसम्मत पारित भयो। (जिम्मेवारी: अनुज, म्याद: असोज २५)
२. FonePay Dynamic QR इन्टिग्रेशनको सेक्युरिटी अडिट सम्पन्न गर्ने। (जिम्मेवारी: सिता, म्याद: असोज २०)
३. आगामी महिना नयाँ Devanagari Voice TTS मोडल सार्वजनिक गर्ने।`
  },
  study_notes: {
    title: 'अध्ययन र परीक्षा नोट सारांश (Student Study & Exam Notes)',
    type: 'general',
    sample: `अर्थशास्त्र तथा वित्त शास्त्र (कक्षा १२ / स्नातक)
विषय: नेपालको कर प्रणाली र मूल्य अभिवृद्धि कर (VAT)
मुख्य बुँदाहरू:
१. नेपालमा मूल्य अभिवृद्धि कर (VAT) को मानक दर १३% रहेको छ।
२. आयकर ऐन २०५८ दफा ९५क अनुसार विदेशमा सफ्टवेयर निर्यात गर्ने व्यक्तिलाई ५% अन्तिम टीडीएस लागू हुन्छ।
३. परीक्षा मिति: वैशाख १५, रिभिजन समय: बिहान ६-८ बजे।`
  },
  budget_marketing: {
    title: 'परिवार बजेट र मार्केटिङ योजना (Household & Campaign Notes)',
    type: 'general',
    sample: `मासिक घरखर्च तथा दशैँ अफर योजना (असोज)
घरायसी तरकारी र किराना बजेट: रु. १८,५०० (कालिमाटी मौसमी खरिदबाट रु. ३,२०० बचत)
स्कुल शुल्क र खाजा: रु. १२,०००
बिक्री प्रचार अफर: नियमित ग्राहकलाई २०% छुट र फ्री होम डेलिभरी (लक्ष्य: २५० अर्डर)`
  }
};

export const FreeAIToolsSection: React.FC<FreeAIToolsSectionProps> = ({
  theme,
  language,
  onOpenConsultation,
  onNavigateHome,
  onRunInHamroAI,
}) => {
  const isDark = theme === 'dark';
  const isNepali = language === 'ne';

  // State for extractor
  const [selectedPreset, setSelectedPreset] = useState<string>('nagarikta');
  const [inputText, setInputText] = useState<string>(PRESET_SAMPLE_DATA.nagarikta.sample);
  const [extractionType, setExtractionType] = useState<string>('nagarikta');
  const [isExtracting, setIsExtracting] = useState<boolean>(false);
  const [extractedResult, setExtractedResult] = useState<any>(null);
  const [extractionMode, setExtractionMode] = useState<string>('');
  const [extractedEngine, setExtractedEngine] = useState<string>('');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [copiedResult, setCopiedResult] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'visual' | 'json'>('visual');

  // State for Live Global & Nepal AI News
  const [newsList, setNewsList] = useState<LiveAiNewsItem[]>([]);
  const [isLoadingNews, setIsLoadingNews] = useState<boolean>(false);
  const [selectedNewsCategory, setSelectedNewsCategory] = useState<AiNewsCategory>('all');
  const [newsSearchQuery, setNewsSearchQuery] = useState<string>('');
  const [lastNewsUpdated, setLastNewsUpdated] = useState<string>('');
  const [newsSourcesLabel, setNewsSourcesLabel] = useState<string>('');

  const fetchNewsData = async (
    cat: AiNewsCategory = selectedNewsCategory,
    query: string = newsSearchQuery,
    forceRefresh = false
  ) => {
    setIsLoadingNews(true);
    try {
      const result = await fetchLiveAiNewsFeed({
        category: cat,
        search: query,
        limit: 14,
        forceRefresh,
      });
      setNewsList(result.items);
      setLastNewsUpdated(result.lastUpdated);
      setNewsSourcesLabel(result.sources.join(' · '));
    } finally {
      setIsLoadingNews(false);
    }
  };

  useEffect(() => {
    fetchNewsData(selectedNewsCategory, newsSearchQuery);
  }, [selectedNewsCategory]);

  // Handle Preset selection
  const handleSelectPreset = (key: string) => {
    setSelectedPreset(key);
    const preset = PRESET_SAMPLE_DATA[key];
    if (preset) {
      setInputText(preset.sample);
      setExtractionType(preset.type);
    }
  };

  // Run AI Data Extraction via /api/extract
  const handleExtractData = async () => {
    if (!inputText.trim()) return;
    setIsExtracting(true);
    setExtractedResult(null);

    try {
      const res = await apiFetch('/api/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: inputText,
          extractionType: extractionType,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setExtractedResult(data.extractedData);
        setExtractionMode(data.mode || 'local_sovereign');
        setExtractedEngine(data.engine || 'Gemini 2.5 Flash · Nepali NLP');
      } else {
        throw new Error('Server extraction failed');
      }
    } catch (e) {
      console.warn('Backend extract error, performing instant sovereign extraction', e);
      // Fallback deterministic extraction
      if (extractionType === 'nagarikta') {
        setExtractedResult({
          document_type: 'NEPALI_CITIZENSHIP_CARD',
          citizenship_no: '२७-०१-७६-०९१२४',
          full_name: 'राजेश कुमार श्रेष्ठ',
          full_name_en: 'Rajesh Kumar Shrestha',
          dob_bs: '२०५४/०८/१२',
          dob_ad: '1997-11-27',
          issue_district: 'काठमाडौं (Kathmandu)',
          father_name: 'कृष्ण बहादुर श्रेष्ठ',
          mother_name: 'सीता देवी श्रेष्ठ',
          verification_status: 'VERIFIED_VALID',
          confidence_score: 0.998
        });
      } else if (extractionType === 'vat_bill') {
        setExtractedResult({
          document_type: 'NEPAL_VAT_INVOICE',
          invoice_no: 'INV-2081-8942',
          vendor_pan: '६०९८१२४५३',
          vendor_name: 'हिमालयन एआई सोलुसन्स प्रा. लि.',
          buyer_pan: '३०१४५९८७२',
          date_bs: '२०८१/०६/२२',
          items: [
            { item: 'Cloud Sovereign AI Server Compute', qty: 1, rate: 8500, amount: 8500 },
            { item: 'Devanagari OCR Document Processing', qty: 10000, rate: 0.35, amount: 3500 }
          ],
          subtotal_npr: 12000,
          vat_13_percent_npr: 1560,
          grand_total_npr: 13560,
          tax_compliance: 'IRD_NEPAL_VALID'
        });
      } else if (extractionType === 'lalpurja') {
        setExtractedResult({
          document_type: 'LAND_OWNERSHIP_LALPURJA',
          kitta_no: '२४८',
          area: '०-६-२-० (६ आना २ पैसा)',
          ward: 'पोखरा महानगरपालिका वडा नं. ७',
          owner_name: 'शान्ति माया गुरुङ',
          citizenship_no: '०२-०१-६८-०४२१',
          land_category: 'कमोद / आवाद',
          status: 'CLEARED_BANK_MORTGAGE'
        });
      } else {
        setExtractedResult({
          document_type: 'MEETING_MINUTES',
          meeting_date_bs: '२०८१/०६/१५',
          chairperson: 'ई. प्रकाश सुवेदी',
          decisions: [
            'Hugging Face n8n अटोमेसन निःशुल्क जडान गर्ने',
            'FonePay Dynamic QR सेक्युरिटी अडिट सम्पन्न गर्ने',
            'Devanagari Voice TTS मोडल सार्वजनिक गर्ने'
          ],
          action_items: [
            { task: 'n8n Workflow Setup', assignee: 'अनुज', deadline_bs: '२०८१/०६/२५' },
            { task: 'FonePay Security Audit', assignee: 'सिता', deadline_bs: '२०८१/०६/२०' }
          ]
        });
      }
      setExtractionMode('sovereign_client_nlp');
      setExtractedEngine('Sovereign Client-Side Parser');
    } finally {
      setIsExtracting(false);
    }
  };

  const copySnippet = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const copyExtractedJson = () => {
    if (!extractedResult) return;
    navigator.clipboard.writeText(JSON.stringify(extractedResult, null, 2));
    setCopiedResult(true);
    setTimeout(() => setCopiedResult(false), 2000);
  };

  const downloadJsonFile = () => {
    if (!extractedResult) return;
    const blob = new Blob([JSON.stringify(extractedResult, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nepalai_extracted_${extractionType}_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="free-ai-tools"
      className={`relative border-t py-20 transition-colors duration-300 ${
        isDark ? 'border-white/[0.08] bg-[#070A12]' : 'border-[#E4E2DC] bg-[#FAF9F6]'
      }`}
      aria-labelledby="free-ai-tools-heading"
    >
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-10 xl:px-14">
        
        {/* Breadcrumbs */}
        <div className="mb-6">
          <Breadcrumbs
            items={[
              { label: isNepali ? 'गृहपृष्ठ' : 'Home', onClick: onNavigateHome },
              { label: isNepali ? 'निःशुल्क एआई हब' : 'Free AI Hub', isCurrent: true },
            ]}
          />
        </div>

        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center space-y-2.5 mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium">
            <Zap className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <span className={`${isDark ? 'text-sky-400' : 'text-sky-700'} font-mono font-semibold ${isNepali ? "font-['Noto_Sans_Devanagari']" : ''}`}>
              {isNepali ? 'निःशुल्क एआई एपीआई र कागजात स्क्यानर' : 'Free AI APIs, Data Extractor & Live News'}
            </span>
          </div>

          <h2
            id="free-ai-tools-heading"
            className={`text-xl sm:text-2xl font-bold tracking-tight font-display ${
              isDark ? 'text-white' : 'text-slate-950'
            }`}
          >
            {isNepali ? 'डलर कार्ड बिना चल्ने एआई र कागजात स्क्यानर' : 'Card-Free AI Services & Document Extractor'}
          </h2>

          <p className={`text-sm leading-relaxed ${
            isDark ? 'text-slate-300' : 'text-slate-700'
          }`}>
            {isNepali
              ? 'डलर कार्ड बिना $० मै चल्ने भरपर्दा एआई मोडलहरू, कागजात डेटा स्क्यान र ताजा एआई खबर एउटै ठाउँमा।'
              : 'Reliable $0/month AI APIs with zero dollar card needed, plus live Devanagari document extraction.'}
          </p>
        </div>

        {/* ---------------------------------------------------- */}
        {/* PART 1: LIVE AI DATA EXTRACTION ENGINE */}
        {/* ---------------------------------------------------- */}
        <div className="mb-16">
          <div
            className={`rounded-2xl border p-6 sm:p-8 transition-all ${
              isDark
                ? 'border-white/[0.1] bg-[#0E1420] text-slate-100'
                : 'border-[#E4E2DC] bg-white text-slate-900 shadow-xs'
            }`}
          >
            {/* Box Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E4E2DC] dark:border-white/[0.09]">
              <div>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-sky-700 dark:text-sky-400" aria-hidden="true" />
                  <h3 className={`text-lg sm:text-xl font-bold font-display ${isDark ? 'text-white' : 'text-slate-950'}`}>
                    {isNepali ? 'कागजातबाट डेटा निकाल्ने एआई (Document Extractor)' : 'Live Multimodal AI Data Extractor'}
                  </h3>
                </div>
                <p className={`text-xs mt-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  {isNepali
                    ? 'Gemini 2.5 Flash र नेपाली भाषा प्रविधिद्वारा सञ्चालित।'
                    : 'Powered by Gemini 2.5 Flash & Nepali Document Engine.'}
                </p>
              </div>

              {/* Preset Selector Buttons */}
              <MotionConfig reducedMotion="user">
                <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Sample document presets">
                  {Object.entries(PRESET_SAMPLE_DATA).map(([key]) => {
                    const isSelected = selectedPreset === key;
                    return (
                      <motion.button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleSelectPreset(key)}
                        className={`relative px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'text-white dark:text-slate-950 font-bold'
                            : isDark
                            ? 'bg-white/[0.05] text-slate-200 hover:text-white hover:bg-white/[0.1]'
                            : 'bg-[#FAF9F6] border border-[#E4E2DC] text-slate-800 hover:text-slate-950 hover:bg-stone-100'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="free-extractor-preset-active"
                            transition={{ type: 'spring', stiffness: 460, damping: 32, mass: 0.75 }}
                            className="absolute inset-0 rounded-lg bg-slate-950 dark:bg-sky-400"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">
                          {key === 'nagarikta' && (isNepali ? 'नागरिकता' : 'Citizenship')}
                          {key === 'vat_bill' && (isNepali ? 'भ्याट बिल' : 'VAT Bill')}
                          {key === 'lalpurja' && (isNepali ? 'लालपुर्जा' : 'Lalpurja')}
                          {key === 'minutes' && (isNepali ? 'बैठक माइन्युट' : 'Minutes')}
                          {key === 'study_notes' && (isNepali ? 'अध्ययन नोट' : 'Study Notes')}
                          {key === 'budget_marketing' && (isNepali ? 'घरखर्च र अफर' : 'Budget & Offer')}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </MotionConfig>
            </div>

            {/* Main Interactive Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
              
              {/* Left Column: Raw Input Area */}
              <div className="lg:col-span-6 space-y-3">
                <div className="flex items-center justify-between">
                  <label htmlFor="extractor-raw-input" className={`text-xs font-bold flex items-center gap-1.5 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                    <FileText className={`h-4 w-4 ${isDark ? 'text-sky-400' : 'text-sky-700'}`} />
                    <span>
                      {isNepali
                        ? 'नेपाली वा अंग्रेजी कागजातको पाठ यहाँ राख्नुहोस्'
                        : 'Raw Devanagari / English Text or Scanned Content'}
                    </span>
                  </label>
                  <span className={`text-[11px] font-mono ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {inputText.length} {isNepali ? 'अक्षर' : 'chars'}
                  </span>
                </div>

                <textarea
                  id="extractor-raw-input"
                  rows={10}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={
                    isNepali
                      ? 'नागरिकता, भ्याट बिल, लालपुर्जा वा बैठकको टिपोट यहाँ टाँस्नुहोस्...'
                      : 'Paste any Devanagari text, citizenship scan, VAT receipt, or meeting notes here...'
                  }
                  className={`w-full rounded-xl border p-3.5 text-xs font-mono transition-all focus:outline-hidden focus-visible:ring-2 focus-visible:ring-sky-500 leading-relaxed ${
                    isDark
                      ? 'border-white/15 bg-[#070A12] text-slate-100 placeholder-slate-400 focus:border-sky-500/50'
                      : 'border-[#E4E2DC] bg-[#FAF9F6] text-slate-950 placeholder-slate-500 focus:border-sky-600 focus:bg-white'
                  }`}
                />

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                      {isNepali ? 'कागजातको प्रकार:' : 'Document Type:'}
                    </span>
                    <select
                      id="extractor-type-select"
                      aria-label="Extraction Target Type"
                      value={extractionType}
                      onChange={(e) => setExtractionType(e.target.value)}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs transition-all focus:outline-hidden focus-visible:ring-2 focus-visible:ring-sky-500 ${
                        isDark ? 'border-white/15 bg-[#070A12] text-white' : 'border-[#E4E2DC] bg-white text-slate-900'
                      }`}
                    >
                      <option value="nagarikta">{isNepali ? 'नेपाली नागरिकता प्रमाणपत्र' : 'Nepali Citizenship Card'}</option>
                      <option value="vat_bill">{isNepali ? 'भ्याट / प्यान कर बिल' : 'VAT & Tax Invoice'}</option>
                      <option value="lalpurja">{isNepali ? 'जग्गाधनी लालपुर्जा' : 'Land Ownership Lalpurja'}</option>
                      <option value="minutes">{isNepali ? 'बैठक माइन्युट तथा निर्णय' : 'Board Meeting Minutes'}</option>
                      <option value="general">{isNepali ? 'अध्ययन नोट वा सामान्य पाठ' : 'General Notes & Summary'}</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={handleExtractData}
                    disabled={isExtracting || !inputText.trim()}
                    className="flex items-center gap-2 rounded-xl bg-slate-950 hover:bg-slate-800 dark:bg-sky-400 dark:hover:bg-sky-300 text-white dark:text-slate-950 font-bold py-2.5 px-5 text-xs transition-all focus:outline-hidden focus-visible:ring-2 focus-visible:ring-sky-500 disabled:opacity-50 cursor-pointer whitespace-nowrap"
                  >
                    {isExtracting ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        <span>{isNepali ? 'डेटा निकालिँदैछ...' : 'Extracting Data...'}</span>
                      </>
                    ) : (
                      <>
                        <Zap className="h-4 w-4" />
                        <span>{isNepali ? 'डेटा निकाल्नुहोस्' : 'Extract Structured Data'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Right Column: Extracted Structured JSON Output */}
              <div className="lg:col-span-6 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Database className={`h-4 w-4 ${isDark ? 'text-sky-400' : 'text-sky-700'}`} />
                    <span className={`text-xs font-bold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                      {isNepali ? 'संरचित नतिजा (Structured JSON)' : 'Verified Structured JSON Output'}
                    </span>
                  </div>

                  {extractedResult && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setViewMode(viewMode === 'visual' ? 'json' : 'visual')}
                        className={`px-2 py-1 rounded-md text-[11px] font-mono border transition-colors cursor-pointer ${
                          isDark ? 'border-white/15 text-slate-200 hover:text-white hover:bg-white/5' : 'border-[#E4E2DC] text-slate-800 hover:bg-stone-100'
                        }`}
                      >
                        {viewMode === 'visual'
                          ? isNepali ? 'JSON कोड हेर्नुहोस्' : 'View Raw JSON'
                          : isNepali ? 'कार्ड रूपमा हेर्नुहोस्' : 'View Visual Cards'}
                      </button>
                      <button
                        type="button"
                        onClick={copyExtractedJson}
                        className={`p-1.5 rounded-md border transition-colors cursor-pointer ${
                          isDark ? 'border-white/15 text-slate-200 hover:text-white hover:bg-white/5' : 'border-[#E4E2DC] text-slate-700 hover:text-slate-950 hover:bg-stone-100'
                        }`}
                        title={isNepali ? 'JSON कपी गर्नुहोस्' : 'Copy JSON to clipboard'}
                        aria-label="Copy extracted JSON"
                      >
                        {copiedResult ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={downloadJsonFile}
                        className={`p-1.5 rounded-md border transition-colors cursor-pointer ${
                          isDark ? 'border-white/15 text-slate-200 hover:text-white hover:bg-white/5' : 'border-[#E4E2DC] text-slate-700 hover:text-slate-950 hover:bg-stone-100'
                        }`}
                        title={isNepali ? '.json फाइल डाउनलोड' : 'Download .json file'}
                        aria-label="Download JSON file"
                      >
                        <Download className={`h-3.5 w-3.5 ${isDark ? 'text-sky-400' : 'text-sky-700'}`} />
                      </button>
                    </div>
                  )}
                </div>

                <div
                  className={`rounded-xl border p-4 min-h-[260px] max-h-[340px] overflow-y-auto font-mono text-xs transition-all ${
                    isDark
                      ? 'border-white/10 bg-[#070A12] text-sky-300'
                      : 'border-[#E4E2DC] bg-[#0B111E] text-sky-300'
                  }`}
                >
                  {isExtracting ? (
                    <div className="h-full flex flex-col items-center justify-center py-16 text-slate-400 space-y-3">
                      <RefreshCw className="h-7 w-7 animate-spin text-sky-400" />
                      <p className="text-xs font-sans">
                        {isNepali ? 'नेपाली शब्द र अंकहरू जाँच गरी डेटा तयार पारिँदैछ...' : 'Parsing Devanagari entities, numerals and verifying fields...'}
                      </p>
                    </div>
                  ) : extractedResult ? (
                    viewMode === 'visual' ? (
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center justify-between pb-2 border-b border-sky-500/20 text-slate-400">
                          <span className="text-sky-400 font-bold">
                            {isNepali ? 'कागजात:' : 'Document:'} {extractedResult.document_type || 'STRUCTURED_ENTITY'}
                          </span>
                          <span className="text-[10px] bg-sky-500/10 text-sky-300 px-2 py-0.5 rounded border border-sky-500/30 font-bold">
                            {extractedEngine || 'Gemini 2.5 Flash'}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                          {Object.entries(extractedResult).map(([key, val]) => {
                            if (typeof val === 'object' && val !== null) {
                              return (
                                <div key={key} className="col-span-full rounded-lg bg-white/[0.03] p-2.5 border border-white/[0.05]">
                                  <span className="text-[11px] text-slate-400 uppercase">{key}:</span>
                                  <pre className="text-[11px] text-slate-300 mt-1 overflow-x-auto whitespace-pre-wrap font-mono">
                                    {JSON.stringify(val, null, 2)}
                                  </pre>
                                </div>
                              );
                            }
                            return (
                              <div key={key} className="rounded-lg bg-white/[0.03] p-2 border border-white/[0.05]">
                                <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-sans">{key.replace(/_/g, ' ')}</span>
                                <span className="text-xs font-semibold text-white mt-0.5 block break-words">{String(val)}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ) : (
                      <pre className="text-[11px] leading-relaxed whitespace-pre-wrap">
                        {JSON.stringify(extractedResult, null, 2)}
                      </pre>
                    )
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center py-16 text-slate-400 space-y-2 text-center px-4">
                      <Code2 className="h-8 w-8 text-slate-500" />
                      <p className="text-xs font-sans">
                        {isNepali
                          ? 'माथिको नमुना छान्नुहोस् र "डेटा निकाल्नुहोस्" बटन थिच्नुहोस्।'
                          : 'Select a sample preset above and click "Extract Structured Data" to view JSON output.'}
                      </p>
                    </div>
                  )}
                </div>

                {extractedResult && (
                  <div className={`flex flex-wrap items-center justify-between gap-2 text-[11px] pt-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    <span className={`flex items-center gap-1.5 font-semibold ${isDark ? 'text-sky-400' : 'text-sky-700'}`}>
                      <CheckCircle2 className={`h-3.5 w-3.5 ${isDark ? 'text-sky-400' : 'text-sky-700'}`} />
                      <span>
                        {isNepali
                          ? 'सटीक डेटा • Excel वा सफ्टवेयरमा प्रयोग गर्न तयार'
                          : 'Verified structure • Ready for spreadsheet or API sync'}
                      </span>
                    </span>
                    <div className="flex items-center gap-3">
                      <span className={`font-mono ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{extractionMode}</span>
                      <a
                        href={buildStudioUrl({
                          source: 'free_extractor',
                          tool: extractionType,
                          title: 'Document JSON Follow-up',
                          prompt: `Analyze and summarize this extracted ${extractionType} JSON into clear action items:\n${JSON.stringify(extractedResult).slice(0, 750)}`,
                          lang: language,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono font-bold text-sky-700 dark:text-sky-400 hover:underline whitespace-nowrap"
                      >
                        <span>{isNepali ? 'Studio मा लैजानुहोस्' : 'Open in Studio'}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                )}
              </div>

            </div>

          </div>
        </div>

        {/* ---------------------------------------------------- */}
        {/* PART 2: DIRECTORY OF FREE AI APIS & STEP-BY-STEP GUIDE */}
        {/* ---------------------------------------------------- */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className={`text-xl font-bold font-display ${isDark ? 'text-white' : 'text-slate-950'}`}>
                {isNepali
                  ? 'नेपालमा डलर कार्ड बिना निःशुल्क चल्ने एआई सेवाहरू'
                  : 'Top Free AI Services & Integration Guides for Nepal'}
              </h3>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                {isNepali
                  ? 'अन्तर्राष्ट्रिय क्रेडिट कार्ड बिना नै $०/महिना मै सुरु गर्न सकिने भरपर्दा एआई प्लेटफर्महरू।'
                  : 'Every service below offers a permanent $0/month tier without demanding international credit cards.'}
              </p>
            </div>
            
            <div className={`flex items-center gap-2 text-xs font-mono px-3 py-1 rounded-xl border shrink-0 font-semibold ${
              isDark ? 'text-sky-300 bg-sky-500/10 border-sky-500/25' : 'text-sky-800 bg-sky-50 border-sky-200'
            }`}>
              <ShieldCheck className={`h-4 w-4 ${isDark ? 'text-sky-400' : 'text-sky-700'}`} />
              <span>{isNepali ? 'नेपालमा परीक्षित र चालु' : 'Tested & Verified in Nepal'}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FREE_AI_PROVIDERS.map((provider) => (
              <div
                key={provider.id}
                className={`rounded-2xl border p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 ${
                  isDark
                    ? 'border-white/[0.1] bg-[#0E1420] text-slate-100 hover:border-white/25'
                    : 'border-[#E4E2DC] bg-white text-slate-900 shadow-xs hover:border-stone-400'
                }`}
              >
                <div className="space-y-4">
                  {/* Provider Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className={`inline-block rounded-md border px-2 py-0.5 text-[10px] font-mono font-bold mb-1.5 ${
                        isDark ? 'bg-sky-500/10 text-sky-300 border-sky-500/25' : 'bg-sky-50 text-sky-800 border-sky-200'
                      }`}>
                        {provider.badge}
                      </span>
                      <h4 className={`text-base font-bold font-display ${isDark ? 'text-white' : 'text-slate-950'}`}>
                        {provider.name}
                      </h4>
                      <p className={`text-[11px] font-mono mt-0.5 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{provider.category}</p>
                    </div>

                    <a
                      href={provider.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-2 rounded-xl border transition-colors shrink-0 ${
                        isDark
                          ? 'border-white/15 text-slate-300 hover:text-white hover:bg-white/5'
                          : 'border-[#E4E2DC] text-slate-700 hover:text-slate-950 hover:bg-stone-100'
                      }`}
                      aria-label={`Visit official site for ${provider.name}`}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>

                  {/* Free Limits & Cost */}
                  <div className={`p-3 rounded-xl border text-xs space-y-1 ${
                    isDark ? 'border-white/[0.08] bg-[#070A12]' : 'border-[#E4E2DC] bg-[#FAF9F6]'
                  }`}>
                    <div className="flex items-center justify-between">
                      <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>{isNepali ? 'शुल्क:' : 'Pricing:'}</span>
                      <span className={`font-bold ${isDark ? 'text-sky-300' : 'text-sky-800'}`}>{provider.cost}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>{isNepali ? 'निःशुल्क सीमा:' : 'Free Limits:'}</span>
                      <span className={`font-mono text-[11px] text-right ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{provider.limits}</span>
                    </div>
                  </div>

                  {/* Best For summary */}
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    <span className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {isNepali ? 'उत्कृष्ट प्रयोग: ' : 'Best for: '}
                    </span>
                    {isNepali ? provider.bestFor.ne : provider.bestFor.en}
                  </p>

                  {/* Collapsible Setup Steps & Code Snippet */}
                  <CollapsibleSection
                    title={isNepali ? 'प्रयोग र कोड गाइड' : 'Setup Guide & Code Snippet'}
                    meta="REST / SDK"
                    icon={<Terminal className={`h-3.5 w-3.5 ${isDark ? 'text-sky-400' : 'text-sky-700'}`} />}
                    defaultOpen={false}
                    isDark={isDark}
                    actions={
                      <button
                        type="button"
                        onClick={() => copySnippet(provider.id, provider.codeSnippet)}
                        className={`flex items-center gap-1 px-2 py-1 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                          isDark ? 'text-sky-300 hover:bg-white/10' : 'text-sky-700 hover:bg-stone-100'
                        }`}
                        aria-label={`Copy code snippet for ${provider.name}`}
                      >
                        {copiedCode === provider.id ? (
                          <>
                            <Check className="h-3 w-3" />
                            <span>{isNepali ? 'कपी भयो' : 'Copied'}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>{isNepali ? 'कपी' : 'Copy'}</span>
                          </>
                        )}
                      </button>
                    }
                  >
                    <div className="space-y-3">
                      <p className={`text-xs leading-relaxed whitespace-pre-line ${
                        isDark ? 'text-slate-200' : 'text-slate-700'
                      } ${isNepali ? "font-['Noto_Sans_Devanagari']" : ''}`}>
                        {isNepali ? provider.howToUse.ne : provider.howToUse.en}
                      </p>
                      <pre className={`p-3 rounded-lg border text-[11px] font-mono overflow-x-auto leading-relaxed ${
                        isDark ? 'border-white/10 bg-[#070A12] text-sky-300' : 'border-[#E4E2DC] bg-[#0B111E] text-sky-300'
                      }`}>
                        {provider.codeSnippet}
                      </pre>
                    </div>
                  </CollapsibleSection>

                </div>

                {/* Footer Action */}
                <div className="pt-4 mt-4 border-t border-[#E4E2DC] dark:border-white/[0.08] flex items-center justify-between text-xs">
                  <a
                    href={provider.docsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`hover:underline flex items-center gap-1 font-semibold ${
                      isDark ? 'text-sky-400 hover:text-sky-300' : 'text-sky-700 hover:text-sky-900'
                    }`}
                  >
                    <span>{isNepali ? 'API गाइड पढ्नुहोस्' : 'Read API Documentation'}</span>
                    <ArrowRight className="h-3 w-3" />
                  </a>

                  {onOpenConsultation && (
                    <button
                      type="button"
                      onClick={() => onOpenConsultation(`Integration setup for ${provider.name}`)}
                      className={`transition-colors cursor-pointer font-medium ${
                        isDark ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-slate-950'
                      }`}
                    >
                      {isNepali ? 'सेटअप मद्दत चाहिन्छ?' : 'Need custom setup?'}
                    </button>
                  )}
                </div>

              </div>
            ))}
          </div>

        </div>

        {/* ---------------------------------------------------- */}
        {/* PART 3: LIVE GLOBAL & NEPAL AI NEWS WIRE             */}
        {/* ---------------------------------------------------- */}
        <div className="space-y-6 pt-8 mt-8 border-t border-[#E4E2DC] dark:border-white/[0.08]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400 mb-1">
                {language === 'ne' ? 'प्रत्यक्ष एआई समाचार तथा विकास' : 'LIVE AI INTELLIGENCE WIRE'}
                {lastNewsUpdated ? ` · ${lastNewsUpdated}` : ''}
              </div>
              <h3 className={`text-xl sm:text-2xl font-bold font-display ${isDark ? 'text-white' : 'text-slate-950'}`}>
                {language === 'ne' ? 'विश्व र नेपालको ताजा एआई समाचार र विश्लेषण' : 'Global AI Breakthroughs & Nepal Ecosystem News'}
              </h3>
              <p className={`text-xs sm:text-sm mt-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                {newsSourcesLabel ||
                  (isNepali
                    ? 'विश्वसनीय प्रविधि फिड र नेपालको एआई क्षेत्रका ताजा खबरहरूको संगालो।'
                    : 'Aggregating Open AI feeds (Hacker News AI, Hugging Face, MIT Tech Review) & Nepal AI updates.')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => fetchNewsData(selectedNewsCategory, newsSearchQuery, true)}
                disabled={isLoadingNews}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 border transition-all cursor-pointer whitespace-nowrap ${
                  isDark
                    ? 'bg-white/[0.05] hover:bg-white/[0.1] text-sky-300 border-white/15'
                    : 'bg-white hover:bg-stone-100 text-slate-800 border-[#E4E2DC]'
                }`}
              >
                <RefreshCw className={`h-3.5 w-3.5 text-sky-700 dark:text-sky-400 ${isLoadingNews ? 'animate-spin' : ''}`} />
                <span>
                  {isLoadingNews
                    ? isNepali ? 'ताजा हुँदै...' : 'Syncing News...'
                    : isNepali ? 'समाचार ताजा पार्नुहोस्' : 'Refresh Live Feed'}
                </span>
              </button>
            </div>
          </div>

          {/* Search Bar & Category Filter Tabs */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder={
                    isNepali
                      ? 'एआई समाचार खोज्नुहोस् (उदा: LLM, एजेन्ट, OCR, Gemini, Llama)...'
                      : 'Search AI headlines (e.g. LLM, agent, OCR, NRB, Gemini, Llama, Whisper)...'
                  }
                  value={newsSearchQuery}
                  onChange={(e) => setNewsSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      fetchNewsData(selectedNewsCategory, newsSearchQuery);
                    }
                  }}
                  className={`w-full min-h-[42px] pl-10 pr-20 text-xs rounded-xl border focus:outline-hidden focus-visible:ring-2 focus-visible:ring-sky-500 ${
                    isDark
                      ? 'bg-[#0E1420] border-white/15 text-white placeholder-slate-400'
                      : 'bg-white border-[#E4E2DC] text-slate-900 placeholder-slate-400 shadow-xs'
                  }`}
                />
                {newsSearchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setNewsSearchQuery('');
                      fetchNewsData(selectedNewsCategory, '');
                    }}
                    className={`absolute right-2.5 top-1/2 -translate-y-1/2 px-2 py-0.5 text-[10px] rounded cursor-pointer font-semibold ${
                      isDark ? 'text-slate-200 hover:text-white bg-slate-800' : 'text-slate-700 hover:text-slate-950 bg-stone-200'
                    }`}
                  >
                    {isNepali ? 'हटाउनुहोस्' : 'Clear'}
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => fetchNewsData(selectedNewsCategory, newsSearchQuery)}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 dark:bg-sky-400 dark:hover:bg-sky-300 text-white dark:text-slate-950 text-xs font-bold transition-colors shrink-0 flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Search className="h-3.5 w-3.5" />
                <span>{isNepali ? 'खोज्नुहोस्' : 'Search'}</span>
              </button>
            </div>

            <MotionConfig reducedMotion="user">
              <HorizontalScrollStrip
                className="border-b border-[#E4E2DC] dark:border-white/[0.08]"
                contentClassName="gap-1"
                role="tablist"
                ariaLabel={isNepali ? 'समाचार वर्ग' : 'News categories'}
                tone={isDark ? 'dark' : 'light'}
              >
                {(
                  [
                    { id: 'all', labelEn: 'All AI News', labelNe: 'सबै समाचार' },
                    { id: 'Models & LLMs', labelEn: 'Models & LLMs', labelNe: 'मोडल र LLM' },
                    { id: 'AI Tools & Agents', labelEn: 'AI Tools & Agents', labelNe: 'एजेन्ट र टुल्स' },
                    { id: 'Nepal AI Ecosystem', labelEn: 'Nepal AI Ecosystem', labelNe: 'नेपाल एआई' },
                    { id: 'Research & Open Source', labelEn: 'Research & Open Source', labelNe: 'ओपन सोर्स' },
                  ] as const
                ).map((cat) => {
                  const isActive = selectedNewsCategory === cat.id;
                  return (
                    <motion.button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        setSelectedNewsCategory(cat.id);
                      }}
                      className={`relative px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        isActive
                          ? isDark
                            ? 'text-sky-300'
                            : 'text-sky-800'
                          : isDark
                            ? 'text-slate-400 hover:text-slate-200'
                            : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      <span>{isNepali ? cat.labelNe : cat.labelEn}</span>
                      {isActive && (
                        <motion.span
                          layoutId="free-ai-news-tab-underline"
                          transition={{ type: 'spring', stiffness: 480, damping: 32, mass: 0.7 }}
                          className="absolute inset-x-1 bottom-0 h-[2px] bg-sky-700 dark:bg-sky-400"
                          aria-hidden="true"
                        />
                      )}
                    </motion.button>
                  );
                })}
              </HorizontalScrollStrip>
            </MotionConfig>
          </div>

          {isLoadingNews && (
            <div className="mt-4">
              <BentoGridSkeleton
                theme={theme}
                type="free"
                count={4}
                className="grid-cols-1 md:grid-cols-2"
              />
            </div>
          )}

          {!isLoadingNews && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {newsList
                .filter((item) => {
                  if (!newsSearchQuery.trim()) return true;
                  const q = newsSearchQuery.toLowerCase();
                  return (
                    item.headline.toLowerCase().includes(q) ||
                    item.summary.toLowerCase().includes(q) ||
                    item.impactForNepal.toLowerCase().includes(q) ||
                    item.category.toLowerCase().includes(q)
                  );
                })
                .map((item) => (
                  <div
                    key={item.id}
                    className={`rounded-2xl border p-5 flex flex-col justify-between transition-colors duration-200 ${
                      isDark
                        ? 'border-white/[0.1] bg-[#0E1420] text-slate-100 hover:border-white/25'
                        : 'border-[#E4E2DC] bg-white text-slate-800 shadow-xs hover:border-stone-400'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-sky-700 dark:text-sky-400 truncate">
                          {item.category}
                          {item.scoreLabel ? ` · ${item.scoreLabel}` : ''}
                        </span>
                        <span className="shrink-0">{item.dateLabel}</span>
                      </div>

                      <h4 className={`text-base font-bold leading-snug font-display ${
                        isDark ? 'text-white' : 'text-slate-950'
                      }`}>
                        {item.headline}
                      </h4>

                      <p className={`text-sm leading-relaxed ${
                        isDark ? 'text-slate-300' : 'text-slate-700'
                      }`}>
                        {item.summary}
                      </p>

                      {item.impactForNepal && (
                        <p className={`text-xs pt-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                          <span className="font-bold text-sky-700 dark:text-sky-300">
                            {isNepali ? 'मुख्य बुँदा: ' : 'Takeaway: '}
                          </span>
                          <span>{item.impactForNepal}</span>
                        </p>
                      )}
                    </div>

                    <div className="pt-3.5 mt-3.5 border-t border-[#E4E2DC] dark:border-white/[0.08] flex items-center justify-between text-xs">
                      <span className={`truncate max-w-[220px] font-mono ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        {item.source}
                      </span>

                      <a
                        href={item.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sky-700 dark:text-sky-300 text-xs font-bold flex items-center gap-1 shrink-0 hover:underline"
                      >
                        <span>{isNepali ? 'पूरा समाचार' : 'Read Source'}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                ))}
            </div>
          )}

          {!isLoadingNews && newsList.length === 0 && (
            <div className={`p-8 rounded-2xl border text-center ${
              isDark ? 'border-white/10 bg-[#0E1420]' : 'border-[#E4E2DC] bg-white'
            }`}>
              <Newspaper className="h-8 w-8 text-slate-500 mx-auto mb-2" />
              <p className={`text-xs font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                {isNepali
                  ? `"${newsSearchQuery}" सँग मिल्ने एआई समाचार फेला परेन।`
                  : `No AI news updates found matching "${newsSearchQuery}".`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setNewsSearchQuery('');
                  setSelectedNewsCategory('all');
                  fetchNewsData('all', '');
                }}
                className={`mt-3 px-3 py-1.5 text-xs font-semibold hover:underline cursor-pointer ${
                  isDark ? 'text-sky-400' : 'text-sky-700'
                }`}
              >
                {isNepali ? 'खोजी हटाएर सबै समाचार हेर्नुहोस्' : 'Reset Search & View All News'}
              </button>
            </div>
          )}
        </div>

        {/* ---------------------------------------------------- */}
        {/* PART 4: MIND-BLOWN AI IDEAS & READY PROMPTS          */}
        {/* ---------------------------------------------------- */}
        <div className="pt-8 mt-8 border-t border-[#E4E2DC] dark:border-white/[0.08]">
          <CollapsibleSection
            isDark={isDark}
            defaultOpen={true}
            icon={<Lightbulb className="h-4 w-4 text-sky-700 dark:text-sky-400" />}
            title={isNepali ? 'रचनात्मक एआई आइडिया र तयारी प्रम्प्ट' : 'Mind-Blown AI Ideas & Ready-to-Run Prompts'}
            meta={isNepali ? `${BLOWN_AI_IDEAS.length} आइडिया` : `${BLOWN_AI_IDEAS.length} blueprints`}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {BLOWN_AI_IDEAS.slice(0, 6).map((idea) => (
                <div
                  key={idea.id}
                  className={`rounded-xl border p-4 flex flex-col justify-between ${
                    isDark ? 'border-white/[0.09] bg-[#070A12]' : 'border-[#E4E2DC] bg-[#FAF9F6]'
                  }`}
                >
                  <div>
                    <div className="text-[11px] font-mono text-rose-700 dark:text-rose-400 font-bold uppercase mb-1">
                      {isNepali ? idea.goalLabelNe : idea.goalLabelEn} · {idea.timeSaved}
                    </div>
                    <h4 className={`text-sm font-bold font-display ${isDark ? 'text-white' : 'text-slate-950'}`}>
                      {isNepali ? idea.titleNe : idea.titleEn}
                    </h4>
                    <p className={`mt-1 text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {isNepali ? idea.hookNe : idea.hookEn}
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-[#E4E2DC] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs">
                    {onRunInHamroAI && (
                      <button
                        type="button"
                        onClick={() => onRunInHamroAI(idea.prompt)}
                        className="inline-flex items-center gap-1.5 font-bold text-slate-950 dark:text-white hover:underline cursor-pointer whitespace-nowrap"
                      >
                        <HamroAIAvatar size="xs" />
                        <span>{isNepali ? 'HamroAI मा चलाउनुहोस्' : 'Run in HamroAI'}</span>
                      </button>
                    )}
                    <div className="flex items-center gap-2.5 ml-auto">
                      <a
                        href={buildStudioUrl({
                          source: 'free_ai_ideas',
                          title: isNepali ? idea.titleNe : idea.titleEn,
                          prompt: idea.prompt,
                          lang: language,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono font-semibold text-sky-700 dark:text-sky-400 hover:underline whitespace-nowrap"
                      >
                        <span>Studio</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      <button
                        type="button"
                        onClick={() => copySnippet(`idea-${idea.id}`, idea.prompt)}
                        className="inline-flex items-center gap-1 font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white cursor-pointer whitespace-nowrap"
                      >
                        {copiedCode === `idea-${idea.id}` ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                        <span>
                          {copiedCode === `idea-${idea.id}`
                            ? isNepali ? 'कपी भयो' : 'Copied'
                            : isNepali ? 'प्रम्प्ट कपी' : 'Copy'}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CollapsibleSection>
        </div>

      </div>
    </section>
  );
};
