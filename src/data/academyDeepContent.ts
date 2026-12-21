import { AcademyQuizQuestion } from './aiAcademyCurriculum';

export interface AcademyDeepTopic {
  titleEn: string;
  titleNe: string;
  architectureEn: string;
  architectureNe: string;
  nepalPlaybookEn: string;
  nepalPlaybookNe: string;
  promptTemplateEn: string;
  promptTemplateNe: string;
}

export interface AcademyContestChallenge {
  titleEn: string;
  titleNe: string;
  briefEn: string;
  briefNe: string;
  criteriaEn: string[];
  criteriaNe: string[];
  starterTemplateEn: string;
  starterTemplateNe: string;
  referenceSolutionEn: string;
  referenceSolutionNe: string;
  xpReward: number;
}

export interface ChapterDeepEnrichment {
  slideScriptsNe: string[];
  slideScriptsEn: string[];
  deepDives: AcademyDeepTopic[];
  extraScenarios: AcademyQuizQuestion[];
  contestChallenge: AcademyContestChallenge;
}

export const ACADEMY_DEEP_CONTENT: Record<string, ChapterDeepEnrichment> = {
  'ch-01-what-is-ai-history': {
    slideScriptsNe: [
      'अध्याय एकमा स्वागत छ। यस पाठमा हामी कृत्रिम बुद्धिमत्ता अर्थात् ए-आइ कसरी १९५० को साधारण नियमबाट आजको ट्रान्सफर्मर प्रविधिमा आइपुग्यो भन्ने बुझ्छौं। ए-आइ सँग मानवीय भावना हुँदैन; यसले करोडौं पुस्तक र संवादबाट सिकेको भाषिक ढाँचाअनुसार सबैभन्दा मिल्दोजुल्दो उत्तर अनुमान गर्छ।',
      'अब कार्यप्रवाह हेरौं। सुरुमा कम्प्युटर केवल मानिसले लेखेका नियममा चल्थ्यो। सन् २०१७ मा आएको ट्रान्सफर्मर प्रविधिले पूरा अनुच्छेद एकैपटक बुझ्ने क्षमता दियो। आज ए-आइ ले लेख, फोटो र नेपाली कागजात समेत विश्लेषण गर्न सक्छ।',
      'गहिरो अध्ययन खण्डमा हामी परम्परागत सफ्टवेयर र आधुनिक एल-एल-एम बीचको भिन्नता बुझ्छौं। कर र बैंकको ठोस हिसाब सधैं क्याल्कुलेटर वा कोडले गर्नुपर्छ भने लेखन, अनुवाद र योजनामा ए-आइ प्रयोग गर्नुपर्छ।',
      'मिनी-ल्याबमा समयरेखा बटनहरू क्लिक गरी सन् १९५० देखि २०२६ सम्मका प्रविधि परिवर्तन आफैं परीक्षण गर्नुहोस्।',
      'व्यावहारिक प्रतिस्पर्धा चुनौतीमा नेपालको कुनै दैनिक कामका लागि सफ्टवेयर र ए-आइ को सही सन्तुलन सहितको समाधान डिजाइन गर्नुहोस्।',
      'अन्तिम अभ्यासमा चारवटा परिस्थितिजन्य प्रश्न हल गर्नुहोस् र आफ्नो पहिलो प्रोजेक्ट लक्ष्य सुरक्षित गर्नुहोस्।'
    ],
    slideScriptsEn: [
      'Welcome to Module 1. In this lesson we trace how artificial intelligence evolved from rigid 1950s rules to modern Transformers. AI does not feel emotions; instead it predicts the most helpful continuation from billions of learned language patterns.',
      'Let us walk through the four-stage evolution flow, showing how the 2017 Attention mechanism unlocked document-wide reasoning and multimodal Nepali OCR.',
      'In this deep mastery breakdown, learn why deterministic arithmetic belongs to calculators and code, while reasoning, drafting, and translation belong to large language models.',
      'Use the interactive timeline lab to inspect the real capabilities and limits of each historical era.',
      'Now apply your understanding in the practical challenge by dividing a real Nepal workflow between fixed logic and generative AI.',
      'Finish strong with scenario assessments and record your first milestone problem statement.'
    ],
    deepDives: [
      {
        titleEn: 'Deterministic Logic vs. Probabilistic Prediction',
        titleNe: 'निश्चित गणितीय तर्क बनाम सम्भावित अनुमान',
        architectureEn: 'Traditional programs execute fixed decision trees with identical output every run. Neural language models compute softmax probability distributions over vocabulary tokens using weights shaped during pre-training.',
        architectureNe: 'परम्परागत प्रोग्रामले हरेक पटक एउटै निश्चित नतिजा दिन्छ। आधुनिक भाषा मोडलले पूर्व-प्रशिक्षणबाट सिकेको सम्भाव्यताका आधारमा सबैभन्दा उपयुक्त शब्द छान्दै उत्तर तयार पार्छ।',
        nepalPlaybookEn: 'For a Kathmandu cooperative or retail shop: keep VAT (13%), IRD salary tax brackets, and NRB exchange rates inside verified formulas, then pass the numbers to an LLM to write a polite Nepali customer summary.',
        nepalPlaybookNe: 'नेपालको सहकारी वा पसलमा १३% भ्याट र तलब कर सधैं निश्चित सूत्रले गणना गर्नुहोस्, र त्यही सही अंकलाई ए-आइ बाट ग्राहकका लागि सरल नेपाली सारांशमा बदल्नुहोस्।',
        promptTemplateEn: 'Role: Nepal Retail Analyst. Use ONLY the verified numbers below (Subtotal NPR 12,400, VAT 13% = NPR 1,612, Total NPR 14,012). Write a warm 3-sentence Nepali SMS receipt notice without altering any digit.',
        promptTemplateNe: 'भूमिका: नेपाली पसल सहायक। तल दिइएका प्रमाणित अंक मात्र प्रयोग गरी ग्राहकलाई ३ वाक्यको सभ्य नेपाली बिल सन्देश लेख्नुहोस् (जम्मा: रू १४,०१२, भ्याट सहित)। कुनै अंक नबदल्नुहोस्।'
      },
      {
        titleEn: 'Pre-Training, Post-Training (RLHF) & Grounding',
        titleNe: 'प्री-ट्रेनिङ, परिष्करण र तथ्य आधारित उत्तर (Grounding)',
        architectureEn: 'Models first absorb internet-scale text (Pre-Training), then learn helpful tone and safety boundaries from human reviewers (RLHF / SFT), and finally attach live documents or web search at query time (RAG).',
        architectureNe: 'ए-आइ पहिले विशाल पाठबाट भाषा सिक्छ, त्यसपछि मानव प्रशिक्षकबाट सभ्य संवाद र सुरक्षा नियम सिक्छ, र प्रयोगको समयमा वास्तविक फाइल जोडेर सटीक उत्तर दिन्छ।',
        nepalPlaybookEn: 'If you ask a raw model about today’s Kalimati tomato rate or a brand-new 2083 tax circular, it may guess unless you paste the circular or connect live official feeds.',
        nepalPlaybookNe: 'ताजा कालिमाटी तरकारी भाउ वा नयाँ कर परिपत्र सोध्दा सधैं वास्तविक कागजात वा ताजा डेटा सँगै दिनुहोस्, नत्र मोडलले पुरानो अनुमान गर्न सक्छ।'
      ,
        promptTemplateEn: 'Task: Answer ONLY using the attached circular text. If the circular does not specify the deadline date, reply clearly: "Not stated in document."',
        promptTemplateNe: 'कार्य: संलग्न परिपत्रको पाठका आधारमा मात्र उत्तर दिनुहोस्। यदि म्याद मिति उल्लेख छैन भने स्पष्ट "कागजातमा उल्लेख छैन" लेख्नुहोस्।'
      },
      {
        titleEn: 'Multimodal Native AI for Nepali Households',
        titleNe: 'नेपाली परिवारका लागि फोटो, आवाज र पाठ एउटै ए-आइ',
        architectureEn: 'Modern models encode images, audio waveforms, and text inside a unified transformer space—enabling direct handwritten Devanagari recognition without legacy OCR failure.',
        architectureNe: 'आधुनिक मोडलले फोटो, आवाज र अक्षर एउटै प्रणालीमा बुझ्छन्। त्यसैले हस्तलिखित नेपाली कागजात वा औषधि पुर्जा सिधै फोटोबाट पढ्न सम्भव भएको छ।',
        nepalPlaybookEn: 'Help parents understand lab prescriptions, verify electricity meter bills, or summarize school notices in spoken Nepali without typing a single Romanized word.',
        nepalPlaybookNe: 'अभिभावक वा ज्येष्ठ नागरिकलाई अस्पताल रिपोर्ट, बिजुली बिल र विद्यालय सूचना टाइप नगरी फोटो वा आवाजबाटै सरल नेपालीमा बुझ्न सहयोग गर्नुहोस्।',
        promptTemplateEn: 'Look at this photo of a medicine strip or lab report. Explain dosage timing and warning signs in clear everyday Nepali suitable for a 65-year-old parent. Remind them to confirm with a doctor.',
        promptTemplateNe: 'यो औषधि वा रिपोर्टको फोटो हेरेर ६५ वर्षीय अभिभावकले बुझ्ने सरल नेपालीमा प्रयोग विधि र सावधानी बताउनुहोस्। अन्त्यमा चिकित्सकको सल्लाह लिन सम्झाउनुहोस्।'
      }
    ],
    extraScenarios: [
      {
        id: 'ch1_deep_q3',
        questionEn: 'A hardware store owner in Butwal wants an assistant that calculates 13% VAT on steel rods and emails a polite Nepali bill summary. What is the cleanest architecture?',
        questionNe: 'बुटवलका एक हार्डवेयर व्यवसायी १३% भ्याट सहित बिल हिसाब गरी ग्राहकलाई नेपालीमा इमेल पठाउन चाहन्छन्। सबैभन्दा सुरक्षित तरिका कुन हो?',
        optionsEn: [
          'Ask the LLM to mentally multiply all invoices and never double check.',
          'Compute exact VAT totals in deterministic code/spreadsheet, then let the LLM format the polite Nepali summary.',
          'Use a 1950s rule-based script for natural Nepali poetry.',
          'Guess the tax rate using image generation.'
        ],
        optionsNe: [
          'ए-आइ लाई नै सबै गुणन र भ्याट मनगढन्ते हिसाब गर्न लगाउने।',
          'सटिक भ्याट र जम्मा रकम कोड वा स्प्रेडसिटले निकाल्ने, र ए-आइ लाई सभ्य नेपाली इमेल लेख्न लगाउने।',
          '१९५० को नियम प्रणालीबाट प्राकृतिक नेपाली कविता लेखाउने।',
          'इमेज जेनेरेटरबाट कर दर अनुमान गर्ने।'
        ],
        correctIndex: 1,
        explanationEn: 'Separating deterministic arithmetic from natural language generation prevents calculation hallucinations.',
        explanationNe: 'गणितीय हिसाब निश्चित सूत्रमा र भाषा लेखन ए-आइ मा राख्दा गल्ती शून्य हुन्छ।'
      },
      {
        id: 'ch1_deep_q4',
        questionEn: 'Why did the 2017 Transformer paper dramatically improve Nepali translation compared to 2010 statistical tools?',
        questionNe: 'सन् २०१० का पुराना सफ्टवेयरको तुलनामा २०१७ को ट्रान्सफर्मर प्रविधिले नेपाली अनुवाद किन यति राम्रो बनायो?',
        optionsEn: [
          'It translates one word strictly in dictionary order ignoring context.',
          'Self-attention links distant nouns, verbs, and honorific pronouns across whole paragraphs at once.',
          'It removed all Devanagari characters.',
          'It required manual if-else statements for every village in Nepal.'
        ],
        optionsNe: [
          'यसले शब्दकोश हेरेर एक-एक शब्द क्रमशः अनुवाद गर्छ।',
          'सेल्फ-अटेन्सनले पूरा अनुच्छेदका कर्ता, क्रिया र आदरार्थी सम्बन्ध एकैचोटि बुझ्छ।',
          'यसले देवनागरी अक्षर हटाइदियो।',
          'यसमा प्रत्येक शब्दका लागि हातैले नियम लेख्नुपर्थ्यो।'
        ],
        correctIndex: 1,
        explanationEn: 'Because Nepali uses Subject-Object-Verb order and nuanced honorifics (तपाईं/तिमी), whole-paragraph attention is essential.',
        explanationNe: 'नेपाली वाक्य संरचना र आदरार्थी शब्दहरू पूरा सन्दर्भ हेरेर मात्र सही अनुवाद गर्न सकिन्छ।'
      }
    ],
    contestChallenge: {
      titleEn: 'Design a Hybrid AI + Fixed Logic System for Nepal',
      titleNe: 'प्रयोगात्मक चुनौती: नेपालको व्यवसायका लागि हाइब्रिड ए-आइ खाका',
      briefEn: 'Pick one Nepali workplace (clinic, pharmacy, kirana store, trekking agency, or school). Specify: (1) Which 2 exact tasks must stay strictly deterministic (non-AI formulas), and (2) Which 2 tasks the LLM should handle using clear Nepali/English context.',
      briefNe: 'नेपालको कुनै एक कार्यस्थल (क्लिनिक, किराना पसल, ट्रेकिङ एजेन्सी वा विद्यालय) छान्नुहोस्। त्यहाँ कुन २ काम निश्चित सूत्र/सफ्टवेयरले गर्नुपर्छ र कुन २ काममा ए-आइ प्रयोग गर्नुपर्छ स्पष्ट खाका लेख्नुहोस्।',
      criteriaEn: [
        'Names a concrete Nepali workplace and real user workflow',
        'Separates deterministic math/records from generative LLM tasks',
        'Includes human verification for high-stakes output'
      ],
      criteriaNe: [
        'स्पष्ट नेपाली कार्यस्थल र वास्तविक कामको उदाहरण',
        'निश्चित गणित/डेटा र ए-आइ भाषा कार्यको स्पष्ट विभाजन',
        'संवेदनशील नतिजामा मानवीय जाँच (Human Verification) समावेश'
      ],
      starterTemplateEn: 'Workplace: [e.g. Pokhara Dental Clinic]\nDeterministic (Non-AI Code): 1) Appointment slot double-booking check, 2) Billing & 13% VAT total.\nAI / LLM Tasks: 1) Explaining post-care instructions in simple Nepali voice/text, 2) Summarizing weekly patient feedback themes.\nHuman Guardrail: Dentist reviews any clinical note before sharing.',
      starterTemplateNe: 'कार्यस्थल: [जस्तै पोखरा दन्त क्लिनिक]\nनिश्चित सूत्र (Non-AI): १) बिरामीको समय र टोकन दर्ता, २) बिल र कर गणना।\nए-आइ को काम: १) दाँत उपचारपछिको हेरचाह सरल नेपालीमा बुझाउने, २) साप्ताहिक सुझावको सारांश निकाल्ने।\nमानवीय सुरक्षा: चिकित्सकले जाँच नगरी कुनै सल्लाह नपठाउने।',
      referenceSolutionEn: 'Workplace: Kathmandu Trekking Operator. Deterministic: Permit fee calculation (TIMS/ACAP) and trek day-by-day altitude itinerary math. AI/LLM: Multilingual customized packing checklists in Japanese/French/Nepali and personalized weather briefing summaries verified by lead guide.',
      referenceSolutionNe: 'कार्यस्थल: काठमाडौं ट्रेकिङ एजेन्सी। निश्चित सूत्र: परमिट शुल्क (TIMS/ACAP) र खर्च हिसाब। ए-आइ: पर्यटकको भाषामा तयारी सूची र मौसम सारांश तयार पार्ने, र गाइडले अन्तिम स्वीकृति दिने।',
      xpReward: 150
    }
  },

  'ch-02-llm-tokens-context': {
    slideScriptsNe: [
      'अध्याय दुईमा स्वागत छ। यहाँ हामी ए-आइ ले अक्षर नभई टोकन कसरी गन्छ र देवनागरी लिपिमा किन अंग्रेजीभन्दा बढी टोकन खर्च हुन्छ भन्ने गहिरो विज्ञान बुझ्छौं।',
      'कार्यप्रवाह स्लाइडमा शब्द टुक्रिने टोकनाइजरदेखि कन्टेक्स्ट विन्डोको मेमोरी टेबलसम्मका चार चरण क्रमशः हेर्नुहोस्।',
      'विस्तृत विश्लेषणमा हामी अंग्रेजी र नेपाली टोकन अनुपात, सन्दर्भ विन्डो भरिने समस्या अर्थात् लस्ट-इन-द-मिडल र ७-बी बनाम ७०-बी प्यारामिटरको वास्तविक प्रभाव सिक्छौं।',
      'टोकन स्प्लिटर मिनी-ल्याबमा आफ्नै नेपाली र अंग्रेजी वाक्य टाइप गरी वास्तविक टोकन संख्या र लागत फरक जाँच्नुहोस्।',
      'प्रतियोगिता चुनौतीमा एउटा लामो देवनागरी अनुरोधलाई अर्थ नगुमाई ५० प्रतिशत कम टोकन लाग्ने गरी संक्षिप्त बनाउनुहोस्।',
      'अन्त्यमा चार अभ्यास प्रश्न र टोकन तुलना प्रोजेक्ट नोट पूरा गर्नुहोस्।'
    ],
    slideScriptsEn: [
      'Welcome to Module 2. Learn how BPE tokenizers break text into numeric chunks and why Devanagari Unicode consumes more tokens per word than Latin script.',
      'Step through all four internal pipeline stages: tokenization, vector embeddings, context-window attention, and streaming output.',
      'Deep mastery covers the Lost-in-the-Middle memory effect, optimal chat hygiene, and real hardware differences between 7B edge models and cloud frontier weights.',
      'Open the live Token Splitter lab and compare Nepali vs English character efficiency in real time.',
      'In the practical contest, compress a verbose prompt by 50 percent while preserving every instruction constraint.',
      'Complete the scenario checks and record your baseline token budget.'
    ],
    deepDives: [
      {
        titleEn: 'Byte-Pair Encoding (BPE) & Devanagari Byte Overhead',
        titleNe: 'बाइट-पेयर इन्कोडिङ (BPE) र देवनागरी टोकन भार',
        architectureEn: 'Each Devanagari UTF-8 character uses 3 bytes, and rarer conjunct ligatures split into 2–4 byte-level tokens. Consequently, a 100-word Nepali paragraph often takes 280–360 tokens versus ~135 tokens in English.',
        architectureNe: 'देवनागरी युनिकोड अक्षरले बढी बाइट लिने र संयुक्त अक्षरहरू साना टुक्रामा विभाजन हुने भएकाले १०० शब्दको नेपाली पाठमा करिब ३०० टोकन लाग्न सक्छ, जबकि अंग्रेजीमा १३५ टोकन मात्र लाग्छ।',
        nepalPlaybookEn: 'Keep system instructions concise in English or structured JSON keys, while keeping only the user-facing response text in warm Nepali. This cuts API costs by up to 45% without hurting Nepali output fluency.',
        nepalPlaybookNe: 'सिस्टम निर्देशन र JSON को की (Keys) अंग्रेजी वा छरितो शब्दमा राखी अन्तिम उत्तर मात्र मिठो नेपालीमा माग्नुभयो भने ए-पि-आइ खर्च ४५% सम्म घट्छ।',
        promptTemplateEn: 'System (English, compact): Extract {name, amount_npr, due_date} as JSON + summary_ne (2 short Nepali sentences).',
        promptTemplateNe: 'सिस्टम निर्देशन: तालिकाको डेटा JSON मा निकाल र ग्राहकका लागि केवल २ छोटो नेपाली वाक्यमा सारांश देऊ।'
      },
      {
        titleEn: 'Lost-in-the-Middle & Context Rot Hygiene',
        titleNe: 'कन्टेक्स्ट विन्डोको बीचमा सूचना हराउने समस्या',
        architectureEn: 'Even models with 200K–1M context pay highest attention to the very beginning (System Prompt) and very end (Latest Message), while buried middle facts degrade.',
        architectureNe: 'धेरै लामो च्याट वा २०० पानाको फाइलमा ए-आइ ले सुरु र अन्त्यको कुरा राम्ररी सम्झन्छ तर बीचमा लुकेको तथ्य छुटाउन सक्छ।',
        nepalPlaybookEn: 'Place critical formatting rules at the very top AND repeat key constraints right before the closing trigger. Start a fresh thread whenever switching from tax work to marketing work.',
        nepalPlaybookNe: 'मुख्य नियमहरू सधैं प्रम्प्टको सुरुमा र अन्त्यमा राख्नुहोस्। नयाँ विषय सुरु गर्दा पुरानो च्याटमा नमिसाई "New Chat" खोल्नुहोस्।',
        promptTemplateEn: '[RULES AT TOP]: Quote section numbers.\n[DOCUMENT BODY]\n[FINAL REMINDER]: Verify quotes exist verbatim before answering.',
        promptTemplateNe: '[सुरुको नियम]: दफा नम्बर सहित लेख्नू।\n[कागजात पाठ]\n[अन्तिम स्मरण]: कागजातमा नभएको कुरा अनुमान नगर्नू।'
      },
      {
        titleEn: '7B Local Weights vs. 70B+ Cloud Reasoning',
        titleNe: '७-बी लोकल मोडल र ७०-बी क्लाउड मोडलको सही सन्तुलन',
        architectureEn: 'At 4-bit quantization, an 8B parameter model occupies ~5GB RAM/VRAM—fitting on modern M-series MacBooks or RTX laptops—while 70B requires ~42GB memory.',
        architectureNe: '४-बिट कम्प्रेसनमा ८-बी मोडल करिब ५ जि-बि मेमोरीमा चल्छ, जुन सामान्य आधुनिक ल्यापटपमै अटाउँछ; तर ७०-बी मोडलका लागि ठूला सर्भर चाहिन्छन्।',
        nepalPlaybookEn: 'Route sensitive private notes and offline drafts to local Qwen/Llama 8B, and save cloud frontier APIs for multi-page research and Devanagari nuance.',
        nepalPlaybookNe: 'अति गोप्य कार्यालय फाइल अफलाइन मोडलमा चलाउनुहोस् र जटिल अनुसन्धान वा गहिरो नेपाली लेखन क्लाउड मोडलबाट गर्नुहोस्।',
        promptTemplateEn: 'Local 8B Task: Classify 50 feedback rows into [Praise, Bug, Price]. Return CSV only.',
        promptTemplateNe: 'लोकल मोडल कार्य: ५० वटा प्रतिक्रियालाई [प्रशंसा, समस्या, मूल्य] मा वर्गीकरण गरी CSV दिनुहोस्।'
      }
    ],
    extraScenarios: [
      {
        id: 'ch2_deep_q3',
        questionEn: 'You have 40 long PDF pages plus strict formatting rules in one prompt. Where should your critical constraints be placed so the AI does not miss them?',
        questionNe: 'तपाईंसँग ४० पानाको लामो PDF र कडा नियमहरू छन्। ए-आइ ले नियम नबिर्सियोस् भनी ती नियम कहाँ राख्नु उत्तम हुन्छ?',
        optionsEn: [
          'Buried once inside Page 22',
          'At the very top in the System Prompt and briefly echoed at the end',
          'Written in white font color inside an image',
          'Omitted so the AI stays surprised'
        ],
        optionsNe: [
          '२२ औं पानाको बीचमा लुकाएर राख्ने',
          'सिस्टम प्रम्प्टको सुरुमा राखी अन्त्यमा छोटो स्मरण गराउने',
          'सेतो रंगमा फोटोभित्र लेख्ने',
          'नियम नै नलेख्ने'
        ],
        correctIndex: 1,
        explanationEn: 'Primacy and recency bias in transformer attention mean instructions at the start and end hold the strongest weight.',
        explanationNe: 'ट्रान्सफर्मर अटेन्सनले सुरु र अन्त्यका निर्देशनलाई सबैभन्दा उच्च प्राथमिकता दिन्छ।'
      },
      {
        id: 'ch2_deep_q4',
        questionEn: 'Roughly how much RAM/VRAM does an 8B open-weights model need in 4-bit quantization (Ollama)?',
        questionNe: 'ओलामा मार्फत ४-बिटमा ८-बी मोडल अफलाइन चलाउन लगभग कति मेमोरी चाहिन्छ?',
        optionsEn: ['50 MB', '5–6 GB', '120 GB', '2 TB'],
        optionsNe: ['५० एम-बि', '५–६ जि-बि', '१२० जि-बि', '२ टि-बि'],
        correctIndex: 1,
        explanationEn: 'An 8B 4-bit quantized model uses roughly 4.7–5.5 GB plus context KV cache, fitting well inside 8GB–16GB laptops.',
        explanationNe: '८-बी ४-बिट मोडललाई करिब ५ देखि ६ जि-बि मेमोरी चाहिन्छ, जुन १६ जि-बि ल्यापटपमा सहजै चल्छ।'
      }
    ],
    contestChallenge: {
      titleEn: 'Token Diet Compression Challenge',
      titleNe: 'टोकन बचत चुनौती: लागत ५०% घटाउनुहोस्',
      briefEn: 'Rewrite a bloated 60-word conversational Nepali or English request ("Hello my dear AI friend please help me kindly...") into a crisp under-22-word structured prompt that produces higher accuracy and lower cost.',
      briefNe: 'अनावश्यक नमस्कार र लामो भूमिका सहितको ६० शब्दको प्रम्प्टलाई अर्थ र गुणस्तर नघटाई २२ शब्दभित्र छरितो र संरचनागत प्रम्प्टमा बदल्नुहोस्।',
      criteriaEn: [
        'Eliminates filler greetings without losing precision',
        'Specifies target audience or schema cleanly',
        'Drastically lowers token count'
      ],
      criteriaNe: [
        'अनावश्यक भूमिका र आडम्बर शब्द हटाइएको',
        'स्पष्ट आउटपुट ढाँचा र लक्षित दर्शक तोकिएको',
        'टोकन संख्या उल्लेख्य घटेको'
      ],
      starterTemplateEn: 'Bloated Original (62 words): "Namaste respected AI, could you please do me a huge favor today and look over this monthly electricity statement of our Pokhara homestay and tell me nicely in bullet points why the bill seems slightly higher and how to save power..."\n\nCompressed Expert Version (<22 words): ',
      starterTemplateNe: 'पुरानो लामो प्रम्प्ट: "नमस्ते प्यारो AI साथी, के तपाईं आज मलाई सानो मद्दत गरेर हाम्रो पोखराको होमस्टेको यो महिनाको बिजुली बिल हेरी किन बढी आयो र कसरी घटाउने भन्ने बुँदामा भनिदिनुहुन्छ?"\n\nछरितो विशेषज्ञ संस्करण (<२० शब्द): ',
      referenceSolutionEn: 'Role: Energy Auditor. Analyze attached Pokhara homestay bill. Output 3 causes for bill spike + 4 unit-saving actions in simple Nepali bullets.',
      referenceSolutionNe: 'भूमिका: ऊर्जा परीक्षक। संलग्न बिल जाँची बिल बढ्नुका ३ कारण र बिजुली घटाउने ४ उपाय सरल नेपाली बुँदामा दिनुहोस्।',
      xpReward: 150
    }
  },

  'ch-03-model-types-selection': {
    slideScriptsNe: [
      'अध्याय तीनमा स्वागत छ। हरेक काममा एउटै च्याटबट चलाउनु हुँदैन—छिटो र बहु-माध्यम काम, लेखन र कोडिङ, गहिरो तर्क र गोप्य अफलाइन मोडल कसरी छान्ने आज सिकौं।',
      'निर्णय प्रवाह चित्रमा चार प्रमुख वर्ग छन्: दैनिक OCR का लागि जेमिनी फ्ल्यास, कोड र प्रस्तावका लागि क्लड वा डिप्सिक, जटिल कर गणितका लागि रिजनिङ मोडल, र गोप्य फाइलका लागि लोकल मोडल।',
      'गहिरो अध्ययनमा हामी प्रोप्राइटरी र ओपन-वेट्स मोडलको लागत, गोपनीयता र बहु-मोडल सिर्जनात्मक शक्ति तुलना गर्छौं।',
      'मोडल म्याचर ल्याबमा तपाईंको काम छानी कुन मोडल र निःशुल्क विकल्प उपयुक्त छ जाँच गर्नुहोस्।',
      'चुनौती खण्डमा एक रियल इस्टेट वा शिक्षा परामर्श कार्यालयका लागि ३-तहको मोडल राउटिङ योजना तयार पार्नुहोस्।',
      'अन्त्यमा परिस्थितिजन्य प्रश्न हल गरी प्रोजेक्ट मोडल लक गर्नुहोस्।'
    ],
    slideScriptsEn: [
      'Welcome to Module 3. Not every AI excels at the same work—learn to match fast multimodal, coding craft, silent reasoning, and open-weights local models.',
      'Walk through the 4-branch model selection tree from instant vision scanning to air-gapped private inference.',
      'Deep mastery compares proprietary convenience against open-weight sovereignty and examines how voice plus camera interfaces unlock AI for everyone.',
      'Use the Model Matcher lab to test real project constraints.',
      'Design a 3-model routing architecture for a real Nepali business in the challenge tab.',
      'Complete the module quiz and record your primary and fallback model stack.'
    ],
    deepDives: [
      {
        titleEn: 'Reasoning Models vs. Instant Chat Models',
        titleNe: 'गहिरो सोच्ने (Reasoning) बनाम तुरुन्त उत्तर दिने मोडल',
        architectureEn: 'Standard models output the first plausible sequence directly. Reasoning models (DeepSeek R1, o3, Thinking modes) generate hidden chain-of-thought verification tokens to catch math, logic, and edge-case traps before speaking.',
        architectureNe: 'सामान्य मोडलले तुरुन्त टाइप गर्न थाल्छ। रिजनिङ मोडलले उत्तर लेख्नुअघि मनमनै तर्क र गणित जाँच गरी गल्ती सच्याउँछ।',
        nepalPlaybookEn: 'Use fast Flash/Mini models for customer FAQs (<1s latency), and escalate complex loan schedules or multi-table SQL debugging to a Reasoning model.',
        nepalPlaybookNe: 'ग्राहकको सामान्य प्रश्नमा १ सेकेन्डमा उत्तर दिने छिटो मोडल प्रयोग गर्नुहोस्, र ऋण तालिका वा जटिल सफ्टवेयर बगमा रिजनिङ मोडल चलाउनुहोस्।',
        promptTemplateEn: 'Check this 4-step tax calculation for arithmetic or bracket errors. Think step by step and list any contradiction found.',
        promptTemplateNe: 'यो कर गणनाको प्रत्येक चरण क्रमशः जाँच गरी कुनै त्रुटि वा विरोधाभास भए प्रमाण सहित देखाउनुहोस्।'
      },
      {
        titleEn: 'Open-Weights Independence (Llama, Qwen, DeepSeek)',
        titleNe: 'ओपन-वेट्स स्वतन्त्रता र भ्यान्डर लक-इनबाट मुक्ति',
        architectureEn: 'Open weights permit switching cloud providers (Groq, Fireworks, Together, OpenRouter) or hosting on-premise using the exact same OpenAI-compatible SDK.',
        architectureNe: 'ओपन-वेट्स मोडल एउटै कोडमा Groq, OpenRouter वा आफ्नै सर्भर जहाँ पनि चलाउन सकिन्छ, जसले गर्दा एउटै कम्पनीमा निर्भर रहनु पर्दैन।',
        nepalPlaybookEn: 'Nepali fintech and clinics can test Qwen 2.5 or Llama 3.3 locally without sending client PAN or citizenship details abroad.',
        nepalPlaybookNe: 'नेपाली फिनटेक र अस्पतालले ग्राहकको प्यान वा निजी विवरण विदेश नपठाई आफ्नै देशभित्रै मोडल चलाउन सक्छन्।',
        promptTemplateEn: 'POST /v1/chat/completions -> model: "meta-llama/llama-3.3-70b-instruct:free"',
        promptTemplateNe: 'OpenRouter वा Ollama मा एउटै OpenAI-शैलीको कोड मार्फत मोडल नाम मात्र बदलेर चलाउन सकिन्छ।'
      },
      {
        titleEn: 'Zero-Typing Voice & Camera Companion Design',
        titleNe: 'टाइपिङ बिनाको आवाज र क्यामेरा सहायक अनुभव',
        architectureEn: 'Voice-to-intent skips complex nested menus, turning one spoken sentence or camera frame directly into structured action.',
        architectureNe: 'अक्षर टाइप गर्न झन्झट लाग्ने प्रयोगकर्ताका लागि आवाज र फोटो स्क्यान नै सबैभन्दा सहज डिजिटल इन्टरफेस हो।',
        nepalPlaybookEn: 'Farmers can photograph leaf blight and ask in Nepali voice; small shopkeepers can read aloud daily khata items into structured tables.',
        nepalPlaybookNe: 'किसानले बालीको पातको फोटो खिचेर समस्या सोध्न सक्छन् र पसलेले दिनभरको उधारो बोलेरै खातामा चढाउन सक्छन्।',
        promptTemplateEn: 'Audio input -> Extract customer name, item list, amount in NPR, and confirm back in 1 clear Nepali sentence.',
        promptTemplateNe: 'आवाज सुनेर ग्राहकको नाम, सामान र जम्मा रकम छुट्याऊ अनि १ स्पष्ट नेपाली वाक्यमा पुष्टि गर।'
      }
    ],
    extraScenarios: [
      {
        id: 'ch3_deep_q3',
        questionEn: 'A startup needs an AI assistant that replies to hotel booking queries in 0.8 seconds AND handles messy 80-page hotel policy PDFs affordably. Which tier fits best?',
        questionNe: 'एक होटल बुकिङ स्टार्टअपलाई १ सेकेन्डभित्र जवाफ दिने र ८० पानाको नीति PDF सस्तोमा पढ्ने मोडल चाहिएको छ। कुन उत्तम हुन्छ?',
        optionsEn: [
          'Slow deep-reasoning model for simple "What time is check-in?" messages',
          'A fast long-context multimodal model (e.g., Gemini 2.5 Flash)',
          'Offline 1998 rule engine',
          'Image generation diffusion model'
        ],
        optionsNe: [
          '"चेक-इन कति बजे हो?" जस्तो सामान्य प्रश्नमा पनि ४० सेकेन्ड सोच्ने मोडल',
          'छिटो र ठूलो कन्टेक्स्ट भएको बहु-माध्यम मोडल (जस्तै Gemini 2.5 Flash)',
          'सन् १९९८ को नियम सफ्टवेयर',
          'फोटो बनाउने डिफ्युजन मोडल'
        ],
        correctIndex: 1,
        explanationEn: 'Fast long-context models like Gemini Flash hold 1M+ tokens cleanly at very low latency and price.',
        explanationNe: 'लामो मेमोरी र तुरुन्त उत्तर दिने मोडल होटल ग्राहक सेवाको लागि सबैभन्दा किफायती हुन्छ।'
      },
      {
        id: 'ch3_deep_q4',
        questionEn: 'What does "Open Weights" guarantee for a software engineering team?',
        questionNe: 'ओपन-वेट्स (Open Weights) मोडल छान्दा सफ्टवेयर टोलीलाई मुख्य फाइदा के हुन्छ?',
        optionsEn: [
          'Only one company can ever host the model.',
          'Weights can be audited, self-hosted privately, or swapped between multiple low-cost inference providers.',
          'Models never require RAM or GPU compute.',
          'The internet speed doubles automatically.'
        ],
        optionsNe: [
          'एउटै कम्पनीको सर्भरमा मात्र चल्छ।',
          'निजी सर्भरमा आफैं होस्ट गर्न वा सस्तो ए-पि-आइ प्रदायकमा सजिलै सार्न सकिन्छ।',
          'चलाउन कम्प्युटर मेमोरी नै चाहिँदैन।',
          'इन्टरनेट गति दोब्बर हुन्छ।'
        ],
        correctIndex: 1,
        explanationEn: 'Open-weights freedom protects businesses against vendor lock-in, price shocks, and external data exposure.',
        explanationNe: 'ओपन-वेट्स ले डेटा गोपनीयता र प्रदायक स्वतन्त्रता दुवै सुनिश्चित गर्छ।'
      }
    ],
    contestChallenge: {
      titleEn: 'Design a Multi-Model AI Routing Stack',
      titleNe: 'बहु-मोडल छनोट र लागत सन्तुलन खाका',
      briefEn: 'For a Kathmandu EdTech or Consultancy platform with 2,000 daily students, assign specific AI models to 3 routes: (A) Instant Study Chat, (B) Essay & Resume Deep Review, and (C) Private Student Record Summaries.',
      briefNe: 'दैनिक २,००० विद्यार्थी आउने नेपाली शिक्षा मञ्चका लागि ३ काममा फरक मोडल तोक्नुहोस्: (क) तुरुन्त अध्ययन च्याट, (ख) गहिरो निबन्ध/बायोडाटा जाँच, र (ग) गोप्य विद्यार्थी अभिलेख।',
      criteriaEn: [
        'Uses fast low-cost tier for high-volume chat',
        'Reserves flagship or reasoning model for complex review',
        'Protects private student data with open-weights/local option'
      ],
      criteriaNe: [
        'दैनिक च्याटका लागि छिटो र सस्तो मोडल',
        'गहिरो जाँचका लागि उच्च गुणस्तर मोडल',
        'गोप्य विवरणमा डेटा सुरक्षाको स्पष्ट व्यवस्था'
      ],
      starterTemplateEn: 'Route A (Instant FAQ): Model = ...\nRoute B (Deep Essay Review): Model = ...\nRoute C (Private Records): Model = ...',
      starterTemplateNe: 'मार्ग क (तुरुन्त प्रश्नोत्तर): मोडल = ...\nमार्ग ख (गहिरो समीक्षा): मोडल = ...\nमार्ग ग (गोप्य अभिलेख): मोडल = ...',
      referenceSolutionEn: 'Route A: Gemini 2.5 Flash free/low-cost tier (fast sub-second answers). Route B: Claude Sonnet or Reasoning tier for nuanced IELTS/SOP critique. Route C: Self-hosted Llama 3.3 / Qwen on local college server with PII stripped.',
      referenceSolutionNe: 'मार्ग क: Gemini 2.5 Flash (छिटो र सस्तो)। मार्ग ख: Claude Sonnet वा Reasoning (गहिरो समीक्षा)। मार्ग ग: कलेज सर्भरमा आफ्नै Llama/Qwen मोडल।',
      xpReward: 160
    }
  },

  'ch-04-chat-settings-mastery': {
    slideScriptsNe: [
      'अध्याय चारमा स्वागत छ। ए-आइ ले कहिले रोबोट जस्तो त कहिले अत्यधिक कल्पनाशील उत्तर किन दिन्छ? उत्तर टेम्परेचर, टप-पी, म्याक्स टोकन र सिस्टम प्रम्प्टमा लुकेको हुन्छ।',
      'यी चार नियन्त्रण डायल कसरी सँगै काम गर्छन् भन्ने प्रवाह चित्र हेर्नुहोस्।',
      'गहिरो खण्डमा कागजात निष्कर्षणका लागि टेम्परेचर शून्य दशमलव एक र रचनात्मक कथाका लागि शून्य दशमलव आठ किन राखिन्छ भन्ने प्रयोगात्मक नियम सिकौं।',
      'टेम्परेचर सिमुलेटर ल्याबमा स्लाइडर सारेर एउटै प्रश्नको उत्तर कसरी बदलिन्छ प्रत्यक्ष देख्नुहोस्।',
      'चुनौती खण्डमा एक ग्राहक सपोर्ट र एक ब्रान्ड कपीराइटरका लागि सटिक पारा-मिटर प्रिसेट तयार पार्नुहोस्।',
      'अभ्यास प्रश्न हल गरी आफ्नो च्याट सेटिङ सुरक्षित गर्नुहोस्।'
    ],
    slideScriptsEn: [
      'Welcome to Module 4. Unlock the hidden controls behind every AI playground and API: System Prompt, Temperature, Top-P, and Max Output Tokens.',
      'Review the four parameter levers from system contract to budget guardrail.',
      'Understand why invoices require Temperature 0.1 while creative storytelling shines at 0.8.',
      'Slide the live Temperature Simulator to witness vocabulary diversity shift in real time.',
      'Configure production API presets for two contrasting Nepali business use cases.',
      'Complete the module checks and save your baseline API parameters.'
    ],
    deepDives: [
      {
        titleEn: 'Temperature vs. Top-P Sampling Mathematics',
        titleNe: 'टेम्परेचर (Temperature) र टप-पी को वास्तविक काम',
        architectureEn: 'Temperature rescales token logits before sampling—low values sharpen the top probability peak (deterministic), while high values flatten the curve. Top-P trims the candidate tail to cumulative probability P.',
        architectureNe: 'टेम्परेचर कम राख्दा मोडलले सधैं सबैभन्दा सुरक्षित र संभाव्य शब्द छान्छ; उच्च राख्दा नयाँ र रचनात्मक शब्द रोज्छ। सामान्य काममा एक पटकमा एउटा मात्र सेटिङ चलाउनु राम्रो हुन्छ।',
        nepalPlaybookEn: 'Set Temperature = 0.0–0.1 for Khata OCR, contract risk scanning, and JSON extraction. Set 0.75–0.85 for YouTube hooks and festival ad slogans.',
        nepalPlaybookNe: 'खाता OCR, तमसुक जाँच र JSON निकाल्दा टेम्परेचर ०.१ राख्नुहोस्; दशैं-तिहार विज्ञापन वा कथा लेख्दा ०.८ राख्नुहोस्।',
        promptTemplateEn: 'API Config: { temperature: 0.1, maxOutputTokens: 600, responseMimeType: "application/json" }',
        promptTemplateNe: 'ए-पि-आइ सेटिङ: खाता बिलका लागि { temperature: 0.1, maxOutputTokens: 600 } उपयुक्त हुन्छ।'
      },
      {
        titleEn: 'Writing Unbreakable System Prompts',
        titleNe: 'मजबुत सिस्टम प्रम्प्ट (कार्य-सम्झौता) लेख्ने नियम',
        architectureEn: 'System instructions govern persona, escalation rules, output schema, and strict refusal behavior across every turn of the session.',
        architectureNe: 'सिस्टम प्रम्प्ट ए-आइ को संविधान हो—यसले कुन भाषा बोल्ने, के नबोल्ने र नतिजा कस्तो ढाँचामा दिने सधैंका लागि तय गर्छ।',
        nepalPlaybookEn: 'Include explicit "Never fabricate prices, dates, or legal clauses" in every business assistant System Prompt.',
        nepalPlaybookNe: 'हरेक व्यावसायिक सहायकको सिस्टम प्रम्प्टमा "मूल्य, मिति वा कानुनी दफा कहिल्यै मनगढन्ते नबनाउनू" अनिवार्य राख्नुहोस्।',
        promptTemplateEn: 'SYSTEM: You are HamroAI Support for a Pokhara shop. Answer in polite Nepali. Never invent stock availability not listed in the catalog.',
        promptTemplateNe: 'सिस्टम: तपाईं पोखराको पसलको सहायक हो। सभ्य नेपालीमा उत्तर दिनुहोस् र सूचीमा नभएको सामान छ भनी नलेख्नुहोस्।'
      },
      {
        titleEn: 'Max Tokens & Structured Schema Guardrails',
        titleNe: 'म्याक्स टोकन र जे-सन (JSON) सीमा सुरक्षा',
        architectureEn: 'Max Output Tokens acts as an upper circuit breaker against runaway billing and infinite loops, while JSON Schema ensures predictable keys.',
        architectureNe: 'म्याक्स टोकनले अनावश्यक लामो उत्तर र ए-पि-आइ बिल बढ्नबाट जोगाउँछ, र JSON ढाँचाले नतिजा सधैं सफ्टवेयरले पढ्न मिल्ने बनाउँछ।',
        nepalPlaybookEn: 'Cap short SMS replies at 120 tokens (~90 words) and full report translations at 1,500 tokens.',
        nepalPlaybookNe: 'छोटो SMS उत्तरका लागि १२० टोकन र पूरा रिपोर्ट अनुवादका लागि १,५०० टोकन सीमा तोक्नुहोस्।',
        promptTemplateEn: 'Set maxOutputTokens: 180 and end gracefully with a single summary sentence.',
        promptTemplateNe: 'अधिकतम टोकन १८० राखी १ वाक्यको स्पष्ट निष्कर्ष सहित टुंग्याउन लगाउनुहोस्।'
      }
    ],
    extraScenarios: [
      {
        id: 'ch4_deep_q3',
        questionEn: 'Your Khata OCR script occasionally outputs slightly different JSON keys or creative commentary outside brackets. What 2 settings fix this immediately?',
        questionNe: 'तपाईंको खाता OCR ले कहिलेकाहीं JSON बाहिर अतिरिक्त गफ वा फरक की लेख्छ। कुन २ सेटिङले यो तुरुन्त ठिक गर्छ?',
        optionsEn: [
          'Temperature 1.5 and empty System Prompt',
          'Temperature 0.0–0.1 plus strict System Prompt / JSON Schema enforcement',
          'Increasing Max Tokens to 100,000',
          'Turning off Top-P completely to 0.0'
        ],
        optionsNe: [
          'टेम्परेचर १.५ र खाली सिस्टम प्रम्प्ट',
          'टेम्परेचर ०.०–०.१ र कडा सिस्टम प्रम्प्ट / JSON स्किमा',
          'म्याक्स टोकन १ लाख पुर्याउने',
          'इनपुट खाली पठाउने'
        ],
        correctIndex: 1,
        explanationEn: 'Near-zero temperature removes randomness while structured schema forces valid JSON keys.',
        explanationNe: 'शून्य नजिकको टेम्परेचर र JSON स्किमाले अनियमित गफ पूर्ण रूपमा रोक्छ।'
      },
      {
        id: 'ch4_deep_q4',
        questionEn: 'Why is Max Output Tokens considered a production safety guardrail?',
        questionNe: 'म्याक्स आउटपुट टोकन (Max Output Tokens) किन सुरक्षा र खर्च नियन्त्रणको माध्यम मानिन्छ?',
        optionsEn: [
          'It hard-caps response length so loops or verbose answers never exhaust API budget.',
          'It automatically translates Nepali into French.',
          'It replaces RAM inside laptops.',
          'It disables the System Prompt.'
        ],
        optionsNe: [
          'यसले उत्तरको अधिकतम लम्बाइ रोकेर ए-पि-आइ खर्च अनियन्त्रित हुन दिँदैन।',
          'यसले नेपालीलाई फ्रेन्चमा अनुवाद गर्छ।',
          'यसले ल्यापटपको RAM बढाउँछ।',
          'यसले सिस्टम प्रम्प्ट हटाउँछ।'
        ],
        correctIndex: 0,
        explanationEn: 'Since output tokens cost 3x–4x more than input tokens, capping max output length protects budgets.',
        explanationNe: 'आउटपुट टोकन ३–४ गुणा महँगो हुने हुँदा अधिकतम सीमा राख्दा बिल सधैं सुरक्षित रहन्छ।'
      }
    ],
    contestChallenge: {
      titleEn: 'Dial In Two Opposite AI Personas',
      titleNe: 'दुई विपरीत कामका लागि ए-पि-आइ सेटिङ ट्युनिङ',
      briefEn: 'Write exact System Prompts + Temperature + Max Tokens configurations for: (1) Strict Medical Lab Slip Extractor, and (2) Dashain Ad Jingle Creator.',
      briefNe: '(१) कडा मेडिकल रिपोर्ट निष्कर्षक र (२) सिर्जनशील दशैं विज्ञापन लेखकका लागि स्पष्ट सिस्टम प्रम्प्ट, टेम्परेचर र म्याक्स टोकन सेटिङ तयार पार्नुहोस्।',
      criteriaEn: [
        'Assigns near-zero temperature to factual extraction and higher temp to ads',
        'Defines explicit refusal/safety boundaries in System Prompt #1',
        'Sets realistic Max Token caps for each'
      ],
      criteriaNe: [
        'तथ्यका लागि कम र विज्ञापनका लागि उच्च टेम्परेचर',
        'पहिलोमा कडा सुरक्षा र अस्वीकार नियम',
        'दुवैका लागि उचित टोकन सीमा'
      ],
      starterTemplateEn: 'Config 1 (Medical Extractor): Temp = ___, MaxTokens = ___, System Prompt = ...\nConfig 2 (Dashain Copywriter): Temp = ___, MaxTokens = ___, System Prompt = ...',
      starterTemplateNe: 'सेटिङ १ (मेडिकल रिपोर्ट): Temp = ___, MaxTokens = ___, सिस्टम = ...\nसेटिङ २ (दशैं विज्ञापन): Temp = ___, MaxTokens = ___, सिस्टम = ...',
      referenceSolutionEn: 'Config 1: Temp 0.05, MaxTokens 450. System: Extract test values as JSON; mark illegible text as null; remind patient to consult a doctor. Config 2: Temp 0.85, MaxTokens 200. System: Write warm, memorable 4-line Nepali festive slogans.',
      referenceSolutionNe: 'सेटिङ १: Temp ०.०५, Max 450, अस्पष्ट मान null राख्ने र चिकित्सक सल्लाह थप्ने। सेटिङ २: Temp ०.८५, Max 200, रमाइलो ४-लाइन दशैं नारा।',
      xpReward: 150
    }
  },

  'ch-05-mastering-ai-prompting': {
    slideScriptsNe: [
      'अध्याय पाँचमा स्वागत छ—जहाँ सामान्य प्रयोगकर्ता र विशेषज्ञ बीचको मुख्य फरक प्रम्प्ट लेखन कला सिकिन्छ।',
      'पाँच-चरणीय प्रम्प्ट ढाँचा हेर्नुहोस्: भूमिका, सन्दर्भ, चरणबद्ध कार्य, कडा सीमा र उदाहरण, अनि अपेक्षित आउटपुट ढाँचा।',
      'गहिरो खण्डमा हामी फ्यु-शट उदाहरण, चेन-अफ-थट तर्क र अनावश्यक गल्ती रोक्ने नकारात्मक सीमाहरूको व्यावहारिक शक्ति सिक्छौं।',
      'प्रम्प्ट बिल्डर मिनी-ल्याबमा पाँचैवटा कोठा भरेर तुरुन्तै कपी गर्न मिल्ने व्यावसायिक प्रम्प्ट बनाउनुहोस्।',
      'चुनौती खण्डमा कमजोर एक-वाक्य प्रम्प्टलाई उत्कृष्ट पाँच-चरणीय प्रम्प्टमा रूपान्तरण गर्नुहोस्।',
      'क्विज र प्रोजेक्ट मास्टर प्रम्प्ट सुरक्षित गरी यो अध्याय पूरा गर्नुहोस्।'
    ],
    slideScriptsEn: [
      'Welcome to Module 5. Discover why one-line vague prompts give bland output while the 5-Part Expert Blueprint unlocks precision.',
      'Step through Role, Context, Task plus Chain-of-Thought, Constraints plus Few-Shot examples, and Format.',
      'Learn how providing just two curated Nepali examples (Few-Shot) aligns tone and JSON quality immediately.',
      'Construct and copy a reusable prompt inside the interactive 5-Part Prompt Builder.',
      'Upgrade a weak prompt from Nepal’s hospitality or education sector into a production prompt template.',
      'Test your instincts on edge cases and lock your master prompt into your project portfolio.'
    ],
    deepDives: [
      {
        titleEn: 'Why Few-Shot Examples Outperform Long Descriptions',
        titleNe: 'लामो व्याख्या भन्दा २ वटा उदाहरण (Few-Shot) किन प्रभावकारी?',
        architectureEn: 'Showing 2 concrete input→output examples inside the prompt anchors style, formatting, honorific register, and edge-case handling far tighter than abstract adjectives like "sound professional."',
        architectureNe: '"राम्रो भाषामा लेख" भन्नुभन्दा २ वटा नमूना उदाहरण दिँदा ए-आइ ले तुरुन्तै तपाईंको लेखन शैली, आदर र ढाँचा ठ्याक्कै समात्छ।',
        nepalPlaybookEn: 'Give 2 samples of how your company greets WhatsApp leads in Nepali+English before asking it to reply to lead #3.',
        nepalPlaybookNe: 'तपाईंको संस्थाले ग्राहकलाई गर्ने २ वटा नमूना ह्वाट्सएप उत्तर देखाएर मात्र तेस्रो ग्राहकको जवाफ माग्नुहोस्।',
        promptTemplateEn: 'Example 1: Customer asks room price -> Reply warm polite Nepali with eSewa option.\nExample 2: Customer asks refund -> Apologize & pass manager extension.\nNow reply to: [Customer Message]',
        promptTemplateNe: 'उदाहरण १ र उदाहरण २ को शैलीमा तलको नयाँ ग्राहकको म्यासेजको उत्तर दिनुहोस्।'
      },
      {
        titleEn: 'Negative Constraints & Hallucination Blocking',
        titleNe: 'कडा सीमा (Constraints) र अनुमान रोकथाम',
        architectureEn: 'Specifying what must NEVER happen—no invented citations, no prose outside markdown table, max word ceiling—eliminates 80% of cleanup work.',
        architectureNe: 'के गर्ने मात्र होइन, "के कदापि नगर्ने" स्पष्ट लेख्दा ए-आइ ले गलत तथ्य वा अनावश्यक गफ थप्ने समस्या ८०% ले घट्छ।',
        nepalPlaybookEn: 'Essential when drafting official Nepali Ward Nivedan, HR warnings, or tender compliance tables.',
        nepalPlaybookNe: 'सरकारी निवेदन, HR पत्र वा टेन्डर तालिका तयार पार्दा "मनगढन्ते कानुन वा मिति नलेख्नू" भनी सीमा तोक्नु अनिवार्य हुन्छ।',
        promptTemplateEn: 'Constraints: Do NOT invent any legal article numbers. Use formal official Nepali (आदरार्थी). Keep under 160 words.',
        promptTemplateNe: 'सीमा: कुनै काल्पनिक ऐन दफा नथप्नू। औपचारिक सरकारी नेपाली भाषा प्रयोग गरी १६० शब्दभित्र राख्नू।'
      },
      {
        titleEn: 'Prompt Chaining for Complex Multi-Stage Outputs',
        titleNe: 'जटिल कामका लागि प्रम्प्ट चेनिङ (चरणबद्ध विभाजन)',
        architectureEn: 'Splitting "Research + Outline + Draft + Critique" across sequential passes produces dramatically sharper results than cramming 4 tasks into 1 mega-prompt.',
        architectureNe: 'एउटै लामो प्रश्नमा सबै माग्नुको साटो पहिले रूपरेखा, अनि मस्यौदा र अन्त्यमा त्रुटि जाँच गरी ३ चरणमा काम गर्दा गुणस्तर दोब्बर हुन्छ।',
        nepalPlaybookEn: 'Draft business proposals for Nepali banks in 3 passes: Pass 1 Data Audit -> Pass 2 Executive Outline -> Pass 3 Polished Nepali/English Text.',
        nepalPlaybookNe: 'बैंक प्रस्ताव बनाउँदा चरण १ मा डेटा, चरण २ मा शीर्षक र चरण ३ मा मात्र पूर्ण मस्यौदा तयार पार्नुहोस्।',
        promptTemplateEn: 'Step 1: List 5 missing facts needed before drafting. Wait for my reply before writing final proposal.',
        promptTemplateNe: 'चरण १: प्रस्ताव लेख्नुअघि आवश्यक ५ तथ्य मलाई सोध्नुहोस्। मैले दिएपछि मात्र मस्यौदा लेख्नुहोस्।'
      }
    ],
    extraScenarios: [
      {
        id: 'ch5_deep_q3',
        questionEn: 'You want an AI to respond in your exact Kathmandu boutique brand voice (warm, concise, polite Nepali). Which single addition improves tone consistency most?',
        questionNe: 'तपाईंको बुटिकको आफ्नै मिठो र संक्षिप्त नेपाली शैलीमा उत्तर निकाल्न प्रम्प्टमा कुन कुरा थप्नु सबैभन्दा असरदार हुन्छ?',
        optionsEn: [
          'Adding 10 exclamation marks',
          'Adding 2 real Input-Output sample replies (Few-Shot examples)',
          'Setting Temperature to 1.9',
          'Asking only in ALL CAPS'
        ],
        optionsNe: [
          '१० वटा विस्मयादिबोधक चिन्ह राख्ने',
          'पसलका २ वटा वास्तविक नमूना संवाद (Few-Shot उदाहरण) राख्ने',
          'टेम्परेचर १.९ पुर्याउने',
          'सबै ठूला अक्षरमा लेख्ने'
        ],
        correctIndex: 1,
        explanationEn: 'Few-shot demonstrations show exact rhythm, honorifics, and closing habits far better than vague descriptions.',
        explanationNe: '२ वटा वास्तविक उदाहरण दिँदा भाषाको लय र आदर ठ्याक्कै मिल्छ।'
      },
      {
        id: 'ch5_deep_q4',
        questionEn: 'When drafting a high-stakes loan or investor proposal, why does Prompt Chaining beat a single mega-prompt?',
        questionNe: 'ठूलो व्यावसायिक प्रस्ताव बनाउँदा एउटै प्रम्प्टभन्दा चरणबद्ध प्रम्प्ट चेनिङ किन उत्कृष्ट हुन्छ?',
        optionsEn: [
          'You catch logic gaps at the outline stage before writing thousands of words.',
          'Prompt chaining disables punctuation.',
          'It wastes more time intentionally.',
          'AI cannot write outlines.'
        ],
        optionsNe: [
          'पूरा लेख लेख्नुअघि नै रूपरेखा चरणमा कमी-कमजोरी सच्याउन सकिन्छ।',
          'यसले विराम चिन्ह हटाउँछ।',
          'यो केवल समय बर्बाद गर्न हो।',
          'ए-आइ ले रूपरेखा बनाउन जान्दैन।'
        ],
        correctIndex: 0,
        explanationEn: 'Human review between outline and full prose prevents wasted tokens and misaligned sections.',
        explanationNe: 'रूपरेखामै सुधार गरेर मात्र विस्तार गर्दा समय र टोकन दुवै बच्छ।'
      }
    ],
    contestChallenge: {
      titleEn: '5-Part Prompt Makeover Contest',
      titleNe: '५-चरणीय प्रम्प्ट रूपान्तरण प्रतियोगिता',
      briefEn: 'Upgrade this weak prompt: "Make a social post for my Nepal coffee shop." Rebuild it using all 5 parts (Role, Context, Task, Constraints/Example, Output Format).',
      briefNe: '"मेरो कफी पसलको लागि पोस्ट लेखिदेऊ" भन्ने कमजोर प्रम्प्टलाई भूमिका, सन्दर्भ, कार्य, सीमा/उदाहरण र आउटपुट ढाँचा सहितको व्यावसायिक प्रम्प्टमा बदल्नुहोस्।',
      criteriaEn: [
        'Explicit Role & Nepal customer Context (city, audience, product)',
        'Clear Constraints (word limit, banned clichés, verified price/offer)',
        'Structured Output Format (e.g., Nepali caption + English alt + CTA)'
      ],
      criteriaNe: [
        'स्पष्ट भूमिका र नेपाली सन्दर्भ (शहर, ग्राहक, कफी प्रकार)',
        'कडा सीमा (शब्द संख्या, अनावश्यक शब्द निषेध)',
        'व्यवस्थित आउटपुट ढाँचा (नेपाली क्याप्सन + समय + अफर)'
      ],
      starterTemplateEn: '1. Role:\n2. Context:\n3. Task:\n4. Constraints & Example:\n5. Format:',
      starterTemplateNe: '१. भूमिका:\n२. सन्दर्भ:\n३. कार्य:\n४. सीमा र उदाहरण:\n५. आउटपुट ढाँचा:',
      referenceSolutionEn: 'Role: Specialty Cafe Copywriter in Lalitpur. Context: Rainy monsoon morning featuring single-origin Gulmi pour-over (NPR 280). Task: Draft 2 Instagram captions in warm conversational Nepali + 1 English alt caption. Constraints: Max 45 words each, zero generic "best coffee in town" clichés. Format: Markdown table [Option, Language, Copy, Hashtags].',
      referenceSolutionNe: 'भूमिका: ललितपुरको कफी ब्रान्ड लेखक। सन्दर्भ: झरीको बिहान गुल्मी अर्गानिक कफी (रू २८०)। कार्य: मिठो नेपालीमा २ छोटा क्याप्सन। सीमा: अधिकतम ४५ शब्द, अनावश्यक तारिफ निषेध। ढाँचा: [विकल्प, क्याप्सन, मुख्य अफर] तालिका।',
      xpReward: 175
    }
  },

  'ch-06-token-economics-subscriptions': {
    slideScriptsNe: [
      'अध्याय छ मा स्वागत छ—जहाँ हामी बिना कारण मासिक बीस डलर तिर्ने गल्ती रोक्दै अस्सी-बीस राउटिङ र टोकन अर्थशास्त्र बुझ्छौं।',
      'खर्च घटाउने चार सूत्र हेर्नुहोस्: अनावश्यक गफ हटाउने, आउटपुट टोकन गुणनफल बुझ्ने, काम अनुसार सस्तो वा निःशुल्क मोडल छान्ने र कन्टेक्स्ट क्यासिङ प्रयोग गर्ने।',
      'नेपाल २०२६ को मासिक डलर र नेपाली रूपैयाँ तुलना तालिकामा कुन पेशालाई निःशुल्क ए-पि-आइ वा पेड योजना चाहिन्छ स्पष्ट छ।',
      'खर्च क्याल्कुलेटर मिनी-ल्याबमा आफ्नो दैनिक प्रश्न संख्या राखेर मासिक बचत आफैं हिसाब गर्नुहोस्।',
      'चुनौती खण्डमा मासिक तीन लाख डलर-कार्ड सीमाभित्र रहेर एउटा सानो सफ्टवेयर टोलीको ए-आइ बजेट तयार पार्नुहोस्।',
      'अभ्यास प्रश्न हल गरी आफ्नो लागत योजना सुरक्षित गर्नुहोस्।'
    ],
    slideScriptsEn: [
      'Welcome to Module 6. Stop overpaying for subscriptions you barely use—learn token unit math, output multipliers, and 80/20 model routing.',
      'Step through the four primary cost-cutting techniques from concise prompts to context caching.',
      'Compare monthly NPR costs across Nepal 2026 options—from $0 student tiers to heavy coding plans.',
      'Calculate your real API vs subscription crossover point in the Cost Calculator Mini-Lab.',
      'Design a lean monthly AI budget inside Nepal’s $500 NRB annual dollar-card allowance.',
      'Verify your unit economics with the module quiz.'
    ],
    deepDives: [
      {
        titleEn: 'The 3x–4x Output Token Multiplier Rule',
        titleNe: 'आउटपुट टोकन किन ३–४ गुणा महँगो हुन्छ?',
        architectureEn: 'In almost every API pricing sheet, generating 1M output tokens costs 3x–4x more than reading 1M input tokens because output decoding runs sequentially token-by-token.',
        architectureNe: 'इनपुट पढ्नु सस्तो तर उत्तर लेख्नु (Output) ३–४ गुणा महँगो हुन्छ। त्यसैले लामा व्याख्या भन्दा संक्षिप्त बुँदा माग्दा ठूलो खर्च जोगिन्छ।',
        nepalPlaybookEn: 'Ask customer service bots for "Maximum 3 sentences in Nepali" rather than open essays—shrinking monthly API spend by 65%.',
        nepalPlaybookNe: 'च्याटबटलाई "अधिकतम ३ वाक्यमा उत्तर दिनू" भनी सीमित गर्दा मासिक ए-पि-आइ खर्च ६५% ले घट्छ।',
        promptTemplateEn: 'Summarize this invoice audit in <= 40 words using 3 numbered bullets.',
        promptTemplateNe: 'यो बिलको जाँच अधिकतम ४० शब्द र ३ बुँदामा मात्र दिनुहोस्।'
      },
      {
        titleEn: 'NRB $500 Prepaid Card & Free API Strategy',
        titleNe: 'नेपालको ५०० डलर कार्ड सीमा र शून्य डलर विकल्प रणनीति',
        architectureEn: 'Most learners and SMEs consume <$3/month of pay-as-you-go API tokens via OpenRouter or Google AI Studio, whereas idle $20/mo subscriptions burn $240/year.',
        architectureNe: 'मासिक बीस डलरको सब्सक्रिप्सन किन्दा वर्षमा २४० डलर सकिन्छ, तर ए-पि-आइ र निःशुल्क टियर प्रयोग गर्दा धेरै विद्यार्थी र साना व्यवसायलाई मासिक ३ डलर पनि पुग्दैन।',
        nepalPlaybookEn: 'Keep $0 Gemini Free + OpenRouter `:free` for 80% of daily drafting, paying API pennies only when launching production client apps.',
        nepalPlaybookNe: '८०% दैनिक काम निःशुल्क जेमिनी र ओपनराउटरमा गरी विशेष कोडिङ वा व्यावसायिक ए-पि-आइ मा मात्र थोरै बजेट राख्नुहोस्।',
        promptTemplateEn: 'Use Model Routing: Simple Classification -> Flash ($0/tiny); Complex Contract Audit -> Flagship.',
        promptTemplateNe: 'सजिलो वर्गीकरण सस्तो मोडलमा र जटिल सम्झौता मात्र प्रिमियम मोडलमा पठाउनुहोस्।'
      },
      {
        titleEn: 'Prompt Caching for Fixed Knowledge Bases',
        titleNe: 'प्रम्प्ट क्यासिङ (Prompt Caching) बाट ७५% बचत',
        architectureEn: 'When 500 users ask questions against the same 40-page company handbook, caching the static prefix saves ~75%–90% of repeated input token cost.',
        architectureNe: 'एउटै ४० पानाको नियमावलीमा दिनमा ५०० पटक प्रश्न सोधिन्छ भने बारम्बार एउटै फाइल पठाउनुको सट्टा क्यासिङ प्रयोग गर्दा ७५% भन्दा बढी खर्च बच्छ।',
        nepalPlaybookEn: 'Ideal for Nepali travel agencies, colleges, and e-commerce shops running FAQ bots on fixed catalogs.',
        nepalPlaybookNe: 'कलेज, ट्राभल एजेन्सी र अनलाइन पसलका निश्चित सूची बोटका लागि अत्यन्त उपयोगी।',
        promptTemplateEn: '[STATIC CACHED SYSTEM + CATALOG] + [TINY VARIABLE USER QUERY]',
        promptTemplateNe: 'स्थिर नियमावली क्यासमा राखी प्रयोगकर्ताको सानो प्रश्न मात्र पठाउने।'
      }
    ],
    extraScenarios: [
      {
        id: 'ch6_deep_q3',
        questionEn: 'A student writes 12 prompts a day for study notes and occasional Nepali resume polish. Should they buy a $20/mo Pro plan right away?',
        questionNe: 'एक विद्यार्थी दिनमा १२ पटक नोट्स र बायोडाटाका लागि ए-आइ चलाउँछन्। के उनले तुरुन्तै मासिक २० डलर तिर्नु आवश्यक छ?',
        optionsEn: [
          'Yes, free tiers do not work at all.',
          'No—free Gemini, ChatGPT free tier, and Google AI Studio cover 100% of those needs at $0.',
          'Yes, otherwise tokens expire daily.',
          'They should buy 5 separate $20 plans.'
        ],
        optionsNe: [
          'हो, निःशुल्क टियर कामै लाग्दैन।',
          'होइन—निःशुल्क जेमिनी, च्याट-जि-पि-टि र ए-आइ स्टुडियोले $० मै पूरा काम गर्छ।',
          'हो, नत्र टोकन बिग्रन्छ।',
          '५ वटा अलग प्लान किन्नुपर्छ।'
        ],
        correctIndex: 1,
        explanationEn: 'Upgrade to a $20 plan only once you consistently hit daily caps on revenue-generating or heavy coding tasks.',
        explanationNe: 'आम्दानी वा भारी कोडिङ काममा निःशुल्क सीमा निरन्तर नपुगे मात्र सशुल्क प्लान लिनुपर्छ।'
      },
      {
        id: 'ch6_deep_q4',
        questionEn: 'Which change lowers your API invoice fastest without sacrificing prompt intelligence?',
        questionNe: 'उत्तरको गुणस्तर नघटाई ए-पि-आइ खर्च छिटो घटाउने उत्तम उपाय कुन हो?',
        optionsEn: [
          'Asking for shorter, bullet/JSON output and routing easy steps to Flash-class models',
          'Adding long thank-you paragraphs',
          'Writing everything in image attachments',
          'Increasing maxOutputTokens to maximum'
        ],
        optionsNe: [
          'संक्षिप्त बुँदा/JSON आउटपुट माग्ने र सजिला काम फ्ल्यास मोडलमा चलाउने',
          'लामो धन्यवाद अनुच्छेद थप्ने',
          'सबै पाठ फोटो बनाएर पठाउने',
          'म्याक्स टोकन उच्चतम राख्ने'
        ],
        correctIndex: 0,
        explanationEn: 'Shorter structured output cuts the most expensive multiplier (output tokens), and model routing halves base cost.',
        explanationNe: 'संक्षिप्त आउटपुट र ८०/२० मोडल राउटिङले गुणस्तर जोगाउँदै खर्च भारी घटाउँछ।'
      }
    ],
    contestChallenge: {
      titleEn: 'Lean $15/Month Agency AI Budget Plan',
      titleNe: 'मासिक $१५ भित्र चल्ने नेपाली एजेन्सी ए-आइ बजेट योजना',
      briefEn: 'Plan an AI toolkit budget under $15/mo (~NPR 2,050) for a 3-person Nepali digital agency doing client posts, code tweaks, and invoice OCR.',
      briefNe: 'सामाजिक सञ्जाल, सामान्य कोडिङ र बिल OCR गर्ने ३ जनाको नेपाली डिजिटल टोलीका लागि मासिक १५ डलर (~रू २,०५०) भित्र चल्ने ए-आइ बजेट र मोडल योजना बनाउनुहोस्।',
      criteriaEn: [
        'Stays under $15/month total',
        'Uses $0 tier routes for heavy daily drafting',
        'Allocates pay-as-you-go API credits smartly for OCR or coding'
      ],
      criteriaNe: [
        'कुल मासिक खर्च $१५ भन्दा कम',
        'निःशुल्क टियरको अधिकतम सदुपयोग',
        'कोडिङ र OCR मा सटिक ए-पि-आइ बजेट'
      ],
      starterTemplateEn: '1. Daily Content & Research ($0): ...\n2. OCR & Automation APIs ($X): ...\n3. Coding Assistant ($Y): ...\nTotal Monthly NPR Cost: ',
      starterTemplateNe: '१. दैनिक लेखन र अनुसन्धान ($०): ...\n२. OCR र अटोमेसन ए-पि-आइ ($X): ...\n३. कोडिङ सहायक ($Y): ...\nजम्मा मासिक रू खर्च: ',
      referenceSolutionEn: '1. Gemini App / OpenRouter Free ($0) for ideation & Nepali drafts. 2. Google AI Studio / OpenRouter pay-as-you-go ($4/mo) for Khata/Invoice JSON webhooks. 3. DeepSeek/Qwen Coder + API key ($8/mo) inside VS Code. Total ~$12/mo (<$15) saving over $48/mo vs 3 separate Pro seats.',
      referenceSolutionNe: '१. दैनिक मस्यौदा: जेमिनी/ओपनराउटर निःशुल्क ($०)। २. अटोमेसन र बिल OCR: पे-एज-यु-गो ए-पि-आइ ($४)। ३. कोडिङ ए-पि-आइ ($८)। जम्मा $१२/महिना (~रू १,६५०), जसले ४८ डलर बचत गर्छ।',
      xpReward: 165
    }
  },

  'ch-07-daily-life-and-earning': {
    slideScriptsNe: [
      'अध्याय सातमा स्वागत छ—जहाँ ए-आइ केवल प्रविधि होइन, ८ वर्षदेखि ८० वर्षसम्मको दैनिक साथी र नेपालमै बसी विश्व बजारबाट कमाउने माध्यम बन्छ।',
      'तीन कार्यप्रवाह हेरौं: परिवारका ज्येष्ठ नागरिकका लागि सुरक्षा र स्वास्थ्य सहायक, स्थानीय नेपाली पसलका लागि समय बचत, र विश्वव्यापी रिमोट फ्रिल्यान्सिङ।',
      'आम्दानी र सुरक्षा विश्लेषणमा नक्कली एस-एम-एस चिनारी, औषधि रिपोर्ट बुझ्ने तरिका र अटोमेसन तथा ए-आइ एजेन्ट सेवाको वास्तविक आम्दानी दर दिइएको छ।',
      'आम्दानी योजनाकार ल्याबमा आफ्नो पेशा छानी साप्ताहिक ए-आइ कार्यसूची निर्माण गर्नुहोस्।',
      'चुनौती खण्डमा एक नेपाली विद्यार्थी वा उद्यमीका लागि ९० दिनको व्यावहारिक आम्दानी वा बचत कार्ययोजना बनाउनुहोस्।',
      'परिस्थितिजन्य क्विज र प्रोजेक्ट नोट पूरा गर्नुहोस्।'
    ],
    slideScriptsEn: [
      'Welcome to Module 7. Explore how AI serves every generation—protecting grandparents from SMS scams while unlocking $1,000+/month global remote workflows from Nepal.',
      'Step through the three pillars: Everyday Family Assistant, Local SME Productivity, and Global Freelancing.',
      'Review realistic Nepal income paths from niche RAG chatbots and n8n automation to localized Devanagari SaaS services.',
      'Build your personal action schedule inside the Earning Planner Mini-Lab.',
      'Draft a concrete 90-day income or productivity roadmap tailored to your current background.',
      'Complete the module checks and record your capstone action.'
    ],
    deepDives: [
      {
        titleEn: 'Family Digital Safety Shield (Scam SMS & Medical Clarity)',
        titleNe: 'परिवार सुरक्षा ढाल: ठगी एस-एम-एस जाँच र रिपोर्ट व्याख्या',
        architectureEn: 'Elders often hesitate to call busy relatives over suspicious bank/wallet messages. A zero-shame voice assistant flags urgency traps ("Account blocked in 2 hours") immediately.',
        architectureNe: 'अभिभावकले शंकास्पद बैंक वा पुरस्कार म्यासेज पाउँदा तुरुन्त फोटो पठाएर वा बोलेर "यो ठगी हो कि वास्तविक?" भनी सुरक्षित जाँच गर्न सक्नुहुन्छ।',
        nepalPlaybookEn: 'Teach parents one habit: Never click unfamiliar eSewa/Bank SMS links before running a 5-second AI scam & sender check.',
        nepalPlaybookNe: 'अभिभावकलाई शंकास्पद लिङ्क थिच्नुअघि सधैं स्क्रिनसट जाँच गर्ने सुरक्षित बानी बसाल्नुहोस्।',
        promptTemplateEn: 'Inspect this SMS screenshot. List 3 red flags if it is phishing, and tell my parents in kind, clear Nepali whether to delete it.',
        promptTemplateNe: 'यो म्यासेज स्क्रिनसट जाँच गरी ठगीको संकेत भए ३ कारण सहित मेरा आमाबुबालाई सरल नेपालीमा सचेत गराउनुहोस्।'
      },
      {
        titleEn: 'High-Value Global Services From Kathmandu or Pokhara',
        titleNe: 'नेपालबाटै विश्व बजारमा बिक्ने प्रमुख ए-आइ सेवाहरू',
        architectureEn: 'Global startups don’t pay for raw chat typing—they pay $300–$2,500 per project for automated CRM pipelines, RAG knowledge bots, and custom OCR extractors.',
        architectureNe: 'विदेशी ग्राहकले साधारण लेख मात्र होइन, अटोमेटिक लिड व्यवस्थापन, फाइल खोज्ने बोट र डेटा सफाइ प्रणालीको लागि $३००–$२,५०० सम्म तिर्छन्।',
        nepalPlaybookEn: 'Combine Chapter 10 (n8n webhooks) + React UI + domain prompt craftsmanship into repeatable 2-week productized packages.',
        nepalPlaybookNe: 'अटोमेसन र वेबसाइट सीप जोडेर स्पष्ट २-हप्ते सेवा प्याकेज बनाई अपवर्क वा लिङ्क्डइनबाट काम लिनुहोस्।',
        promptTemplateEn: 'Draft a 120-word Upwork pitch offering an automated lead-to-CRM WhatsApp pipeline with 1 concrete demo loom plan.',
        promptTemplateNe: 'ग्राहकको समय बचाउने अटोमेसन सेवाको १२० शब्दको सटिक प्रस्ताव लेख्नुहोस्।'
      },
      {
        titleEn: 'Local Nepal Productized Micro-SaaS Opportunities',
        titleNe: 'नेपालको स्थानीय बजारमा माग भएका ए-आइ समाधान',
        architectureEn: 'Nepali hospitality, consultancies, clinics, and retailers pay NPR 3,000–15,000/month for clean Devanagari OCR, WhatsApp appointment reminders, and audit checklists.',
        architectureNe: 'नेपाली होटल, कन्सल्टेन्सी र क्लिनिकले बिल स्क्यान, ह्वाट्सएप फलो-अप र नेपाली-अंग्रेजी पत्राचार सहज बनाउने सेवा नियमित लिन्छन्।',
        nepalPlaybookEn: 'Demo the tool working on their actual messy paper sample during a 10-minute visit rather than pitching abstract AI buzzwords.',
        nepalPlaybookNe: 'ठूलो भाषण नगरी उहाँहरूकै वास्तविक एउटा बिल वा कागजमा १० सेकेन्डमै नतिजा निकालेर देखाउनुहोस्।'
      ,
        promptTemplateEn: 'Create a 1-page Nepali/English demo script showing a 10-second handwritten khata photo turned into a reconciled table.',
        promptTemplateNe: 'पसलको हस्तलिखित खाता १० सेकेन्डमा सफा हिसाब तालिकामा बदल्ने १ पानाको प्रत्यक्ष डेमो योजना लेख्नुहोस्।'
      }
    ],
    extraScenarios: [
      {
        id: 'ch7_deep_q3',
        questionEn: 'Which freelance deliverable commands higher pay from global clients than raw blog writing?',
        questionNe: 'अन्तर्राष्ट्रिय बजारमा साधारण ब्लग लेखनभन्दा कुन ए-आइ सेवाले बढी पारिश्रमिक दिलाउँछ?',
        optionsEn: [
          'Pasting 100 unedited generic ChatGPT paragraphs',
          'Building automated lead qualification + CRM webhook workflows that save a company 15 hours/week',
          'Sending cold spam DMs without portfolio proof',
          'Promising magic overnight profits'
        ],
        optionsNe: [
          'कुनै सम्पादन नगरी १०० वटा सामान्य अनुच्छेद पठाउने',
          'कम्पनीको हप्तामा १५ घण्टा बचाउने अटोमेसन र डेटा वर्कफ्लो बनाउने',
          'बिना नमुना अनावश्यक म्यासेज पठाउने',
          'रातारात धनी बनाउने वाचा गर्ने'
        ],
        correctIndex: 1,
        explanationEn: 'Businesses gladly pay well for measurable time savings and reliable operational workflows.',
        explanationNe: 'व्यावहारिक समय बचत र भरपर्दो कार्यप्रणाली बनाउने सीपको मूल्य विश्व बजारमा सधैं उच्च हुन्छ।'
      },
      {
        id: 'ch7_deep_q4',
        questionEn: 'How can AI immediately help an elderly parent living alone in Nepal?',
        questionNe: 'नेपालमा घरमा बस्ने ज्येष्ठ नागरिकलाई ए-आइ ले आजै कुन ठोस मद्दत गर्न सक्छ?',
        optionsEn: [
          'Reading voice questions in Nepali, explaining prescriptions simply, and checking scam bank messages',
          'Replacing hospital doctors completely',
          'Signing legal land deeds automatically',
          'Managing their PIN codes publicly'
        ],
        optionsNe: [
          'नेपाली बोलीमा उत्तर दिने, औषधि पुर्जा सरल बनाउने र ठगी बैंक म्यासेज जाँच गर्ने',
          'अस्पतालका डाक्टर पूर्ण रूपमा हटाउने',
          'जग्गाको कागज आफैं पास गर्ने',
          'पिन कोड सार्वजनिक गर्ने'
        ],
        correctIndex: 0,
        explanationEn: 'Clear Nepali comprehension and scam screening protect elders while keeping qualified doctors in charge of care.',
        explanationNe: 'सरल नेपाली व्याख्या र ठगी सचेतनाले ज्येष्ठ नागरिकको दैनिकी सुरक्षित बनाउँछ।'
      }
    ],
    contestChallenge: {
      titleEn: '30-Day Nepal Value & Earning Sprint',
      titleNe: '३०-दिने व्यावहारिक आम्दानी वा परिवार सहायता योजना',
      briefEn: 'Build a concrete 4-week action plan either for (Track A) your first local/global AI service client, OR (Track B) setting up a full family digital helper system at home.',
      briefNe: '(क) पहिलो ए-आइ सेवा ग्राहक खोज्ने, वा (ख) घरपरिवारका लागि उपयोगी ए-आइ सहायता प्रणाली बनाउने ४-हप्ते ठोस योजना लेख्नुहोस्।',
      criteriaEn: [
        'Weekly concrete deliverables (Week 1 to Week 4)',
        'Identifies exact tools and zero-cost stack',
        'Includes measurable success metric'
      ],
      criteriaNe: [
        'हप्ता १ देखि ४ सम्म स्पष्ट कार्यसूची',
        'उपयोग हुने निःशुल्क वा सस्तो टुल्स उल्लेख',
        'सफलता नाप्ने स्पष्ट मापदण्ड'
      ],
      starterTemplateEn: 'Track: [Income / Family Helper]\nWeek 1:\nWeek 2:\nWeek 3:\nWeek 4:\nTarget Outcome:',
      starterTemplateNe: 'लक्ष्य: [आम्दानी / पारिवारिक सहायता]\nहप्ता १:\nहप्ता २:\nहप्ता ३:\nहप्ता ४:\nअपेक्षित नतिजा:',
      referenceSolutionEn: 'Track: Local Income. Week 1: Build 3 restaurant/shop khata OCR + WhatsApp reply demos. Week 2: Record 60-sec Nepali screen videos. Week 3: Visit 10 local Kathmandu businesses offering 1 free workflow setup. Week 4: Close 2 retainer clients at NPR 6,000/mo.',
      referenceSolutionNe: 'लक्ष्य: स्थानीय सेवा। हप्ता १: खाता OCR र अटो-रिप्लाई ३ नमुना तयार। हप्ता २: ६० सेकेन्डको नेपाली भिडियो डेमो। हप्ता ३: १० पसलमा प्रत्यक्ष प्रदर्शन। हप्ता ४: मासिक रू ६,००० मा २ स्थायी ग्राहक।',
      xpReward: 175
    }
  },

  'ch-08-industries-and-where-to-avoid': {
    slideScriptsNe: [
      'अध्याय आठमा स्वागत छ—जहाँ हरियो क्षेत्र अर्थात् जहाँ ए-आइ उत्कृष्ट छ र रातो क्षेत्र अर्थात् जहाँ ए-आइ कदापि पूर्ण भर पर्नु हुँदैन भन्ने सुरक्षा नियम सिकिन्छ।',
      'तीन सुरक्षा तह हेर्नुहोस्: मस्यौदा र संरचना हरियो क्षेत्र हो, कानुनी हस्ताक्षर र रोग निदान रातो क्षेत्र हो, र गोप्य पासवर्ड वा नागरिकता सार्वजनिक च्याटमा राख्नु पूर्ण निषेधित हो।',
      'सरकार, कर्पोरेट, निर्माण, मार्केटिङ, रेस्टुरेन्ट र सफ्टवेयर सहित छ वटा नेपाली उद्योगको वास्तविक तालिका ध्यान दिएर अध्ययन गर्नुहोस्।',
      'इन्डस्ट्री राडार ल्याबमा छ वटै क्षेत्र क्लिक गरी हरियो र रातो सीमा परीक्षण गर्नुहोस्।',
      'चुनौती खण्डमा एक निर्माण वा अस्पताल परियोजनाको ए-आइ सुरक्षा नीति तयार पार्नुहोस्।',
      'अभ्यास प्रश्न हल गरी आफ्नो सुरक्षा मापदण्ड सेभ गर्नुहोस्।'
    ],
    slideScriptsEn: [
      'Welcome to Module 8. Master the Green vs Red oversight boundary across six core Nepal industries and protect yourself from dangerous AI over-reliance.',
      'Step through Drafting & Structuring (Green), High-Stakes Signing (Red — Avoid), and Private Identity Protection (Red — Avoid).',
      'Examine real workflows across Government, Corporate, Construction, Marketing, Restaurants, and Software Engineering.',
      'Inspect every sector inside the interactive Industry Radar Mini-Lab.',
      'Draft an enforceable Red/Green AI safety charter for a sensitive Nepal workplace.',
      'Pass the safety scenario quiz and lock your risk protocol.'
    ],
    deepDives: [
      {
        titleEn: 'Construction & Engineering: BOQ Assist vs. Structural Sign-Off',
        titleNe: 'निर्माण र इन्जिनियरिङ: ड्राफ्ट सहयोग बनाम संरचनागत हस्ताक्षर',
        architectureEn: 'LLMs organize messy site daily progress logs and highlight missing tender clauses reliably, yet never possess physical finite-element engineering certification.',
        architectureNe: 'ए-आइ ले साइटको दैनिक प्रगति प्रतिवेदन र टेन्डर बुँदा मिलाउन सघाउँछ, तर पुल वा भवनको भार क्षमता (Structural Load) कहिल्यै ए-आइ को भरमा पास गर्नु हुँदैन।',
        nepalPlaybookEn: 'Green: Draft contractor site letters & safety checklists. Red: Concrete mix ratios, beam sizing, final NBC seismic approvals.',
        nepalPlaybookNe: 'हरियो: दैनिक कामदार रिपोर्ट र पत्राचार। रातो: डन्डी, सिमेन्ट र भूकम्प प्रतिरोधी नक्सा स्वीकृति।',
        promptTemplateEn: 'Organize these rough site notes into a 4-section Daily Progress Report. Flag any missing safety inspection signatures for the Site Engineer.',
        promptTemplateNe: 'यी साइट टिपोटलाई सफा दैनिक प्रतिवेदनमा बदल्नुहोस् र इन्जिनियरको हस्ताक्षर नभएको बुँदा रातो अक्षरमा औंल्याउनुहोस्।'
      },
      {
        titleEn: 'Corporate & Government PII Scrubbing Discipline',
        titleNe: 'सरकारी र कर्पोरेट गोपनीयता: नाम र नम्बर लुकाउने बानी',
        architectureEn: 'Before pasting bank statements, citizen IDs, or private contracts into public web chats, replace real names/PAN/account numbers with placeholders like `[CLIENT_A]` and `[PAN_REDACTED]`.',
        architectureNe: 'सार्वजनिक च्याटमा फाइल हाल्नुअघि ग्राहकको वास्तविक नाम, प्यान नम्बर र बैंक खाताको सट्टा `[CLIENT_A]` जस्तो कोड राख्दा गोपनीयता शतप्रतिशत जोगिन्छ।',
        nepalPlaybookEn: 'Government ward staff can polish circular grammar without uploading private citizen citizenship scans to external clouds.',
        nepalPlaybookNe: 'सरकारी कार्यालयमा नागरिकताको फोटो बाहिर नपठाई पाठको व्याकरण र ढाँचा मात्र सुधार गर्न सकिन्छ।',
        promptTemplateEn: 'Draft formal Nepali Nivedan using placeholders [APPLICANT_NAME], [WARD_NO], [CITIZENSHIP_NO].',
        promptTemplateNe: '[निवेदकको_नाम], [वडा_नं], [नागरिकता_नं] को खाली ठाउँ राखी औपचारिक नेपाली निवेदन तयार पार्नुहोस्।'
      },
      {
        titleEn: 'Hospitality & Software: Speeding Operations Without Hallucinations',
        titleNe: 'रेस्टुरेन्ट र सफ्टवेयर क्षेत्रमा सटिक उपयोग',
        architectureEn: 'Restaurants boost margins via AI review sentiment summaries and seasonal menu translation; engineering teams accelerate tests/docs while keeping security auth reviews human-led.',
        architectureNe: 'रेस्टुरेन्टले ग्राहक प्रतिक्रिया र मेनु अनुवादमा छिटो फाइदा लिन्छ भने सफ्टवेयर टोलीले युनिट टेस्ट र डकुमेन्टेसनमा गति बढाउँछ।',
        nepalPlaybookEn: 'Always run automated tests and human code review on any AI-written payment or eSewa/Khalti verification route.',
        nepalPlaybookNe: 'ईसेवा, खल्ती वा भुक्तानी सम्बन्धी कुनै पनि कोड सधैं मानवीय सुरक्षा परीक्षणपछि मात्र लाइभ गर्नुहोस्।',
        promptTemplateEn: 'Write unit tests for this Khalti signature verifier helper and highlight any timing or replay vulnerabilities.',
        promptTemplateNe: 'यो भुक्तानी प्रमाणीकरण फंक्सनका लागि युनिट टेस्ट लेखी कुनै सुरक्षा कमजोरी छ कि जाँच गर्नुहोस्।'
      }
    ],
    extraScenarios: [
      {
        id: 'ch8_deep_q3',
        questionEn: 'A civil contractor asks an LLM to calculate final rebar thickness for a 5-story Kathmandu apartment without structural software or an engineer. Which zone is this?',
        questionNe: 'एक निर्माण ठेकेदारले ५ तले भवनको डन्डी मोटाइ इन्जिनियर बिना ए-आइ सँग सोधेर तय गर्न खोज्छन्। यो कुन क्षेत्र हो?',
        optionsEn: [
          'Safe Green Zone',
          'Critical Red Zone — AVOID (Must be done by licensed structural engineer & verified CAD/FEA)',
          'Marketing Funnel Zone',
          'Audio Narration Zone'
        ],
        optionsNe: [
          'सुरक्षित हरियो क्षेत्र',
          'खतरनाक रातो क्षेत्र — कदापि ए-आइ मा मात्र भर नपर्ने (लाइसेन्स प्राप्त इन्जिनियर अनिवार्य)',
          'मार्केटिङ क्षेत्र',
          'अडियो क्षेत्र'
        ],
        correctIndex: 1,
        explanationEn: 'Life-safety structural engineering calculations cannot rely on probabilistic token prediction.',
        explanationNe: 'भवन र जीवन सुरक्षाका गणना कहिल्यै सम्भावित भाषा अनुमानमा छोड्नु हुँदैन।'
      },
      {
        id: 'ch8_deep_q4',
        questionEn: 'Before asking a public web chatbot to improve a confidential corporate lease agreement, what 30-second habit protects your company?',
        questionNe: 'सार्वजनिक च्याटबटमा गोप्य भाडा सम्झौता सुधार्नुअघि कुन ३०-सेकेन्डको बानीले डेटा सुरक्षित राख्छ?',
        optionsEn: [
          'Replace real names, PAN numbers, and exact bank details with placeholders like [COMPANY_A]',
          'Share your email password alongside the contract',
          'Upload unmasked citizenship scans',
          'Tweet the contract first'
        ],
        optionsNe: [
          'वास्तविक नाम, प्यान र बैंक खाताको सट्टा [COMPANY_A] जस्ता कोड राख्ने',
          'इमेल पासवर्ड पनि सँगै राख्ने',
          'नागरिकताको फोटो सँगै अपलोड गर्ने',
          'पहिले सामाजिक सञ्जालमा राख्ने'
        ],
        correctIndex: 0,
        explanationEn: 'Masking personally identifiable info lets you benefit from legal phrasing improvements with zero identity leak.',
        explanationNe: 'निजी पहिचान लुकाएर पाठ सुधार गर्दा कम्पनीको गोपनीयता पूर्ण रूपमा सुरक्षित रहन्छ।'
      }
    ],
    contestChallenge: {
      titleEn: 'Author a Sector AI Red/Green Charter',
      titleNe: 'उद्योगका लागि हरियो/रातो ए-आइ सुरक्षा नीति निर्माण',
      briefEn: 'Write a 1-page AI Usage Policy for either a Nepal Hospital, Construction Firm, or Software Company defining 3 Green tasks, 3 Red forbidden tasks, and 1 PII masking rule.',
      briefNe: 'अस्पताल, निर्माण कम्पनी वा सफ्टवेयर कार्यालय मध्ये एक छानी ३ हरियो काम, ३ रातो निषेधित काम र १ गोपनीयता नियम सहितको कार्यनीति लेख्नुहोस्।',
      criteriaEn: [
        'Clear operational separation between Green drafting and Red liability decisions',
        'Practical PII / API key sanitization rule',
        'Actionable escalation path to qualified human reviewer'
      ],
      criteriaNe: [
        'हरियो मस्यौदा र रातो दायित्व निर्णयको स्पष्ट रेखा',
        'प्यान, पासवर्ड र पहिचान जोगाउने ठोस नियम',
        'योग्य व्यक्तिबाट अन्तिम स्वीकृति लिने प्रक्रिया'
      ],
      starterTemplateEn: 'Organization Type:\nGREEN (Allowed Daily):\n1.\n2.\n3.\nRED (Strictly Human / Avoid AI Solely):\n1.\n2.\n3.\nPrivacy Masking Rule:',
      starterTemplateNe: 'संस्थाको प्रकार:\nहरियो क्षेत्र (दैनिक सहयोग):\n१.\n२.\n३.\nरातो क्षेत्र (मानवीय निर्णय अनिवार्य):\n१.\n२.\n३.\nडेटा गोपनीयता नियम:',
      referenceSolutionEn: 'Org: Kathmandu Multi-Specialty Clinic. GREEN: 1) Translating discharge diet sheets into plain Nepali, 2) Summarizing anonymous feedback, 3) Drafting shift handover checklists. RED: 1) Unverified primary diagnosis, 2) Prescribing medicine dosage alone, 3) Uploading patient phone/records to public chats. Rule: Strip patient names & MRNs before any external cloud query.',
      referenceSolutionNe: 'संस्था: काठमाडौं क्लिनिक। हरियो: १) डिस्चार्ज खाना तालिका सरल नेपालीमा अनुवाद, २) सुझाव सारांश, ३) ड्युटी चेकलिस्ट। रातो: १) रोग निदान, २) औषधि मात्रा तोक्ने, ३) बिरामीको नाम/फोन सार्वजनिक च्याटमा राख्ने। नियम: नाम र नम्बर लुकाएर मात्र सहायता लिने।',
      xpReward: 180
    }
  },

  'ch-09-agents-vs-automation': {
    slideScriptsNe: [
      'अध्याय नौमा स्वागत छ—तह तीनको सुरुवात। यहाँ हामी साधारण अटोमेसन र स्वायत्त ए-आइ एजेन्ट बीचको अन्तर र दुवैको शक्तिशाली संयोजन सिक्छौं।',
      'प्रवाह चित्रमा हेर्नुहोस्: ट्रिगर र डाटा लेख्ने काम निश्चित अटोमेसनले गर्छ भने बीचको जटिल बुझाइ र वर्गीकरण ए-आइ एजेन्ट नोडले गर्छ।',
      'तीन अटोमेसन ढाँचाको तुलनात्मक तालिकामा किन हाइब्रिड मोडल अर्थात् पचासी प्रतिशत अटोमेसन प्लस पन्ध्र प्रतिशत ए-आइ मस्तिष्क व्यावसायिक उत्पादनमा विजेता बन्छ भन्ने देखाइएको छ।',
      'एजेन्ट एनाटोमी ल्याबमा मस्तिष्क, मेमोरी र औजार कसरी जोडिन्छन् प्रत्यक्ष चलाएर हेर्नुहोस्।',
      'चुनौती खण्डमा एक ग्राहक उजुरी र फिर्ता अनुरोध प्रणालीका लागि हाइब्रिड एजेन्ट खाका तयार पार्नुहोस्।',
      'अभ्यास प्रश्न र प्रोजेक्ट नोट पूरा गरी अगाडि बढ्नुहोस्।'
    ],
    slideScriptsEn: [
      'Welcome to Module 9—entering the Architect stage. Learn the real distinction between predictable workflow automation, autonomous AI agents, and the winning hybrid pattern.',
      'Follow the 4-node hybrid flow: Deterministic Trigger -> AI Reasoning Classifier -> Tool Lookup -> Guardrail Action.',
      'Compare reliability, cost, and safety across pure automation, pure agent loops, and 85/15 hybrid orchestration.',
      'Inspect Brain, Memory, and Tool execution inside the interactive Agent Anatomy Lab.',
      'Architect a hybrid customer escalation agent that cannot accidentally refund unlimited money.',
      'Complete the assessment and save your automation pattern.'
    ],
    deepDives: [
      {
        titleEn: 'Why 85% Fixed Pipes + 15% AI Brain Beats Pure Agents',
        titleNe: 'किन ८५% निश्चित पाइप + १५% ए-आइ मस्तिष्क नै उत्कृष्ट हुन्छ?',
        architectureEn: 'Pure autonomous agent loops can burn tokens, drift off path, or trigger unintended API calls. Wrapping a tightly scoped AI classification/extraction node inside deterministic webhook rails achieves 99% reliability.',
        architectureNe: 'पूर्ण स्वतन्त्र एजेन्टले कहिलेकाहीं अनावश्यक टोकन खर्च गर्न वा गलत कदम चाल्न सक्छ। तर निश्चित नियमको ट्र्याकभित्र सानो ए-आइ मस्तिष्क राख्दा प्रणाली ९९% भरपर्दो हुन्छ।',
        nepalPlaybookEn: 'Let webhooks handle database writes and WhatsApp sending; use AI strictly to classify Nepali intent and extract clean JSON fields.',
        nepalPlaybookNe: 'डाटाबेस र ह्वाट्सएप पठाउने काम निश्चित कोडले गरोस्; नेपाली सन्देश बुझेर JSON बनाउने काम मात्र ए-आइ लाई दिनुहोस्।',
        promptTemplateEn: 'Classify this customer message into [ORDER_STATUS, REFUND, NEW_BOOKING] and extract order_id. Return strict JSON.',
        promptTemplateNe: 'यो म्यासेजलाई [अर्डर_स्थिति, फिर्ता, नयाँ_बुकिङ] मा वर्गीकरण गरी अर्डर नम्बर JSON मा दिनुहोस्।'
      },
      {
        titleEn: 'Tool Calling (Function Calling) Architecture',
        titleNe: 'टुल कलिङ (Tool Calling): ए-आइ ले औजार चलाउने विधि',
        architectureEn: 'Rather than guessing live inventory or NRB rates, the LLM emits a structured tool request `{ tool: "check_stock", sku: "MOMOS-04" }`, waits for real backend JSON, and replies accurately.',
        architectureNe: 'ए-आइ ले मौज्दात वा मूल्य अनुमान नगरी पहिले `{ tool: "check_stock" }` भन्ने औजार चलाउँछ, सर्भरबाट साँचो उत्तर पाएपछि मात्र ग्राहकलाई जवाफ दिन्छ।',
        nepalPlaybookEn: 'Essential for Nepal e-commerce stores so AI never promises out-of-stock trekking jackets or wrong delivery dates.',
        nepalPlaybookNe: 'नेपाली अनलाइन पसलमा मौज्दात नभएको सामान छ भनी गलत वाचा हुन नदिन टुल कलिङ अनिवार्य छ।',
        promptTemplateEn: 'Available tools: getOrderStatus(orderId), checkStock(sku). Always call getOrderStatus before answering delivery questions.',
        promptTemplateNe: 'डिलिभरी मिति सोध्दा पहिले getOrderStatus औजार चलाएर मात्र जवाफ दिनुहोस्।'
      },
      {
        titleEn: 'Human-in-the-Loop Approval Gates',
        titleNe: 'संवेदनशील काममा मानवीय स्वीकृति गेट (Approval Gate)',
        architectureEn: 'High-impact side effects—refunds above NPR 2,000, deleting records, or mass SMS—pause in a pending queue until an owner taps Approve.',
        architectureNe: 'रू २,००० भन्दा माथिको रकम फिर्ता, फाइल मेटाउने वा हजारौं एस-एम-एस पठाउने काममा मालिकको एक क्लिक स्वीकृति पछि मात्र चल्ने गेट राख्नुहोस्।',
        nepalPlaybookEn: 'Send a concise summary card to the manager’s Telegram/WhatsApp with "Approve / Reject" before executing money transfers.',
        nepalPlaybookNe: 'रकम फिर्ता गर्नुअघि प्रबन्धकको ह्वाट्सएप/टेलिग्राममा "स्वीकृत गर्ने कि?" भनी बटन सहित सूचना पठाउनुहोस्।',
        promptTemplateEn: 'If refund_npr > 2000 -> set status = "PENDING_MANAGER_APPROVAL"; otherwise draft resolution notice.',
        promptTemplateNe: 'यदि रकम २,००० भन्दा बढी भए प्रबन्धक स्वीकृति क्युमा पठाउनू।'
      }
    ],
    extraScenarios: [
      {
        id: 'ch9_deep_q3',
        questionEn: 'What makes a true AI Agent fundamentally different from a basic Zapier/Cron rule?',
        questionNe: 'साधारण समयबद्ध नियमभन्दा वास्तविक ए-आइ एजेन्ट कुन कुरामा फरक हुन्छ?',
        optionsEn: [
          'It runs only once a year.',
          'It observes dynamic results, reasons which Tool to call next, and adapts its steps toward a goal.',
          'It uses no software APIs.',
          'It never accepts feedback.'
        ],
        optionsNe: [
          'यो वर्षमा एकपटक मात्र चल्छ।',
          'यसले परिस्थिति हेरी कुन औजार चलाउने भनी निर्णय गर्छ र नतिजाअनुसार अर्को कदम सच्याउँछ।',
          'यसमा ए-पि-आइ नै हुँदैन।',
          'यसले कुनै इनपुट लिँदैन।'
        ],
        correctIndex: 1,
        explanationEn: 'An agent closes a dynamic Observe -> Reason -> Act loop using external tools and memory.',
        explanationNe: 'अवलोकन, तर्क र औजार सञ्चालनको चक्र नै एजेन्टको मुख्य पहिचान हो।'
      },
      {
        id: 'ch9_deep_q4',
        questionEn: 'Why should an e-commerce support agent require Human-in-the-Loop approval for cash refunds over NPR 2,500?',
        questionNe: 'रू २,५०० भन्दा माथिको नगद फिर्तामा किन मानवीय स्वीकृति अनिवार्य राख्नुपर्छ?',
        optionsEn: [
          'To block prompt-injection tricks and protect company funds from costly mistakes.',
          'Because AI dislikes Nepali rupees.',
          'To make support slower without reason.',
          'Because webhooks cannot send numbers.'
        ],
        optionsNe: [
          'प्रम्प्ट-इन्जेक्सन धोका रोक्न र कम्पनीको रकम गलत निकासा हुनबाट जोगाउन।',
          'किनकि ए-आइ लाई नेपाली रूपैयाँ मन पर्दैन।',
          'बिना कारण ढिला गर्न।',
          'वेबहुकले अंक पठाउन नसक्ने भएर।'
        ],
        correctIndex: 0,
        explanationEn: 'Financial ceilings and human approval checkpoints isolate edge-case prompt attacks safely.',
        explanationNe: 'वित्तीय सीमा र मालिकको स्वीकृतिले साइबर धोका र गल्ती दुवैबाट जोगाउँछ।'
      }
    ],
    contestChallenge: {
      titleEn: 'Design a Safe Hybrid Escalation Agent',
      titleNe: 'सुरक्षित हाइब्रिड ग्राहक सहायता एजेन्ट खाका',
      briefEn: 'Blueprint a support workflow combining fixed automation + AI + human approval for a Nepali bus ticketing or courier service.',
      briefNe: 'नेपाली बस टिकट वा कुरियर सेवाका लागि निश्चित अटोमेसन, ए-आइ वर्गीकरण र मानवीय स्वीकृति जोडिएको सुरक्षित कार्यप्रवाह डिजाइन गर्नुहोस्।',
      criteriaEn: [
        'Uses deterministic lookup for ticket/tracking status (never guesses)',
        'Uses AI only for messy bilingual complaint extraction & polite reply draft',
        'Places explicit human approval gate before cancellation refunds'
      ],
      criteriaNe: [
        'टिकट वा पार्सल स्थिति निश्चित डाटाबेस टुलबाट मात्र जाँच',
        'ए-आइ केवल नेपाली-अंग्रेजी गुनासो बुझ्न र मस्यौदा लेख्न',
        'रकम फिर्ता र रद्द गर्नुअघि मानवीय स्वीकृति गेट'
      ],
      starterTemplateEn: '1. Trigger Webhook:\n2. AI Classifier & Extractor:\n3. Deterministic Tool Lookup:\n4. Guardrail / Approval Gate:\n5. Reply Dispatch:',
      starterTemplateNe: '१. ट्रिगर वेभहुक:\n२. ए-आइ वर्गीकरण नोड:\n३. निश्चित डाटाबेस टुल:\n४. मानवीय स्वीकृति गेट:\n५. ग्राहक उत्तर:',
      referenceSolutionEn: '1. WhatsApp message webhook fires. 2. Gemini Flash (Temp 0.1) extracts {pnr, issue_type, sentiment}. 3. Fixed API `getBusLocation(pnr)` retrieves real GPS & departure status. 4. If `issue_type === CANCEL_REFUND`, post summary card to Operations Manager Slack/Telegram for tap approval; else auto-reply real GPS status in warm Nepali.',
      referenceSolutionNe: '१. ह्वाट्सएप म्यासेज वेभहुक आउँछ। २. ए-आइ ले PNR नम्बर र समस्या प्रकार निकाल्छ। ३. निश्चित सिस्टमले वास्तविक बस लोकेसन डाटाबेसबाट ल्याउँछ। ४. यदि टिकट रद्द वा रकम फिर्ता माग हो भने प्रबन्धकको स्वीकृति क्युमा पठाउँछ, नत्र तुरुन्त सभ्य नेपालीमा समय पठाउँछ।',
      xpReward: 190
    }
  },

  'ch-10-build-automation-project': {
    slideScriptsNe: [
      'अध्याय दशमा स्वागत छ—यो प्रयोगात्मक अटोमेसन कार्यशाला हो। यहाँ हामी वेभहुक, ए-आइ जे-सन स्ट्रक्चरर, सिट वा सि-आर-एम डाटाबेस र तुरुन्त ह्वाट्सएप अलर्ट एउटै उत्पादन प्रणालीमा जोड्छौं।',
      'चार नोडको पूर्ण कार्यशाला प्रवाह हेर्नुहोस् र हरेक नोडको वास्तविक डेटा रूपान्तरण बुझ्नुहोस्।',
      'एन-एट-एन, मेक, गुगल एप्स स्क्रिप्ट र कस्टम सर्भर विकल्पहरूको लागत तथा नेपाल सहजता तुलना तालिकामा हेर्नुहोस्।',
      'अटोमेसन सिमुलेटर ल्याबमा अव्यवस्थित ग्राहक सन्देश पठाएर चारै चरण कसरी चल्छन् प्रत्यक्ष देख्नुहोस्।',
      'चुनौती खण्डमा एउटा गल्ती-सहनशील जे-सन स्किमा र फेल-सेफ अलर्ट प्रणाली बनाउनुहोस्।',
      'अभ्यास प्रश्न हल गरी आफ्नो वास्तविक वर्कफ्लो प्रोजेक्ट सुरक्षित गर्नुहोस्।'
    ],
    slideScriptsEn: [
      'Welcome to Module 10—our end-to-end Production Automation Workshop. Wire a live webhook capture node, an AI JSON structurer, deterministic database logging, and instant WhatsApp alerts.',
      'Step through each node in the four-stage production pipeline.',
      'Compare self-hosted n8n, Make, Google Apps Script ($0), and Node backends on cost and control.',
      'Run the live Automation Simulator Lab with messy Nepali inquiry messages.',
      'Engineer the retry fallback and clean JSON schema in this chapter’s contest.',
      'Verify your troubleshooting skills and record your production blueprint.'
    ],
    deepDives: [
      {
        titleEn: 'Strict JSON Schema Validation & Retry Fallbacks',
        titleNe: 'जे-सन स्किमा प्रमाणीकरण र फेल-सेफ ब्याकअप नियम',
        architectureEn: 'Production webhooks never trust raw text blindly. Validate types (phone digits, positive NPR amounts) via Zod/JSON Schema, routing malformed messages to a manual review sheet rather than crashing.',
        architectureNe: 'वास्तविक प्रणालीमा फोन नम्बर वा रकमको प्रकार मिलेन भने प्रणाली क्र्यास हुनुको साटो सुरक्षित म्यानुअल जाँच पानामा पठाउने व्यवस्था हुनुपर्छ।',
        nepalPlaybookEn: 'Even $0 Google Apps Script triggers can connect Google Forms -> Gemini Flash free API -> Google Sheets + Gmail alert in under 30 lines.',
        nepalPlaybookNe: 'बिना सर्भर खर्च गुगल एप्स स्क्रिप्टबाटै गुगल फारम, जेमिनी र गुगल सिट सिधै जोड्न सकिन्छ।',
        promptTemplateEn: 'Extract ONLY JSON matching { full_name: string, phone_np: string|null, service: string, budget_npr: number|null, urgency: "LOW"|"HIGH" }.',
        promptTemplateNe: '{ full_name, phone_np, service, budget_npr, urgency } मात्र भएको शुद्ध JSON दिनुहोस्।'
      },
      {
        titleEn: 'Idempotency: Preventing Duplicate WhatsApp Messages',
        titleNe: 'दोहोरिने म्यासेज र दोहोरो बिल रोक्ने प्रविधि (Idempotency)',
        architectureEn: 'Storing a unique `message_id` or `order_id` check before dispatching notifications ensures network retries never spam a customer twice.',
        architectureNe: 'प्रत्येक वेभहुक सन्देशको युनिक आइडी जाँच गरेपछि मात्र पठाउँदा इन्टरनेट समस्याले ग्राहकलाई दोहोरो म्यासेज वा दोहोरो बिल जाने खतरा हट्छ।',
        nepalPlaybookEn: 'Log `webhook_event_id` in Sheet Column A or Postgres unique constraint before sending any eSewa/WhatsApp update.',
        nepalPlaybookNe: 'सिट वा डाटाबेसमा इभेन्ट आइडी जाँच गरेर मात्र सूचना पठाउने नियम बनाउनुहोस्।',
        promptTemplateEn: 'IF exists(event_id) THEN return 200 OK early; ELSE process -> save -> notify.',
        promptTemplateNe: 'यदि यो event_id पहिले नै सुरक्षित छ भने दोहोर्याएर सन्देश नपठाउने।'
      },
      {
        titleEn: 'Self-Hosting n8n Affordably for Nepali Teams',
        titleNe: 'नेपाली टोलीका लागि सस्तो र स्वायत्त एन-एट-एन (n8n) होस्टिङ',
        architectureEn: 'Dockerized n8n on a $5–$6/mo VPS unlocks unlimited workflows, webhook execution logs, and custom JavaScript nodes without per-task SaaS fees.',
        architectureNe: 'मासिक $५–$६ को सानो भर्चुअल सर्भरमा n8n आफैं होस्ट गर्दा प्रति-कार्य शुल्क बिना नै असीमित अटोमेसन चलाउन सकिन्छ।',
        nepalPlaybookEn: 'Run n8n behind Cloudflare Tunnel or Nginx HTTPS so all office webhooks execute securely with minimal monthly spend.',
        nepalPlaybookNe: 'सानो VPS मा n8n चलाउँदा कार्यालयको सम्पूर्ण डाटाबेस र ए-पि-आइ अटोमेसन अति कम खर्चमा चल्छ।'
      ,
        promptTemplateEn: 'Webhook Node -> HTTP Request (Gemini 2.5 Flash) -> Switch Node (urgency === HIGH) -> Postgres / Sheets + Alert.',
        promptTemplateNe: 'वेभहुक -> जेमिनी HTTP अनुरोध -> स्विच जाँच -> गुगल सिट र अलर्ट।'
      }
    ],
    extraScenarios: [
      {
        id: 'ch10_deep_q3',
        questionEn: 'A Kathmandu clinic uses a webhook automation that occasionally retries twice on slow Wi-Fi. How do you stop it from booking duplicate appointments?',
        questionNe: 'ढिलो वाइफाइका कारण वेभहुक कहिलेकाहीं २ पटक चल्यो। एउटै बिरामीको दोहोरो बुकिङ कसरी रोक्ने?',
        optionsEn: [
          'Save and check a unique request/message ID (Idempotency Key) before writing or replying',
          'Restart the laptop every hour',
          'Increase Temperature to 1.0',
          'Remove the phone number column'
        ],
        optionsNe: [
          'डाटा सेभ गर्नुअघि युनिक म्यासेज आइडी (Idempotency Key) जाँच गर्ने',
          'हरेक घण्टा ल्यापटप रिस्टार्ट गर्ने',
          'टेम्परेचर १.० राख्ने',
          'फोन नम्बर स्तम्भ हटाउने'
        ],
        correctIndex: 0,
        explanationEn: 'Idempotency checks guarantee at-most-once execution regardless of network retries.',
        explanationNe: 'युनिक आइडी जाँचले नेटवर्क दोहोरिए पनि काम एकपटक मात्र हुने सुनिश्चित गर्छ।'
      },
      {
        id: 'ch10_deep_q4',
        questionEn: 'Which zero-dollar ($0) option lets a Nepali small business automate form->Gemini->Spreadsheet in 15 minutes with no VPS server?',
        questionNe: 'कुनै सर्भर खर्च ($०) बिना १५ मिनेटमै गुगल फारम, जेमिनी र गुगल सिट जोड्ने सबैभन्दा सरल माध्यम कुन हो?',
        optionsEn: [
          'Google Apps Script attached directly to Google Sheets',
          'Buying a $4,000 rack server',
          'Manual copy-pasting every night',
          'Photoshop Actions'
        ],
        optionsNe: [
          'गुगल सिटमै रहेको नि:शुल्क Google Apps Script',
          '४ हजार डलरको सर्भर किन्ने',
          'हरेक राति हातैले कपी-पेस्ट गर्ने',
          'फोटोसप चलाउने'
        ],
        correctIndex: 0,
        explanationEn: 'Google Apps Script runs natively inside Gmail/Sheets workspaces at zero hosting cost.',
        explanationNe: 'गुगल एप्स स्क्रिप्ट निःशुल्क र भरपर्दो भएकाले शुरुआती व्यवसायका लागि उत्तम छ।'
      }
    ],
    contestChallenge: {
      titleEn: 'Design a Crash-Proof Lead-to-Sheet Schema',
      titleNe: 'गल्ती-सहनशील अटोमेसन वेभहुक र जे-सन स्किमा प्रतियोगिता',
      briefEn: 'Given a messy inquiry: "Dai Pokhara 3 din hotel tour package kati parcha hola, ma Raju 9841000000", write the target JSON structure, validation rule, and owner notification message.',
      briefNe: '"दाइ पोखरा ३ दिन टुर प्याकेज कति पर्छ, म राजु ९८४१००००००" भन्ने सन्देशका लागि शुद्ध JSON ढाँचा, प्रमाणीकरण नियम र मालिकलाई जाने अलर्ट सन्देश लेख्नुहोस्।',
      criteriaEn: [
        'Valid typed JSON fields (name, city, duration_days, phone)',
        'Explicit validation check (e.g., 10-digit Nepal mobile format)',
        'Clean error fallback path if price tier is missing'
      ],
      criteriaNe: [
        'सही प्रकार सहितको JSON ढाँचा',
        'नेपाली १०-अंकको फोन नम्बर जाँच नियम',
        'मूल्य नखुलेको खण्डमा सुरक्षित वैकल्पिक कदम'
      ],
      starterTemplateEn: 'JSON Schema:\n{\n  ...\n}\nValidation Rule:\nFallback if missing info:\nWhatsApp Owner Alert:',
      starterTemplateNe: 'JSON ढाँचा:\n{\n  ...\n}\nप्रमाणीकरण नियम:\nअपुग जानकारी भए के गर्ने:\nमालिक अलर्ट सन्देश:',
      referenceSolutionEn: 'JSON: { "name": "Raju", "phone": "9841000000", "destination": "Pokhara", "days": 3, "tier": "UNSPECIFIED" }. Validation: Verify phone matches /^9[78]\\d{8}$/. Fallback: Auto-reply politely asking Standard vs Deluxe room preference. Alert: "New Lead: Raju (9841000000) · Pokhara 3D · Needs tier confirmation."',
      referenceSolutionNe: 'JSON: { "name": "Raju", "phone": "9841000000", "destination": "Pokhara", "days": 3 }. नियम: ९८/९७ बाट सुरु १० अंक जाँच। अपुग भए: कोठा स्तर (Standard/Deluxe) सोध्ने। अलर्ट: "नयाँ ग्राहक: राजु (९८४१००००००) - पोखरा ३ दिन।"',
      xpReward: 200
    }
  },

  'ch-11-generative-media-story-video': {
    slideScriptsNe: [
      'अध्याय एघारमा स्वागत छ—जहाँ कथा, दृश्य, प्राकृतिक आवाज र गतिशील भिडियोलाई एउटै कथा-भिडियो कार्यशालामा जोडिन्छ।',
      'चार चरणको मिडिया पाइपलाइन हेर्नुहोस्: स्क्रिप्ट विभाजन, स्थिर पात्र सहितको इमेज प्रम्प्ट, प्राकृतिक न्युरल भ्वाइसओभर र अन्तिम भिडियो सम्पादन।',
      'निःशुल्क र व्यावसायिक जेनेरेटिभ मिडिया टुल्सको सूची र विश्वसनीयता नियम अध्ययन गर्नुहोस्।',
      'मिडिया प्रम्प्टर मिनी-ल्याबमा पात्र स्थिर राखेर नेपाली सांस्कृतिक वा शैक्षिक कथा दृश्य तयार पार्नुहोस्।',
      'चुनौती खण्डमा साठी-सेकेन्डको नेपाली लोककथा वा प्रविधि सचेतना भिडियोको पूर्ण स्टोरीबोर्ड बनाउनुहोस्।',
      'अभ्यास प्रश्न हल गरी आफ्नो सिर्जनात्मक नोट सुरक्षित गर्नुहोस्।'
    ],
    slideScriptsEn: [
      'Welcome to Module 11. Learn the end-to-end generative storytelling pipeline—from scene scripts and character consistency sheets to natural neural TTS voiceovers and video editing.',
      'Follow the 4-step studio pipeline from story arc to final assembled video.',
      'Review our curated toolbelt across image generation, TTS voiceovers, and timeline assembly.',
      'Craft consistent scene prompts in the interactive Media Prompter Lab.',
      'Produce a 4-scene 60-second Nepali story-video production sheet in the contest challenge.',
      'Test your media architecture skills in the knowledge check.'
    ],
    deepDives: [
      {
        titleEn: 'Maintaining Visual Character Consistency Across 10 Scenes',
        titleNe: '१० वटै दृश्यमा एउटै पात्रको अनुहार र पहिरन कसरी स्थिर राख्ने?',
        architectureEn: 'Defining a reusable Character Anchor Block ("10-year-old Nepali girl, crimson wool cardigan, round wire glasses, soft Himalayan morning light") plus fixed reference images prevents characters morphing every shot.',
        architectureNe: 'प्रत्येक दृश्यमा पात्रको उमेर, कपडा, कपाल र प्रकाशको एउटै निश्चित विवरण दोहोर्याएर वा रिफरेन्स इमेज राखेर बनाउँदा पात्रको रूप बदलिँदैन।',
        nepalPlaybookEn: 'Perfect for Nepali children’s folklore animations, tourism explainers, and health awareness reels.',
        nepalPlaybookNe: 'नेपाली बाल कथा, पर्यटन प्रवर्द्धन र स्वास्थ्य सचेतना रिल्स बनाउँदा अति प्रभावकारी।',
        promptTemplateEn: '[CHARACTER ANCHOR] walking across a stone courtyard in Bhaktapur during golden hour, warm editorial 35mm film grain, 16:9.',
        promptTemplateNe: '[पात्र विवरण जस्ताको तस्तै] भक्तपुरको इँटा आँगनमा बिहानी घाममा हिँडिरहेको दृश्य, ३५ एम-एम चलचित्र शैली।'
      },
      {
        titleEn: 'Natural Bilingual Voiceover Cadence (No Robotic Pause)',
        titleNe: 'रोबोट जस्तो होइन, प्राकृतिक आवाज र पज (Pause) मिलाउने कला',
        architectureEn: 'Using explicit punctuation, short breath phrases, and phonetic spelling for English acronyms keeps neural TTS delivery smooth and human.',
        architectureNe: 'लामा वाक्यलाई अल्पविराम र पूर्णविराममा बाँड्ने तथा संक्षिप्त शब्दलाई स्पष्ट उच्चारण शैलीमा लेख्दा ए-आइ आवाज वास्तविक प्रस्तोता जस्तै सुनिन्छ।',
        nepalPlaybookEn: 'Script short 12-word sentences with crisp commas so Gemini neural TTS breathes naturally across Nepali explanations.',
        nepalPlaybookNe: 'एउटा वाक्य १२ शब्दभित्र छरितो लेख्दा जेमिनी न्युरल आवाज अत्यन्त मधुर र स्पष्ट सुनिन्छ।',
        promptTemplateEn: 'Voice Cue: Warm calm storyteller. Script: "नमस्ते साथीहरू। आज हामी एउटा सानो पहाडी गाउँको कथा सुन्नेछौं..."',
        promptTemplateNe: 'वाचन शैली: शान्त र आत्मीय कथावाचक। छोटो वाक्य र स्पष्ट विराम।'
      },
      {
        titleEn: 'Ethics, Watermarks & Cultural Authenticity',
        titleNe: 'नैतिकता, प्रतिलिपि सुरक्षा र मौलिक नेपाली संस्कृति',
        architectureEn: 'Never clone real people’s faces or voices without explicit written consent, and avoid generic caricatures by describing genuine Nepali architecture, textiles, and landscapes.',
        architectureNe: 'कसैको अनुमति बिना अनुहार वा आवाज नक्कल गर्नु हुँदैन; साथै काल्पनिक दृश्य होइन, वास्तविक नेपाली वास्तुकला र भेषभूषाको सही वर्णन गर्नुपर्छ।',
        nepalPlaybookEn: 'Label synthetic educational videos transparently and keep voice clones strictly permission-only.',
        nepalPlaybookNe: 'शैक्षिक भिडियोमा सफा श्रेय उल्लेख गरी कसैको निजी आवाज अनुकरण नगर्ने नीति राख्नुहोस्।',
        promptTemplateEn: 'Authentic details: Newari carved wooden jhyal window, brass gagri, terraced mustard hills, photoreal documentary lens.',
        promptTemplateNe: 'मौलिक विवरण: कलात्मक नेवारी काठे झ्याल, तामाको गाग्री, पहेँलो तोरीबारी र प्राकृतिक प्रकाश।'
      }
    ],
    extraScenarios: [
      {
        id: 'ch11_deep_q3',
        questionEn: 'Why do characters often change faces between Scene 1 and Scene 2 in AI story videos, and how do creators prevent it?',
        questionNe: 'कथा-भिडियो बनाउँदा दृश्य १ र दृश्य २ मा पात्रको अनुहार किन बदलिन्छ र कसरी स्थिर राखिन्छ?',
        optionsEn: [
          'They lock a fixed Character Anchor description + reference frame across every scene prompt.',
          'They delete all adjectives and leave prompts blank.',
          'They switch resolution randomly every second.',
          'They turn off voice audio.'
        ],
        optionsNe: [
          'प्रत्येक दृश्यमा एउटै स्थिर पात्र विवरण र रिफरेन्स इमेज प्रयोग गरिन्छ।',
          'सबै विशेषण हटाइन्छ।',
          'हरेक सेकेन्ड रिजोल्युसन बदलिन्छ।',
          'अडियो बन्द गरिन्छ।'
        ],
        correctIndex: 0,
        explanationEn: 'Consistent character descriptors combined with image references hold visual identity steady across cuts.',
        explanationNe: 'स्थिर पात्र विवरण र रिफरेन्स इमेजले कथाभर एउटै पात्र जोगाउँछ।'
      },
      {
        id: 'ch11_deep_q4',
        questionEn: 'What makes a neural Nepali voiceover sound engaging instead of monotonous?',
        questionNe: 'नेपाली न्युरल भ्वाइसओभर रोबोट जस्तो नसुनिई आकर्षक सुन्न मुख्य उपाय के हो?',
        optionsEn: [
          '300-word run-on sentences with zero punctuation',
          'Short conversational sentences, natural commas, and clean phonetic pronunciation of acronyms',
          'Writing everything in emojis',
          'Playing at 3.0x speed'
        ],
        optionsNe: [
          'बिना विराम ३०० शब्दको एउटै लामो वाक्य',
          'छोटा संवाद वाक्य, प्राकृतिक अल्पविराम र संक्षिप्त शब्दको स्पष्ट लेखाइ',
          'केवल इमोजी मात्र राख्ने',
          '३ गुणा छिटो गतिमा बजाउने'
        ],
        correctIndex: 1,
        explanationEn: 'Speech pacing relies heavily on sentence length and clear punctuation cues.',
        explanationNe: 'छोटो वाक्य र सही विराम चिन्हले आवाजमा स्वाभाविक उतारचढाव ल्याउँछ।'
      }
    ],
    contestChallenge: {
      titleEn: '60-Second Nepali Storyboard Challenge',
      titleNe: '६०-सेकेन्ड नेपाली कथा-भिडियो स्टोरीबोर्ड चुनौती',
      briefEn: 'Create a 3-scene storyboard (Scene Visual Prompt + Character Anchor + 1-sentence Nepali Voiceover Script) for either: (A) Cyber-scam awareness for parents, OR (B) Promoting Mustang tourism.',
      briefNe: '(क) अभिभावकका लागि अनलाइन ठगी सचेतना, वा (ख) मुस्ताङ पर्यटन प्रवर्द्धन सम्बन्धी ३-दृश्यको पूर्ण स्टोरीबोर्ड (दृश्य प्रम्प्ट + नेपाली भ्वाइसओभर) तयार पार्नुहोस्।',
      criteriaEn: [
        'Consistent Character Anchor across all 3 scenes',
        'Specific camera framing, lighting, and cultural setting',
        'Clean, natural spoken Nepali narration per scene'
      ],
      criteriaNe: [
        'तीनै दृश्यमा पात्रको पहिचान स्थिर',
        'क्यामेरा कोण, प्रकाश र नेपाली परिवेश स्पष्ट',
        'सहज वाचन योग्य नेपाली संवाद'
      ],
      starterTemplateEn: 'Character Anchor:\nScene 1 (Visual + Audio):\nScene 2 (Visual + Audio):\nScene 3 (Visual + Audio):',
      starterTemplateNe: 'स्थिर पात्र विवरण:\nदृश्य १ (चित्र प्रम्प्ट + नेपाली संवाद):\nदृश्य २ (चित्र प्रम्प्ट + नेपाली संवाद):\nदृश्य ३ (चित्र प्रम्प्ट + नेपाली संवाद):',
      referenceSolutionEn: 'Anchor: Friendly 32-year-old Nepali guide Maya in teal fleece jacket & woven scarf. Scene 1: Sunrise over Kagbeni monastery valley, wide 16:9. Audio: "मुस्ताङको बिहानी हिउँ र हावासँगै कथा सुरु हुन्छ।" Scene 2: Maya sipping warm sea-buckthorn tea in stone lodge, medium shot. Audio: "यहाँको स्थानीय स्वाद र न्यानो आतिथ्य अविस्मरणीय छ।" Scene 3: Prayer flags fluttering above trail, drone pull-back. Audio: "यस सिजनमा मुस्ताङ यात्राको सही योजना बनाउनुहोस्।"',
      referenceSolutionNe: 'पात्र: निलो ज्याकेट लगाएकी नेपाली गाइड माया। दृश्य १: कागबेनी उपत्यकामा सूर्योदय। संवाद: "मुस्ताङको बिहानी हिउँ र हावासँगै सुरु हुन्छ।" दृश्य २: स्थानीय चिया पिउँदै गरेको दृश्य। संवाद: "यहाँको स्वाद र आतिथ्य अविस्मरणीय छ।" दृश्य ३: लुङ्दर फर्फराएको दृश्य। संवाद: "यसपटकको यात्रा मुस्ताङबाट सुरु गरौं।"',
      xpReward: 185
    }
  },

  'ch-12-free-apis-openrouter-local-ai': {
    slideScriptsNe: [
      'अध्याय बाह्र—अन्तिम आर्किटेक्ट मास्टरक्लासमा स्वागत छ। यहाँ डलर कार्ड नहुँदा पनि गुगल ए-आइ स्टुडियो, ओपनराउटर र आफ्नै ल्यापटपमा ओलामा मार्फत शून्य डलरमा कसरी शक्तिशाली ए-आइ चलाउने भन्ने पूर्ण विधि सिकिन्छ।',
      'चार निःशुल्क र सेल्फ-होस्ट मार्ग हेर्नुहोस्: क्लाउड ए-पि-आइ का लागि गुगल ए-आइ स्टुडियो, खुला मोडलका लागि ओपनराउटर र ग्रोक, र शतप्रतिशत अफलाइनका लागि ओलामा र कमफी-यु-आइ।',
      'हार्डवेयर गाइड तालिकाले ८ जि-बि, १६ जि-बि र २४ जि-बि ल्यापटपमा कुन-कुन मोडल सहज चल्छन् ठ्याक्कै बताउँछ।',
      'लोकल हार्डवेयर ल्याबमा आफ्नो कम्प्युटरको RAM छानी सिधै कपी गर्न मिल्ने ओलामा कमान्ड प्राप्त गर्नुहोस्।',
      'अन्तिम प्रतियोगितामा नेपालको एक कार्यालय वा विद्यार्थी समूहका लागि पूर्ण शून्य-डलर स्वायत्त ए-आइ सेटअप गाइड तयार पार्नुहोस्।',
      'क्विज पूरा गरी अन्तिम प्रमाणीकरण परीक्षा र प्रमाणपत्रतर्फ अघि बढ्नुहोस्!'
    ],
    slideScriptsEn: [
      'Welcome to Module 12—our culminating Architect class. Master running production-grade AI for $0 without a dollar card using Google AI Studio, OpenRouter free tiers, and local Ollama.',
      'Step through the four sovereign stacks: Google AI Studio, OpenRouter & Groq, Ollama offline chat, and ComfyUI offline image generation.',
      'Inspect the exact hardware RAM and GPU matrix for 8GB, 16GB, and 24GB+ computers.',
      'Select your laptop RAM in the Local Hardware Lab to generate ready-to-run terminal commands.',
      'Architect a complete zero-cost, offline-capable AI toolkit for a Nepali college club or SME.',
      'Complete Module 12 and unlock your Final Certification Exam!'
    ],
    deepDives: [
      {
        titleEn: 'Google AI Studio + OpenRouter `:free` Dual Routing',
        titleNe: 'गुगल ए-आइ स्टुडियो र ओपनराउटरको दोहोरो निःशुल्क राउटिङ',
        architectureEn: 'Both expose standard HTTPS endpoints with generous daily free limits—allowing developers in Nepal to build real React/Node apps before spending $1 abroad.',
        architectureNe: 'डलर कार्ड बिना नै गुगल ए-आइ स्टुडियो र ओपनराउटरका `:free` मोडलहरूबाट दैनिक सफ्टवेयर अभ्यास र प्रोटोटाइप नि:शुल्क बनाउन सकिन्छ।',
        nepalPlaybookEn: 'Put `GEMINI_API_KEY` strictly on your Express/Next server (never in browser JS), with OpenRouter `:free` or Groq as an automatic failover.',
        nepalPlaybookNe: 'API की सधैं ब्याकएन्ड सर्भरमा गोप्य राख्नुहोस् र बफरका रूपमा ओपनराउटर जोड्नुहोस्।',
        promptTemplateEn: 'ollama pull qwen2.5:7b && ollama run qwen2.5:7b "नेपालमा साना व्यवसायका ३ फाइदा भन"',
        promptTemplateNe: 'टर्मिनलमा `ollama run qwen2.5:7b` चलाएर इन्टरनेट बिना नै ए-आइ सँग संवाद गर्न सकिन्छ।'
      },
      {
        titleEn: 'Offline RAG on Laptop (Private Docs Without Internet)',
        titleNe: 'आफ्नै ल्यापटपमा निजी फाइल पढ्ने अफलाइन प्रणाली (Local RAG)',
        architectureEn: 'Pairing Ollama (`qwen2.5:7b` + `nomic-embed-text`) with OpenWebUI or AnythingLLM lets you chat with sensitive tax PDFs cleanly off-grid.',
        architectureNe: 'ओलामा सँग AnythingLLM वा OpenWebUI जोड्दा तपाईंले कार्यालयका गोप्य फाइलहरू इन्टरनेट बन्द गरेरै सोधपुछ गर्न सक्नुहुन्छ।',
        nepalPlaybookEn: 'Ideal during rural fieldwork, remote treks, or high-security legal/medical offices in Kathmandu.',
        nepalPlaybookNe: 'विकट क्षेत्र, दुर्गम विद्यालय र गोप्य कानुनी कार्यालयका लागि वरदान समान प्रविधि।',
        promptTemplateEn: '1) Install Ollama -> 2) Pull nomic-embed-text & qwen2.5:7b -> 3) Drop PDF into OpenWebUI Documents tab.',
        promptTemplateNe: '१) ओलामा इन्स्टल -> २) qwen2.5:7b डाउनलोड -> ३) OpenWebUI मा PDF अपलोड।'
      },
      {
        titleEn: 'Running Flux / SDXL Offline With ComfyUI',
        titleNe: 'इन्टरनेट बिना आफ्नै जि-पि-यु मा चित्र निर्माण (ComfyUI)',
        architectureEn: 'Node-based ComfyUI runs SDXL cleanly on 8GB VRAM and Flux Schnell FP8 on 12GB–16GB VRAM with total control over seeds and styles.',
        architectureNe: 'ComfyUI ले ८–१६ जि-बि ग्राफिक्स कार्डमा पूर्ण नियन्त्रण सहित असीमित पोस्टर र कथा चित्र अफलाइन बनाउँछ।',
        nepalPlaybookEn: 'Great for local print studios, book illustrators, and game developers avoiding recurring monthly image subscriptions.',
        nepalPlaybookNe: 'मासिक डलर शुल्क बिना किताब चित्रण र डिजाइन स्टुडियो चलाउन अत्यन्त उपयोगी।',
        promptTemplateEn: 'ComfyUI Workflow: CheckpointLoader (Flux Schnell FP8) -> CLIP Text Encode -> KSampler (4 steps) -> VAEDecode.',
        promptTemplateNe: 'Flux Schnell मा मात्र ४ चरण (Steps) मा अति छिटो उच्च गुणस्तरीय चित्र निस्कन्छ।'
      }
    ],
    extraScenarios: [
      {
        id: 'ch12_deep_q3',
        questionEn: 'Where MUST your Google Gemini or OpenRouter API keys live in any production web app?',
        questionNe: 'कुनै पनि वेब एप बनाउँदा ए-आइ API Key कहाँ सुरक्षित राख्नुपर्छ?',
        optionsEn: [
          'Hardcoded inside browser React buttons so anyone can steal it in DevTools',
          'Strictly inside server-side environment variables (.env) behind `/api/*` backend proxy routes',
          'Committed directly to a public GitHub README',
          'Printed on the footer'
        ],
        optionsNe: [
          'ब्राउजरको React फाइलभित्र ताकि जो-कोहीले सजिलै चोर्न सकून्',
          'केवल सर्भर-साइड `.env` भित्र `/api/*` सुरक्षित ब्याकएन्ड राउटमा',
          'सार्वजनिक गिटहब README मा',
          'वेबसाइटको फुटरमा'
        ],
        correctIndex: 1,
        explanationEn: 'Server-side secrets protect your quota and billing from being drained by external scrapers.',
        explanationNe: 'ए-पि-आइ की सधैं ब्याकएन्ड सर्भरमा राख्दा मात्र तपाईंको कोटा सुरक्षित रहन्छ।'
      },
      {
        id: 'ch12_deep_q4',
        questionEn: 'Which combination lets a student with a 16GB RAM laptop run private document chat 100% offline with zero monthly fees?',
        questionNe: '१६ जि-बि RAM भएको ल्यापटपमा मासिक शुल्क बिना र इन्टरनेट बिना नै निजी PDF सँग कुरा गर्न कुन जोडी उत्तम हुन्छ?',
        optionsEn: [
          'Ollama (Qwen 2.5 7B / Llama 3.1 8B) + OpenWebUI / AnythingLLM',
          'Microsoft Paint + Notepad',
          'A $200/mo cloud-only enterprise plan',
          'Printing every PDF onto paper'
        ],
        optionsNe: [
          'ओलामा (Qwen 2.5 / Llama 8B) र OpenWebUI / AnythingLLM',
          'पेन्ट र नोटप्याड',
          'मासिक २०० डलरको क्लाउड प्लान',
          'सबै फाइल प्रिन्ट गर्ने'
        ],
        correctIndex: 0,
        explanationEn: 'Ollama handles fast local model execution while OpenWebUI/AnythingLLM index PDFs into local vectors cleanly.',
        explanationNe: 'ओलामा र OpenWebUI ले १६ जि-बि ल्यापटपमै पूर्ण अफलाइन र निजी फाइल च्याट सम्भव बनाउँछन्।'
      }
    ],
    contestChallenge: {
      titleEn: 'Architect a Zero-Dollar Sovereign AI Lab',
      titleNe: 'अन्तिम चुनौती: कलेज वा संस्थाका लागि शून्य-डलर स्वायत्त ए-आइ प्रयोगशाला',
      briefEn: 'Draft a complete setup specification for a Nepali college club or SME running on 16GB laptops with no international credit card: specify Cloud Free Tier, Offline Chat Stack, and Security Rule.',
      briefNe: 'अन्तर्राष्ट्रिय डलर कार्ड नभएको नेपाली कलेज क्लब वा सानो कम्पनीका लागि १६ जि-बि ल्यापटपमा चल्ने क्लाउड निःशुल्क विकल्प, अफलाइन च्याट स्ट्याक र सुरक्षा नियम सहितको पूरा खाका तयार पार्नुहोस्।',
      criteriaEn: [
        'Combines Google AI Studio / OpenRouter `:free` with Ollama offline backup',
        'Matches 7B–8B quantized models accurately to 16GB hardware',
        'Enforces server-side API key security & private document hygiene'
      ],
      criteriaNe: [
        'क्लाउड निःशुल्क टियर र ओलामा अफलाइन ब्याकअपको सही संयोजन',
        '१६ जि-बि मेमोरी अनुसार ७-बी/८-बी मोडल छनोट',
        'ए-पि-आइ की सर्भरमा सुरक्षित राख्ने स्पष्ट नियम'
      ],
      starterTemplateEn: '1. Cloud Free Tier ($0):\n2. Offline Local Stack (16GB RAM):\n3. Document & Privacy Rule:\n4. API Security Rule:',
      starterTemplateNe: '१. क्लाउड निःशुल्क टियर ($०):\n२. अफलाइन लोकल स्ट्याक (१६ जि-बि):\n३. गोपनीयता र फाइल नियम:\n४. API की सुरक्षा नियम:',
      referenceSolutionEn: '1. Cloud Free: Google AI Studio (Gemini Flash) + OpenRouter `:free` Llama 3.3 via Node backend. 2. Offline Stack: Install Ollama + `qwen2.5:7b` + `nomic-embed-text` paired with OpenWebUI for private Nepali PDF search. 3. Docs Rule: Sensitive PAN/tax PDFs stay strictly inside local OpenWebUI. 4. API Rule: Keys live exclusively in `.env` on server, never Vite client env vars.',
      referenceSolutionNe: '१. क्लाउड: गुगल ए-आइ स्टुडियो र ओपनराउटर `:free`। २. अफलाइन: ओलामामा `qwen2.5:7b` र OpenWebUI बाट निजी PDF च्याट। ३. फाइल नियम: प्यान र कर फाइल सधैं अफलाइन मात्र खोल्ने। ४. सुरक्षा: API की ब्याकएन्ड `.env` मा मात्र राख्ने।',
      xpReward: 250
    }
  }
};
