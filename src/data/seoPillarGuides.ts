export interface GuideSection {
  headingEn: string;
  headingNe: string;
  paragraphsEn: string[];
  paragraphsNe: string[];
  bulletsEn?: string[];
  bulletsNe?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface GuideFaq {
  questionEn: string;
  answerEn: string;
  questionNe: string;
  answerNe: string;
}

export type GuideCategory =
  | 'LLM Basics'
  | 'Free AI'
  | 'Learning'
  | 'Prompting'
  | 'Developers'
  | 'Nepal AI'
  | 'Nepal Tax'
  | 'Markets & EV';

export interface SeoPillarGuide {
  slug: string;
  category: GuideCategory;
  titleEn: string;
  titleNe: string;
  seoTitleEn: string;
  descriptionEn: string;
  descriptionNe: string;
  keywords: string;
  readingTimeMin: number;
  publishedDate: string;
  updatedDate: string;
  authorName: string;
  authorRole: string;
  authorUrl: string;
  summaryEn: string;
  summaryNe: string;
  takeawaysEn: string[];
  primaryTool?: {
    slug: string;
    href: string;
    labelEn: string;
    labelNe: string;
  };
  sections: GuideSection[];
  faqs: GuideFaq[];
  relatedLinks: Array<{ labelEn: string; labelNe: string; href: string }>;
}

export const SEO_PILLAR_GUIDES: SeoPillarGuide[] = [
  {
    slug: 'what-is-llm-how-ai-works',
    category: 'LLM Basics',
    titleEn: 'What Is an LLM & How Modern AI Works (Simple Bilingual Guide)',
    titleNe: 'LLM के हो र आधुनिक AI ले कसरी काम गर्छ? (सजिलो गाइड)',
    seoTitleEn: 'What Is an LLM & How AI Works? Simple Guide | NepalAI',
    descriptionEn:
      'Learn what a Large Language Model (LLM) is, how tokens, context windows, and hallucinations work, and how to use Gemini, Claude, ChatGPT, and open models safely.',
    descriptionNe:
      'लार्ज ल्याङ्ग्वेज मोडल (LLM), टोकन, कन्टेक्स्ट विन्डो र हेलुसिनेसन कसरी काम गर्छ भन्ने सजिलो नेपाली र अंग्रेजी गाइड।',
    keywords:
      'what is LLM, how AI works, large language model explained, AI tokens explained, context window, AI hallucination, learn AI in Nepali, LLM guide',
    readingTimeMin: 8,
    publishedDate: '2026-12-01',
    updatedDate: '2026-12-23',
    authorName: 'Prakash Suvedi',
    authorRole: 'Founder & Lead AI Architect, NepalAI.tech',
    authorUrl: 'https://prakashsuvedi.com.np',
    summaryEn:
      'A Large Language Model (LLM) is software trained on vast collections of text and code to predict the most useful next token in a sequence. Understanding tokens, context limits, and grounding lets anyone turn an AI chat box into a reliable daily assistant.',
    summaryNe:
      'लार्ज ल्याङ्ग्वेज मोडल (LLM) भनेको ठूलो मात्राको पाठ र कोडबाट सिकेर अर्को उपयुक्त शब्द (टोकन) अनुमान गर्ने आधुनिक सफ्टवेयर हो। टोकन र सन्दर्भ सीमा बुझेमा AI लाई दैनिक काममा भरपर्दो साथी बनाउन सकिन्छ।',
    takeawaysEn: [
      'LLMs read text as numeric tokens rather than whole words — Nepali Devanagari scripts often use more tokens than English.',
      'Context window is the AI model’s short-term working memory during a single conversation.',
      'Always verify tax, medical, legal, and financial facts against official sources because LLMs can sound confident while being wrong.',
    ],
    sections: [
      {
        headingEn: '1. How an LLM Actually Generates Answers',
        headingNe: '१. LLM ले उत्तर कसरी तयार गर्छ?',
        paragraphsEn: [
          'Unlike a traditional search engine that returns a list of web links, an LLM reads your prompt, splits it into small chunks called tokens, and calculates the probability of every possible next token using transformer neural networks.',
          'Because the model learned grammar, logic, code structure, and factual relationships across billions of documents, predicting one token at a time lets it write essays, translate Nepali and English, debug code, summarize contracts, and explain complex topics in plain words.',
        ],
        paragraphsNe: [
          'परम्परागत सर्च इन्जिनले वेबसाइटको सूची देखाउँछ भने LLM ले तपाईंको प्रश्नलाई टोकनमा टुक्र्याएर सबैभन्दा उपयुक्त अर्को शब्द अनुमान गर्दै पूरा उत्तर लेख्छ।',
          'यही कारणले LLM ले नेपाली-अंग्रेजी अनुवाद, कोड लेखन, निवेदन मस्यौदा र लामा कागजातको सारांश तुरुन्तै निकाल्न सक्छ।',
        ],
      },
      {
        headingEn: '2. Why Tokens Matter for Cost & Nepali Language Users',
        headingNe: '२. नेपाली प्रयोगकर्ताका लागि टोकन किन महत्वपूर्ण छ?',
        paragraphsEn: [
          'Most AI APIs bill per million input and output tokens. A short English sentence of 10 words might use 12–15 tokens, while the same sentence in Devanagari Nepali can use 25–45 tokens on older tokenizers.',
          'Modern multilingual models (such as Gemini and newer open-weight releases) handle Nepali much more efficiently. Giving concise prompts and asking for structured bullet replies can reduce token spending by 40–60%.',
        ],
        paragraphsNe: [
          'AI API को शुल्क टोकनको आधारमा लाग्छ। अंग्रेजीभन्दा देवनागरी नेपाली पाठमा केही पुराना मोडलले बढी टोकन खर्च गर्छन्।',
          'छोटो र स्पष्ट प्रम्प्ट दिँदा तथा बुँदागत उत्तर माग्दा ४०–६०% सम्म खर्च बचत हुन्छ।',
        ],
        table: {
          headers: ['Concept', 'Plain Meaning', 'Why It Matters'],
          rows: [
            ['Token', 'A piece of text (~0.75 English word)', 'Determines speed and API cost'],
            ['Context Window', 'Max tokens read in one session', 'Allows analyzing whole PDFs or codebases'],
            ['Temperature', 'Randomness setting (0.0 to 1.0)', 'Low for facts/tax, higher for creative writing'],
            ['RAG (Grounding)', 'Fetching verified docs before answering', 'Cuts false or outdated claims dramatically'],
          ],
        },
      },
      {
        headingEn: '3. Hallucinations & Safe Verification Habits',
        headingNe: '३. हेलुसिनेसन (गलत दाबी) बाट कसरी जोगिने?',
        paragraphsEn: [
          'When an LLM lacks up-to-date facts or clear context, it may invent a plausible-sounding citation, number, or tax slab. Engineers call this a hallucination.',
        ],
        paragraphsNe: [
          'कुनै विषयमा ताजा तथ्य नहुँदा AI ले विश्वस्त सुनिने गरी गलत संख्या वा नियम बताउन सक्छ — यसलाई हेलुसिनेसन भनिन्छ।',
        ],
        bulletsEn: [
          'Paste the real source document (or use a grounded calculator) instead of asking from memory.',
          'Ask the model: "List any assumptions you made and say I do not know if data is missing."',
          'Double-check IRD tax slabs, bank rates, contracts, and medical reports with official tools or professionals.',
        ],
        bulletsNe: [
          'अनुमान गर्नुभन्दा वास्तविक कागजात पेस्ट गरेर प्रश्न सोध्नुहोस्।',
          'प्रमाणित गणना र आधिकारिक स्रोत (NRB, IRD, SEBON) सँग सधैं भिडाउनुहोस्।',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do I need coding knowledge to learn LLMs?',
        answerEn:
          'No. You can start with zero coding experience using plain Nepali or English prompts in NepalAI’s free 9-level AI Academy, then optionally add automation and APIs later.',
        questionNe: 'LLM सिक्न कोडिङ जान्नै पर्छ?',
        answerNe:
          'पर्दैन। बिना कोडिङ नेपाली वा अंग्रेजी प्रम्प्टबाट सुरु गरेर पछि अटोमेसन र API सिक्न सकिन्छ।',
      },
      {
        questionEn: 'Which LLM is best for Nepali language tasks?',
        answerEn:
          'Gemini, Claude, ChatGPT, and newer DeepSeek/Qwen models all support Nepali well; Gemini often stands out for long documents, images, and Devanagari OCR, while Claude excels at structured writing and coding.',
        questionNe: 'नेपाली भाषाका लागि कुन LLM राम्रो हुन्छ?',
        answerNe:
          'नेपाली अनुवाद, OCR र लामा कागजातका लागि Gemini राम्रो मानिन्छ भने कोडिङ र लेखनमा Claude र सामान्य काममा ChatGPT उपयोगी हुन्छन्।',
      },
    ],
    relatedLinks: [
      { labelEn: 'Start Free 9-Level AI Academy', labelNe: 'निःशुल्क AI एकेडेमी सुरु गर्नुहोस्', href: '/learn' },
      { labelEn: 'Explore Free AI Hub', labelNe: 'निःशुल्क AI हब हेर्नुहोस्', href: '/free-ai' },
      { labelEn: 'Try Devanagari OCR Tool', labelNe: 'देवनागरी OCR उपकरण', href: '/tools/nepali-ocr' },
    ],
  },
  {
    slug: 'free-ai-chat-nepal-guide',
    category: 'Free AI',
    titleEn: 'Free AI Chat & Best Free AI Tools (No Dollar Card Needed)',
    titleNe: 'निःशुल्क AI च्याट र उत्कृष्ट AI उपकरणहरू (डलर कार्ड बिना)',
    seoTitleEn: 'Free AI Chat & Free AI Tools Guide (No Card) | NepalAI',
    descriptionEn:
      'Compare the best free AI chat platforms, generous free API tiers, eSewa/Khalti alternatives, and local offline AI tools that work without a credit card.',
    descriptionNe:
      'डलर कार्ड बिना चल्ने उत्कृष्ट निःशुल्क AI च्याट, फ्री API र अफलाइन AI उपकरणहरूको तुलना र प्रयोग विधि।',
    keywords:
      'free AI chat, best free AI tools, free AI without credit card, AI in Nepal without dollar card, HamroAI chat, ChatGPT free vs Gemini free vs Claude free',
    readingTimeMin: 7,
    publishedDate: '2026-12-03',
    updatedDate: '2026-12-23',
    authorName: 'Prakash Suvedi',
    authorRole: 'Founder & Lead AI Architect, NepalAI.tech',
    authorUrl: 'https://prakashsuvedi.com.np',
    summaryEn:
      'You do not need a paid subscription or a $500 prepaid dollar card to use powerful AI daily. Between free web chat tiers, HamroAI bilingual chat on NepalAI, OpenRouter free models, and offline Ollama apps, students and professionals can cover 90% of workflows at $0 cost.',
    summaryNe:
      'दैनिक AI प्रयोग गर्न महँगो शुल्क वा डलर कार्ड अनिवार्य छैन। निःशुल्क वेब च्याट, NepalAI को हाम्रो AI च्याट, OpenRouter फ्री मोडल र अफलाइन Ollama बाट ९०% काम शून्य खर्चमा गर्न सकिन्छ।',
    takeawaysEn: [
      'Combine 2–3 free web AI chats instead of paying for a single expensive plan on day one.',
      'Use free API tiers responsibly for learning, prototypes, and small personal automations.',
      'Track any paid plan with NRB bank spread (3%) and 2% DST before spending your annual $500 card limit.',
    ],
    sections: [
      {
        headingEn: '1. Best Free AI Chat Options Compared',
        headingNe: '१. उत्कृष्ट निःशुल्क AI च्याटहरूको तुलना',
        paragraphsEn: [
          'Free tiers evolve fast, but every major assistant now offers generous everyday access for reading, drafting, brainstorming, and coding help.',
        ],
        paragraphsNe: [
          'आजभोलि हरेक प्रमुख AI संस्थाले लेखन, अध्ययन र कोडिङका लागि निःशुल्क योजना उपलब्ध गराएका छन्।',
        ],
        table: {
          headers: ['Platform', 'Best Free Strength', 'Nepali Support', 'Card Required?'],
          rows: [
            ['HamroAI (NepalAI.tech)', 'Nepali + Romanized daily helper & Nepal rules', 'Native Bilingual', 'No'],
            ['Google Gemini (Free)', 'Long context, images, study help', 'Strong', 'No'],
            ['ChatGPT (Free)', 'Broad everyday Q&A and drafting', 'Good', 'No'],
            ['Claude (Free)', 'Clear writing, careful reasoning, coding', 'Good', 'No'],
            ['DeepSeek / OpenRouter :free', 'Reasoning & API learning experiments', 'Good', 'No'],
            ['Ollama (Local Desktop)', '100% offline & private open-weight models', 'Model-dependent', 'No'],
          ],
        },
      },
      {
        headingEn: '2. How to Stretch Your $500 Dollar Card Limit',
        headingNe: '२. $500 डलर कार्ड सीमा कसरी जोगाउने?',
        paragraphsEn: [
          'In Nepal, prepaid USD cards are capped at $500 per fiscal year under NRB guidelines. Before subscribing to a $20/month service (which costs roughly 3% bank spread + 2% Digital Services Tax), estimate your true NPR cost with our FX & AI Subscription Auditor.',
        ],
        paragraphsNe: [
          'नेपालमा वार्षिक $500 डलर कार्ड सीमा छ। कुनै सशुल्क AI सदस्यता लिनुअघि ३% बैंक स्प्रेड र २% DST सहितको वास्तविक नेपाली रुपैयाँ खर्च हिसाब गर्नुहोस्।',
        ],
      },
      {
        headingEn: '3. Safety Rules for Free AI Chat Tools',
        headingNe: '३. निःशुल्क AI च्याट चलाउँदा ध्यान दिनुपर्ने सुरक्षा नियम',
        paragraphsEn: [
          'Never paste passwords, banking OTPs, private citizenship scans, or confidential client contracts into public free chat boxes. Remove personal names or account numbers before asking for summaries.',
        ],
        paragraphsNe: [
          'पासवर्ड, OTP, गोप्य नागरिकता विवरण वा ग्राहकको निजी करार कहिल्यै सार्वजनिक AI च्याटमा नराख्नुहोस्।',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is free AI chat safe for students and small businesses?',
        answerEn:
          'Yes for learning, brainstorming, translation, and drafting templates — just avoid uploading sensitive personal IDs, OTP codes, or private financial statements.',
        questionNe: 'के विद्यार्थी र साना व्यवसायका लागि निःशुल्क AI च्याट सुरक्षित छ?',
        answerNe:
          'सिकाइ, मस्यौदा र अनुवादका लागि सुरक्षित छ। तर OTP, पासवर्ड वा गोप्य व्यक्तिगत कागजात नराख्नुहोस्।',
      },
      {
        questionEn: 'Where can I compare 45+ AI tools verified for Nepal?',
        answerEn:
          'Browse the NepalAI Tools Directory at /directory to filter tools by free tier availability, eSewa/Khalti options, and dollar card requirements.',
        questionNe: 'नेपालमा चल्ने ४५+ AI उपकरण कहाँ हेर्ने?',
        answerNe:
          '/directory मा गएर निःशुल्क, eSewa/Khalti र डलर कार्ड अनुसार AI उपकरण छान्न सकिन्छ।',
      },
    ],
    relatedLinks: [
      { labelEn: 'Open Free AI Hub', labelNe: 'निःशुल्क AI हब', href: '/free-ai' },
      { labelEn: 'Browse 45+ AI Tools Directory', labelNe: '४५+ AI उपकरण डाइरेक्टरी', href: '/directory' },
      { labelEn: 'Calculate Dollar Card & NRB Forex', labelNe: 'NRB विनिमय र डलर कार्ड हिसाब', href: '/tools/forex' },
    ],
  },
  {
    slug: 'free-ai-learning-roadmap',
    category: 'Learning',
    titleEn: 'Free AI Learning Roadmap: 9 Levels from Zero to AI Builder',
    titleNe: 'निःशुल्क AI सिकाइ रोडम्याप: शून्यदेखि AI बिल्डरसम्म (९ तह)',
    seoTitleEn: 'Free AI Learning Roadmap: Zero to AI Builder | NepalAI',
    descriptionEn:
      'Follow a free 9-level bilingual AI learning roadmap from prompt basics and token savings to AI agents, automation, studio narration, and offline packs.',
    descriptionNe:
      'नेपाली र अंग्रेजीमा ९ तहको निःशुल्क AI सिकाइ रोडम्याप — आधारभूत प्रम्प्टदेखि AI एजेन्ट र अटोमेसनसम्म।',
    keywords:
      'free AI learning, learn AI free, AI roadmap 2026, learn AI in Nepali, AI course free certificate, AI agents tutorial, beginner AI roadmap',
    readingTimeMin: 9,
    publishedDate: '2026-12-05',
    updatedDate: '2026-12-23',
    authorName: 'Prakash Suvedi',
    authorRole: 'Founder & Lead AI Architect, NepalAI.tech',
    authorUrl: 'https://prakashsuvedi.com.np',
    summaryEn:
      'Most learners quit AI courses because they jump straight into complex math. This practical 9-level roadmap builds real workplace skill week by week — completely free in both Nepali and English.',
    summaryNe:
      'जटिल गणितबाट सुरु गर्दा धेरैले बीचमै AI सिकाइ छोड्छन्। यो व्यावहारिक ९-तह रोडम्यापले सजिलो नेपाली र अंग्रेजीमा हप्ता-हप्तामा वास्तविक सीप सिकाउँछ।',
    takeawaysEn: [
      'Start with plain-language mental models and daily time-saving prompts before touching APIs.',
      'Download per-level offline study packs (notes, diagrams, audio) to learn on slow mobile data.',
      'Finish every level by building one tiny real project — such as an invoice summarizer or study tutor.',
    ],
    sections: [
      {
        headingEn: 'The 9-Level Structured Learning Path',
        headingNe: '९-तह सिकाइ पाठ्यक्रम',
        paragraphsEn: [
          'Every level in the NepalAI Academy pairs simple explanations, glossary tooltips, visual diagrams, warm Nepali/English audio narration, and quick quizzes.',
        ],
        paragraphsNe: [
          'NepalAI एकेडेमीका प्रत्येक तहमा सजिला उदाहरण, शब्दार्थ टुलटिप, चित्र, नेपाली/अंग्रेजी अडियो र क्विज समावेश छन्।',
        ],
        table: {
          headers: ['Stage', 'Focus Area', 'Practical Outcome'],
          rows: [
            ['Levels 0–2', 'AI Foundations, Tokens & Clear Prompting', 'Cut daily writing and study time in half'],
            ['Levels 3–4', 'Model Choice, Cost Control & Work Playbooks', 'Pick the right free or low-cost model'],
            ['Levels 5–6', 'AI Agents, RAG & Workflow Automation', 'Automate repetitive office and business tasks'],
            ['Levels 7–8', 'Multimodal Media, Local AI & Real Deployment', 'Ship private, reliable AI tools for Nepal'],
          ],
        },
      },
      {
        headingEn: 'How to Learn Faster on Mobile Data',
        headingNe: 'मोबाइल डाटामा छिटो कसरी सिक्ने?',
        paragraphsEn: [
          'Inside the Academy, learners can install the NepalAI app to their home screen and save per-level offline study packs containing concise lesson notes, diagrams, and cached audio for uninterrupted commuting or low-network study.',
        ],
        paragraphsNe: [
          'नेपालएआई एप फोनको होम स्क्रिनमा राखेर प्रति-तह अफलाइन स्टडी प्याक (नोट, चित्र र अडियो) सेभ गरी इन्टरनेट बिना पनि पढ्न सकिन्छ।',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is the NepalAI Learning Academy really free?',
        answerEn:
          'Yes. All 9 levels, glossary tooltips, diagrams, quizzes, and offline study packs are currently free to access in both Nepali and English.',
        questionNe: 'के NepalAI एकेडेमी साँच्चै निःशुल्क छ?',
        answerNe:
          'हो, अहिले सबै ९ तह, शब्दार्थ, चित्र, क्विज र अफलाइन स्टडी प्याक निःशुल्क छन्।',
      },
      {
        questionEn: 'How many minutes per day do I need?',
        answerEn:
          'Just 20–30 minutes a day is enough to complete a lesson, quiz, and small prompt practice exercise.',
        questionNe: 'दैनिक कति समय दिनुपर्छ?',
        answerNe:
          'दिनको २०–३० मिनेट दिएर एउटा पाठ, क्विज र प्रम्प्ट अभ्यास पूरा गर्न सकिन्छ।',
      },
    ],
    relatedLinks: [
      { labelEn: 'Open AI Learning Academy', labelNe: 'AI सिकाइ एकेडेमी खोल्नुहोस्', href: '/learn' },
      { labelEn: 'Read Prompt Engineering Playbook', labelNe: 'प्रम्प्ट इन्जिनियरिङ गाइड', href: '/guides/prompt-engineering-playbook' },
      { labelEn: 'Read What Is an LLM Guide', labelNe: 'LLM के हो गाइड', href: '/guides/what-is-llm-how-ai-works' },
    ],
  },
  {
    slug: 'prompt-engineering-playbook',
    category: 'Prompting',
    titleEn: 'Prompt Engineering Complete Guide (Copy-Paste Templates)',
    titleNe: 'प्रम्प्ट इन्जिनियरिङ पूरा गाइड (कपी-पेस्ट टेम्पलेट सहित)',
    seoTitleEn: 'Prompt Engineering Guide & Templates (EN/NE) | NepalAI',
    descriptionEn:
      'Master prompt engineering with the RTCO formula (Role, Task, Context, Output), few-shot examples, verification checks, and Nepali/English templates.',
    descriptionNe:
      'RTCO सूत्र (Role, Task, Context, Output) सहित प्रभावकारी प्रम्प्ट लेख्ने तरिका र नेपाली-अंग्रेजी टेम्पलेटहरू।',
    keywords:
      'prompt engineering guide, AI prompt templates, ChatGPT prompts Nepali, Gemini prompts, RTCO prompt formula, few-shot prompting, learn prompting free',
    readingTimeMin: 7,
    publishedDate: '2026-12-08',
    updatedDate: '2026-12-23',
    authorName: 'Prakash Suvedi',
    authorRole: 'Founder & Lead AI Architect, NepalAI.tech',
    authorUrl: 'https://prakashsuvedi.com.np',
    summaryEn:
      'Great AI answers rarely come from magic buzzwords — they come from clear structure. Use the 4-part RTCO formula (Role, Task, Context, Output) to get consistent, accurate answers from any LLM.',
    summaryNe:
      'राम्रो AI उत्तर जादुई शब्दले होइन, स्पष्ट संरचनाले आउँछ। जुनसुकै LLM बाट सटीक उत्तर पाउन RTCO सूत्र (Role, Task, Context, Output) प्रयोग गर्नुहोस्।',
    takeawaysEn: [
      'Specify Role + Task + Context + Output Format in every important prompt.',
      'Provide 1–2 short examples (few-shot) whenever you want a specific tone or Nepali phrasing.',
      'End critical prompts with a verification instruction: list missing facts instead of guessing.',
    ],
    sections: [
      {
        headingEn: '1. The RTCO Prompt Formula',
        headingNe: '१. RTCO प्रम्प्ट सूत्र',
        paragraphsEn: [
          'Weak prompt: "Write a Nepal tax explanation." Strong prompt: "Act as a patient Nepal tax educator (Role). Explain Section 95Ka 5% IT export TDS (Task) for a freelance developer earning $1,500/month via bank wire (Context). Respond in 5 short Nepali bullet points with one worked NPR example and note this is educational guidance (Output)."',
        ],
        paragraphsNe: [
          'कमजोर प्रम्प्टको सट्टा भूमिका, काम, सन्दर्भ र उत्तरको ढाँचा (बुलेट, तालिका वा पत्र) स्पष्ट तोक्दा उत्तर धेरै गुणा राम्रो आउँछ।',
        ],
      },
      {
        headingEn: '2. High-Value Prompt Patterns',
        headingNe: '२. काम लाग्ने प्रम्प्ट ढाँचाहरू',
        paragraphsEn: [
          'Combine these reusable habits for writing, learning, coding, and data extraction.',
        ],
        paragraphsNe: [
          'लेखन, अध्ययन, कोडिङ र डाटा निकाल्न यी सरल अभ्यास दोहोर्‍याउनुहोस्।',
        ],
        bulletsEn: [
          'Role-Play Tutor: "Teach me tokens like I am a high-school student in Kathmandu using a momo shop analogy."',
          'Strict JSON Extractor: "Extract invoice_no, date, pan, subtotal, vat_13, total into valid JSON only."',
          'Critique Loop: "Review this draft and list the 3 weakest arguments before rewriting it concisely."',
        ],
        bulletsNe: [
          'सरल उदाहरण माग्नुहोस्: "काठमाडौंको मोमो पसलको उदाहरण दिएर बुझाऊ।"',
          'JSON ढाँचा माग्नुहोस्: बिल वा फारमबाट सही विवरण निकाल्न सजिलो हुन्छ।',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does prompt engineering work in Nepali Devanagari and Romanized Nepali?',
        answerEn:
          'Yes. Most modern LLMs understand both Devanagari and Romanized Nepali, though specifying your preferred output language explicitly ("Reply in clean Unicode Nepali") produces the best consistency.',
        questionNe: 'के रोमन नेपाली र देवनागरी दुवैमा प्रम्प्ट लेख्न मिल्छ?',
        answerNe:
          'मिल्छ। उत्तर कुन भाषामा चाहिन्छ स्पष्ट उल्लेख गर्दा (जस्तै: "सरल युनिकोड नेपालीमा उत्तर देऊ") उत्कृष्ट नतिजा आउँछ।',
      },
    ],
    relatedLinks: [
      { labelEn: 'Practice in AI Academy', labelNe: 'AI एकेडेमीमा अभ्यास गर्नुहोस्', href: '/learn' },
      { labelEn: 'Draft Ward Letters with Roman Nepali', labelNe: 'रोमन नेपाली निवेदन स्टुडियो', href: '/tools/ward-letter' },
    ],
  },
  {
    slug: 'openrouter-ollama-free-apis',
    category: 'Developers',
    titleEn: 'OpenRouter Free APIs & Offline Ollama Setup Guide',
    titleNe: 'OpenRouter फ्री API र अफलाइन Ollama सेटअप गाइड',
    seoTitleEn: 'OpenRouter Free APIs & Local Ollama Guide | NepalAI',
    descriptionEn:
      'Build AI apps and study locally at zero cost using OpenRouter free-tier endpoints and offline Ollama models on laptops without sending private data to the cloud.',
    descriptionNe:
      'OpenRouter का फ्री API र अफलाइन Ollama मोडल प्रयोग गरी निजी डाटा सुरक्षित राख्दै शून्य खर्चमा AI एप बनाउने गाइड।',
    keywords:
      'OpenRouter free models, Ollama tutorial, run LLM locally, offline AI laptop, free AI API developers, local AI privacy, Nepal AI developers',
    readingTimeMin: 8,
    publishedDate: '2026-12-10',
    updatedDate: '2026-12-23',
    authorName: 'Prakash Suvedi',
    authorRole: 'Founder & Lead AI Architect, NepalAI.tech',
    authorUrl: 'https://prakashsuvedi.com.np',
    summaryEn:
      'Developers and students can prototype full AI applications without paying monthly API bills by pairing OpenRouter free-tier models with local quantized models running through Ollama on an everyday 8GB–16GB laptop.',
    summaryNe:
      'OpenRouter को फ्री टियर र सामान्य ल्यापटपमा चल्ने अफलाइन Ollama मोडल मिलाएर बिना मासिक शुल्क पूर्ण AI एप बनाउन र सिक्न सकिन्छ।',
    takeawaysEn: [
      'Use Ollama with 3B–8B quantized models for 100% offline privacy, summaries, and coding drills.',
      'Use OpenRouter free models for experimenting with larger reasoning and multilingual models via an OpenAI-compatible API.',
      'Always keep API keys server-side in environment variables — never commit keys inside frontend JavaScript.',
    ],
    sections: [
      {
        headingEn: '1. Hardware Guide for Local Ollama Models',
        headingNe: '१. ल्यापटप RAM अनुसार कुन Ollama मोडल छान्ने?',
        paragraphsEn: [
          'Quantized 4-bit models shrink memory usage so laptops with modest RAM can still generate crisp answers offline.',
        ],
        paragraphsNe: [
          '4-bit क्वान्टाइज्ड मोडलले कम RAM भएको ल्यापटपमा पनि अफलाइन उत्तर दिन सक्छ।',
        ],
        table: {
          headers: ['Available RAM', 'Recommended Model Size', 'Best Use Case'],
          rows: [
            ['8 GB RAM', '3B – 4B quantized', 'Fast summaries, study notes, short drafts'],
            ['16 GB RAM', '7B – 9B quantized', 'Coding help, RAG testing, Nepali/English tasks'],
            ['32 GB+ RAM', '14B – 32B quantized', 'Deep reasoning, local agents, document pipelines'],
          ],
        },
      },
      {
        headingEn: '2. Security Rule: Keep API Keys on the Server',
        headingNe: '२. API कि (Key) सधैं सर्भरमा सुरक्षित राख्नुहोस्',
        paragraphsEn: [
          'Even when experimenting with free APIs, route calls through a backend endpoint (such as Express or a serverless function) with rate limits and input validation. Never place private API keys directly inside browser client code.',
        ],
        paragraphsNe: [
          'फ्री API भए तापनि API कि कहिल्यै ब्राउजरको फ्रन्टएन्ड कोडमा नराख्नुहोस्; सधैं ब्याकएन्ड सर्भरबाट कल गर्नुहोस्।',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Ollama work completely without internet?',
        answerEn:
          'Yes. After downloading a model file once, Ollama runs locally on your CPU or GPU with zero internet connection and zero token bills.',
        questionNe: 'के Ollama इन्टरनेट बिना नै चल्छ?',
        answerNe:
          'चल्छ। एकपटक मोडल डाउनलोड गरेपछि बिना इन्टरनेट र बिना शुल्क सधैं अफलाइन चलाउन सकिन्छ।',
      },
    ],
    relatedLinks: [
      { labelEn: 'Visit Free AI Hub', labelNe: 'निःशुल्क AI हब', href: '/free-ai' },
      { labelEn: 'Open AI Academy Advanced Levels', labelNe: 'एकेडेमी एडभान्स तह', href: '/learn' },
      { labelEn: 'Enterprise AI Consulting', labelNe: 'संस्थागत AI परामर्श', href: '/consulting' },
    ],
  },
  {
    slug: 'ai-for-nepal-business-tax-life',
    category: 'Nepal AI',
    titleEn: 'Practical AI for Nepal: Tax, NEPSE, EV, Business & Daily Life',
    titleNe: 'नेपालमा व्यावहारिक AI: कर, NEPSE, EV, व्यवसाय र दैनिक जीवन',
    seoTitleEn: 'AI in Nepal: Tax, NEPSE, EV & Business Guide | NepalAI',
    descriptionEn:
      'Explore Nepal AI tools for IRD tax FY 2081/82, Section 95Ka 5% IT export TDS, NEPSE CGT, EV road tax, Khata OCR, contract audit, and Sarkari checklists.',
    descriptionNe:
      'नेपालका लागि उपयोगी AI औजारहरू: IRD आयकर, ५% IT निर्यात TDS, NEPSE CGT, EV कर, उधारो खाता OCR र सरकारी काम गाइड।',
    keywords:
      'AI in Nepal, Nepal tax calculator AI, Section 95Ka IT export Nepal, NEPSE CGT calculator, EV road tax Nepal, Udharo Khata scanner, Sarkari kaam guide',
    readingTimeMin: 8,
    publishedDate: '2026-12-12',
    updatedDate: '2026-12-23',
    authorName: 'Prakash Suvedi',
    authorRole: 'Founder & Lead AI Architect, NepalAI.tech',
    authorUrl: 'https://prakashsuvedi.com.np',
    summaryEn:
      'Generic global AI tools rarely know Nepal’s Bikram Sambat dates, Finance Act 2081/82 tax slabs, provincial EV kW road taxes, or SEBON broker tiers. Pairing AI language understanding with deterministic Nepal calculators gives households, traders, and businesses fast, auditable results.',
    summaryNe:
      'विदेशी AI लाई नेपालको वि.सं. मिति, आयकर स्ल्याब, प्रदेश EV कर र SEBON ब्रोकर कमिसन थाहा हुँदैन। NepalAI ले वास्तविक गणित र AI समझलाई एउटै मञ्चमा जोड्छ।',
    takeawaysEn: [
      'Use deterministic calculators for exact rupee numbers — never trust raw LLM mental math for taxes or NEPSE CGT.',
      'Combine Devanagari OCR and Romanized Nepali typing to save hours on ward letters, invoices, and credit ledgers.',
      'Switch totals effortlessly between NPR and USD across tax, forex, bullion, EV, and NEPSE tools.',
    ],
    primaryTool: {
      slug: 'daily-tools',
      href: '/daily-tools',
      labelEn: 'Launch All 15 Daily Tools',
      labelNe: 'सबै १५ दैनिक उपकरण खोल्नुहोस्',
    },
    sections: [
      {
        headingEn: 'Top Daily Nepal Workflows Powered by NepalAI',
        headingNe: 'नेपालमा दैनिक काम लाग्ने प्रमुख AI उपकरणहरू',
        paragraphsEn: [
          'Every utility below is free to run directly from your phone or desktop browser, with printable reports and offline calculator caching.',
        ],
        paragraphsNe: [
          'तलका सबै उपकरण मोबाइल र कम्प्युटर दुवैमा निःशुल्क र छिटो चलाउन सकिन्छ।',
        ],
        table: {
          headers: ['Use Case', 'Official Tool', 'Primary Benefit'],
          rows: [
            ['Salary & Freelance Tax', '/tools/income-tax', 'FY 2081/82 slabs, SSF, female rebate & Sec 95Ka'],
            ['Remote IT Remittance', '/tools/it-export', '5% / 1% final TDS + bank declaration letter'],
            ['Stock Market Trading', '/tools/nepse', 'SEBON 5-tier commission, CGT & break-even'],
            ['Electric Vehicles', '/tools/ev-tax', 'Provincial kW road tax, delay fine & NEA TOD'],
            ['Nepali Date & Tax Calendar', '/tools/nepali-date', 'Exact BS↔AD 2000–2090 BS, age & IRD deadlines'],
            ['Gold & Silver Audit', '/tools/bullion', 'Tola/gram, wastage, 2% luxury tax & 13% VAT'],
            ['Shop Credit Ledger', '/tools/khata-snap', 'Handwritten Udharo Khata OCR + reminders'],
            ['Rent & Loan Agreements', '/tools/contract-risk', 'Muluki Civil Code clause risk scan'],
            ['Medical Reports', '/tools/health-translator', 'Plain-language Nepali & English lab summary'],
            ['Government Offices', '/tools/sarkari-guide', 'Passport, NID, PAN & Ward checklists'],
          ],
        },
      },
    ],
    faqs: [
      {
        questionEn: 'Are NepalAI financial calculators a substitute for a CA or lawyer?',
        answerEn:
          'No. They are verified educational estimation tools based on published Finance Act, NRB, SEBON, and NEA schedules. Always confirm formal filings with a licensed Chartered Accountant or legal professional.',
        questionNe: 'के यी उपकरणहरू CA वा वकिलको विकल्प हुन्?',
        answerNe:
          'होइनन्। यी आधिकारिक निर्देशिकामा आधारित शैक्षिक अनुमान उपकरण हुन्; औपचारिक फाइलिङअघि CA वा विज्ञसँग पुष्टि गर्नुहोस्।',
      },
    ],
    relatedLinks: [
      { labelEn: 'Open All 15 Daily Tools', labelNe: 'सबै १५ दैनिक उपकरण', href: '/daily-tools' },
      { labelEn: 'Explore Live Nepal Trends', labelNe: 'लाइभ नेपाल ट्रेन्ड्स', href: '/trending/nepal' },
      { labelEn: 'Read Our Editorial & Verification Policy', labelNe: 'हाम्रो सम्पादकीय नीति', href: '/editorial-policy' },
    ],
  },
  {
    slug: 'nepal-income-tax-slabs-salary-guide',
    category: 'Nepal Tax',
    titleEn: 'Nepal Income Tax Slabs FY 2081/82 & Monthly Salary TDS Guide',
    titleNe: 'नेपाल आयकर स्ल्याब आ.व. २०८१/८२ र मासिक तलब TDS गाइड',
    seoTitleEn: 'Nepal Income Tax Slabs FY 2081/82 & Salary TDS | NepalAI',
    descriptionEn:
      'Calculate Nepal personal income tax for FY 2081/82, individual vs couple slabs, 1% SST vs SSF exemption, female 10% rebate, and monthly salary TDS.',
    descriptionNe:
      'आ.व. २०८१/८२ को एकल र दम्पती आयकर स्ल्याब, १% SST vs SSF छुट, १०% महिला कर छुट र मासिक तलब TDS गणना विधि।',
    keywords:
      'Nepal income tax slab 2081/82, Nepal salary TDS calculator, individual vs couple tax Nepal, SSF 1% SST exemption Nepal, female tax rebate Nepal',
    readingTimeMin: 8,
    publishedDate: '2026-12-16',
    updatedDate: '2026-12-24',
    authorName: 'Prakash Suvedi',
    authorRole: 'Founder & Lead AI Architect, NepalAI.tech',
    authorUrl: 'https://prakashsuvedi.com.np',
    summaryEn:
      'Under Nepal Income Tax Act and Finance Act 2081/82, resident individuals get NPR 500,000 basic exemption (NPR 600,000 for couples), followed by 10%, 20%, 30%, 36%, and 39% progressive slabs. Enrolled Social Security Fund (SSF) contributors are exempt from the 1% Social Security Tax on the first slab and can deduct up to NPR 500,000 in approved retirement contributions.',
    summaryNe:
      'नेपालको आ.व. २०८१/८२ अनुसार अविवाहितले रू. ५ लाख र दम्पतीले रू. ६ लाखसम्म १% सामाजिक सुरक्षा कर तिर्नुपर्छ (SSF मा आवद्ध भए १% लाग्दैन)। त्यसपछि क्रमशः १०%, २०%, ३०%, ३६% र ३९% कर स्ल्याब लागू हुन्छ।',
    takeawaysEn: [
      'Individual 1% bracket is NPR 0–500,000; Couple 1% bracket is NPR 0–600,000 (waived when enrolled in SSF).',
      'Deduct CIT / EPF / SSF (capped at 1/3rd of assessable income or NPR 300k/500k) and life/health insurance premiums before applying tax brackets.',
      'Female employees earning solely from employment receive an automatic 10% rebate on total computed income tax.',
    ],
    primaryTool: {
      slug: 'income-tax',
      href: '/tools/income-tax',
      labelEn: 'Open Nepal Salary & Income Tax Calculator',
      labelNe: 'नेपाल आयकर क्याल्कुलेटर खोल्नुहोस्',
    },
    sections: [
      {
        headingEn: '1. FY 2081/82 Progressive Tax Brackets (Individual vs Couple)',
        headingNe: '१. आ.व. २०८१/८२ आयकर स्ल्याब तालिका (अविवाहित र दम्पती)',
        paragraphsEn: [
          'Tax is always calculated on net taxable income after subtracting allowed retirement fund contributions (EPF/CIT up to NPR 300,000 or SSF up to NPR 500,000), life insurance (up to NPR 40,000), health insurance (up to NPR 20,000), and remote area allowances where applicable.',
        ],
        paragraphsNe: [
          'सञ्चय कोष/CIT (रू. ३ लाखसम्म) वा SSF (रू. ५ लाखसम्म), जीवन बीमा (रू. ४० हजार), स्वास्थ्य बीमा (रू. २० हजार) घटाएपछि बचेको करयोग्य आम्दानीमा मात्र स्ल्याब अनुसार कर लाग्छ।',
        ],
        table: {
          headers: ['Tax Band', 'Single Threshold', 'Couple Threshold', 'Tax Rate'],
          rows: [
            ['Band 1 (Base)', 'Up to NPR 500,000', 'Up to NPR 600,000', '1% (0% with SSF)'],
            ['Band 2', 'Next NPR 200,000', 'Next NPR 200,000', '10%'],
            ['Band 3', 'Next NPR 300,000', 'Next NPR 300,000', '20%'],
            ['Band 4', 'Next NPR 1,000,000', 'Next NPR 900,000', '30%'],
            ['Band 5 (Surcharge)', 'NPR 2M to 5M total', 'NPR 2M to 5M total', '36% (30% + 20% addl.)'],
            ['Band 6 (Top)', 'Above NPR 5,000,000', 'Above NPR 5,000,000', '39% (30% + 30% addl.)'],
          ],
        },
      },
      {
        headingEn: '2. Female Tax Rebate, Insurance Deductions & SSF Advantage',
        headingNe: '२. महिला कर छुट, बीमा कटौती र SSF को फाइदा',
        paragraphsEn: [
          'If a female taxpayer’s taxable income consists solely of employment remuneration and she files as an individual, Section 1(11) of Schedule-1 grants a 10% rebate on the resulting income tax (not applicable if electing couple status).',
        ],
        paragraphsNe: [
          'अविवाहित वा एकल करदाताको रूपमा रोजगारीबाट मात्र आम्दानी गर्ने महिला कर्मचारीले कुल आयकरमा १०% छुट पाउनुहुन्छ (दम्पती छनोट गर्दा यो छुट पाइँदैन)।',
        ],
        bulletsEn: [
          'Employee contribution of 11% + Employer 20% (total 31% of basic salary) in SSF saves 1% SST and raises retirement deduction ceiling to NPR 500,000.',
          'Dashain festival bonus (usually 1 month basic salary) counts inside annual assessable income — factor 13 months when checking year-end TDS.',
          'Exporting software or IT services? Check Section 95Ka flat 5% TDS before choosing progressive salary slabs.',
        ],
        bulletsNe: [
          'SSF मा आवद्ध हुँदा १% SST छुट र रू. ५ लाखसम्मको अवकाश कोष कटौती सीमा पाइन्छ।',
          'दशैं बोनस (१३ औं महिना) लाई पनि वार्षिक आम्दानीमा जोडेर TDS योजना बनाउनुहोस्।',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How do I estimate my exact monthly take-home salary in Nepal?',
        answerEn:
          'Enter your monthly basic salary, allowances, bonus, marital status, and EPF/SSF/CIT deductions in our /tools/income-tax calculator to view annual tax, monthly TDS, SSF savings, and net in-hand pay.',
        questionNe: 'मेरो मासिक हातमा आउने तलब कसरी हिसाब गर्ने?',
        answerNe:
          '/tools/income-tax मा मासिक तलब, भत्ता, बोनस र SSF/EPF विवरण राख्नेबित्तिकै मासिक TDS र हातमा आउने खुद तलब देख्न सकिन्छ।',
      },
      {
        questionEn: 'When should a married couple file as Couple vs two Singles?',
        answerEn:
          'If only one spouse earns an income, filing as a Couple raises the 1% band to NPR 600,000. If both spouses earn taxable salaries, filing separately gives each spouse a full NPR 500,000 base band plus separate insurance deductions.',
        questionNe: 'दम्पती र एकल मध्ये कुन रोज्दा कर कम लाग्छ?',
        answerNe:
          'एक जनाको मात्र आम्दानी छ भने दम्पती रोज्दा रू. ६ लाख बेस स्ल्याब पाइन्छ; दुवै जनाले कमाउनुहुन्छ भने छुट्टाछुट्टै एकल फाइल गर्दा धेरै बचत हुन्छ।',
      },
    ],
    relatedLinks: [
      { labelEn: 'Run Income Tax Calculator', labelNe: 'आयकर क्याल्कुलेटर चलाउनुहोस्', href: '/tools/income-tax' },
      { labelEn: 'Compare 5% IT Export Section 95Ka', labelNe: '५% IT निर्यात कर गाइड', href: '/guides/nepal-it-export-section-95ka-tds-guide' },
      { labelEn: 'Check IRD Tax Deadlines Calendar', labelNe: 'नेपाली कर पात्रो हेर्नुहोस्', href: '/tools/nepali-date' },
    ],
  },
  {
    slug: 'nepal-it-export-section-95ka-tds-guide',
    category: 'Nepal Tax',
    titleEn: 'Nepal 5% IT Export Tax (Section 95Ka) & Remittance Guide',
    titleNe: 'नेपाल ५% IT निर्यात कर (दफा ९५क) र विदेशी मुद्रा गाइड',
    seoTitleEn: 'Nepal 5% IT Export Tax Section 95Ka & Remittance | NepalAI',
    descriptionEn:
      'Understand Section 95Ka final withholding tax on Nepal software and freelance export earnings, 5% resident vs 1% export-service TDS, and bank declarations.',
    descriptionNe:
      'दफा ९५(क) अन्तर्गत सफ्टवेयर, रिमोट जब र फ्रिल्यान्स विदेशी आम्दानीमा लाग्ने ५% कर, बैंक घोषणा पत्र र भ्याट नियम गाइड।',
    keywords:
      'Section 95Ka Nepal tax, 5% IT export TDS Nepal, freelance tax Nepal USD, Upwork remote developer tax Nepal, foreign currency remittance bank letter',
    readingTimeMin: 7,
    publishedDate: '2026-12-17',
    updatedDate: '2026-12-24',
    authorName: 'Prakash Suvedi',
    authorRole: 'Founder & Lead AI Architect, NepalAI.tech',
    authorUrl: 'https://prakashsuvedi.com.np',
    summaryEn:
      'Resident individuals in Nepal receiving foreign currency for software development, consulting, design, or digital freelance services face a flat final 5% TDS withheld automatically by the Nepali bank upon inward remittance (reduced 1% / 2.5% brackets apply to registered specific BPO/export categories as amended). With Section 95Ka final withholding, remote earners avoid climbing into 20%–36% progressive brackets on those remittances.',
    summaryNe:
      'नेपालका बासिन्दा व्यक्तिले विदेशबाट सफ्टवेयर, डिजाइन वा फ्रिल्यान्स कामबापत बैंकमार्फत विदेशी मुद्रा भित्र्याउँदा बैंकले नै दफा ९५(क) अनुसार ५% अन्तिम कर कट्टी (TDS) गर्छ, जसले गर्दा उच्च आयकर स्ल्याबबाट जोगिन सकिन्छ।',
    takeawaysEn: [
      'Banks in Nepal withhold 5% (or applicable Section 95Ka rate) directly when converting USD/EUR freelance/IT inward wires into NPR.',
      'Exported digital services consumed outside Nepal are zero-rated (0% VAT), even when total volume exceeds normal thresholds.',
      'Keep clear client invoices, SWIFT receipts, and bank inward remittance certificates for PAN/IRD audit readiness.',
    ],
    primaryTool: {
      slug: 'it-export',
      href: '/tools/it-export',
      labelEn: 'Open Section 95Ka IT Export & Remittance Calculator',
      labelNe: 'दफा ९५(क) IT निर्यात कर क्याल्कुलेटर खोल्नुहोस्',
    },
    sections: [
      {
        headingEn: '1. Progressive Salary Tax vs Section 95Ka Final TDS',
        headingNe: '१. सामान्य आयकर स्ल्याब vs दफा ९५(क) अन्तिम कर',
        paragraphsEn: [
          'For a Nepali remote software engineer earning $2,500/month (~NPR 335,000/month, ~NPR 4.02M/year), regular progressive slabs would charge over NPR 950,000 in annual tax. Under Section 95Ka final withholding at 5%, total tax is roughly NPR 201,000 — saving hundreds of thousands in legal after-tax income.',
        ],
        paragraphsNe: [
          'मासिक $२,५०० (वार्षिक रू. ४० लाख+) कमाउने रिमोट डेभलपरले सामान्य आयकर स्ल्याबमा कर तिर्दा रू. ९.५ लाखभन्दा बढी तिर्नुपर्थ्यो भने दफा ९५(क) को ५% अन्तिम TDS ले कर मात्र रू. २ लाख वरिपरि सीमित हुन्छ।',
        ],
        table: {
          headers: ['Compliance Item', 'Requirement in Nepal', 'Practical Tip'],
          rows: [
            ['Bank TDS Deduction', '5% on inward IT / consulting remittance', 'Confirm PAN is linked to your bank account'],
            ['VAT Status on Exports', '0% Zero-Rated if consumed outside Nepal', 'Keep foreign client contract & SWIFT proof'],
            ['Bank Declaration Letter', 'Source-of-funds + Section 95Ka note', 'Generate ready letter inside /tools/it-export'],
            ['Local Nepali Clients', 'Taxed under standard 1%–39% / 15% rules', 'Track domestic vs export revenue separately'],
          ],
        },
      },
      {
        headingEn: '2. Avoiding Bank Compliance Holds on Foreign Wires',
        headingNe: '२. विदेशी मुद्रा आउँदा बैंक होल्ड कसरी रोक्ने?',
        paragraphsEn: [
          'Nepali commercial banks must verify the purpose of inward remittances under NRB anti-money-laundering circulars. Submitting a clean English/Nepali service agreement, monthly invoice, and Section 95Ka tax-purpose declaration letter clears wires within hours.',
        ],
        paragraphsNe: [
          'नेपाल राष्ट्र बैंकको नियमअनुसार बैंकलाई आम्दानीको स्रोत खुलाउनुपर्छ। सम्झौता पत्र, मासिक बिल र दफा ९५(क) घोषणा पत्र पठाएमा रकम छिटो खातामा आउँछ।',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Does Section 95Ka 5% TDS count as final tax for freelancers?',
        answerEn:
          'Yes — for resident natural persons receiving foreign exchange for prescribed software/consultancy/digital services through Nepali banking channels, Section 95Ka withholding acts as final tax on that remittance income.',
        questionNe: 'के दफा ९५(क) को ५% TDS अन्तिम कर हो?',
        answerNe:
          'हो, नेपाली बैंकमार्फत सफ्टवेयर, परामर्श वा डिजिटल सेवा निर्यातबापत आउने विदेशी मुद्रामा काटिने ५% कर व्यक्तिगत बासिन्दाका लागि अन्तिम कर मानिन्छ।',
      },
    ],
    relatedLinks: [
      { labelEn: 'Calculate Net Export Pay & Letter', labelNe: 'निर्यात आम्दानी र बैंक पत्र बनाउनुहोस्', href: '/tools/it-export' },
      { labelEn: 'Compare NRB USD/NPR Rates', labelNe: 'NRB विनिमय दर हेर्नुहोस्', href: '/tools/forex' },
      { labelEn: 'Read Salary Tax Slab Guide', labelNe: 'नेपाल आयकर स्ल्याब गाइड', href: '/guides/nepal-income-tax-slabs-salary-guide' },
    ],
  },
  {
    slug: 'nepse-broker-commission-cgt-guide',
    category: 'Markets & EV',
    titleEn: 'NEPSE Broker Commission Slabs, SEBON Fee & CGT Calculator Guide',
    titleNe: 'NEPSE ब्रोकर कमिसन, SEBON शुल्क र पुँजीगत लाभकर (CGT) गाइड',
    seoTitleEn: 'NEPSE Broker Commission, SEBON Fee & CGT Rates | NepalAI',
    descriptionEn:
      'Complete NEPSE share trading fee breakdown: 5-tier broker commission slabs, 0.015% SEBON fee, Rs 25 DP charge, and 5% vs 7.5% Capital Gains Tax (CGT).',
    descriptionNe:
      'NEPSE शेयर किनबेच शुल्क: ब्रोकर कमिसन स्ल्याब, ०.०१५% SEBON शुल्क, रू. २५ DP शुल्क र ५% वा ७.५% पुँजीगत लाभकर (CGT) पूरा विवरण।',
    keywords:
      'NEPSE broker commission rate, NEPSE CGT 5% vs 7.5%, SEBON fee 0.015%, MeroShare WACC DP charge, NEPSE break even calculator',
    readingTimeMin: 7,
    publishedDate: '2026-12-18',
    updatedDate: '2026-12-24',
    authorName: 'Prakash Suvedi',
    authorRole: 'Founder & Lead AI Architect, NepalAI.tech',
    authorUrl: 'https://prakashsuvedi.com.np',
    summaryEn:
      'Every NEPSE buy and sell transaction includes three fixed costs: tiered broker commission (0.36% down to 0.27%, minimum NPR 10), SEBON regulatory fee (0.015%), and CDS/MeroShare DP charge (NPR 25 per scrip per transaction). On profitable sales, individuals pay 7.5% Capital Gains Tax (CGT) for shares held under 365 days or 5% CGT for long-term holdings over 365 days.',
    summaryNe:
      'NEPSE मा शेयर किन्दा वा बेच्दा ब्रोकर कमिसन (०.३६% देखि ०.२७% सम्म), ०.०१५% SEBON शुल्क र रू. २५ DP शुल्क लाग्छ। नाफामा ३६५ दिनभन्दा कम राखेमा ७.५% र ३६५ दिनभन्दा बढी राखेमा ५% पुँजीगत लाभकर (CGT) लाग्छ।',
    takeawaysEn: [
      'Always calculate your true break-even price including both buy-side fees and sell-side fees (~0.8%–1.1% total round-trip drag).',
      'Holding shares for 366+ days drops individual CGT from 7.5% to 5% (saving a third of your tax bill).',
      'Update MeroShare My Purchase Source / WACC accurately after bonus or right shares so TMS/broker does not over-deduct CGT.',
    ],
    primaryTool: {
      slug: 'nepse',
      href: '/tools/nepse',
      labelEn: 'Open NEPSE Commission, WACC & CGT Calculator',
      labelNe: 'NEPSE कमिसन र CGT क्याल्कुलेटर खोल्नुहोस्',
    },
    sections: [
      {
        headingEn: '1. SEBON 5-Tier Equity Broker Commission & Taxes',
        headingNe: '१. SEBON ब्रोकर कमिसन स्ल्याब र शुल्क तालिका',
        paragraphsEn: [
          'SEBON revised equity brokerage rates downward across five turnover tiers. Institutional investors pay 10% CGT on realized gains, whereas retail individuals pay 5% (>365 days) or 7.5% (≤365 days).',
        ],
        paragraphsNe: [
          'कारोबार रकमअनुसार ब्रोकर कमिसन पाँच तहमा घट्दै जान्छ। संस्थागत लगानीकर्तालाई १०% CGT लाग्छ भने व्यक्तिगत लगानीकर्तालाई अवधिअनुसार ५% वा ७.५% लाग्छ।',
        ],
        table: {
          headers: ['Transaction Amount (NPR)', 'Broker Commission Rate', 'Extra Fixed Fees'],
          rows: [
            ['Up to NPR 50,000', '0.36% (min NPR 10)', '+ 0.015% SEBON + NPR 25 DP'],
            ['NPR 50,001 to 500,000', '0.33%', '+ 0.015% SEBON + NPR 25 DP'],
            ['NPR 500,001 to 2,000,000', '0.31%', '+ 0.015% SEBON + NPR 25 DP'],
            ['NPR 2,000,001 to 10,000,000', '0.27%', '+ 0.015% SEBON + NPR 25 DP'],
            ['Above NPR 10,000,000', '0.24%', '+ 0.015% SEBON + NPR 25 DP'],
          ],
        },
      },
      {
        headingEn: '2. Understanding Break-Even & WACC Averaging',
        headingNe: '२. ब्रेक-इभन मूल्य र WACC औसत गणना',
        paragraphsEn: [
          'Because DP fee (NPR 25 + NPR 25 = NPR 50 round-trip) hits small lots proportionally harder, selling a tiny 10-unit IPO lot right above NPR 100 needs a noticeable margin just to cover NPR 70+ combined buy/sell expenses.',
        ],
        paragraphsNe: [
          'सानो कित्ता (जस्तै १० कित्ता IPO) बेच्दा रू. २५-२५ दुवैतर्फ DP शुल्क लाग्ने भएकाले थोरै रकममा बिक्री गर्दा कुल शुल्क प्रतिशत अलि बढी देखिन्छ।',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much profit tax (CGT) applies on NEPSE IPO shares?',
        answerEn:
          'Individual investors pay 7.5% CGT if sold within 365 days of allotment/credit date, and 5% CGT if held longer than 365 days. Losses cannot automatically offset gains across brokers for individuals.',
        questionNe: 'IPO शेयर बेच्दा कति प्रतिशत लाभकर (CGT) लाग्छ?',
        answerNe:
          'बाँडफाँट भएको ३६५ दिनभित्र बेचेमा नाफाको ७.५% र ३६५ दिन कटेपछि बेचेमा ५% पुँजीगत लाभकर लाग्छ।',
      },
    ],
    relatedLinks: [
      { labelEn: 'Run Live NEPSE CGT Calculator', labelNe: 'NEPSE CGT क्याल्कुलेटर', href: '/tools/nepse' },
      { labelEn: 'Check Bullion & Gold Tola Rates', labelNe: 'सुनचाँदी तोला दर जाँच', href: '/tools/bullion' },
      { labelEn: 'Track Nepal Market Trends', labelNe: 'नेपाल बजार ट्रेन्ड्स', href: '/trending/nepal' },
    ],
  },
  {
    slug: 'nepal-ev-road-tax-charging-cost-guide',
    category: 'Markets & EV',
    titleEn: 'Nepal EV Road Tax Rates, Delay Fines & NEA Charging Cost Guide',
    titleNe: 'नेपाल EV सवारी कर, जरिवाना र NEA चार्जिङ खर्च गाइड',
    seoTitleEn: 'Nepal EV Road Tax Rates & NEA Charging Cost Guide | NepalAI',
    descriptionEn:
      'Compare Nepal Bagmati & provincial EV annual road tax by motor kW, delay fine schedule, NEA home vs DC fast-charging rates, and EV vs petrol savings.',
    descriptionNe:
      'बागमती र अन्य प्रदेशको मोटर kW अनुसारको EV सवारी कर, नवीकरण विलम्ब जरिवाना, NEA चार्जिङ खर्च र पेट्रोल गाडीसँग तुलना।',
    keywords:
      'Nepal EV road tax 2081/82, Bagmati province EV tax kW, NEA EV charging rate per kWh, BYD Atto 3 Tata Nexon road tax Nepal, EV vs petrol savings Nepal',
    readingTimeMin: 7,
    publishedDate: '2026-12-19',
    updatedDate: '2026-12-24',
    authorName: 'Prakash Suvedi',
    authorRole: 'Founder & Lead AI Architect, NepalAI.tech',
    authorUrl: 'https://prakashsuvedi.com.np',
    summaryEn:
      'Electric vehicle annual road tax in Nepal is structured by peak motor kilowatt (kW) rating across provincial Transport Management Offices (DotM). While Bagmati Province charges NPR 3,000–5,500 for most private 50–125 kW EVs, running electricity via NEA’s off-peak home tariff (~NPR 5.10/kWh) costs around NPR 0.90 per km — over 10× cheaper per kilometer than petrol cars.',
    summaryNe:
      'नेपालमा विद्युतीय सवारी (EV) को वार्षिक कर मोटर क्षमता (kW) अनुसार तोकिएको हुन्छ। घरको अफ-पिक NEA बिजुलीबाट चार्ज गर्दा प्रति किमी खर्च करिब रू. १ भन्दा कम पर्छ, जुन पेट्रोल गाडीभन्दा १० गुणा सस्तो हो।',
    takeawaysEn: [
      'Private electric cars pay annual kW road tax across brackets (≤50 kW, 51–125 kW, 126–200 kW, >200 kW) plus Bluebook renewal.',
      'Renewing within the fiscal grace window avoids progressive 5% → 10% → 20% → 32% late fines.',
      'Home charging on Time-of-Day (TOD) off-peak night tariff cuts charging cost to roughly NPR 0.85–1.20/km compared to NPR 12–16/km on petrol.',
    ],
    primaryTool: {
      slug: 'ev-tax',
      href: '/tools/ev-tax',
      labelEn: 'Open Nepal EV Road Tax & Charging Calculator',
      labelNe: 'नेपाल EV कर र चार्जिङ क्याल्कुलेटर खोल्नुहोस्',
    },
    sections: [
      {
        headingEn: '1. Private EV Annual Road Tax Tiers (Representative Bagmati Schedule)',
        headingNe: '१. निजी EV वार्षिक सवारी कर दर (मोटर kW अनुसार)',
        paragraphsEn: [
          'Check your Bluebook’s exact kW rating and province before visiting Yatayat Karyalaya. Electric 2-wheelers (scooters) have even lower wattage tiers.',
        ],
        paragraphsNe: [
          'ब्लूबुकमा उल्लेखित मोटर क्षमता (kW) र प्रदेशअनुसार वार्षिक कर र नवीकरण शुल्क फरक पर्छ।',
        ],
        table: {
          headers: ['EV Motor Capacity (Private Car)', 'Indicative Annual Road Tax', 'Late Fine Escalation'],
          rows: [
            ['Up to 50 kW (Compact EVs)', 'NPR 3,000', '5% (30 days) → 32% (after FY)'],
            ['51 kW to 125 kW (Most SUVs / Sedans)', 'NPR 4,000 – 5,000', 'Progressive DOTM delay penalty'],
            ['126 kW to 200 kW', 'NPR 5,500 – 10,000', 'Includes Bluebook renewal stamp'],
            ['Above 200 kW', 'NPR 15,000+', 'Higher luxury motor bracket'],
          ],
        },
      },
      {
        headingEn: '2. NEA Charging Cost vs Petrol Fuel Per Kilometer',
        headingNe: '२. NEA चार्जिङ र पेट्रोल खर्च तुलना (प्रति किमी)',
        paragraphsEn: [
          'A typical 15 kWh/100 km EV charged overnight at home spends ~NPR 150 for 150–180 km of city driving in Kathmandu Valley, while highway DC fast chargers run NPR 9–14/kWh depending on time slot.',
        ],
        paragraphsNe: [
          'घरमा राति चार्ज गर्दा करिब रू. १५० को बिजुलीले १५०–१८० किमी गुड्न सकिन्छ, जुन दैनिक कार्यालय जाने परिवारका लागि ठूलो बचत हो।',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How much are EV delay fines if Bluebook renewal is overdue?',
        answerEn:
          'Transport offices apply progressive fines after expiration — 5% within the initial 30-day window, rising to 10%, 20%, and 32% beyond fiscal cutoff. Use /tools/ev-tax to compute exact principal + penalty before going to Yatayat.',
        questionNe: 'ब्लूबुक नवीकरण म्याद नाघे कति जरिवाना लाग्छ?',
        answerNe:
          'म्याद नाघेको अवधिअनुसार ५%, १०%, २०% हुँदै ३२% सम्म विलम्ब शुल्क लाग्न सक्छ। यातायात जानुअघि /tools/ev-tax मा हिसाब जाँच्नुहोस्।',
      },
    ],
    relatedLinks: [
      { labelEn: 'Calculate EV Tax & Savings', labelNe: 'EV कर र बचत हिसाब गर्नुहोस्', href: '/tools/ev-tax' },
      { labelEn: 'Check Sarkari Renewal Checklist', labelNe: 'सरकारी नवीकरण गाइड', href: '/tools/sarkari-guide' },
      { labelEn: 'Verify BS/AD Expiry Date', labelNe: 'नेपाली मिति रूपान्तरण', href: '/tools/nepali-date' },
    ],
  },
  {
    slug: 'nepali-date-bs-ad-tax-calendar-guide',
    category: 'Nepal AI',
    titleEn: 'Nepali Date Converter (BS to AD) & IRD Fiscal Calendar Guide',
    titleNe: 'नेपाली मिति रूपान्तरण (BS↔AD) र आ.व. कर पात्रो गाइड',
    seoTitleEn: 'Nepali Date Converter (BS to AD) & IRD Calendar | NepalAI',
    descriptionEn:
      'Convert Bikram Sambat (BS) and Gregorian (AD) dates from 2000–2090 BS, calculate exact age, and track Nepal FY Shrawan–Ashadh IRD tax & VAT deadlines.',
    descriptionNe:
      'वि.सं. २००० देखि २०९० सम्म BS↔AD मिति रूपान्तरण, सटीक उमेर गणना र नेपाल सरकार तथा IRD को मासिक कर/VAT म्याद पात्रो गाइड।',
    keywords:
      'Nepali date converter BS to AD, today Nepali date Bikram Sambat, age calculator BS date, Nepal fiscal year calendar IRD VAT deadline 25th',
    readingTimeMin: 6,
    publishedDate: '2026-12-23',
    updatedDate: '2026-12-24',
    authorName: 'Prakash Suvedi',
    authorRole: 'Founder & Lead AI Architect, NepalAI.tech',
    authorUrl: 'https://prakashsuvedi.com.np',
    summaryEn:
      'Nepal’s official Bikram Sambat (BS) calendar runs roughly 56 years and 8.5 months ahead of the Gregorian (AD) calendar, with month lengths between 29 and 32 days that shift every year. Converting BS birthdates, Lalpurja registrations, and Shrawan–Ashadh fiscal tax deadlines accurately requires verified lunar-solar month tables for 2000–2090 BS.',
    summaryNe:
      'नेपालको आधिकारिक विक्रम संवत् (वि.सं.) पात्रो अंग्रेजी (AD) भन्दा करिब ५६ वर्ष ८.५ महिना अगाडि हुन्छ र प्रत्येक महिनाको दिन २९ देखि ३२ बीच बदलिन्छ। नागरिकता, लालपुर्जा र श्रावण–असारको कर म्याद मिलाउन प्रमाणित वि.सं. २०००–२०९० तालिका आवश्यक पर्छ।',
    takeawaysEn: [
      'Convert any date between 2000 BS (1943 AD) and 2090 BS (2034 AD) using Nepal Standard Time (UTC+05:45).',
      'Nepal’s fiscal year runs Shrawan 1 to Ashadh End — VAT & withholding TDS returns are normally due by the 25th of the following BS month.',
      'Calculate exact BS & AD chronological age in years, months, days, and days remaining until your next birthday for Loksewa or passport forms.',
    ],
    primaryTool: {
      slug: 'nepali-date',
      href: '/tools/nepali-date',
      labelEn: 'Open Nepali Date (BS↔AD) & Tax Calendar Tool',
      labelNe: 'नेपाली मिति र कर पात्रो खोल्नुहोस्',
    },
    sections: [
      {
        headingEn: '1. Why BS↔AD Date Conversion Cannot Use a Fixed Offset',
        headingNe: '१. वि.सं. बाट ई.सं. रूपान्तरण किन साधारण जोड-घटाउ होइन?',
        paragraphsEn: [
          'Unlike Gregorian months where only February shifts between 28 and 29 days, Bikram Sambat month lengths (29, 30, 31, or 32 days) change every single year based on solar sankranti calculations. Subtracting 56 years and 8 months works only approximately — official passport, Loksewa, and IRD filings must use an exact calendar table.',
        ],
        paragraphsNe: [
          'वि.सं. का वैशाखदेखि चैतसम्मका महिना २९ देखि ३२ दिनका हुन्छन् र प्रत्येक वर्ष फरक पर्छन्। नागरिकता, राहदानी र लोकसेवा फारममा अनुमानित ५६ वर्ष घटाउँदा मिति बिग्रन सक्छ।',
        ],
        table: {
          headers: ['Nepal Fiscal Milestone', 'BS Month Window', 'Key Compliance Action'],
          rows: [
            ['Monthly VAT & TDS Return', '25th of Next BS Month', 'Submit IRD e-TDS & VAT return by the 25th'],
            ['Q1 / Poush Installment', 'End of Poush', '40% estimated corporate/business tax installment'],
            ['Q2 / Chaitra Installment', 'End of Chaitra', '70% cumulative estimated tax installment'],
            ['Q3 / Fiscal Close', 'End of Ashadh', '100% installment & annual salary TDS reconciliation'],
          ],
        },
      },
    ],
    faqs: [
      {
        questionEn: 'Can I convert a BS date of birth to AD and compute Loksewa age?',
        answerEn:
          'Yes. Switch to the BS→AD or Age tab inside /tools/nepali-date to get the exact AD date plus years, months, days, and next birthday countdown.',
        questionNe: 'के नागरिकताको वि.सं. जन्ममितिबाट ई.सं. र सटीक उमेर निकाल्न मिल्छ?',
        answerNe:
          'मिल्छ। /tools/nepali-date भित्र वि.सं. जन्ममिति राखेर ई.सं. मिति र लोकसेवा/राहदानीका लागि वर्ष, महिना, दिन सहितको उमेर तुरुन्तै हेर्न सकिन्छ।',
      },
    ],
    relatedLinks: [
      { labelEn: 'Open BS↔AD & Age Converter', labelNe: 'BS↔AD र उमेर क्याल्कुलेटर', href: '/tools/nepali-date' },
      { labelEn: 'Draft Ward Letters in Unicode', labelNe: 'नेपाली वडा निवेदन स्टुडियो', href: '/tools/ward-letter' },
      { labelEn: 'Read Salary Income Tax Guide', labelNe: 'नेपाल आयकर स्ल्याब गाइड', href: '/guides/nepal-income-tax-slabs-salary-guide' },
    ],
  },
];

export const getGuideBySlug = (slug: string): SeoPillarGuide | undefined => {
  const clean = decodeURIComponent(slug || '').replace(/^\/+|\/+$/g, '').toLowerCase();
  return SEO_PILLAR_GUIDES.find((g) => g.slug === clean);
};

export function buildGuideJsonLd(guide: SeoPillarGuide, originUrl: string): Record<string, unknown> {
  const base = originUrl.replace(/\/+$/, '');
  const url = `${base}/guides/${guide.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: guide.titleEn,
        alternativeHeadline: guide.titleNe,
        description: guide.descriptionEn,
        image: `${base}/assets/nepal-ai-og-banner.jpg`,
        datePublished: guide.publishedDate,
        dateModified: guide.updatedDate,
        inLanguage: ['en', 'ne'],
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        author: {
          '@type': 'Person',
          name: guide.authorName,
          jobTitle: guide.authorRole,
          url: guide.authorUrl,
        },
        publisher: {
          '@type': 'Organization',
          name: 'NepalAI.tech (ScamSpike Solutions Pvt. Ltd.)',
          url: `${base}/`,
          logo: {
            '@type': 'ImageObject',
            url: `${base}/pwa-512x512.png`,
          },
        },
        keywords: guide.keywords,
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: guide.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.questionEn,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answerEn,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
          { '@type': 'ListItem', position: 2, name: 'AI Guides', item: `${base}/guides` },
          { '@type': 'ListItem', position: 3, name: guide.titleEn, item: url },
        ],
      },
    ],
  };
}
