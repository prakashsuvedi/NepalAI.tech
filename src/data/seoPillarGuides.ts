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

export interface SeoPillarGuide {
  slug: string;
  category: 'LLM Basics' | 'Free AI' | 'Learning' | 'Prompting' | 'Developers' | 'Nepal AI';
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
      'Follow a structured 9-level free AI learning path in Nepali and English — from basic prompts and cost savings to AI agents, automation, audio narration, and offline study packs.',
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
      'Master reliable prompt engineering with the RTCO formula (Role, Task, Context, Output), few-shot examples, chain-of-thought checks, and bilingual Nepali/English templates.',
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
      'Discover practical AI tools tailored to Nepal: IRD income tax FY 2081/82, Section 95Ka 5% IT export TDS, NEPSE CGT, EV road tax, Udharo Khata OCR, contract review, and Sarkari checklists.',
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
      { labelEn: 'Open All 14 Daily Tools', labelNe: 'सबै १४ दैनिक उपकरण', href: '/daily-tools' },
      { labelEn: 'Explore Live Nepal Trends', labelNe: 'लाइभ नेपाल ट्रेन्ड्स', href: '/trending/nepal' },
      { labelEn: 'Read Our Editorial & Verification Policy', labelNe: 'हाम्रो सम्पादकीय नीति', href: '/editorial-policy' },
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
