export type BlownIdeaGoal =
  | 'all'
  | 'business'
  | 'students'
  | 'builders'
  | 'creators'
  | 'everyday';

export interface BlownAiIdea {
  id: string;
  goal: Exclude<BlownIdeaGoal, 'all'>;
  goalLabelEn: string;
  goalLabelNe: string;
  titleEn: string;
  titleNe: string;
  hookEn: string;
  hookNe: string;
  timeSaved: string;
  costLabel: string;
  stackLabel: string;
  stepsEn: string[];
  stepsNe: string[];
  prompt: string;
  launchTarget?:
    | { type: 'daily'; tab: string; labelEn: string; labelNe: string }
    | { type: 'page'; page: 'free' | 'directory' | 'command-center' | 'commerce'; labelEn: string; labelNe: string };
}

export const BLOWN_IDEA_GOALS: Array<{ id: BlownIdeaGoal; labelEn: string; labelNe: string }> = [
  { id: 'all', labelEn: 'All Ideas', labelNe: 'सबै आइडिया' },
  { id: 'business', labelEn: 'Business', labelNe: 'व्यवसाय' },
  { id: 'students', labelEn: 'Students', labelNe: 'विद्यार्थी' },
  { id: 'builders', labelEn: 'Builders & Dev', labelNe: 'डेभलपर' },
  { id: 'creators', labelEn: 'Creators', labelNe: 'कन्टेन्ट' },
  { id: 'everyday', labelEn: 'Everyday Life', labelNe: 'दैनिक जीवन' },
];

export const BLOWN_AI_IDEAS: BlownAiIdea[] = [
  {
    id: 'khata-photo-to-whatsapp',
    goal: 'business',
    goalLabelEn: 'Business',
    goalLabelNe: 'व्यवसाय',
    titleEn: 'Snap Handwritten Khata → Instant IRD CSV & WhatsApp Reminder',
    titleNe: 'हातले लेखेको खाता फोटो → IRD बिल र ह्वाट्सएप रिमाइन्डर',
    hookEn: 'Turn messy paper credit books into verified balances and polite Nepali payment nudges in 10 seconds.',
    hookNe: 'कागजको उधारो खाता १० सेकेन्डमै हिसाब र सभ्य ह्वाट्सएप रिमाइन्डरमा बदल्नुहोस्।',
    timeSaved: 'Saves 6 hrs/wk',
    costLabel: 'Free Built-in',
    stackLabel: 'Vision OCR · WhatsApp',
    stepsEn: [
      'Upload up to 10 photos of your paper Khata or supplier invoices.',
      'AI extracts party names, PAN/VAT numbers, paid totals, and pending Udharo.',
      'Export clean IRD CSV/PDF or tap once to send polite WhatsApp balance alerts.',
    ],
    stepsNe: [
      'कागजको उधारो खाता वा बिलका १० वटासम्म फोटो अपलोड गर्नुहोस्।',
      'एआईले ग्राहक नाम, PAN/VAT, तिरेको रकम र बाँकी उधारो तुरुन्तै निकाल्छ।',
      'CSV/PDF डाउनलोड गर्नुहोस् वा एक क्लिकमा ह्वाट्सएप रिमाइन्डर पठाउनुहोस्।',
    ],
    prompt:
      'Act as a senior Nepali accountant. Convert this messy kirana/wholesale credit entry into a structured table (Party Name, Items, Total NPR, Paid NPR, Balance Due), check 13% VAT math, and draft a polite bilingual Nepali + English WhatsApp payment reminder message.',
    launchTarget: {
      type: 'daily',
      tab: 'khata',
      labelEn: 'Open Khata Scanner',
      labelNe: 'खाता स्क्यानर खोल्नुहोस्',
    },
  },
  {
    id: 'zero-dollar-saas-stack',
    goal: 'builders',
    goalLabelEn: 'Builders & Dev',
    goalLabelNe: 'डेभलपर',
    titleEn: 'Build Production AI Bots on a $0/Month Stack (No Dollar Card)',
    titleNe: 'डलर कार्ड बिना $०/महिना एआई एजेन्ट र SaaS बनाउनुहोस्',
    hookEn: 'Combine Gemini Flash free tier, Groq 500 tok/s LPU, and Hugging Face Spaces to launch apps at zero API cost.',
    hookNe: 'Gemini Flash, Groq LPU र Hugging Face जोडेर शून्य डलर खर्चमा एआई सेवा सुरु गर्नुहोस्।',
    timeSaved: 'Saves $60–$200/mo',
    costLabel: '$0 Forever Stack',
    stackLabel: 'Gemini · Groq · Ollama',
    stepsEn: [
      'Use Gemini Flash (1,500 req/day free) for Nepali/English vision OCR & JSON.',
      'Route ultra-fast WhatsApp chat replies through Groq Llama-3.3-70B free tier.',
      'Deploy n8n webhooks on Hugging Face Docker Spaces or run Ollama offline.',
    ],
    stepsNe: [
      'नेपाली OCR र JSON डेटाको लागि Gemini Flash (दैनिक १,५०० निःशुल्क कल) चलाउनुहोस्।',
      'छिटो च्याटबटको लागि Groq को Llama-3.3 निःशुल्क एपीआई प्रयोग गर्नुहोस्।',
      'Hugging Face Space वा स्थानीय ल्यापटपमा Ollama मार्फत नि:शुल्क होस्ट गर्नुहोस्।',
    ],
    prompt:
      'Design a $0/month production architecture for a Nepali SaaS app that needs Devanagari OCR, instant chat replies, and WhatsApp notifications without requiring a Nepal $500 dollar card. List exact free limits and routing logic.',
    launchTarget: {
      type: 'page',
      page: 'free',
      labelEn: 'Open $0 AI Stack',
      labelNe: '$० एआई गाइड हेर्नुहोस्',
    },
  },
  {
    id: 'exam-reverse-engineer',
    goal: 'students',
    goalLabelEn: 'Students',
    goalLabelNe: 'विद्यार्थी',
    titleEn: 'Reverse-Engineer 5 Years of Board / IOE / Loksewa Papers in 60s',
    titleNe: '५ वर्षको पुरानो प्रश्नपत्र एआईबाट विश्लेषण गरी स्मार्ट तयारी',
    hookEn: 'Stop memorizing blindly — feed past questions to rank high-probability topics and generate bilingual mock drills.',
    hookNe: 'अनुमानको भरमा नपढ्नुहोस् — पुराना प्रश्नबाट सबैभन्दा धेरै सोधिने टपिक र अभ्यास सेट बनाउनुहोस्।',
    timeSaved: '2x Faster Prep',
    costLabel: 'Copy Prompt',
    stackLabel: 'Study Copilot',
    stepsEn: [
      'Paste topics or 3–5 past exam papers (SEE, +2, IOE, Loksewa, or IELTS).',
      'Ask AI to cluster recurring marks weightage and highlight blind-spot traps.',
      'Generate 15-minute active recall flashcards explained in simple Nepali + English.',
    ],
    stepsNe: [
      'SEE, +2, IOE, लोकसेवा वा कलेजका ३–५ वर्षका प्रश्न वा पाठ्यक्रम पेस्ट गर्नुहोस्।',
      'एआईलाई धेरै अंक आउने मुख्य च्याप्टर र दोहोरिएका प्रश्न क्रमबद्ध गर्न भन्नुहोस्।',
      'नेपाली र अंग्रेजीमा सरल १५-मिनेट रिभिजन कार्ड र नमुना परीक्षा तयार पार्नुहोस्।',
    ],
    prompt:
      'You are an exam strategist for Nepali students (SEE / +2 / IOE / Loksewa). Ask me for my exam subject and syllabus topics, then rank topics by frequency, give 5 high-probability exam questions with model answers, and create a 7-day 90-minute daily active recall plan.',
  },
  {
    id: 'tamasuk-contract-trap',
    goal: 'everyday',
    goalLabelEn: 'Everyday Life',
    goalLabelNe: 'दैनिक जीवन',
    titleEn: 'Detect Hidden Traps in Rental, Job & Tamasuk Agreements Before Signing',
    titleNe: 'घरभाडा, जागिर वा तमसुक हस्ताक्षर गर्नुअघि लुकेको जोखिम पत्ता लगाउनुहोस्',
    hookEn: 'Automatically catch >10% illegal interest rates, unfair 3-day eviction clauses, and draft a safe Muluki Civil Code rider.',
    hookNe: '१०% भन्दा बढी ब्याज वा ३ दिने घर खाली शर्त तुरुन्तै चिन्नुहोस् र सुरक्षित विकल्प पाउनुहोस्।',
    timeSaved: 'Prevents Legal Loss',
    costLabel: 'Free Built-in',
    stackLabel: 'Muluki Civil Code AI',
    stepsEn: [
      'Paste or upload any Nepali/English rent, employment, or loan agreement.',
      'AI scores risk across notice period, interest cap, non-compete, and deposit return.',
      'Copy or print a balanced 1-click legal addendum protecting both parties.',
    ],
    stepsNe: [
      'घरभाडा, जागिर वा ऋण तमसुकको पाठ कपी वा अपलोड गर्नुहोस्।',
      'एआईले ब्याजदर सीमा, सूचना अवधि र धरौटी फिर्ता जस्ता जोखिम जाँच गर्छ।',
      'नेपालको देवानी र श्रम ऐन अनुरूप सुरक्षित संशोधन बुँदा तुरुन्तै डाउनलोड गर्नुहोस्।',
    ],
    prompt:
      'Audit this Nepali rental or employment agreement against Nepal Muluki Civil Code 2074 and Labor Act 2074 rules (10% max simple interest, 35-day notice, fair deposit return). Flag the top 3 risky clauses and write safe replacement clauses in Nepali and English.',
    launchTarget: {
      type: 'daily',
      tab: 'contract',
      labelEn: 'Audit a Contract',
      labelNe: 'सम्झौता जाँच गर्नुहोस्',
    },
  },
  {
    id: 'whatsapp-voice-order-crm',
    goal: 'business',
    goalLabelEn: 'Business',
    goalLabelNe: 'व्यवसाय',
    titleEn: 'Convert Messy Nepali Voice Notes → Structured Dispatch & QR Invoice',
    titleNe: 'नेपाली भ्वाइस नोटबाट स्वचालित अर्डर बिल र डेलिभरी लिस्ट',
    hookEn: 'Turn mixed Roman/Nepali voice orders ("2kg chiya Patan pathaideu") into SKU totals, delivery tole, and FonePay links.',
    hookNe: 'ग्राहकको बोली सन्देशलाई सिधै सामान सूची, ठेगाना र भुक्तानी बिलमा रूपान्तरण गर्नुहोस्।',
    timeSaved: 'Saves 2 hrs/day',
    costLabel: 'Workflow Blueprint',
    stackLabel: 'Whisper · LLM · QR',
    stepsEn: [
      'Transcribe incoming Nepali/English WhatsApp audio via free Whisper endpoint.',
      'Extract item name, quantity, Patan/Kathmandu tole, and phone number as JSON.',
      'Reply automatically with total NPR, delivery slot, and merchant QR code.',
    ],
    stepsNe: [
      'ग्राहकले पठाएको नेपाली भ्वाइस नोट नि:शुल्क Whisper मोडलबाट टेक्स्ट बनाउनुहोस्।',
      'सामानको नाम, परिमाण, टोल र फोन नम्बर स्वचालित रूपमा अलग गर्नुहोस्।',
      'ग्राहकलाई जम्मा रकम र इसेवा/फोनपे भुक्तानी विवरण पठाउनुहोस्।',
    ],
    prompt:
      'Parse this mixed Nepali-English customer order message ("dai 2 packet ilam chiya ra 1kg honey baneshwor chowk ma pathaidinu, esewa garchu") into JSON (items, delivery_area, payment_method) and write a warm, concise merchant confirmation reply in Romanized Nepali & English.',
    launchTarget: {
      type: 'page',
      page: 'commerce',
      labelEn: 'Open Commerce Hub',
      labelNe: 'कमर्स हब खोल्नुहोस्',
    },
  },
  {
    id: 'parents-rx-nepali-audio',
    goal: 'everyday',
    goalLabelEn: 'Everyday Life',
    goalLabelNe: 'दैनिक जीवन',
    titleEn: 'Translate Doctor Prescriptions & Lab Reports Into Parents’ Nepali Audio',
    titleNe: 'डाक्टरको रिपोर्ट र औषधि पुर्जीलाई आमाबुबाको लागि सरल नेपाली आवाज बनाउनुहोस्',
    hookEn: 'Convert cryptic lab numbers and "BD / HS" pill shorthand into calm morning-afternoon-night charts with spoken Nepali audio.',
    hookNe: 'अस्पतालको जटिल रिपोर्ट र औषधिको समयलाई आमाबुबाले बुझ्ने नेपाली चार्ट र अडियोमा बदल्नुहोस्।',
    timeSaved: 'Zero Confusion',
    costLabel: 'Free Built-in',
    stackLabel: 'Health Translator · TTS',
    stepsEn: [
      'Paste or scan lab biomarkers (HbA1c, CBC, Thyroid) or prescription abbreviations.',
      'Generate a large-print Morning / Afternoon / Night pill schedule.',
      'Play natural Nepali spoken audio and copy questions for the next doctor visit.',
    ],
    stepsNe: [
      'रगत जाँच रिपोर्ट वा औषधि पुर्जीका विवरण राख्नुहोस्।',
      'बिहान, दिउँसो र राति खाने औषधिको ठूलो अक्षरको तालिका बनाउनुहोस्।',
      'आमाबुबालाई नेपाली आवाजमा सुनाउनुहोस् र डाक्टरलाई सोध्ने प्रश्न तयार पार्नुहोस्।',
    ],
    prompt:
      'Explain these lab test results and medicine directions (Metformin 500mg BD after meal, Atorvastatin 10mg HS) in warm, respectful, easy-to-understand Nepali for elderly parents, organized by Morning / Night timing plus 3 smart questions to ask the doctor.',
    launchTarget: {
      type: 'daily',
      tab: 'health',
      labelEn: 'Open Rx Guide',
      labelNe: 'औषधि गाइड खोल्नुहोस्',
    },
  },
  {
    id: 'remote-export-95ka',
    goal: 'builders',
    goalLabelEn: 'Builders & Dev',
    goalLabelNe: 'डेभलपर',
    titleEn: 'Automate Nepal IT Export Invoicing, NRB FX Audits & 5% TDS Slips',
    titleNe: 'विदेशी क्लाइन्टको डलर इन्भ्वाइस, राष्ट्र बैंक दर र ५% कर गणना',
    hookEn: 'Calculate exact NPR net take-home after bank spread, Section 95Ka 5% final TDS, and print bank declaration letters.',
    hookNe: 'विदेशबाट आउने डलरमा ५% अन्तिम टीडीएस र बैंक स्वघोषणा पत्र एकै क्लिकमा बनाउनुहोस्।',
    timeSaved: 'Tax Compliance',
    costLabel: 'Free Built-in',
    stackLabel: 'NRB Live · IRD 81/82',
    stepsEn: [
      'Enter foreign invoice amount in USD, EUR, or AUD using live NRB buying rates.',
      'Compare 5% Section 95Ka remote export tax vs domestic salary TDS slabs.',
      'Download clean PDF declaration summary ready for your Nepali commercial bank.',
    ],
    stepsNe: [
      'USD, EUR वा AUD मा विदेशी बिल रकम र प्रत्यक्ष राष्ट्र बैंक दर राख्नुहोस्।',
      'दफा ९५क अन्तर्गत ५% अन्तिम कर र बैंक शुल्कपछिको खुद आम्दानी हेर्नुहोस्।',
      'नेपाली वाणिज्य बैंकमा बुझाउने विवरण PDF डाउनलोड गर्नुहोस्।',
    ],
    prompt:
      'I am a software developer in Kathmandu invoicing a US client $3,200/month for AI development. Explain step-by-step how Section 95Ka 5% final TDS works on inward USD remittance in Nepal, what bank documents I need, and how to invoice cleanly.',
    launchTarget: {
      type: 'daily',
      tab: 'fx',
      labelEn: 'Open 95Ka & FX Tool',
      labelNe: '९५क कर र FX खोल्नुहोस्',
    },
  },
  {
    id: 'lokal-viral-ad-lab',
    goal: 'creators',
    goalLabelEn: 'Creators',
    goalLabelNe: 'कन्टेन्ट',
    titleEn: '1 Product Photo → 3 High-Converting Nepali TikTok/Reels Ad Hooks',
    titleNe: 'एउटै प्रोडक्टबाट ३ आकर्षक नेपाली टिकटक र फेसबुक विज्ञापन स्क्रिप्ट',
    hookEn: 'Stop copying robotic English ad templates — craft natural Kathmandu & Pokhara short-video scripts with NPR pricing.',
    hookNe: 'अंग्रेजी नक्कल होइन, नेपाली ग्राहकले तुरुन्तै पत्याउने र किन्ने छोटो भिडियो हुक तयार पार्नुहोस्।',
    timeSaved: '3x Ad Output',
    costLabel: 'Copy Prompt',
    stackLabel: 'Creator Growth AI',
    stepsEn: [
      'Share your product name, NPR price, and who buys it in Nepal.',
      'Generate 3 distinct 3-second opening hooks (Pain, Proof, Festive Urgency).',
      'Export caption, WhatsApp/FonePay CTA, and hashtags tailored for Nepal reach.',
    ],
    stepsNe: [
      'तपाईंको सामानको नाम, नेपाली मूल्य र लक्षित ग्राहक लेख्नुहोस्।',
      'सुरुवाती ३ सेकेन्डमै ध्यान तान्ने ३ प्रकारका स्क्रिप्ट पाउनुहोस्।',
      'ह्वाट्सएप अर्डर लिंक सहितको फेसबुक/टिकटक क्याप्सन कपी गर्नुहोस्।',
    ],
    prompt:
      'Write 3 high-converting 25-second TikTok/Reels video scripts in natural Nepali + Romanized Nepali for a Kathmandu brand selling an NPR 1,999 smart desk lamp. Include a 3-second opening hook, relatable Nepal power-cut/study benefit, and direct WhatsApp CTA.',
  },
  {
    id: 'roman-voice-ward-nibedan',
    goal: 'everyday',
    goalLabelEn: 'Everyday Life',
    goalLabelNe: 'दैनिक जीवन',
    titleEn: 'Speak Roman Nepali → Official Devanagari Ward Letter & Preeti PDF',
    titleNe: 'बोली वा रोमन नेपालीबाट आधिकारिक वडा निवेदन र प्रीति PDF',
    hookEn: 'Dictate or type "malai bida chahiyo" and get properly formatted Devanagari official letters ready to print on A4.',
    hookNe: 'रोमन नेपालीमा टाइप वा बोलेर तुरुन्तै शुद्ध देवनागरी निवेदन र A4 प्रिन्ट तयार पार्नुहोस्।',
    timeSaved: '15 Mins → 30s',
    costLabel: 'Free Built-in',
    stackLabel: 'Roman → Preeti · PDF',
    stepsEn: [
      'Pick from 12+ Ward, Bank, School, or Office Nibedan formats.',
      'Type in Roman Nepali or speak directly using your microphone.',
      'Copy Unicode or Preeti font text, or export clean A4 PDF / Word.',
    ],
    stepsNe: [
      'वडा, बैंक, विद्यालय वा कार्यालयका १२+ ढाँचामध्ये एक छान्नुहोस्।',
      'रोमन नेपालीमा टाइप गर्नुहोस् वा माइकबाट सिधै बोल्नुहोस्।',
      'युनिकोड, प्रीति फन्ट वा A4 PDF तुरुन्तै डाउनलोड गर्नुहोस्।',
    ],
    prompt:
      'Draft a polite, properly formatted Nepali Ward Recommendation letter (वडा सिफारिस निवेदन) for business address verification in Kathmandu Metropolitan City Ward 4, with placeholders for name, citizenship number, and date in B.S.',
    launchTarget: {
      type: 'daily',
      tab: 'letter',
      labelEn: 'Open Letter Studio',
      labelNe: 'निवेदन स्टुडियो खोल्नुहोस्',
    },
  },
];
