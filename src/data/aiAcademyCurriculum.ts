export type AcademyLevelId = 'beginner' | 'intermediate' | 'advanced';

export type AcademyVisualAssetKey = 'hero' | 'tokens' | 'agents' | 'industries' | 'media' | 'local';

export type InteractiveLabId =
  | 'history_timeline'
  | 'token_splitter'
  | 'model_matcher'
  | 'temp_simulator'
  | 'prompt_builder'
  | 'cost_calculator'
  | 'earning_planner'
  | 'industry_radar'
  | 'agent_anatomy'
  | 'automation_sim'
  | 'media_prompter'
  | 'local_hardware';

export interface AcademyFlowStep {
  stepNum: string;
  titleEn: string;
  titleNe: string;
  detailEn: string;
  detailNe: string;
  exampleEn: string;
  exampleNe: string;
}

export interface AcademyDeepSection {
  headingEn: string;
  headingNe: string;
  bodyEn: string;
  bodyNe: string;
  exampleEn?: string;
  exampleNe?: string;
  isWarning?: boolean;
}

export interface AcademyDataTable {
  titleEn: string;
  titleNe: string;
  headersEn: string[];
  headersNe: string[];
  rowsEn: string[][];
  rowsNe: string[][];
}

export interface AcademyQuizQuestion {
  id: string;
  questionEn: string;
  questionNe: string;
  optionsEn: string[];
  optionsNe: string[];
  correctIndex: number;
  explanationEn: string;
  explanationNe: string;
}

export interface AcademyChapter {
  id: string;
  number: number;
  level: AcademyLevelId;
  levelEn: string;
  levelNe: string;
  titleEn: string;
  titleNe: string;
  subtitleEn: string;
  subtitleNe: string;
  readingTimeEn: string;
  readingTimeNe: string;
  visualKey?: AcademyVisualAssetKey;
  labId: InteractiveLabId;
  laymanHookEn: string;
  laymanHookNe: string;
  flowchartTitleEn: string;
  flowchartTitleNe: string;
  flowchart: AcademyFlowStep[];
  sections: AcademyDeepSection[];
  dataTable: AcademyDataTable;
  projectMilestoneEn: string;
  projectMilestoneNe: string;
  projectPromptHintEn: string;
  projectPromptHintNe: string;
  keyTakeawaysEn: string[];
  keyTakeawaysNe: string[];
  quiz: AcademyQuizQuestion[];
}

export interface AcademyLevelInfo {
  id: AcademyLevelId;
  stepNum: string;
  titleEn: string;
  titleNe: string;
  subtitleEn: string;
  subtitleNe: string;
  audienceEn: string;
  audienceNe: string;
  capstoneEn: string;
  capstoneNe: string;
}

export const ACADEMY_LEVELS: AcademyLevelInfo[] = [
  {
    id: 'beginner',
    stepNum: '01',
    titleEn: 'Stage 1 · Foundation (Layman to Confident)',
    titleNe: 'तह १ · आधारभूत (शून्यदेखि आत्मविश्वासी प्रयोगकर्ता)',
    subtitleEn: 'Understand what AI truly is, how LLMs read tokens, model types, and chat settings.',
    subtitleNe: 'AI के हो, कसरी शब्द र टोकन बुझ्छ, मोडलका प्रकार र च्याट सेटिंग्स सरल भाषामा सिक्नुहोस्।',
    audienceEn: 'Students, Seniors, Parents & First-Timers',
    audienceNe: 'विद्यार्थी, अभिभावक, ज्येष्ठ नागरिक र शुरुआतीहरू',
    capstoneEn: 'Stage 1 Milestone: Configure a custom AI helper for daily life or study.',
    capstoneNe: 'तह १ प्रोजेक्ट: दैनिक जीवन वा अध्ययनको लागि व्यक्तिगत AI सहायक सेटअप गर्ने।',
  },
  {
    id: 'intermediate',
    stepNum: '02',
    titleEn: 'Stage 2 · Practitioner (Prompting, Savings & Income)',
    titleNe: 'तह २ · मध्यम (प्रम्प्ट कला, टोकन बचत र आम्दानी)',
    subtitleEn: 'Slash token bills, master 5-part prompting, choose subscriptions, and apply AI across 6 industries.',
    subtitleNe: 'टोकन खर्च ६०% घटाउने, प्रभावकारी प्रम्प्ट लेख्ने र ६ वटा पेशामा AI तथा कमाईका बाटा सिक्ने।',
    audienceEn: 'Professionals, Shop Owners & Freelancers',
    audienceNe: 'व्यवसायी, जागिरे, शिक्षक र फ्रिल्यान्सरहरू',
    capstoneEn: 'Stage 2 Milestone: Design a token-optimized prompt & cost plan for your work.',
    capstoneNe: 'तह २ प्रोजेक्ट: आफ्नो पेशाको लागि कम खर्चिलो प्रम्प्ट र ROI योजना तयार पार्ने।',
  },
  {
    id: 'advanced',
    stepNum: '03',
    titleEn: 'Stage 3 · Architect (Agents, Media & Self-Hosting)',
    titleNe: 'तह ३ · उन्नत (एजेन्ट, अटोमेसन, भिडियो र सेल्फ-होस्टिङ)',
    subtitleEn: 'Combine AI Agents + Automation, build story-videos, use OpenRouter free APIs & run Ollama offline.',
    subtitleNe: 'AI एजेन्ट र अटोमेसन प्रोजेक्ट, कथा-भिडियो निर्माण, OpenRouter र आफ्नै ल्यापटपमा AI चलाउने।',
    audienceEn: 'Builders, Creators & Tech Teams',
    audienceNe: 'निर्माता, कन्टेन्ट क्रिएटर र प्राविधिक टोली',
    capstoneEn: 'Stage 3 Capstone: Architect a working end-to-end AI + Automation workflow.',
    capstoneNe: 'तह ३ मुख्य प्रोजेक्ट: पूर्ण कार्यरत AI र अटोमेसन प्रणालीको खाका तयार पार्ने।',
  },
];

export const ACADEMY_CHAPTERS: AcademyChapter[] = [
  // =========================================================================
  // STAGE 1: BEGINNER
  // =========================================================================
  {
    id: 'ch-01-what-is-ai-history',
    number: 1,
    level: 'beginner',
    levelEn: 'Stage 1 · Foundation',
    levelNe: 'तह १ · आधारभूत',
    titleEn: 'Chapter 1: What is AI & The 75-Year Journey to LLMs',
    titleNe: 'अध्याय १: AI के हो? ७५ वर्षको इतिहासदेखि आधुनिक LLM सम्म',
    subtitleEn: 'Demystifying artificial intelligence without math jargon—for students, parents, and elders alike.',
    subtitleNe: 'कुनै जटिल गणित बिना नै AI कसरी काम गर्छ र किन आज यति शक्तिशाली भयो भन्ने सरल बुझाइ।',
    readingTimeEn: '7 min',
    readingTimeNe: '७ मिनेट',
    visualKey: 'hero',
    labId: 'history_timeline',
    laymanHookEn:
      'Imagine an apprentice who has read every library book, newspaper, and recipe on Earth. When you start a sentence ("Today for dinner let’s cook..."), the apprentice does not have human feelings—instead, it recognizes billions of patterns to predict the smartest, most helpful continuation.',
    laymanHookNe:
      'कल्पना गर्नुहोस्—एउटा यस्तो सहायक जसले संसारभरका लाखौं किताब, पत्रिका र रेसिपीहरू पढेको छ। तपाईंले "आज बेलुका के पकाउने?" भन्नासाथ ऊसँग मानिसजस्तो भावना नभए पनि उसले पढेका करोडौं उदाहरणबाट तुरुन्तै सबैभन्दा मिल्दो र उपयोगी उत्तर अनुमान गर्छ। यही नै आधुनिक AI हो।',
    flowchartTitleEn: 'How AI Evolved: 4 Major Turning Points',
    flowchartTitleNe: 'AI विकासको ४ मुख्य चरण (प्रवाह चित्र)',
    flowchart: [
      {
        stepNum: '01',
        titleEn: '1950 · Rigid Rules',
        titleNe: '१९५० · निश्चित नियम (Rules)',
        detailEn: 'Alan Turing asked: "Can machines think?" Early computers only followed manual If-Then rules written by humans.',
        detailNe: 'एलान ट्युरिंगले "के मेसिनले सोच्न सक्छ?" भनी प्रश्न गरे। सुरुका कम्प्युटरले मानिसले लेखेका नियम मात्र मान्थे।',
        exampleEn: 'Example: "If fever > 100, show warning." Couldn’t understand normal speech.',
        exampleNe: 'उदाहरण: "यदि तापक्रम १०० नाघे, चेतावनी देखाऊ।" साधारण भाषा बुझ्दैनथ्यो।',
      },
      {
        stepNum: '02',
        titleEn: '1997–2012 · Learning From Data',
        titleNe: '१९९७–२०१२ · डेटाबाट सिक्ने (ML)',
        detailEn: 'Machine Learning taught computers to find patterns inside thousands of photos, spam emails, and chess games.',
        detailNe: 'मेसिन लर्निङले कम्प्युटरलाई हजारौं फोटो र डेटा हेरेर आफैं ढाँचा (Pattern) सिक्न सक्षम बनायो।',
        exampleEn: 'Example: Gmail learning automatically which emails are Spam.',
        exampleNe: 'उदाहरण: जिमेलले कुन इमेल स्प्याम हो भनेर आफैं छुट्याउन थाल्यो।',
      },
      {
        stepNum: '03',
        titleEn: '2017 · The Transformer Breakthrough',
        titleNe: '२०१७ · ट्रान्सफर्मर आविष्कार',
        detailEn: 'Google researchers invented the Transformer ("Attention" mechanism), letting AI read whole paragraphs at once instead of one word slowly.',
        detailNe: 'ट्रान्सफर्मर प्रविधिले AI लाई एक-एक शब्द होइन, पूरै अनुच्छेद र सन्दर्भ एकैचोटि बुझ्ने शक्ति दियो।',
        exampleEn: 'This single paper birthed GPT (G = Generative, P = Pre-trained, T = Transformer).',
        exampleNe: 'यही प्रविधिबाट ChatGPT (GPT को T = Transformer) जन्मिएको हो।',
      },
      {
        stepNum: '04',
        titleEn: '2022–2026 · Reasoning & Agents',
        titleNe: '२०२२–२०२६ · तर्क र एजेन्ट युग',
        detailEn: 'Today’s AI not only chats—it sees images, reads handwritten Nepali khata bills, reasons step-by-step, and operates software tools.',
        detailNe: 'आजको AI ले कुरा मात्र गर्दैन—फोटो हेर्छ, नेपाली हस्तलिखित बिल पढ्छ, चरणबद्ध तर्क गर्छ र सफ्टवेयर चलाउँछ।',
        exampleEn: 'Example: Snapping a hospital lab report photo and hearing an explanation in simple Nepali.',
        exampleNe: 'उदाहरण: अस्पतालको रिपोर्टको फोटो खिचेर सरल नेपालीमा अर्थ बुझ्न सकिन्छ।',
      },
    ],
    sections: [
      {
        headingEn: '1. What "LLM" Really Stands For',
        headingNe: '१. "LLM" भनेको के हो?',
        bodyEn:
          'LLM stands for Large Language Model. "Large" means it contains billions of tuned numerical weights trained on massive text. "Language" means its main interface is human speech (Nepali, English, code). "Model" means a mathematical brain saved as computer files.',
        bodyNe:
          'LLM को पूरा रूप Large Language Model हो। Large भनेको अर्बौं डेटाबाट बनेको विशाल मस्तिष्क, Language भनेको नेपाली/अंग्रेजी जस्तो मानव भाषा बुझ्ने क्षमता, र Model भनेको कम्प्युटर फाइलमा सुरक्षित गरिएको गणितीय प्रणाली हो।',
        exampleEn: 'Even a grandparent can talk to an LLM by voice in plain Nepali without knowing coding!',
        exampleNe: 'कोडिङ नजान्ने हजुरबुबा-हजुरआमाले पनि सिधै नेपालीमा बोलेर वा लेखेर LLM सँग मद्दत लिन सक्नुहुन्छ।',
      },
      {
        headingEn: '2. Next-Word Prediction (Not Consciousness)',
        headingNe: '२. चेतना होइन, सटिक अनुमान (Prediction Engine)',
        bodyEn:
          'AI does not have feelings, ego, or personal truth. It calculates probabilities for the very next piece of text. If your question is vague, it guesses an average generic answer. If your context is clear, its prediction becomes razor-sharp.',
        bodyNe:
          'AI सँग मानव भावना वा चेतना हुँदैन। यसले अर्को शब्द के आउँछ भन्ने गणितीय सम्भावना मात्र निकाल्छ। यदि तपाईंको प्रश्न अस्पष्ट छ भने AI ले सामान्य उत्तर दिन्छ; स्पष्ट सन्दर्भ दिनुभयो भने विशेषज्ञको जस्तो सटीक उत्तर दिन्छ।',
      },
    ],
    dataTable: {
      titleEn: 'Traditional Software vs. Modern AI (LLM)',
      titleNe: 'पुरानो सफ्टवेयर र आधुनिक AI बीचको तुलना',
      headersEn: ['Feature', 'Traditional Software (e.g., Calculator)', 'Modern AI / LLM (e.g., Gemini, Claude)'],
      headersNe: ['विशेषता', 'परम्परागत सफ्टवेयर (जस्तै क्याल्कुलेटर)', 'आधुनिक AI / LLM (जस्तै Gemini, Claude)'],
      rowsEn: [
        ['How it works', 'Follows fixed programmer rules strictly', 'Learns language patterns from billions of examples'],
        ['Input format', 'Exact buttons, numbers, strict forms', 'Messy text, voice, handwritten photos, PDFs'],
        ['Mistake risk', '0% on arithmetic (always exact)', 'Can hallucinate facts if not grounded'],
        ['Best use', 'Exact accounting, bank balances, tax math', 'Drafting, summarizing, coding, translating, explaining'],
      ],
      rowsNe: [
        ['काम गर्ने तरिका', 'प्रोग्रामरले लेखेको निश्चित नियम मान्छ', 'अर्बौं उदाहरणबाट भाषा र सन्दर्भ बुझ्छ'],
        ['इनपुट', 'सही बटन, नम्बर वा निश्चित फारम मात्र', 'साधारण बोली, फोटो, हस्तलिखित बिल, PDF'],
        ['गल्तीको सम्भावना', 'हिसाबमा ०% गल्ती (सधैं ठिक)', 'स्पष्ट तथ्य नदिएमा कहिलेकाहीं गलत अनुमान (Hallucination)'],
        ['उत्तम प्रयोग', 'ब्यालेन्स सिट, तलब कर गणना, बैंक खाता', 'लेखन, अनुवाद, कोडिङ, रिपोर्ट बुझ्ने र योजना बनाउने'],
      ],
    },
    projectMilestoneEn:
      'Milestone 01: Write down 1 repetitive problem in your daily study, home, or business that you want your final AI system to solve.',
    projectMilestoneNe:
      'प्रोजेक्ट चरण १: तपाईंको पढाइ, घर वा व्यापारमा सधैं दोहोरिने एउटा समस्या लेख्नुहोस् जसलाई यो कोर्सको अन्त्यमा AI बाट समाधान गर्न चाहनुहुन्छ।',
    projectPromptHintEn: 'e.g., "Help my parents read medical reports & draft weekly restaurant stock orders."',
    projectPromptHintNe: 'उदाहरण: "पसलको दैनिक उधारो खाता मिलान गर्ने र ग्राहकलाई नेपालीमा अटो-रिप्लाई पठाउने।"',
    keyTakeawaysEn: [
      'AI evolved from rigid 1950s rules to 2017 Transformers that grasp context.',
      'LLMs predict probable continuations—clear context creates expert results.',
      'Use calculators/code for exact math, and AI for reasoning, language, and synthesis.',
    ],
    keyTakeawaysNe: [
      '१९५० को नियममा आधारित कम्प्युटर २०१७ को ट्रान्सफर्मर प्रविधिपछि भाषा बुझ्ने भयो।',
      'LLM ले भावनाले होइन, तथ्याङ्कीय सम्भावनाबाट उत्तर दिन्छ—प्रश्न जति स्पष्ट, उत्तर त्यति उत्तम।',
      'ठिक अंकगणितको लागि सफ्टवेयर र भाषा/तर्कको लागि AI को संयोजन गर्नु नै बुद्धिमानी हो।',
    ],
    quiz: [
      {
        id: 'ch1_q1',
        questionEn: 'Which 2017 breakthrough allowed AI models to understand whole paragraphs at once?',
        questionNe: 'सन् २०१७ को कुन आविष्कारले AI लाई पूरै अनुच्छेद र सन्दर्भ एकैचोटि बुझ्न सक्षम बनायो?',
        optionsEn: ['Binary Calculator', 'Transformer Architecture', 'Steam Engine', 'Floppy Disk'],
        optionsNe: ['बाइनरी क्याल्कुलेटर', 'ट्रान्सफर्मर आर्किटेक्चर (Transformer)', 'स्टिम इन्जिन', 'फ्लपी डिस्क'],
        correctIndex: 1,
        explanationEn: 'Transformers introduced Attention, allowing models to relate distant words across entire documents simultaneously.',
        explanationNe: 'ट्रान्सफर्मरको "Attention" प्रविधिले वाक्यका टाढा रहेका शब्दहरूबीचको सम्बन्ध एकैसाथ बुझ्न सम्भव बनायो।',
      },
      {
        id: 'ch1_q2',
        questionEn: 'Why should we still rely on calculators or traditional accounting code for exact salary tax math?',
        questionNe: 'तलब कर वा बैंकिङको ठोस हिसाबमा हामीले किन AI भन्दा परम्परागत सूत्र/सफ्टवेयर प्रयोग गर्नुपर्छ?',
        optionsEn: [
          'Because LLMs predict probable text rather than running deterministic arithmetic.',
          'Because AI cannot read numbers at all.',
          'Because calculators use more electricity.',
          'Because AI is only allowed on Sundays.',
        ],
        optionsNe: [
          'किनकि LLM ले सटिक गणित होइन, सम्भावित शब्दको अनुमान गर्छ।',
          'किनकि AI ले अंक नै पढ्न सक्दैन।',
          'किनकि क्याल्कुलेटरले धेरै बिजुली खान्छ।',
          'किनकि AI आइतबार मात्र चल्छ।',
        ],
        correctIndex: 0,
        explanationEn: 'Pairing deterministic calculators (like NepalAI’s IRD engine) with AI explanation gives 100% accuracy plus clarity.',
        explanationNe: 'निश्चित गणितीय इन्जिन र AI को व्याख्या मिलाउँदा शतप्रतिशत सही नतिजा आउँछ।',
      },
    ],
  },

  {
    id: 'ch-02-llm-tokens-context',
    number: 2,
    level: 'beginner',
    levelEn: 'Stage 1 · Foundation',
    levelNe: 'तह १ · आधारभूत',
    titleEn: 'Chapter 2: Tokens, Context Windows & Parameters Explained',
    titleNe: 'अध्याय २: टोकन (Tokens), कन्टेक्स्ट विन्डो र प्यारामिटरको रहस्य',
    subtitleEn: 'See how AI chops Nepali and English text into puzzle pieces—and why every token matters.',
    subtitleNe: 'AI ले नेपाली र अंग्रेजी वाक्यलाई कसरी साना टुक्रामा बाँडेर पढ्छ र किन टोकन बुझ्न जरुरी छ।',
    readingTimeEn: '8 min',
    readingTimeNe: '८ मिनेट',
    visualKey: 'tokens',
    labId: 'token_splitter',
    laymanHookEn:
      'Think of Tokens like Lego bricks or momo ingredients. When you type "Namaste Nepal", AI does not read 13 letters—it breaks words into ~3 numbered puzzle chunks. And Context Window? That is the size of the study table: a small desk holds 1 page; a 1-Million token desk holds 5 thick books open at the same time!',
    laymanHookNe:
      'टोकन (Token) भनेको शब्द बनाउने साना लेगो ब्लक (Lego bricks) जस्तै हो। AI ले अक्षर-अक्षर होइन, शब्दका टुक्रा गनेर पढ्छ। अनि Context Window भनेको पढ्ने टेबलको आकार हो—सानो टेबलमा १ पाना मात्र अटाउँछ भने १० लाख टोकनको टेबलमा ५ वटा मोटा किताब एकैचोटि फिँजाएर पढ्न सकिन्छ!',
    flowchartTitleEn: 'What Happens Inside AI in 0.5 Seconds',
    flowchartTitleNe: '०.५ सेकेन्डभित्र AI भित्र हुने ४ प्रक्रिया',
    flowchart: [
      {
        stepNum: '01',
        titleEn: 'Text Splitting (Tokenizer)',
        titleNe: '१. शब्द टुक्र्याउने (Tokenizer)',
        detailEn: 'Your sentence is sliced into common word pieces called Tokens. 1,000 English tokens ≈ 750 words.',
        detailNe: 'तपाईंको वाक्यलाई टोकन भनिने साना टुक्रामा विभाजन गरिन्छ। अंग्रेजीमा १,००० टोकन ≈ ७५० शब्द हुन्छ।',
        exampleEn: '"Unbelievable" becomes 3 tokens: ["Un", "believ", "able"].',
        exampleNe: '"नेपालएआई" जस्तो शब्द देवनागरीमा धेरै टुक्रा/टोकनमा बाँडिन सक्छ।',
      },
      {
        stepNum: '02',
        titleEn: 'Number Mapping (Embeddings)',
        titleNe: '२. संख्यामा रूपान्तरण',
        detailEn: 'Computers only understand math, so each token becomes an ID number and a meaning coordinate.',
        detailNe: 'कम्प्युटरले अक्षर नचिन्ने भएकाले प्रत्येक टोकनलाई गणितीय कोड र अर्थको नक्सामा बदलिन्छ।',
        exampleEn: '"Kathmandu" sits close to "Pokhara", "Lalitpur", and "Nepal" inside memory.',
        exampleNe: 'मस्तिष्कभित्र "काठमाडौं" को नजिक "पोखरा", "ललितपुर" र "नेपाल" राखिन्छ।',
      },
      {
        stepNum: '03',
        titleEn: 'Attention Scanning (Context Window)',
        titleNe: '३. सन्दर्भ मिलान (Attention)',
        detailEn: 'Everything currently in the chat history (up to the Context Window limit) is checked for clues.',
        detailNe: 'च्याटको माथिदेखि तलसम्म के-के कुरा भएको छ भनी कन्टेक्स्ट विन्डोभित्रको सबै जानकारी जोडिन्छ।',
        exampleEn: 'If a chat grows too long past the window limit, AI "forgets" the earliest messages!',
        exampleNe: 'कुराकानी धेरै लामो भएर सीमा नाघेमा AI ले सुरुमा भनेका कुरा बिर्सन थाल्छ!',
      },
      {
        stepNum: '04',
        titleEn: 'Token-by-Token Generation',
        titleNe: '४. एक-एक टोकन उत्तर लेखन',
        detailEn: 'AI outputs the answer one token at a time, streaming smoothly onto your screen.',
        detailNe: 'AI ले एक-एक टोकन जोड्दै तपाईंको स्क्रिनमा तुरुन्तै उत्तर टाइप गर्छ।',
        exampleEn: 'Notice how Devanagari Unicode uses ~2x more tokens per word than English!',
        exampleNe: 'याद राख्नुहोस्: देवनागरी (नेपाली) मा अंग्रेजीभन्दा करिब २ गुणा बढी टोकन खर्च हुन्छ!',
      },
    ],
    sections: [
      {
        headingEn: '1. Why Nepali Text Uses More Tokens Than English',
        headingNe: '१. नेपाली (देवनागरी) मा किन बढी टोकन लाग्छ?',
        bodyEn:
          'Most tokenizers were trained primarily on English text. A common English word ("business") is 1 token, whereas a complex Nepali Devanagari word ("व्यवसाय") can split into 4–7 sub-tokens. That means writing concise prompts or mixed structured JSON saves huge cost!',
        bodyNe:
          'धेरैजसो AI मोडलहरू सुरुमा अंग्रेजीमा तालिम दिइएका हुनाले अंग्रेजी शब्द १ टोकनमा अटाउँछ, तर देवनागरी अक्षर र मात्राहरू ४ देखि ७ टोकनमा टुक्रिन्छन्। त्यसैले API प्रयोग गर्दा छरितो नेपाली वा संरचनागत ढाँचा प्रयोग गर्दा पैसा बच्छ।',
      },
      {
        headingEn: '2. Parameters (7B vs 70B vs Frontier)',
        headingNe: '२. प्यारामिटर (7B बनाम 70B) भनेको के हो?',
        bodyEn:
          'Parameters ("B" = Billion) are like the number of brain connections inside a model. A 7B or 8B model is small enough to run offline on your laptop! A 70B or 400B+ frontier model knows deep medicine, law, and coding, requiring huge cloud servers.',
        bodyNe:
          'प्यारामिटर (B = अर्ब) भनेको AI को मस्तिष्क भित्रका स्नायु जडान (Connections) को संख्या हो। 7B वा 8B सानो मोडल तपाईंको आफ्नै ल्यापटपमा इन्टरनेट बिना नै चल्छ, जबकि 70B+ विशाल मोडलहरू क्लाउड सर्भरमा चल्छन्।',
      },
    ],
    dataTable: {
      titleEn: 'Real-World Context Window & Model Size Reference',
      titleNe: 'कन्टेक्स्ट विन्डो र मोडल क्षमताको वास्तविक आँकडा',
      headersEn: ['Context Size', 'Equivalent Real Documents', 'Best Example Models'],
      headersNe: ['कन्टेक्स्ट साइज', 'कति पाना अटाउँछ?', 'उदाहरण मोडलहरू'],
      rowsEn: [
        ['8,000 Tokens', '~12 pages (1 short contract)', 'Older chat models, lightweight local 7B'],
        ['128,000 Tokens', '~200 pages (1 full novel)', 'GPT-4o, Llama 3.3, DeepSeek'],
        ['200,000 Tokens', '~320 pages (Enterprise codebase)', 'Claude 3.5 / 3.7 Sonnet'],
        ['1,000,000+ Tokens', '1,500+ pages + 1 hr video/audio', 'Gemini 1.5 / 2.5 Pro & Flash'],
      ],
      rowsNe: [
        ['८,००० टोकन', 'करिब १२ पाना (सानो सम्झौता)', 'पुरानो मोडल, सानो लोकल मोडल'],
        ['१,२८,००० टोकन', 'करिब २०० पाना (पूरा किताब)', 'GPT-4o, Llama 3.3, DeepSeek'],
        ['२,००,००० टोकन', 'करिब ३२० पाना (सफ्टवेयर कोड)', 'Claude 3.5 / 3.7 Sonnet'],
        ['१०,००,०००+ टोकन', '१,५००+ पाना र १ घण्टा भिडियो', 'Gemini 1.5 / 2.5 Pro र Flash'],
      ],
    },
    projectMilestoneEn:
      'Milestone 02: Test your project prompt inside the Live Token Visualizer below and count how many tokens it uses in Nepali vs English.',
    projectMilestoneNe:
      'प्रोजेक्ट चरण २: तलको टोकन ल्याबमा तपाईंको प्रोजेक्ट प्रम्प्ट टाइप गरेर नेपाली र अंग्रेजीमा कति टोकन लाग्छ जाँच गर्नुहोस्।',
    projectPromptHintEn: 'Type a 2-sentence request in both Nepali and English to see the exact token ratio.',
    projectPromptHintNe: 'नेपाली र अंग्रेजी दुवैमा २ वाक्य लेखेर टोकन भिन्नता तुलना गर्नुहोस्।',
    keyTakeawaysEn: [
      'Tokens are sub-word chunks—not full words or letters.',
      'Devanagari text typically uses 2x–3x more tokens than equivalent English.',
      'Context window is working memory; start a fresh chat when switching topics.',
    ],
    keyTakeawaysNe: [
      'टोकन भनेको शब्दका साना टुक्रा हुन्; प्रत्येक टोकनमा लागत र मेमोरी जोडिन्छ।',
      'नेपाली देवनागरीमा अंग्रेजीभन्दा २–३ गुणा बढी टोकन लाग्ने हुँदा छरितो लेख्नु उत्तम हुन्छ।',
      'नयाँ विषय सुरु गर्दा सधैं "New Chat" खोल्नुहोस् ताकि पुरानो कन्टेक्स्टले उत्तर नबिगारोस्।',
    ],
    quiz: [
      {
        id: 'ch2_q1',
        questionEn: 'What happens when a single AI conversation exceeds the model’s Context Window?',
        questionNe: 'एउटै च्याटमा कुराकानी धेरै लामो भई Context Window को सीमा नाघेमा के हुन्छ?',
        optionsEn: [
          'The AI begins forgetting the earliest instructions and context from the top of the chat.',
          'The computer screen explodes.',
          'The internet disconnects permanently.',
          'Tokens become free.',
        ],
        optionsNe: [
          'AI ले च्याटको सुरुमा दिइएका निर्देशन र सन्दर्भहरू बिर्सन थाल्छ।',
          'कम्प्युटर स्क्रिन बिग्रन्छ।',
          'इन्टरनेट सदाको लागि बन्द हुन्छ।',
          'टोकन निःशुल्क हुन्छ।',
        ],
        correctIndex: 0,
        explanationEn: 'Once a chat fills its memory desk (context window), older messages get pushed off the desk.',
        explanationNe: 'मेमोरी टेबल भरिएपछि पुराना कुराहरू बाहिर फालिन्छन्, त्यसैले नयाँ विषयमा New Chat खोल्नु राम्रो हुन्छ।',
      },
      {
        id: 'ch2_q2',
        questionEn: 'Approximately how many pages fit inside a 1,000,000-token Context Window?',
        questionNe: '१० लाख (1 Million) टोकनको कन्टेक्स्ट विन्डोमा लगभग कति पाना जानकारी अटाउँछ?',
        optionsEn: ['2 pages', '15 pages', '1,500+ pages', '50,000 pages'],
        optionsNe: ['२ पाना', '१५ पाना', '१,५००+ पाना', '५०,००० पाना'],
        correctIndex: 2,
        explanationEn: '1M tokens equates to roughly 750,000 words (~1,500 pages of standard book text).',
        explanationNe: '१० लाख टोकन भनेको करिब ७,५०,००० शब्द अर्थात् १,५०० भन्दा बढी पाना बराबर हो।',
      },
    ],
  },

  {
    id: 'ch-03-model-types-selection',
    number: 3,
    level: 'beginner',
    levelEn: 'Stage 1 · Foundation',
    levelNe: 'तह १ · आधारभूत',
    titleEn: 'Chapter 3: AI Model Types & Picking the Best Tool for Your Project',
    titleNe: 'अध्याय ३: AI मोडलका प्रकारहरू र प्रोजेक्ट अनुसार सही च्याट छान्ने कला',
    subtitleEn: 'Stop using just one chatbot for everything—learn which AI excels at coding, PDFs, Nepali, or reasoning.',
    subtitleNe: 'सबै काममा एउटै च्याट चलाउने बानी छोड्नुहोस्—कोडिङ, PDF, नेपाली वा हिसाबमा कुन AI उत्तम छ जान्नुहोस्।',
    readingTimeEn: '8 min',
    readingTimeNe: '८ मिनेट',
    labId: 'model_matcher',
    laymanHookEn:
      'Think of AI models like vehicles in Nepal: You don’t use a heavy tipper truck to weave through Asan market alleys, and you don’t drive a scooter to carry 10 tons of cement up to Pokhara! Fast models (Flash/Mini), Deep Thinking models (o3/DeepSeek R1), and Creative Writers (Claude) each have a specialty.',
    laymanHookNe:
      'AI मोडलहरू सवारी साधन जस्तै हुन्: असनको साँघुरो गल्लीमा टिपर लैजान मिल्दैन र १० टन सिमेन्ट बोक्न स्कुटर चल्दैन! त्यस्तै छिटो काम गर्ने मोडल (Flash/Mini), गहिरो सोच्ने मोडल (Reasoning) र कोडिङ/लेखन मोडल (Claude/GPT) को आ-आफ्नै विशेषता हुन्छ।',
    flowchartTitleEn: 'Decision Flow: Matching Your Task to the Right Model',
    flowchartTitleNe: 'प्रोजेक्ट अनुसार सही AI मोडल छान्ने प्रवाह चित्र',
    flowchart: [
      {
        stepNum: '01',
        titleEn: 'Fast & Multimodal (Gemini Flash / GPT-4o mini)',
        titleNe: '१. छिटो र तस्विर/PDF पढ्ने',
        detailEn: 'Huge 1M memory + sees photos, Nepali bills, and videos rapidly at tiny cost.',
        detailNe: 'ठूलो PDF, नेपाली बिलको फोटो, भिडियो र अडियो छिटो र सस्तोमा पढ्ने क्षमता।',
        exampleEn: 'Best for: Devanagari OCR, 100-page report summaries, daily Q&A.',
        exampleNe: 'प्रयोग: नागरिकता/खाता बिल स्क्यान, १०० पानाको रिपोर्ट सारांश।',
      },
      {
        stepNum: '02',
        titleEn: 'Writing & Coding Craft (Claude 3.5 / 3.7 Sonnet)',
        titleNe: '२. उत्कृष्ट लेखन र सफ्टवेयर कोडिङ',
        detailEn: 'Produces human-sounding prose and clean multi-file software engineering code.',
        detailNe: 'प्राकृतिक मानवीय लेखन, इमेल, कथा र गल्ती रहित सफ्टवेयर कोडिङमा अग्रणी।',
        exampleEn: 'Best for: Building apps, writing proposals, natural tone editing.',
        exampleNe: 'प्रयोग: वेबसाइट/एप बनाउने, व्यावसायिक प्रस्ताव र निवेदन लेख्ने।',
      },
      {
        stepNum: '03',
        titleEn: 'Deep Thinking (DeepSeek R1 / OpenAI o3)',
        titleNe: '३. गहिरो गणित र जटिल तर्क (Reasoning)',
        detailEn: 'Thinks silently for 10–40 seconds verifying logic steps before answering.',
        detailNe: 'उत्तर दिनुअघि १०–४० सेकेन्डसम्म भित्रै चरणबद्ध तर्क जाँच गरेर मात्र उत्तर दिन्छ।',
        exampleEn: 'Best for: Complex tax audits, math olympiad, tricky debugging.',
        exampleNe: 'प्रयोग: जटिल कर अडिट, गणित, कानुनी धाराको तुलना र जटिल कोड बग।',
      },
      {
        stepNum: '04',
        titleEn: 'Open-Weights Offline (Llama 3.3 / Qwen 2.5)',
        titleNe: '४. ओपन-सोर्स र गोप्य डेटा (Local)',
        detailEn: 'Weights are publicly downloadable so banks, hospitals, or you can run them with zero data leaving your PC.',
        detailNe: 'बैंक, अस्पताल वा व्यक्तिगत गोप्य फाइलहरू इन्टरनेटमा नपठाई आफ्नै कम्प्युटरमा चलाउन मिल्ने।',
        exampleEn: 'Best for: Private bank statements, medical records, zero monthly bills.',
        exampleNe: 'प्रयोग: गोप्य बैंक विवरण, बिरामीको रेकर्ड र निःशुल्क अफलाइन प्रयोग।',
      },
    ],
    sections: [
      {
        headingEn: '1. Closed (Proprietary) vs. Open-Weights Models',
        headingNe: '१. प्रोप्राइटरी (बन्द) बनाम ओपन-वेट्स (खुला) मोडल',
        bodyEn:
          'Proprietary models (ChatGPT, Claude, Gemini) run on company cloud servers—you rent access via website or API. Open-Weights models (Meta Llama, Alibaba Qwen, DeepSeek, Mistral) publish their brain files freely so anyone can host them privately or via cheap hosts like Groq and OpenRouter.',
        bodyNe:
          'प्रोप्राइटरी मोडल (ChatGPT, Claude, Gemini) कम्पनीको सर्भरमा मात्र चल्छन्। ओपन-वेट्स मोडल (Llama, Qwen, DeepSeek) को फाइल खुला हुन्छ—जसलाई तपाईंले आफ्नै कम्प्युटरमा वा OpenRouter मार्फत सस्तोमा चलाउन सक्नुहुन्छ।',
      },
      {
        headingEn: '2. Why Voice & Vision Change Everything for Elders & Beginners',
        headingNe: '२. ज्येष्ठ नागरिक र शुरुआतीको लागि आवाज र फोटो AI',
        bodyEn:
          'You no longer need fast typing skills. Today’s multimodal chats let you speak in conversational Nepali via microphone or snap a picture of an electricity meter, prescription, or pesticide label and simply ask: "यो के हो र कसरी प्रयोग गर्ने?"',
        bodyNe:
          'टाइप गर्न नजान्नेले पनि अब चिन्ता लिनुपर्दैन। आवाज (Voice) बाट सिधै नेपालीमा बोलेर वा औषधि, बालीको रोग, बिजुली बिलको फोटो खिचेर "यो के हो र के गर्नुपर्छ?" भनी सोध्न सकिन्छ।',
      },
    ],
    dataTable: {
      titleEn: 'Quick Project-to-AI Selection Cheat Sheet',
      titleNe: 'कुन प्रोजेक्टमा कुन AI च्याट प्रयोग गर्ने? (Cheat Sheet)',
      headersEn: ['Project / Task', 'Top Choice', 'Free / Low-Cost Alternative'],
      headersNe: ['प्रोजेक्ट वा काम', 'सर्वोत्तम छनोट', 'निःशुल्क वा सस्तो विकल्प'],
      rowsEn: [
        ['Software Coding & UI Apps', 'Claude 3.7 Sonnet / Cursor', 'DeepSeek V3 / Qwen 2.5 Coder (Free)'],
        ['Nepali OCR & Long PDFs', 'Gemini 2.5 Pro / Flash', 'Google AI Studio Free Tier ($0)'],
        ['Hard Math, Logic & Tax Checks', 'OpenAI o3 / Gemini Thinking', 'DeepSeek R1 (Open Weights)'],
        ['Daily Voice & Idea Brainstorm', 'ChatGPT (GPT-4o Voice)', 'Gemini Live Mobile App ($0)'],
        ['Confidential Bank / Clinic Docs', 'Self-Hosted Llama 3.3 / Qwen', 'Ollama on Local PC (100% Private)'],
      ],
      rowsNe: [
        ['सफ्टवेयर कोडिङ र एप निर्माण', 'Claude 3.7 Sonnet / Cursor', 'DeepSeek V3 / Qwen Coder (निःशुल्क)'],
        ['नेपाली OCR र लामो PDF सारांश', 'Gemini 2.5 Pro / Flash', 'Google AI Studio Free Tier ($०)'],
        ['जटिल गणित र कर तर्क जाँच', 'OpenAI o3 / Gemini Thinking', 'DeepSeek R1 (निःशुल्क खुला मोडल)'],
        ['दैनिक आवाज कुराकानी र आइडिया', 'ChatGPT (GPT-4o Voice)', 'Gemini Live मोबाइल एप ($०)'],
        ['अति गोप्य बैंक वा क्लिनिक फाइल', 'सेल्फ-होस्टेड Llama 3.3 / Qwen', 'आफ्नै ल्यापटपमा Ollama (१००% गोप्य)'],
      ],
    },
    projectMilestoneEn:
      'Milestone 03: Select the exact Primary Model + Backup Free Model you will use for your personal capstone project.',
    projectMilestoneNe:
      'प्रोजेक्ट चरण ३: तपाईंको प्रोजेक्टको लागि मुख्य AI मोडल र निःशुल्क वैकल्पिक मोडल छनोट गरी टिपोट गर्नुहोस्।',
    projectPromptHintEn: 'Use the Project-to-Model Matcher below to lock in your best fit.',
    projectPromptHintNe: 'तलको मोडल म्याचर ल्याब प्रयोग गरी सही मोडल छान्नुहोस्।',
    keyTakeawaysEn: [
      'No single AI wins every task—match Fast, Coding, Reasoning, and Local models to the job.',
      'Multimodal voice and photo tools remove typing barriers for all age groups.',
      'Open-weights models (Llama, Qwen, DeepSeek) give freedom and zero vendor lock-in.',
    ],
    keyTakeawaysNe: [
      'एउटै AI सबैमा उत्कृष्ट हुँदैन; काम अनुसार Fast, Coding, Reasoning र Offline मोडल छान्नुहोस्।',
      'फोटो र आवाज सुविधाले टाइप गर्न नजान्ने हरूलाई पनि AI सरल बनाएको छ।',
      'ओपन-वेट्स मोडल (Llama, Qwen, DeepSeek) ले स्वतन्त्रता र गोपनीयता दिन्छन्।',
    ],
    quiz: [
      {
        id: 'ch3_q1',
        questionEn: 'Which AI type is safest when handling strictly confidential hospital patient records offline?',
        questionNe: 'अति गोप्य अस्पताल वा बैंकको डेटा इन्टरनेटमा नपठाई प्रशोधन गर्न कुन मोडल प्रयोग गर्नुपर्छ?',
        optionsEn: [
          'Open-weights local models (e.g., Llama / Qwen via Ollama)',
          'Public social media chatbots',
          'Paid public web forms',
          'Random browser extensions',
        ],
        optionsNe: [
          'अफलाइन ओपन-वेट्स मोडल (जस्तै Ollama मार्फत Llama वा Qwen)',
          'सार्वजनिक सामाजिक सञ्जाल बोट',
          'अपरिचित ब्राउजर एक्सटेन्सन',
          'सशुल्क पब्लिक वेबसाइट',
        ],
        correctIndex: 0,
        explanationEn: 'Local open-weights models run completely inside your own hardware with zero cloud transmission.',
        explanationNe: 'लोकल मोडल तपाईंको आफ्नै कम्प्युटर भित्र चल्ने हुँदा डेटा बाहिर चुहिने शून्य जोखिम हुन्छ।',
      },
      {
        id: 'ch3_q2',
        questionEn: 'Why are "Reasoning Models" (like DeepSeek R1 or o3) slightly slower to start answering?',
        questionNe: 'DeepSeek R1 वा o3 जस्ता Reasoning मोडलले उत्तर दिन किन केही सेकेन्ड बढी समय लिन्छन्?',
        optionsEn: [
          'They internally verify multiple logic steps before showing the final answer.',
          'They have a slower internet cable.',
          'They sleep between words.',
          'They always translate into Latin first.',
        ],
        optionsNe: [
          'तिनीहरूले उत्तर दिनु अघि भित्रै बहु-चरण तार्किक जाँच (Chain-of-Thought) गर्छन्।',
          'तिनीहरूको इन्टरनेट सुस्त हुन्छ।',
          'शब्दबीचमा सुत्छन्।',
          'सधैं ल्याटिन भाषामा अनुवाद गर्छन्।',
        ],
        correctIndex: 0,
        explanationEn: 'Spending compute time "thinking" dramatically reduces errors on math, coding, and tax compliance.',
        explanationNe: 'उत्तर दिनुअघि सोच्ने प्रक्रियाले गणित, कोडिङ र कानुनी तर्कमा गल्ती हुन दिँदैन।',
      },
    ],
  },

  {
    id: 'ch-04-chat-settings-mastery',
    number: 4,
    level: 'beginner',
    levelEn: 'Stage 1 · Foundation',
    levelNe: 'तह १ · आधारभूत',
    titleEn: 'Chapter 4: Chat Settings (Temperature, Top-P, Max Tokens & System Prompts)',
    titleNe: 'अध्याय ४: च्याट सेटिंग्स (Temperature, Top-P, System Prompt र Max Tokens)',
    subtitleEn: 'Stop getting boring or robotic answers—learn the hidden dials behind every AI playground and API.',
    subtitleNe: 'प्रत्येक AI भित्र लुकेका मुख्य सेटिंग्स चलाउन सिकेर चाहेजस्तो सटिक वा सिर्जनशील उत्तर पाउनुहोस्।',
    readingTimeEn: '8 min',
    readingTimeNe: '८ मिनेट',
    labId: 'temp_simulator',
    laymanHookEn:
      'Think of Temperature like cooking spice & discipline: Temperature 0.0 is like strictly following a doctor’s prescription—zero surprises, exact every time. Temperature 0.9 is like a jazz musician or poet experimenting with vibrant flavors and fresh metaphors!',
    laymanHookNe:
      'Temperature लाई खाना पकाउने वा नियमको कडाइ जस्तै बुझ्नुहोस्: Temperature ०.० भनेको डाक्टरको प्रेस्क्रिप्सन जस्तै—कुनै अन्दाज बिना शतप्रतिशत उही ठिक नतिजा। Temperature ०.९ भनेको कवि वा कलाकार जस्तै—नयाँ-नयाँ कल्पना र रोचक शैलीमा उत्तर दिने!',
    flowchartTitleEn: 'How Chat Settings Shape Every Single Reply',
    flowchartTitleNe: 'च्याट सेटिंग्सले उत्तरलाई कसरी नियन्त्रण गर्छन्?',
    flowchart: [
      {
        stepNum: '01',
        titleEn: 'System Prompt (The Job Contract)',
        titleNe: '१. सिस्टम प्रम्प्ट (कार्य-निर्देशन)',
        detailEn: 'Permanent invisible instruction before the chat begins defining role, tone, language, and rules.',
        detailNe: 'च्याट सुरु हुनुअघि नै AI लाई दिइने स्थायी भूमिका (जस्तै: "तिमी नम्र नेपाली कर सल्लाहकार हौ")।',
        exampleEn: '"Always reply in simple Nepali bullet points, max 100 words, never invent tax rates."',
        exampleNe: '"सधैं सरल नेपाली बुँदामा, १०० शब्दभित्र र अनुमान नगरी उत्तर देऊ।"',
      },
      {
        stepNum: '02',
        titleEn: 'Temperature (0.0 → 1.0)',
        titleNe: '२. तापक्रम (Temperature ०.० → १.०)',
        detailEn: 'Controls randomness. 0.0–0.2 for code/tax/JSON; 0.5–0.7 for balanced chat; 0.8–1.0 for stories/ads.',
        detailNe: '०.०–०.२ कोडिङ र हिसाबको लागि, ०.५ सामान्य कुराकानीको लागि, ०.८+ कथा र विज्ञापनको लागि।',
        exampleEn: 'Setting Temperature 0.9 on accounting data risks hallucinated numbers!',
        exampleNe: 'लेखा र करको काममा Temperature ०.९ राखेमा गलत अंक निकाल्ने खतरा हुन्छ!',
      },
      {
        stepNum: '03',
        titleEn: 'Top-P (Nucleus Vocabulary Filter)',
        titleNe: '३. Top-P (शब्द छनोट दायरा)',
        detailEn: 'Limits AI choices to only the top X% most likely words (e.g., Top-P = 0.9 cuts off bizarre nonsense words).',
        detailNe: 'सबैभन्दा उपयुक्त शीर्ष शब्दहरू मात्र छान्न लगाउँछ र बेतुकका शब्दहरू रोक्छ।',
        exampleEn: 'Pro rule: Adjust EITHER Temperature OR Top-P, rarely both at maximum.',
        exampleNe: 'नियम: एक पटकमा Temperature वा Top-P मध्ये एक मात्र परिवर्तन गर्नु उत्तम हुन्छ।',
      },
      {
        stepNum: '04',
        titleEn: 'Max Output Tokens (Budget Guardrail)',
        titleNe: '४. Max Tokens (उत्तरको लम्बाइ सीमा)',
        detailEn: 'Hard ceiling on reply length so AI doesn’t ramble and waste your money.',
        detailNe: 'AI ले अनावश्यक लामो निबन्ध नलेखोस् र टोकन खर्च नबढोस् भनी लगाइने अधिकतम सीमा।',
        exampleEn: 'Set max_tokens = 300 for WhatsApp auto-replies so answers stay mobile-friendly.',
        exampleNe: 'ह्वाट्सएप अटो-रिप्लाईको लागि max_tokens = ३०० राख्दा सन्देश छरितो बन्छ।',
      },
    ],
    sections: [
      {
        headingEn: '1. Custom Instructions in ChatGPT, Gemini & Claude',
        headingNe: '१. दैनिक च्याटमा Custom Instructions कसरी राख्ने?',
        bodyEn:
          'Even if you don’t use developer APIs, ChatGPT ("Custom Instructions"), Claude ("Projects"), and Gemini ("Gems") let every layman set a System Prompt once! Tell it your profession, city, preferred language (Nepali/English), and output style so you never have to repeat yourself.',
        bodyNe:
          'तपाईं प्रोग्रामर नभए पनि ChatGPT को Custom Instructions, Claude Projects र Gemini Gems मा एक पटक आफ्नो परिचय र भाषा (नेपाली/अंग्रेजी) सेट गर्न सक्नुहुन्छ—त्यसपछि हरेक पटक कुरा दोहोर्याइरहनु पर्दैन।',
      },
      {
        headingEn: '2. Frequency & Presence Penalties + Stop Sequences (Pro Tips)',
        headingNe: '२. एउटै कुरा नदोहोर्याउन Frequency र Presence Penalty',
        bodyEn:
          'Ever noticed an AI repeating the exact same phrase three times in a long essay? In API playgrounds (Google AI Studio, OpenRouter, OpenAI), gently raising Frequency Penalty (0.2–0.5) prevents repetitive vocabulary, while setting Stop Sequences cleanly halts output right before unnecessary chitchat.',
        bodyNe:
          'के AI ले लामो लेखमा एउटै शब्द वा वाक्य बारम्बार दोहोर्याउँछ? API प्लेग्राउन्डमा Frequency Penalty थोरै (०.२–०.५) बढाउँदा पुनरावृत्ति रोकिन्छ र भाषा ताजा तथा स्वाभाविक बन्छ।',
      },
    ],
    dataTable: {
      titleEn: 'Recommended Settings Blueprint by Real-World Task',
      titleNe: 'कामको प्रकृति अनुसार उत्तम सेटिंग्स तालिका',
      headersEn: ['Use Case', 'Temperature', 'Top-P', 'System Prompt Tip'],
      headersNe: ['प्रयोग क्षेत्र', 'Temperature', 'Top-P', 'सिस्टम प्रम्प्ट सुझाव'],
      rowsEn: [
        ['Tax, Accounting, Code, JSON', '0.0 – 0.1', '0.90', '"Output strict valid JSON only; say Unknown if unsure."'],
        ['Student Tutoring & Study Q&A', '0.3 – 0.5', '0.95', '"Explain to a 12-year-old using everyday analogies."'],
        ['Marketing Hooks & Storytelling', '0.8 – 0.95', '0.95', '"Avoid clichés; use vivid Nepali cultural imagery."'],
        ['Customer Support Bot', '0.2', '0.85', '"Polite, 3 sentences max, strictly use FAQ provided."'],
      ],
      rowsNe: [
        ['कर, लेखा, कोड र JSON डेटा', '०.० – ०.१', '०.९०', '"ठोस तथ्य वा JSON मात्र देऊ; थाहा नभए थाहा छैन भन।"'],
        ['विद्यार्थी सिकाइ र ट्युटर', '०.३ – ०.५', '०.९५', '"दैनिक जीवनको सरल उदाहरण दिएर बुझाऊ।"'],
        ['मार्केटिङ हुक र कथा लेखन', '०.८ – ०.९५', '०.९५', '"रचनात्मक बन र नेपाली परिवेश सुहाउँदो शैली अपनाऊ।"'],
        ['ग्राहक सेवा बोट', '०.२', '०.८५', '"विनम्र, अधिकतम ३ वाक्यमा र दिइएको सूची भित्रबाट मात्र बोल।"'],
      ],
    },
    projectMilestoneEn:
      'Milestone 04: Draft a reusable 3-sentence System Prompt for your capstone assistant and test how Temperature changes its style below.',
    projectMilestoneNe:
      'प्रोजेक्ट चरण ४: तपाईंको सहायकको लागि ३ वाक्यको स्थायी System Prompt लेख्नुहोस् र तलको सिमुलेटरमा Temperature जाँच गर्नुहोस्।',
    projectPromptHintEn: 'Write your System Prompt rule (role, language, boundary) right in your milestone notes.',
    projectPromptHintNe: 'भूमिका, भाषा र सीमा समेटेर सिस्टम प्रम्प्ट तयार पार्नुहोस्।',
    keyTakeawaysEn: [
      'Low Temperature (0.0–0.2) gives deterministic, accurate answers for facts & code.',
      'High Temperature (0.8+) unlocks creativity for ads, poetry, and story brainstorming.',
      'System Prompts are the single biggest lever to upgrade an average AI into an expert.',
    ],
    keyTakeawaysNe: [
      'कम Temperature (०.०–०.२) तथ्य, हिसाब र कोडिङको लागि; उच्च (०.८+) सृजनात्मकताको लागि।',
      'System Prompt प्रयोग गरेर तपाईंले सामान्य च्याटलाई विशेषज्ञ सल्लाहकारमा बदल्न सक्नुहुन्छ।',
      'Max Tokens ले अनावश्यक लामो उत्तर र टोकन खर्च नियन्त्रण गर्छ।',
    ],
    quiz: [
      {
        id: 'ch4_q1',
        questionEn: 'You are building a WhatsApp bot to quote exact menu prices for a Kathmandu restaurant. What Temperature should you set?',
        questionNe: 'रेस्टुरेन्टको मेनु मूल्य ठिक-ठिक बताउने ह्वाट्सएप बोटको लागि कुन Temperature राख्नु उपयुक्त हुन्छ?',
        optionsEn: ['0.1 (Strict & Factual)', '1.4 (Wild & Random)', '0.9 (Experimental)', '2.0'],
        optionsNe: ['०.१ (कठोर र तथ्यपरक)', '१.४ (अत्यधिक अनियमित)', '०.९ (प्रयोगात्मक)', '२.०'],
        correctIndex: 0,
        explanationEn: 'Menu prices must never be invented creatively—Temperature 0.0–0.1 ensures deterministic accuracy.',
        explanationNe: 'मेनुको मूल्यमा कल्पना गर्न मिल्दैन, त्यसैले ०.०–०.१ राख्दा सधैं सही मूल्य आउँछ।',
      },
      {
        id: 'ch4_q2',
        questionEn: 'Where do you define permanent behavioral rules like "Always answer in Nepali and stay polite"?',
        questionNe: '"सधैं विनम्र भई नेपालीमा मात्र उत्तर देऊ" जस्तो स्थायी नियम कहाँ सेट गरिन्छ?',
        optionsEn: ['System Prompt / Custom Instructions', 'Laptop Screen Brightness', 'Wi-Fi Password', 'Recycle Bin'],
        optionsNe: ['System Prompt / Custom Instructions', 'ल्यापटपको ब्राइटनेस', 'वाइफाइ पासवर्ड', 'रिसाइकल बिन'],
        correctIndex: 0,
        explanationEn: 'System Prompts sit above every conversation turn, anchoring identity and rules consistently.',
        explanationNe: 'System Prompt ले हरेक उत्तरमा AI को व्यवहार र भाषालाई एउटै नियममा बाँधेर राख्छ।',
      },
    ],
  },

  // =========================================================================
  // STAGE 2: INTERMEDIATE
  // =========================================================================
  {
    id: 'ch-05-mastering-ai-prompting',
    number: 5,
    level: 'intermediate',
    levelEn: 'Stage 2 · Practitioner',
    levelNe: 'तह २ · मध्यम',
    titleEn: 'Chapter 5: Getting 100% Out of AI (5-Part Prompts, Few-Shot & Chain-of-Thought)',
    titleNe: 'अध्याय ५: AI बाट १००% नतिजा लिने कला (५-अङ्गी प्रम्प्ट र Chain-of-Thought)',
    subtitleEn: 'Why "Write a business plan" fails—and the exact 5-part blueprint professionals use.',
    subtitleNe: 'साधारण प्रश्न किन कमजोर हुन्छन् र विशेषज्ञहरूले कुन ५-अङ्गी सूत्र प्रयोग गर्छन् सिक्नुहोस्।',
    readingTimeEn: '9 min',
    readingTimeNe: '९ मिनेट',
    labId: 'prompt_builder',
    laymanHookEn:
      'If you tell a tailor, "Make me clothes", you will get something random that doesn’t fit. If you say, "I am attending a winter wedding in Pokhara; sew a warm dark-blue daura suruwal within Rs 12,000 by Friday", it fits like magic! AI works identically.',
    laymanHookNe:
      'टेलरलाई गएर "कपडा सिलाइदेऊ" मात्र भन्नुभयो भने नाप नमिल्न सक्छ। तर "पोखराको चिसो बिहेमा लगाउन शुक्रबारभित्र १२,००० भित्रको न्यानो निलो दौरा सुरुवाल सिलाइदेऊ" भन्नुभयो भने ठ्याक्कै मिल्छ! AI मा प्रम्प्टिङ पनि यही हो।',
    flowchartTitleEn: 'The 5-Part Golden Prompt Architecture',
    flowchartTitleNe: 'उत्कृष्ट नतिजाको लागि ५-अङ्गी प्रम्प्ट सूत्र',
    flowchart: [
      {
        stepNum: '01',
        titleEn: 'Role (Who is AI?)',
        titleNe: '१. भूमिका (Role)',
        detailEn: 'Assign expert identity: "Act as a senior civil engineer / Nepali primary teacher / digital marketer."',
        detailNe: 'AI लाई स्पष्ट भूमिका दिनुहोस्: "तपाईं एक अनुभवी नेपाली शिक्षक / सिभिल इन्जिनियर हुनुहुन्छ।"',
        exampleEn: 'Activates specialized domain vocabulary immediately.',
        exampleNe: 'भूमिका दिनासाथ सोही क्षेत्रको गहन ज्ञान सक्रिय हुन्छ।',
      },
      {
        stepNum: '02',
        titleEn: 'Context (Background & Audience)',
        titleNe: '२. पृष्ठभूमि (Context)',
        detailEn: 'Explain who this is for, country/city, budget, and real situation.',
        detailNe: 'कसको लागि हो, कुन सहर/देश, बजेट र वास्तविक परिस्थिति स्पष्ट लेख्नुहोस्।',
        exampleEn: '"For a cozy 30-seat momo & coffee café near Patan with Rs 15,000 ad budget."',
        exampleNe: '"पाटनको ३० सिट क्षमताको म:म र कफी क्याफेको मासिक रु १५,००० मार्केटिङ बजेटको लागि।"',
      },
      {
        stepNum: '03',
        titleEn: 'Task + Chain-of-Thought',
        titleNe: '३. कार्य र चरणबद्ध तर्क',
        detailEn: 'State the exact verb ("Analyze, compare, draft") + add "Think step-by-step before answering."',
        detailNe: 'के गर्ने हो स्पष्ट भन्नुहोस् र "अन्तिम उत्तर दिनुअघि चरणबद्ध रूपमा विश्लेषण गर" थप्नुहोस्।',
        exampleEn: 'Chain-of-Thought boosts multi-step accuracy dramatically.',
        exampleNe: 'चरणबद्ध तर्क थप्दा हिसाब र योजनामा गल्ती झन्डै शून्य हुन्छ।',
      },
      {
        stepNum: '04',
        titleEn: 'Constraints & Few-Shot Examples',
        titleNe: '४. सीमा र २ उदाहरण (Few-Shot)',
        detailEn: 'Show 1–2 examples of the exact style you want, plus rules on what NOT to do.',
        detailNe: 'कस्तो नतिजा चाहिन्छ भनी १-२ वटा नमूना उदाहरण दिनुहोस् र नगर्नुपर्ने सीमा तोक्नुहोस्।',
        exampleEn: '"Write under 120 words. Avoid fancy jargon. Follow this exact Q&A pattern..."',
        exampleNe: '"१२० शब्दभन्दा कममा लेख। कठिन शब्द नराख। यो ढाँचा पछ्याऊ..."',
      },
      {
        stepNum: '05',
        titleEn: 'Output Format',
        titleNe: '५. नतिजाको ढाँचा (Format)',
        detailEn: 'Ask for Markdown table, numbered checklist, WhatsApp message, or JSON.',
        detailNe: 'उत्तर तालिका (Table), बुँदा (Checklist), इमेल वा JSON कुन रूपमा चाहिन्छ भन्नुहोस्।',
        exampleEn: '"Deliver as a 3-column table: Day | Action | Estimated Cost in NPR."',
        exampleNe: '"३ कोलमको तालिकामा देऊ: दिन | कार्य | अनुमानित खर्च (रु)।"',
      },
    ],
    sections: [
      {
        headingEn: '1. Few-Shot Learning: Teaching Style in 10 Seconds',
        headingNe: '१. Few-Shot Prompting: उदाहरण दिएर सिकाउने जादू',
        bodyEn:
          'Zero-shot means giving zero examples ("Translate this"). Few-shot means giving 2 quick input→output examples inside your prompt. Few-shot forces AI to mirror your brand voice, Nepali spelling preference, or invoice format automatically.',
        bodyNe:
          'एआईलाई "यो अनुवाद गर" भन्नु Zero-shot हो। तर पहिले २ वटा सही उदाहरण देखाएर "अब तेस्रो यस्तो बनाऊ" भन्नु Few-shot हो। यसले तपाईंको पसल वा कार्यालयको ठ्याक्कै शैली नक्कल गर्छ।',
      },
      {
        headingEn: '2. Iterative Refinement (Critique Loop)',
        headingNe: '२. एउटै उत्तरमा चित्त नबुझे सुधार गराउने तरिका',
        bodyEn:
          'Never stop at the first draft! Follow up with: "Critique the 3 weakest points in your draft above, then rewrite it making it simpler and sharper for Nepali customers."',
        bodyNe:
          'पहिलो उत्तरमै नरोकिनुहोस्! AI लाई भन्नुहोस्: "माथिको उत्तरमा भएका ३ वटा कमजोरी पत्ता लगाऊ र अझ सरल तथा प्रभावकारी बनाएर पुनः लेख।',
      },
    ],
    dataTable: {
      titleEn: 'Weak Layman Prompt vs. 5-Part Expert Prompt',
      titleNe: 'कमजोर प्रम्प्ट र ५-अङ्गी विशेषज्ञ प्रम्प्टको तुलना',
      headersEn: ['Weak Prompt (Generic Result)', '5-Part Expert Prompt (Actionable Gold)'],
      headersNe: ['कमजोर प्रम्प्ट (साधारण उत्तर)', '५-अङ्गी विशेषज्ञ प्रम्प्ट (उत्कृष्ट नतिजा)'],
      rowsEn: [
        ['"Write a Facebook post for my bakery."', '"Role: Bakery marketer. Context: Pokhara lakeside bakery targeting morning tourists & locals. Task: Write 3 short hooks + 1 festive Dashain offer. Constraint: Under 60 words each, warm tone. Format: Table."'],
        ['"Explain diabetes."', '"Role: Compassionate Nepali doctor. Context: Explaining HbA1c 7.4% to a 62-year-old grandfather who eats dal-bhat twice daily. Format: 4 simple bullet points in Nepali + diet swap chart."'],
        ['"Help with house rent letter."', '"Role: Kathmandu legal typist. Context: Formal Nepali rent agreement renewal between landlord and software office for 2 years with 5% annual escalation. Format: Clean printed agreement draft."'],
      ],
      rowsNe: [
        ['"मेरो बेकरीको लागि फेसबुक पोस्ट लेख।"', '"भूमिका: डिजिटल मार्केटर। सन्दर्भ: पोखरा लेकसाइडको बेकरी, बिहानको पर्यटक लक्षित। काम: ३ वटा आकर्षक हुक लेख। सीमा: प्रत्येक ६० शब्दभित्र। ढाँचा: तालिका।"'],
        ['"सुगर रोग के हो बुझाऊ।"', '"भूमिका: अनुभवी नेपाली चिकित्सक। सन्दर्भ: दैनिक दाल-भात खाने ६२ वर्षीय हजुरबुबालाई HbA1c ७.४% को अर्थ बुझाउने। ढाँचा: ४ सरल नेपाली बुँदा र खाना परिवर्तन तालिका।"'],
        ['"घर भाडा पत्र लेखिदेऊ।"', '"भूमिका: काठमाडौं कानुनी लेखक। सन्दर्भ: घरबेटी र सफ्टवेयर अफिसबीच २ वर्षे भाडा सम्झौता र वार्षिक ५% वृद्धि नियम। ढाँचा: औपचारिक नेपाली मस्यौदा।"'],
      ],
    },
    projectMilestoneEn:
      'Milestone 05: Assemble your complete 5-Part Master Prompt using the interactive Prompt Lab below and save it in your workspace.',
    projectMilestoneNe:
      'प्रोजेक्ट चरण ५: तलको Prompt Lab प्रयोग गरी आफ्नो प्रोजेक्टको लागि ५-अङ्गी मास्टर प्रम्प्ट तयार पारेर सुरक्षित गर्नुहोस्।',
    projectPromptHintEn: 'Select your role track and click the prompt bricks below.',
    projectPromptHintNe: 'तलका प्रम्प्ट ब्लकहरू छनोट गरी तयार प्रम्प्ट कपी गर्नुहोस्।',
    keyTakeawaysEn: [
      'Always combine Role + Context + Task + Constraints + Output Format.',
      'Adding "Think step-by-step" (Chain-of-Thought) prevents rushed mistakes.',
      'Include 2 concrete examples (Few-Shot) to lock in formatting effortlessly.',
    ],
    keyTakeawaysNe: [
      'Role + Context + Task + Constraints + Format सूत्रले साधारण च्याटलाई विशेषज्ञ बनाउँछ।',
      '"चरणबद्ध रूपमा सोच" (Chain-of-Thought) थप्दा तर्क र गणितीय गल्ती घट्छ।',
      '२ वटा उदाहरण (Few-Shot) दिँदा चाहेकै ढाँचामा उत्तर प्राप्त हुन्छ।',
    ],
    quiz: [
      {
        id: 'ch5_q1',
        questionEn: 'What does "Few-Shot Prompting" mean?',
        questionNe: '"Few-Shot Prompting" भन्नाले के बुझिन्छ?',
        optionsEn: [
          'Providing 2–3 concrete input/output examples inside the prompt to teach AI the exact format.',
          'Taking screenshots of the monitor.',
          'Restarting the Wi-Fi router three times.',
          'Asking only 1-word questions.',
        ],
        optionsNe: [
          'चाहेको ढाँचा सिकाउन प्रम्प्ट भित्रै २–३ वटा नमूना उदाहरण दिनु।',
          'मोनिटरको स्क्रिनसट लिनु।',
          'वाइफाइ राउटर तीन पटक बन्द गर्नु।',
          '१ शब्दको मात्र प्रश्न सोध्नु।',
        ],
        correctIndex: 0,
        explanationEn: 'Few-shot examples eliminate ambiguity and teach structure immediately without training a new model.',
        explanationNe: 'थोरै उदाहरण दिँदैमा AI ले तुरुन्तै तपाईंको लेखन शैली र ढाँचा अनुसरण गर्छ।',
      },
      {
        id: 'ch5_q2',
        questionEn: 'Which technique cuts logical hallucinations when solving complex planning or financial questions?',
        questionNe: 'जटिल योजना वा वित्तीय प्रश्नमा गल्ती कम गर्न कुन तरिका सबैभन्दा प्रभावकारी हुन्छ?',
        optionsEn: [
          'Chain-of-Thought ("Think step by step before answering")',
          'Typing in all-caps shouting',
          'Setting Temperature to 2.0',
          'Removing all context',
        ],
        optionsNe: [
          'Chain-of-Thought ("उत्तर दिनुअघि चरणबद्ध रूपमा सोच")',
          'सबै ठूला अक्षरमा लेख्नु',
          'Temperature २.० राख्नु',
          'कुनै सन्दर्भ नदिनु',
        ],
        correctIndex: 0,
        explanationEn: 'Step-by-step intermediate reasoning surfaces assumptions before committing to an answer.',
        explanationNe: 'चरणबद्ध रूपमा विश्लेषण गर्न लगाउँदा गल्तीहरू बीचमै पत्ता लाग्छन्।',
      },
    ],
  },

  {
    id: 'ch-06-token-economics-subscriptions',
    number: 6,
    level: 'intermediate',
    levelEn: 'Stage 2 · Practitioner',
    levelNe: 'तह २ · मध्यम',
    titleEn: 'Chapter 6: How to Spend Fewer Tokens, Limits, Price Math & Best Subscriptions',
    titleNe: 'अध्याय ६: कम टोकन खर्च गर्ने उपाय, टोकन सीमा, मूल्य हिसाब र सही सदस्यता (Subscription)',
    subtitleEn: 'Stop overpaying $20/month unnecessarily—learn token math, rate limits, and smart model routing.',
    subtitleNe: 'अनावश्यक मासिक $२० तिर्न बन्द गर्नुहोस्—टोकन मूल्य हिसाब, सीमा र सस्तो विकल्पको विज्ञान जान्नुहोस्।',
    readingTimeEn: '10 min',
    readingTimeNe: '१० मिनेट',
    labId: 'cost_calculator',
    laymanHookEn:
      'Think of AI pricing like electricity: A $20/month subscription is an "unlimited-ish buffet" for daily office typing, whereas Pay-As-You-Go API billing is paying strictly per unit used—where light users often spend only Rs 150/month instead of Rs 3,000!',
    laymanHookNe:
      'AI को खर्च बिजुलीको बिल जस्तै बुझ्नुहोस्: मासिक $२० (रु २,९८०) सदस्यता भनेको "बफे सिस्टम" हो। तर थोरै वा मध्यम काम गर्नेले API (Pay-As-You-Go) प्रयोग गरेमा जति चलायो त्यति मात्र तिर्दा महिनामा रु १५० मै काम चल्छ!',
    flowchartTitleEn: '5 Proven Ways to Cut Token Spend by 60%+',
    flowchartTitleNe: 'टोकन खर्च ६०% भन्दा बढी घटाउने ५ उपाय',
    flowchart: [
      {
        stepNum: '01',
        titleEn: 'Remove Conversational Fluff',
        titleNe: '१. अनावश्यक शिष्टाचार हटाउने',
        detailEn: 'In APIs, drop "Hello please kindly help me as a friend...". Every polite filler word wastes tokens.',
        detailNe: 'API र अटोमेसनमा "कृपया मलाई सहयोग गर्नुहोस् न..." जस्ता अतिरिक्त शब्द हटाएर सिधै काम लेख्नुहोस्।',
        exampleEn: 'Compacting prompts saves 30–40% on recurring workflows.',
        exampleNe: 'छरितो प्रम्प्टले ३०–४०% सम्म टोकन बचाउँछ।',
      },
      {
        stepNum: '02',
        titleEn: 'Watch Output Token Multiplier (3x–4x)',
        titleNe: '२. Output टोकन नियन्त्रण',
        detailEn: 'Generated Output tokens cost 3x to 4x MORE than Input tokens! Ask for concise JSON or bullet summaries.',
        detailNe: 'AI ले लेख्ने (Output) टोकन इनपुटभन्दा ३–४ गुणा महँगो हुन्छ! त्यसैले संक्षिप्त उत्तर माग्नुहोस्।',
        exampleEn: 'Gemini Flash Input: $0.075/1M vs Output: $0.30/1M.',
        exampleNe: 'छोटो बुँदा वा JSON माग्दा आउटपुट बिल ह्वात्तै घट्छ।',
      },
      {
        stepNum: '03',
        titleEn: 'Model Tier Routing (80 / 20 Rule)',
        titleNe: '३. सस्तो र महँगो मोडलको मिश्रण',
        detailEn: 'Route 80% of sorting/summarizing to ultra-cheap Flash/Mini models; send only 20% hard reasoning to Pro/Sonnet.',
        detailNe: '८०% सामान्य काम सस्तो Flash/Mini बाट र २०% जटिल काम मात्र Pro/Sonnet बाट गराउनुहोस्।',
        exampleEn: 'Cuts SaaS AI bills by up to 85% while keeping top quality.',
        exampleNe: 'गुणस्तर उही राखी मासिक बिल ८५% सम्म घटाउन सकिन्छ।',
      },
      {
        stepNum: '04',
        titleEn: 'Prompt & Context Caching',
        titleNe: '४. प्रम्प्ट क्यासिङ (Caching)',
        detailEn: 'Sending the same 50-page manual repeatedly? Caching discounts repeat input tokens by 75–90%.',
        detailNe: 'एउटै ठूलो किताब वा नियम बारम्बार पठाउनुपरे Prompt Caching ले दोहोरिएको खर्च ७५–९०% घटाउँछ।',
        exampleEn: 'Ideal for legal/company FAQ bots reading the same policy PDF.',
        exampleNe: 'कम्पनीको एउटै नियमावलीमा आधारित बोटको लागि उत्तम।',
      },
    ],
    sections: [
      {
        headingEn: '1. Understanding Token Limits: RPM, TPM & Context',
        headingNe: '१. टोकन र दर सीमा (RPM, TPM र Context Limit)',
        bodyEn:
          'When building projects, you hit 3 limits: (1) RPM = Requests Per Minute (how many clicks/calls per minute), (2) TPM = Tokens Per Minute (how many words processed per minute), and (3) RPD = Requests Per Day (e.g. Google AI Studio gives 1,500 free Flash requests daily!).',
        bodyNe:
          'प्रोजेक्ट बनाउँदा ३ वटा सीमा बुझ्नुपर्छ: RPM (प्रति मिनेट कति प्रश्न), TPM (प्रति मिनेट कति टोकन) र RPD (दिनमा कति पटक)। जस्तै Google AI Studio मा निःशुल्क रूपमै दिनको १,५०० पटकसम्म चलाउन पाइन्छ।',
      },
      {
        headingEn: '2. Which Subscription Is Worth It in Nepal? ($500 Card Awareness)',
        headingNe: '२. कुन सदस्यता (Subscription) किन्नु राम्रो? नेपाल सन्दर्भ',
        bodyEn:
          'ChatGPT Plus, Claude Pro, and Gemini Advanced all cost $20/mo (~NPR 2,980 + bank spread + 2% DST on Nepal $500 Dollar Cards). If you code daily -> Claude Pro / Cursor. If you live in Google Docs/Drive & long Nepali PDFs -> Gemini Advanced (includes 2TB Drive!). If you need voice & general office help -> ChatGPT Plus. Casual user? Stick to Free Tiers + Pay-as-you-go API!',
        bodyNe:
          'ChatGPT Plus, Claude Pro र Gemini Advanced तीनैको $२०/महिना (~रु ३,०००+) पर्छ। सफ्टवेयर बनाउनुहुन्छ भने Claude Pro; गुगल ड्राइभ र नेपाली PDF मा काम गर्नुहुन्छ भने Gemini Advanced; र कहिलेकाहीं मात्र चलाउनुहुन्छ भने निःशुल्क टियर वा API नै सबैभन्दा सस्तो पर्छ।',
      },
    ],
    dataTable: {
      titleEn: 'Monthly Cost & Subscription Comparison (Nepal 2026 Rates)',
      titleNe: 'मासिक मूल्य र सदस्यता तुलनात्मक तालिका (नेपाल दर)',
      headersEn: ['Plan / API Option', 'Monthly Cost (USD / ~NPR)', 'Best For Whom?'],
      headersNe: ['योजना वा API विकल्प', 'मासिक खर्च (USD / ~नेरु)', 'कसको लागि उत्तम?'],
      rowsEn: [
        ['Free Web Tiers + AI Studio', '$0 / रू 0', 'Students, beginners, 90% of daily learners'],
        ['OpenRouter + Gemini Flash API', '~$1–$3 / रू 150–450', 'App builders, automations, budget control'],
        ['ChatGPT Plus', '$20 / ~रू 3,050', 'Heavy daily writers, voice users, generalists'],
        ['Claude Pro', '$20 / ~रू 3,050', 'Programmers, complex analysis, long essays'],
        ['Gemini Advanced (+2TB Storage)', '$20 / ~रू 3,050', 'Workspace users, huge PDF/video analysis'],
      ],
      rowsNe: [
        ['निःशुल्क वेब र Google AI Studio', '$० / रू ०', 'विद्यार्थी, शुरुआती र दैनिक ९०% प्रयोगकर्ता'],
        ['OpenRouter / Gemini Flash API', '~$१–$३ / रू १५०–४५०', 'एप निर्माता, अटोमेसन र मितव्ययी प्रयोगकर्ता'],
        ['ChatGPT Plus', '$२० / ~रू ३,०५०', 'दैनिक भारी लेखन, आवाज र सामान्य काम'],
        ['Claude Pro', '$२० / ~रू ३,०५०', 'सफ्टवेयर डेभलपर र जटिल डकुमेन्ट लेखन'],
        ['Gemini Advanced (+२TB ड्राइभ)', '$२० / ~रू ३,०५०', 'गुगल ड्राइभ, ठूला PDF र भिडियो प्रयोगकर्ता'],
      ],
    },
    projectMilestoneEn:
      'Milestone 06: Use the interactive Token Cost & Subscription ROI Calculator below to compute your project’s monthly NPR budget.',
    projectMilestoneNe:
      'प्रोजेक्ट चरण ६: तलको टोकन र सदस्यता क्याल्कुलेटर चलाएर तपाईंको प्रोजेक्टमा महिनामा कति रुपैयाँ लाग्छ हिसाब निकाल्नुहोस्।',
    projectPromptHintEn: 'Compare Gemini Flash API vs GPT-4o vs $20 Subscription using the sliders.',
    projectPromptHintNe: 'स्लाइडर सारेर API खर्च र $२० सदस्यताबीचको अन्तर पत्ता लगाउनुहोस्।',
    keyTakeawaysEn: [
      'Output tokens cost 3x–4x more than Input tokens—keep AI outputs tight.',
      'Light & medium users save thousands of NPR monthly using API pay-as-you-go over fixed $20 subscriptions.',
      'Use Free Tiers (Google AI Studio / OpenRouter) while prototyping any project.',
    ],
    keyTakeawaysNe: [
      'Output टोकन Input भन्दा ३–४ गुणा महँगो हुने भएकाले संक्षिप्त उत्तर माग्नुहोस्।',
      'थोरै वा मध्यम कामको लागि $२० तिर्नुभन्दा Pay-as-you-go API बाट हजारौं रुपैयाँ बच्छ।',
      'नयाँ प्रोजेक्ट सिक्दा र बनाउँदा सुरुमा सधैं Free Tier बाट सुरु गर्नुहोस्।',
    ],
    quiz: [
      {
        id: 'ch6_q1',
        questionEn: 'Which action saves the most money when running a high-volume customer FAQ bot?',
        questionNe: 'धेरै ग्राहक आउने FAQ बोट चलाउँदा सबैभन्दा बढी पैसा कुन तरिकाले बच्छ?',
        optionsEn: [
          'Routing routine questions to fast low-cost models (Flash/Mini) + using Prompt Caching.',
          'Buying 10 separate $20 Pro subscriptions.',
          'Asking the AI to write 2,000-word poems for every reply.',
          'Removing all limits.',
        ],
        optionsNe: [
          'सामान्य प्रश्नमा सस्तो Flash/Mini मोडल र Prompt Caching प्रयोग गर्नु।',
          '१० वटा छुट्टाछुट्टै $२० सदस्यता किन्नु।',
          'हरेक प्रश्नमा २,००० शब्दको कविता लेखाउनु।',
          'सबै सीमा हटाउनु।',
        ],
        correctIndex: 0,
        explanationEn: 'Smart model routing + caching slashes unit token cost by up to 85% while keeping response latency fast.',
        explanationNe: 'सस्तो मोडल र क्यासिङ प्रयोग गर्दा गुणस्तर कायम राख्दै ८५% सम्म खर्च घटाउन सकिन्छ।',
      },
      {
        id: 'ch6_q2',
        questionEn: 'Formula Check: If 1M input tokens cost $0.10 and you process 500,000 input tokens, what is your input cost?',
        questionNe: 'हिसाब जाँच: यदि १० लाख इनपुट टोकनको $०.१० पर्छ भने, ५ लाख टोकनको कति डलर लाग्छ?',
        optionsEn: ['$0.05 (approx रू 7.5)', '$5.00', '$50.00', '$0.50'],
        optionsNe: ['$०.०५ (करिब रू ७.५०)', '$५.००', '$५०.००', '$०.५०'],
        correctIndex: 0,
        explanationEn: '500,000 is half of 1,000,000 tokens -> 0.5 × $0.10 = $0.05 (~NPR 7.45)!',
        explanationNe: '५ लाख टोकन भनेको १० लाखको आधा भएकाले ०.५ × $०.१० = $०.०५ (करिब रू ७.५०) मात्र लाग्छ!',
      },
    ],
  },

  {
    id: 'ch-07-daily-life-and-earning',
    number: 7,
    level: 'intermediate',
    levelEn: 'Stage 2 · Practitioner',
    levelNe: 'तह २ · मध्यम',
    titleEn: 'Chapter 7: Daily Life Magic for All Ages & Real Earning Capabilities in Nepal',
    titleNe: 'अध्याय ७: सबै उमेरका लागि दैनिक जीवनमा AI र नेपालमा कमाईका वास्तविक बाटाहरू',
    subtitleEn: 'From helping grandparents verify hospital slips & scam SMS to earning $1,000+/mo via global skills.',
    subtitleNe: 'हजुरआमाको औषधि पुर्जी र नक्कली SMS चिन्नेदेखि लिएर ग्लोबल र स्थानीय AI सेवाबाट कमाउने तरिका।',
    readingTimeEn: '9 min',
    readingTimeNe: '९ मिनेट',
    labId: 'earning_planner',
    laymanHookEn:
      'AI is not just for programmers! A 14-year-old can turn boring science chapters into interactive quizzes; a 65-year-old can spot fake WhatsApp lottery scams in 5 seconds; and a smart builder in Kathmandu or Pokhara can earn income helping local shops automate!',
    laymanHookNe:
      'AI सफ्टवेयर इन्जिनियरको मात्र होइन! १४ वर्षको विद्यार्थीले कठिन विज्ञान कथाजस्तै पढ्न सक्छ; ६५ वर्षका बुबाआमाले ५ सेकेन्डमा नक्कली चिठ्ठा/ठगी SMS पत्ता लगाउन सक्नुहुन्छ; र युवाले स्थानीय पसल वा विदेशी ग्राहकलाई AI सेवा दिएर राम्रो आम्दानी गर्न सक्छन्।',
    flowchartTitleEn: 'Progression Ladder: Daily Habit → Local Service → Global Income',
    flowchartTitleNe: 'प्रगतिको सिँढी: दैनिक प्रयोग → स्थानीय सेवा → ग्लोबल आम्दानी',
    flowchart: [
      {
        stepNum: '01',
        titleEn: 'Daily Life Assistant (Age 8 to 80)',
        titleNe: '१. दैनिक जीवन (८ देखि ८० वर्षसम्म)',
        detailEn: 'Study tutor, kitchen recipe from fridge ingredients, travel itinerary, elder scam checker, Nepali letter drafts.',
        detailNe: 'पढाइ सहयोगी, घरमा भएका तरकारीबाट रेसिपी, यात्रा योजना, ठगी सन्देश जाँच र निवेदन लेखन।',
        exampleEn: 'Saves 5–8 hours/week for every family member.',
        exampleNe: 'हरेक परिवारको हप्ताको ५–८ घण्टा समय बचत हुन्छ।',
      },
      {
        stepNum: '02',
        titleEn: 'Local Nepal SME Solutions',
        titleNe: '२. नेपालका स्थानीय व्यवसायलाई सेवा',
        detailEn: 'Set up WhatsApp catalog & auto-reply bots, social reels scripts, and digital invoice OCR for shops/clinics.',
        detailNe: 'पसल, क्लिनिक वा ट्राभल एजेन्सीलाई ह्वाट्सएप अटो-रिप्लाई बोट, विज्ञापन र डिजिटल बिल सिस्टम बनाइदिने।',
        exampleEn: 'Typical retainer: रू 10,000 – रू 35,000/month per local client.',
        exampleNe: 'सम्भावित शुल्क: प्रति ग्राहक मासिक रू १०,००० – रू ३५,०००।',
      },
      {
        stepNum: '03',
        titleEn: 'Global Remote & Agency Freelancing',
        titleNe: '३. ग्लोबल रिमोट र फ्रिल्यान्सिङ',
        detailEn: 'Build n8n automations, AI content pipelines, and custom RAG chatbots for US/AU/EU clients under 5% Sec 95Ka IT tax.',
        detailNe: 'विदेशी ग्राहकका लागि अटोमेसन र एजेन्ट बनाउने—नेपालको दफा ९५क अनुसार मात्र ५% करमा डलर भित्र्याउने।',
        exampleEn: 'Typical freelance project: $300 – $2,500 per workflow.',
        exampleNe: 'प्रति प्रोजेक्ट कमाई: $३०० देखि $२,५०० सम्म।',
      },
    ],
    sections: [
      {
        headingEn: '1. How AI Makes Daily Life Easier for Families',
        headingNe: '१. परिवारका प्रत्येक सदस्यलाई AI ले कसरी सघाउँछ?',
        bodyEn:
          '• Students: Turn PDFs into oral practice quizzes & visual analogies.\n• Parents & Homemakers: Snap a photo of leftover ingredients for dinner ideas, or plan monthly budgets.\n• Senior Citizens: Paste suspicious WhatsApp/SMS links and ask "Is this a banking scam?" or translate English medicine leaflets into clear Nepali.',
        bodyNe:
          '• विद्यार्थी: PDF बाट अभ्यास प्रश्न र चित्र कथा बनाएर पढ्ने।\n• गृहिणी/अभिभावक: घरमा भएका सामग्रीबाट परिकार बनाउने, मासिक बजेट र बच्चाको होमवर्क योजना।\n• ज्येष्ठ नागरिक: शंकास्पद SMS/लिङ्क जाँच गरी ठगीबाट बच्ने र अंग्रेजी औषधिको पर्चा नेपालीमा बुझ्ने।',
      },
      {
        headingEn: '2. Nepal IT Export 5% Tax Advantage (Section 95Ka)',
        headingNe: '२. नेपालबाट विदेश सेवा निर्यात गर्दा ५% मात्र कर (दफा ९५क)',
        bodyEn:
          'If you earn USD/AUD/EUR freelancing on AI automation, prompt engineering, or app building for foreign clients through proper Nepali banking remittance channels (swift/wire under IT service codes), Nepal’s Income Tax Act Section 95Ka levies just 5% final TDS—meaning you keep 95% of your hard-earned foreign income legally!',
        bodyNe:
          'नेपालमा बसी विदेशी ग्राहकका लागि AI अटोमेसन वा सफ्टवेयर बनाएर बैंकिङ च्यानलमार्फत डलर भित्र्याउँदा आयकर ऐनको दफा ९५क अनुसार जम्मा ५% मात्र कर लाग्छ—अर्थात् तपाईंको ९५% कमाइ वैधानिक रूपमा आफ्नै बचत हुन्छ!',
      },
    ],
    dataTable: {
      titleEn: 'Realistic AI Earning Paths From Nepal',
      titleNe: 'नेपालबाटै AI मार्फत कमाई गर्न सकिने वास्तविक क्षेत्रहरू',
      headersEn: ['Income Path', 'Required Skill Level', 'Estimated Earning Range', 'Time to Start'],
      headersNe: ['आम्दानीको बाटो', 'आवश्यक सीप तह', 'अनुमानित कमाई', 'सुरु गर्ने समय'],
      rowsEn: [
        ['AI Video Ads & Social Localization', 'Beginner–Intermediate', 'रू 15k–45k / month', '2–3 weeks'],
        ['Shop WhatsApp Bot & Automation Setup', 'Intermediate', 'रू 20k–80k / month', '1–2 months'],
        ['Full-Stack AI App / n8n Freelancer', 'Intermediate–Advanced', '$500–$3,000+ / month', '2–4 months'],
        ['Micro-SaaS Product (Subscription)', 'Advanced', 'Scalable recurring revenue', '3–6 months'],
      ],
      rowsNe: [
        ['AI भिडियो विज्ञापन र नेपाली कन्टेन्ट', 'शुरुवाती–मध्यम', 'रू १५,०००–४५,००० / महिना', '२–३ हप्ता'],
        ['पसलको ह्वाट्सएप बोट र अटोमेसन', 'मध्यम', 'रू २०,०००–८०,००० / महिना', '१–२ महिना'],
        ['n8n र AI सफ्टवेयर फ्रिल्यान्सिङ', 'मध्यम–उन्नत', '$५००–$३,०००+ / महिना', '२–४ महिना'],
        ['स्वयंको Micro-SaaS डिजिटल उत्पादन', 'उन्नत', 'असीमित मासिक आम्दानी', '३–६ महिना'],
      ],
    },
    projectMilestoneEn:
      'Milestone 07: Pick one persona (Student, Elder Helper, Local Business Freelancer, or Creator) in the planner below and note your 30-day action goal.',
    projectMilestoneNe:
      'प्रोजेक्ट चरण ७: तलको प्ल्यानरबाट आफ्नो उमेर र लक्ष्य छान्नुहोस् र आगामी ३० दिनको कार्य-योजना सुरक्षित गर्नुहोस्।',
    projectPromptHintEn: 'Select your age/career profile to generate a tailored action checklist.',
    projectPromptHintNe: 'तल आफ्नो प्रोफाइल छानी ३०-दिने योजना हेर्नुहोस्।',
    keyTakeawaysEn: [
      'AI empowers children, students, parents, and senior citizens equally when used via voice/photos.',
      'Real income comes from solving boring business problems (leads, invoices, scheduling)—not selling generic prompts.',
      'Nepal’s Section 95Ka provides a huge tax advantage (5% TDS) for IT/AI exporters.',
    ],
    keyTakeawaysNe: [
      'आवाज र फोटोको प्रयोगले बच्चादेखि ज्येष्ठ नागरिकसम्म सबैले AI बाट बराबर फाइदा लिन सक्छन्।',
      'व्यवसायको वास्तविक समस्या (अर्डर, बिलिङ, ग्राहक संवाद) समाधान गर्दा दिगो आम्दानी हुन्छ।',
      'नेपालबाट विदेशमा AI/IT सेवा निर्यात गर्दा दफा ९५क अन्तर्गत ५% कर सहुलियतको लाभ मिल्छ।',
    ],
    quiz: [
      {
        id: 'ch7_q1',
        questionEn: 'How can a senior citizen safely use AI daily without coding skills?',
        questionNe: 'कोडिङ नजान्ने ज्येष्ठ नागरिकले दैनिक रूपमा AI बाट कसरी सुरक्षित मद्दत लिन सक्नुहुन्छ?',
        optionsEn: [
          'Checking suspicious scam SMS/links and translating English medical leaflets into spoken Nepali.',
          'Sharing their bank ATM PIN with a chatbot.',
          'Following AI medical prescriptions without consulting a doctor.',
          'None of the above.',
        ],
        optionsNe: [
          'शंकास्पद ठगी SMS जाँच गर्न र अंग्रेजी औषधिको पर्चा सरल नेपालीमा सुन्न।',
          'आफ्नो बैंक ATM पिन च्याटबोटलाई दिन।',
          'डाक्टर नदेखाई AI ले भनेको औषधि खान।',
          'माथिको कुनै होइन।',
        ],
        correctIndex: 0,
        explanationEn: 'Voice translation and scam message verification protect elders while preserving privacy.',
        explanationNe: 'आवाज अनुवाद र ठगी सन्देश जाँचले ज्येष्ठ नागरिकलाई सुरक्षित र आत्मनिर्भर बनाउँछ।',
      },
      {
        id: 'ch7_q2',
        questionEn: 'What creates real recurring income with AI in Nepal?',
        questionNe: 'नेपालमा AI बाट दिगो र नियमित कमाई के गर्दा हुन्छ?',
        optionsEn: [
          'Automating real business pain points (WhatsApp orders, document OCR, ad workflows).',
          'Generating 10,000 random cat pictures.',
          'Buying the most expensive subscription without any client project.',
          'Copying random essays.',
        ],
        optionsNe: [
          'व्यवसायका वास्तविक कामहरू (ह्वाट्सएप अर्डर, बिल OCR, कन्टेन्ट अटोमेसन) सहज बनाइदिँदा।',
          '१०,००० बिरालोको तस्विर बनाउँदा।',
          'काम बिना नै महँगो सदस्यता किन्दा।',
          'निबन्ध सार्दा।',
        ],
        correctIndex: 0,
        explanationEn: 'Clients pay for time saved, extra sales captured, and error reduction.',
        explanationNe: 'ग्राहकले तपाईंको AI औजारले बचाइदिएको समय र बढाएको व्यापारको लागि शुल्क तिर्छन्।',
      },
    ],
  },

  {
    id: 'ch-08-industries-and-where-to-avoid',
    number: 8,
    level: 'intermediate',
    levelEn: 'Stage 2 · Practitioner',
    levelNe: 'तह २ · मध्यम',
    titleEn: 'Chapter 8: AI in 6 Key Sectors (Gov, Corporate, Construction, Marketing, Restaurant, Software) & Where to AVOID AI',
    titleNe: 'अध्याय ८: ६ प्रमुख पेशामा AI (सरकारी, कर्पोरेट, निर्माण, मार्केटिङ, रेस्टुरेन्ट, सफ्टवेयर) र कहाँ प्रयोग नगर्ने',
    subtitleEn: 'Real workflows per industry—plus the critical Red Zone safety guide to prevent costly mistakes.',
    subtitleNe: 'प्रत्येक क्षेत्रको व्यावहारिक प्रयोग र गम्भीर दुर्घटना वा गल्तीबाट बच्न AI कहाँ प्रयोग गर्नु हुँदैन भन्ने ज्ञान।',
    readingTimeEn: '11 min',
    readingTimeNe: '११ मिनेट',
    visualKey: 'industries',
    labId: 'industry_radar',
    laymanHookEn:
      'Think of AI like a brilliant, super-fast co-pilot riding beside you: It can read maps, spot traffic, and prepare all paperwork—but YOU keep your hands on the steering wheel during blind curves, legal signatures, and medical emergencies.',
    laymanHookNe:
      'AI लाई एउटा अति चतुर सह-चालक (Co-pilot) मान्नुहोस्: यसले नक्सा पढ्छ, बाटो देखाउँछ र कागजपत्र तयार पार्छ—तर खतरनाक मोड, कानुनी हस्ताक्षर र स्वास्थ्य आपतकालमा स्टेयरिङ (अन्तिम निर्णय) सधैं मानिसकै हातमा हुनुपर्छ!',
    flowchartTitleEn: 'The Green Zone vs. Red Zone Safety Filter',
    flowchartTitleNe: 'AI प्रयोग गर्ने (हरियो क्षेत्र) बनाम बचाउने (रातो क्षेत्र)',
    flowchart: [
      {
        stepNum: '01',
        titleEn: 'Drafting & Structuring (GREEN)',
        titleNe: '१. मस्यौदा र वर्गीकरण (हरियो)',
        detailEn: 'First drafts of Ward letters, BOQ summaries, restaurant menu translations, marketing hooks, boilerplate code.',
        detailNe: 'वडा निवेदनको मस्यौदा, निर्माण सामग्री सूची, रेस्टुरेन्ट मेनु अनुवाद, विज्ञापन र कोडको ढाँचा।',
        exampleEn: 'Human reviews -> approves in 30 seconds -> huge time saved.',
        exampleNe: 'मानिसले ३० सेकेन्ड हेरेर स्वीकृत गर्नासाथ ठूलो समय बच्छ।',
      },
      {
        stepNum: '02',
        titleEn: 'High-Stakes Signing (RED — AVOID)',
        titleNe: '२. अन्तिम कानुनी वा स्वास्थ्य निर्णय (रातो — वर्जित)',
        detailEn: 'Never let AI prescribe medicine doses, sign court verdicts, or certify bridge load-bearing math unverified.',
        detailNe: 'डाक्टर बिना औषधि मात्रा तोक्ने, कानुनी फैसला गर्ने वा पुल/भवनको स्टिल लोड जाँच बिना पास गर्ने काम नगर्नुहोस्।',
        exampleEn: 'AI can summarize laws or lab sheets, ONLY certified professionals decide.',
        exampleNe: 'AI ले व्याख्या मात्र गरोस्, अन्तिम निर्णय सधैं डाक्टर, वकिल वा इन्जिनियरको हुनैपर्छ।',
      },
      {
        stepNum: '03',
        titleEn: 'Private Identity & Keys (RED — AVOID)',
        titleNe: '३. गोप्य पासवर्ड र व्यक्तिगत डेटा (रातो — वर्जित)',
        detailEn: 'Never paste ATM PINs, live API keys, or citizen passport numbers into free public web chats that train on user data.',
        detailNe: 'निःशुल्क पब्लिक च्याटमा कहिल्यै बैंक पिन, पासवर्ड, API Key वा ग्राहकको नागरिकता नम्बर नहाल्नुहोस्।',
        exampleEn: 'Use anonymized sample text or local Ollama offline models for confidential docs.',
        exampleNe: 'गोप्य फाइलमा नाम लुकाएर वा अफलाइन Ollama मा मात्र प्रशोधन गर्नुहोस्।',
      },
    ],
    sections: [
      {
        headingEn: '1. Sector Playbooks: Practical Examples Across 6 Fields',
        headingNe: '१. नेपालका ६ प्रमुख क्षेत्रमा AI को ठोस प्रयोग',
        bodyEn:
          '• Government (सरकारी): Bilingual Ward recommendation (सिफारिस) drafting, digital citizen inquiry desk, archival file search.\n• Corporate & Banking: Meeting minutes extraction, KYC document mismatch checks, automated Excel formulas.\n• Construction (निर्माण): Translating site logs, checking BOQ item completeness, converting Ropani/Bigha/Sq.ft rapidly.\n• Marketing: Local festival campaign calendars (Dashain/Tihar/Lhosar), A/B ad copy, customer sentiment analysis.\n• Restaurant (रेस्टुरेन्ट): Multilingual QR menus (English/Nepali/Chinese/Japanese), WhatsApp table reservation bot, waste tracking.\n• Software: Automated unit tests, bug stack-trace diagnosis, API documentation.',
        bodyNe:
          '• सरकारी कार्यालय: वडा सिफारिस पत्रको मस्यौदा, नागरिक मद्दत बोट र पुराना फाइल खोजी।\n• कर्पोरेट र बैंकिङ: बैठकको माइन्युट, KYC कागजात मिलान र एक्सेल सूत्र।\n• निर्माण (Construction): BOQ सामग्री जाँच, साइट प्रगति रिपोर्ट र रोपनी/बिघा नाप गणना।\n• मार्केटिङ: दशैं/तिहार/ल्होसार लक्षित विज्ञापन, A/B टेस्टिङ र ग्राहक प्रतिक्रिया विश्लेषण।\n• रेस्टुरेन्ट: पर्यटकका लागि बहुभाषी मेनु, ह्वाट्सएप टेबल/डेलिभरी बोट र खेर जाने खाना अनुगमन।\n• सफ्टवेयर: युनिट टेस्ट लेखन, इरर पत्ता लगाउने र API डकुमेन्टेसन।',
      },
      {
        headingEn: '2. Strict Red Alert: Where You MUST Avoid Blind AI Reliance',
        headingNe: '२. चेतावनी: यी ४ ठाउँमा AI मा अन्धविश्वास कहिल्यै नगर्नुहोस्',
        bodyEn:
          '(1) Unverified Legal/Court Filings: AI occasionally invents fake Supreme Court case citations! Always verify statutes.\n(2) Autonomous Medical Prescriptions: Only use AI to translate jargon, never to replace a licensed doctor.\n(3) Structural Engineering Final Sign-Off: AI cannot bear legal liability for earthquake/load math.\n(4) Unsupervised Money Transfers: Always put a human approval click before sending real eSewa/Khalti/bank payouts.',
        bodyNe:
          '(१) कानुनी/अदालती नजिर: AI ले कहिलेकाहीं नभएको कानुनी नजिर आफैं बनाइदिन सक्छ—सधैं मूल ऐन हेर्नुहोस्।\n(२) स्वास्थ्य उपचार: रिपोर्ट बुझ्न सघाए पनि डाक्टर बिना औषधि कहिल्यै नखानुहोस्।\n(३) भवन/पुल सुरक्षा: भूकम्पीय भार गणितमा इन्जिनियरको प्रत्यक्ष जाँच अनिवार्य छ।\n(४) रकम भुक्तानी: मानिसको स्वीकृति बिना AI लाई सीधै बैंक वा ईसेवा पैसा पठाउन नदिनुहोस्।',
        isWarning: true,
      },
    ],
    dataTable: {
      titleEn: '6-Industry AI Impact & Human Oversight Matrix',
      titleNe: '६ उद्योगमा AI को भूमिका र मानव निगरानी तालिका',
      headersEn: ['Industry', 'Highest-Value AI Task', 'Must Keep Human Check On'],
      headersNe: ['क्षेत्र / उद्योग', 'उच्च फाइदा हुने AI कार्य', 'अनिवार्य मानव जाँच'],
      rowsEn: [
        ['Government / Ward', 'Nepali formal letter drafting & FAQ chat', 'Official stamp, legal citizen ID verification'],
        ['Corporate & Finance', 'Report summaries & Excel formula gen', 'Final tax filing & ledger reconciliation'],
        ['Construction', 'BOQ audit & safety checklist gen', 'Structural load & concrete mix ratios'],
        ['Marketing', 'Hooks, scripts & localization', 'Cultural sensitivity & brand claims'],
        ['Restaurant', 'WhatsApp ordering & tourist menus', 'Food allergy warnings & POS cash'],
        ['Software Dev', 'Boilerplate, tests & refactoring', 'Auth security rules & DB deletions'],
      ],
      rowsNe: [
        ['सरकारी / वडा', 'निवेदन मस्यौदा र नागरिक सूचना बोट', 'आधिकारिक छाप र नागरिकता प्रमाणीकरण'],
        ['कर्पोरेट र वित्त', 'रिपोर्ट सारांश र एक्सेल सूत्र', 'अन्तिम कर दाखिला र लेखापरीक्षण'],
        ['निर्माण (Construction)', 'BOQ सामग्री जाँच र सुरक्षा सूची', 'भवन भार र सिमेन्ट/छडको अनुपात'],
        ['मार्केटिङ', 'विज्ञापन हुक र बहुभाषी अनुवाद', 'सांस्कृतिक संवेदनशीलता र दाबी जाँच'],
        ['रेस्टुरेन्ट', 'ह्वाट्सएप अर्डर र पर्यटक मेनु', 'फुड एलर्जी र बिलिङ नगद मिलान'],
        ['सफ्टवेयर', 'कोड ढाँचा, टेस्ट र डिबगिङ', 'प्रयोगकर्ता सुरक्षा र डेटाबेस नियम'],
      ],
    },
    projectMilestoneEn:
      'Milestone 08: Open the Industry & Safety Simulator below, pick your sector, and list 1 Red Zone rule your project will strictly enforce.',
    projectMilestoneNe:
      'प्रोजेक्ट चरण ८: तलको उद्योग र सुरक्षा ल्याबमा आफ्नो पेशा छानी एउटा "रातो क्षेत्र" सुरक्षा नियम तय गर्नुहोस्।',
    projectPromptHintEn: 'Inspect your industry playbook and test the Safe vs Avoid AI scenario quiz.',
    projectPromptHintNe: 'तलको ल्याबमा पेशा छानी सुरक्षित बनाम असुरक्षित अवस्थाको अभ्यास गर्नुहोस्।',
    keyTakeawaysEn: [
      'Every major industry (even small restaurants & construction) gains 30–60% speed from AI.',
      'AI is a drafting & analysis co-pilot—never give it unchecked medical, legal, or financial sign-off.',
      'Protect private PINs, customer IDs, and passwords by never pasting them in public web chats.',
    ],
    keyTakeawaysNe: [
      'सानो रेस्टुरेन्ट र निर्माण साइटदेखि कर्पोरेट र सरकारी कार्यालयसम्म AI ले ३०–६०% समय बचाउँछ।',
      'AI सल्लाहकार मात्र हो—कानुनी, स्वास्थ्य र रकम सम्बन्धी अन्तिम निर्णय मानिसले नै गर्नुपर्छ।',
      'गोप्य पिन, पासवर्ड र नागरिकता फोटो कहिल्यै पब्लिक वेब च्याटमा नराख्नुहोस्।',
    ],
    quiz: [
      {
        id: 'ch8_q1',
        questionEn: 'How should a Kathmandu restaurant best deploy AI safely?',
        questionNe: 'काठमाडौंको एउटा रेस्टुरेन्टले सुरक्षित रूपमा AI कसरी प्रयोग गर्नु उत्तम हुन्छ?',
        optionsEn: [
          'Multilingual tourist menu translation & WhatsApp reservation helper while keeping kitchen allergy checks human-verified.',
          'Letting AI automatically alter gas stove valves remotely.',
          'Pasting customer credit card CVV numbers into public chat.',
          'Replacing all chefs with chatbots.',
        ],
        optionsNe: [
          'पर्यटकका लागि बहुभाषी मेनु र ह्वाट्सएप टेबल बुकिङमा प्रयोग गरी खाना एलर्जी र नगद मानव निगरानीमा राख्ने।',
          'ग्यास चुल्हो AI बाट रिमोट कन्ट्रोल गर्ने।',
          'ग्राहकको कार्ड नम्बर पब्लिक च्याटमा राख्ने।',
          'सबै भान्छे हटाउने।',
        ],
        correctIndex: 0,
        explanationEn: 'Automating multilingual ordering boosts tourist sales immediately with near-zero physical risk.',
        explanationNe: 'बहुभाषी मेनु र अटो अर्डरले ग्राहक सेवा र बिक्री बिना जोखिम तुरुन्तै बढाउँछ।',
      },
      {
        id: 'ch8_q2',
        questionEn: 'What is "AI Hallucination" in a legal or corporate context?',
        questionNe: 'कानुनी वा कर्पोरेट कार्यमा "AI Hallucination" भन्नाले के बुझिन्छ?',
        optionsEn: [
          'When AI confidently fabricates non-existent laws, court cases, or fake financial numbers.',
          'When the monitor turns off.',
          'When the internet is fast.',
          'When AI translates accurately.',
        ],
        optionsNe: [
          'AI ले आत्मविश्वासका साथ नभएको कानुन, अदालतको फैसला वा नक्कली तथ्याङ्क आफैं सिर्जना गरिदिनु।',
          'मोनिटर बन्द हुनु।',
          'इन्टरनेट छिटो चल्नु।',
          'सही अनुवाद गर्नु।',
        ],
        correctIndex: 0,
        explanationEn: 'Because LLMs predict plausible text, they can sound 100% confident even while fabricating citations.',
        explanationNe: 'AI ले मिल्दोजुल्दो शब्द बनाउने हुँदा कहिलेकाहीं गलत तथ्यलाई पनि साँचोजस्तै गरी लेखिदिन्छ, त्यसैले जाँच आवश्यक छ।',
      },
    ],
  },

  // =========================================================================
  // STAGE 3: ADVANCED
  // =========================================================================
  {
    id: 'ch-09-agents-vs-automation',
    number: 9,
    level: 'advanced',
    levelEn: 'Stage 3 · Architect',
    levelNe: 'तह ३ · उन्नत',
    titleEn: 'Chapter 9: AI Agents vs. Late Automation — Types & How to Mix Both',
    titleNe: 'अध्याय ९: AI एजेन्ट बनाम अटोमेसन — प्रकार र दुवैलाई मिलाउने शक्तिशाली तरिका',
    subtitleEn: 'Understand the 3 automation tiers and why mixing deterministic pipes with an AI brain unlocks superpowers.',
    subtitleNe: 'साधारण अटोमेसन र स्वायत्त एजेन्टबीचको भिन्नता र दुवैको संगमले कसरी व्यवसाय स्वचालित बनाउँछ सिक्नुहोस्।',
    readingTimeEn: '10 min',
    readingTimeNe: '१० मिनेट',
    visualKey: 'agents',
    labId: 'agent_anatomy',
    laymanHookEn:
      'Regular automation is like a train on fixed steel tracks—fast and reliable, but it stops dead if a rock falls on the track. An AI Agent is like a smart delivery driver—it reads unexpected WhatsApp messages, checks Google Maps if a road is blocked, and finishes the job!',
    laymanHookNe:
      'साधारण अटोमेसन लिकमा चल्ने रेल जस्तै हो—छिटो र पक्का, तर बाटोमा ढुङ्गा आएमा रोकिन्छ। AI एजेन्ट चाहिँ चतुर चालक जस्तै हो—कुनै बाटो बन्द भए नक्सा हेरेर अर्को बाटो खोज्छ, अस्पष्ट सन्देश बुझ्छ र काम पूरा गर्छ!',
    flowchartTitleEn: 'Anatomy of a Hybrid AI + Automation System',
    flowchartTitleNe: 'AI एजेन्ट र अटोमेसन मिश्रित प्रणालीको संरचना',
    flowchart: [
      {
        stepNum: '01',
        titleEn: 'Trigger (Fixed Pipe)',
        titleNe: '१. ट्रिगर (निश्चित घटना)',
        detailEn: 'An event wakes the pipeline: Webhook form submit, incoming WhatsApp, scheduled 8 AM cron, or new email.',
        detailNe: 'फारम भरिनु, ह्वाट्सएप म्यासेज आउनु वा बिहान ८ बजेको समय—यसले प्रणाली सुरु गर्छ।',
        exampleEn: '100% deterministic—costs $0 and never misses.',
        exampleNe: 'यो भाग सधैं पक्का हुन्छ र टोकन खर्च शून्य लाग्छ।',
      },
      {
        stepNum: '02',
        titleEn: 'AI Reasoning & Classifier Node',
        titleNe: '२. AI विश्लेषण नोड',
        detailEn: 'Reads messy human text/photo, translates Nepali/English, extracts JSON fields (`name`, `item`, `urgency`).',
        detailNe: 'ग्राहकको अस्पष्ट सन्देश वा फोटो पढेर सफा JSON डेटा (नाम, सामान, जरुरी अवस्था) निकाल्छ।',
        exampleEn: 'Turns "dai bholi 5 plate momo ktm ma pathau" into structured order JSON.',
        exampleNe: '"दाइ भोलि ५ प्लेट म:म पठाऊ" लाई पक्का डिजिटल अर्डर तालिकामा बदल्छ।',
      },
      {
        stepNum: '03',
        titleEn: 'Agent Tools & Memory Lookup',
        titleNe: '३. औजार र स्मृति प्रयोग',
        detailEn: 'Agent queries your live price list, PostgreSQL database, or web search—instead of guessing prices!',
        detailNe: 'अनुमान गर्नुको सट्टा एजन्टले तपाईंको असली मूल्य सूची, डेटाबेस वा क्यालेन्डर चेक गर्छ।',
        exampleEn: 'Function Calling / MCP connects AI safely to real APIs.',
        exampleNe: 'Tool Calling मार्फत AI ले वास्तविक सफ्टवेयरसँग कुरा गर्छ।',
      },
      {
        stepNum: '04',
        titleEn: 'Guardrail + Action Dispatch',
        titleNe: '४. सुरक्षा जाँच र कार्य',
        detailEn: 'Writes to Google Sheet/DB and either auto-replies (low risk) or requests human approval (high value).',
        detailNe: 'गुगल शिट वा डेटाबेसमा सेभ गर्छ र सामान्य म्यासेज आफैं पठाउँछ (ठूलो रकम भए मालिकलाई सोध्छ)।',
        exampleEn: 'Best of both worlds: Reliable pipes + Intelligent decisions.',
        exampleNe: 'विश्वसनीय अटोमेसन र स्मार्ट AI निर्णयको उत्तम मिलन।',
      },
    ],
    sections: [
      {
        headingEn: '1. The 3 Types of Automation You Must Know',
        headingNe: '१. अटोमेसनका ३ मुख्य प्रकारहरू',
        bodyEn:
          '• Type A — Rule-Based Automation (Traditional): Zero AI. "When Typeform submits -> append row in Sheet -> send Slack ping." Fast, 100% predictable, fails on messy text.\n• Type B — AI-Enhanced Workflow (Fixed Pipeline + LLM Step): Best for 90% of businesses! Uses predictable steps (`n8n` / `Make`), inserting 1 smart LLM step to classify, summarize, or draft replies.\n• Type C — Autonomous Agentic Loop (`Goal -> Plan -> Tools -> Observe -> Repeat`): AI decides WHICH tool to call next until the task is complete (e.g., Coding Agents, Deep Research Agents).',
        bodyNe:
          '• प्रकार १ — नियम-आधारित (Rule-Based): शून्य AI। "फारम आएमा शिटमा लेख्ने।" छिटो तर अस्पष्ट सन्देशमा अड्किन्छ।\n• प्रकार २ — AI-मिश्रित वर्कफ्लो: ९०% व्यवसायको लागि सर्वोत्तम! पक्का पाइपलाइन भित्र एउटा स्मार्ट AI नोड राखेर डेटा बुझ्ने र उत्तर तयार पार्ने।\n• प्रकार ३ — स्वायत्त एजेन्ट लुप: लक्ष्य दिएपछि कुन औजार कहिले चलाउने भनी AI आफैंले निर्णय गर्दै काम पूरा गर्ने (जस्तै कोडिङ वा रिसर्च एजेन्ट)।',
      },
      {
        headingEn: '2. Human-in-the-Loop Guardrails for Safe Agents',
        headingNe: '२. एजेन्ट र अटोमेसन सुरक्षित राख्ने मानवीय निगरानी (Guardrails)',
        bodyEn:
          'Never give an autonomous agent unlimited delete, email-blast, or payment execution permissions! Split actions into Read-Only (safe auto-run: lookup stock, read calendar) vs High-Impact Write Actions (require human "Approve" button click on WhatsApp/Slack before sending refunds or bulk emails).',
        bodyNe:
          'एजेन्टलाई कहिल्यै एकैपटक पैसा पठाउने वा डेटा डिलिट गर्ने असीमित अधिकार नदिनुहोस्! कामलाई २ भागमा बाँड्नुहोस्: पढ्ने काम स्वचालित र पैसा वा इमेल पठाउने काम मालिकको एक क्लिक स्वीकृति (Approve) पछि मात्र चल्ने बनाउनुहोस्।',
      },
    ],
    dataTable: {
      titleEn: 'Comparing the 3 Automation Patterns',
      titleNe: '३ प्रकारका अटोमेसन प्रणालीहरूको तुलना',
      headersEn: ['Pattern', 'Control & Reliability', 'Cost per Run', 'When to Choose'],
      headersNe: ['प्रणाली प्रकार', 'नियन्त्रण र विश्वसनीयता', 'लागत', 'कहिले प्रयोग गर्ने?'],
      rowsEn: [
        ['Rule-Based (If/Else)', '100% Predictable', '$0', 'Clean structured forms, exact calculations'],
        ['AI-Enhanced Workflow (n8n)', '95% Predictable + Flexible', 'Very Low ($0.001)', 'Customer support, lead sorting, OCR pipelines'],
        ['Autonomous Agent Loop', 'Flexible / Needs Guardrails', 'Medium ($0.02–$0.20)', 'Open-ended research, multi-file software coding'],
      ],
      rowsNe: [
        ['नियम-आधारित (If/Else)', '१००% निश्चित', '$०', 'सफा फारम, निश्चित गणित'],
        ['AI-मिश्रित वर्कफ्लो (n8n)', '९५% पक्का र लचिलो', 'अति कम ($०.००१)', 'ग्राहक सेवा, अर्डर प्रशोधन, कागजात OCR'],
        ['स्वायत्त एजेन्ट लुप', 'अत्यधिक लचिलो / निगरानी चाहिने', 'मध्यम ($०.०२–$०.२०)', 'गहिरो अनुसन्धान र जटिल कोडिङ'],
      ],
    },
    projectMilestoneEn:
      'Milestone 09: Inspect all 4 interactive Agent Anatomy nodes below (Trigger, Memory, Tools, Action) to plan how your capstone will mix deterministic pipes + AI.',
    projectMilestoneNe:
      'प्रोजेक्ट चरण ९: तलको एजेन्ट ल्याबमा ४ वटै नोड (ट्रिगर, मेमोरी, औजार, कार्य) क्लिक गरी आफ्नो प्रोजेक्टको ढाँचा बनाउनुहोस्।',
    projectPromptHintEn: 'Map out which parts of your capstone should be rigid rules vs flexible AI.',
    projectPromptHintNe: 'कुन काम नियमबाट र कुन काम AI बाट गराउने भनी टिपोट गर्नुहोस्।',
    keyTakeawaysEn: [
      'Never use a heavy autonomous agent where a clean 3-step AI workflow works faster and cheaper.',
      'Mixing deterministic triggers + AI JSON extraction + database actions powers 90% of real business automation.',
      'Tool calling lets AI read real prices and databases instead of guessing.',
    ],
    keyTakeawaysNe: [
      'साधारण ३-चरण वर्कफ्लोले चल्ने ठाउँमा अनावश्यक जटिल स्वायत्त एजेन्ट प्रयोग नगर्नुहोस्।',
      'निश्चित ट्रिगर + AI JSON विश्लेषण + डेटाबेस कार्यले ९०% व्यावसायिक काम सहजै गर्छ।',
      'औजार जडान (Tools) ले AI लाई अनुमान गर्न होइन, वास्तविक डेटा पढेर काम गर्न सक्षम बनाउँछ।',
    ],
    quiz: [
      {
        id: 'ch9_q1',
        questionEn: 'For 90% of real business workflows (like lead sorting or invoice extraction), which architecture offers the best balance of cost and reliability?',
        questionNe: '९०% व्यावसायिक काम (जस्तै ग्राहक अर्डर प्रशोधन र बिल स्क्यान) को लागि लागत र विश्वसनीयताको हिसाबले कुन प्रणाली उत्तम हुन्छ?',
        optionsEn: [
          'AI-Enhanced Workflow (Predictable triggers & pipes + targeted AI node)',
          'Unconstrained 50-step autonomous loop with no rules',
          'Manual copy-pasting all day',
          'Random number generator',
        ],
        optionsNe: [
          'AI-मिश्रित वर्कफ्लो (निश्चित पाइपलाइन भित्र लक्षित AI नोड)',
          'कुनै सीमा नभएको स्वायत्त लुप',
          'दिनभरि हातैले कपी-पेस्ट गर्ने',
          'अनुमानित प्रणाली',
        ],
        correctIndex: 0,
        explanationEn: 'Targeted AI nodes inside deterministic pipes give 95%+ reliability at fractions of a penny per execution.',
        explanationNe: 'पक्का पाइपलाइनभित्र आवश्यकता अनुसार AI नोड राख्दा कम खर्चमा अत्यधिक भरपर्दो नतिजा आउँछ।',
      },
      {
        id: 'ch9_q2',
        questionEn: 'What does "Tool Calling / Function Calling" allow an AI Agent to do?',
        questionNe: '"Tool Calling / Function Calling" ले AI एजेन्टलाई के गर्न सक्षम बनाउँछ?',
        optionsEn: [
          'Interact safely with external databases, APIs, calculators, and calendars instead of guessing answers.',
          'Draw with physical crayons.',
          'Upgrade your laptop battery.',
          'Only change font colors.',
        ],
        optionsNe: [
          'अनुमान गर्नुको सट्टा बाहिरी डेटाबेस, API, क्याल्कुलेटर र क्यालेन्डरसँग सुरक्षित रूपमा काम गर्न।',
          'कागजमा चित्र कोर्न।',
          'ल्यापटपको ब्याट्री फेर्न।',
          'फन्टको रङ मात्र फेर्न।',
        ],
        correctIndex: 0,
        explanationEn: 'Tools turn AI from a pure text talker into an actionable system connected to live truth.',
        explanationNe: 'औजार जडानले AI लाई गफ मात्र गर्ने बोटबाट वास्तविक काम गर्ने सहायकमा रूपान्तरण गर्छ।',
      },
    ],
  },

  {
    id: 'ch-10-build-automation-project',
    number: 10,
    level: 'advanced',
    levelEn: 'Stage 3 · Architect',
    levelNe: 'तह ३ · उन्नत',
    titleEn: 'Chapter 10: Project Workshop — Build a Real End-to-End Automation System',
    titleNe: 'अध्याय १०: प्रयोगात्मक प्रोजेक्ट — पूर्ण AI अटोमेसन प्रणाली निर्माण गर्ने तरिका',
    subtitleEn: 'Follow an exact production blueprint (n8n / Make / Webhooks) from messy customer inquiry to structured CRM + WhatsApp alert.',
    subtitleNe: 'अस्पष्ट ग्राहक म्यासेजलाई कसरी स्वचालित रूपमा डेटाबेस, मूल्य अनुमान र ह्वाट्सएप उत्तरमा बदल्ने पूरा प्रोजेक्ट।',
    readingTimeEn: '12 min',
    readingTimeNe: '१२ मिनेट',
    labId: 'automation_sim',
    laymanHookEn:
      'Instead of reading theory forever, let’s build ONE real project step-by-step! Imagine a customer messages a Nepali business in Romanized Nepali: "hi dai 30 people ko catering rate kati parxa lalitpur ma?". Watch how a 4-node automation turns that message into an organized quote and owner alert in 2 seconds!',
    laymanHookNe:
      'सिद्धान्त मात्र होइन, अब एउटा असली प्रोजेक्ट बनाऔं! मानौं कुनै ग्राहकले रोमन नेपालीमा लेख्यो: "hi dai 30 jana ko catering rate kati parxa lalitpur ma?"। हेर्नुहोस् कसरी ४-चरणको अटोमेसनले २ सेकेन्डमै त्यसलाई व्यवस्थित अर्डर, मूल्य र रिप्लाईमा बदल्छ!',
    flowchartTitleEn: 'Live Blueprint: Automated Bilingual Order & Lead Concierge',
    flowchartTitleNe: 'प्रोजेक्ट खाका: स्वचालित द्विभाषी अर्डर र ग्राहक मद्दत प्रणाली',
    flowchart: [
      {
        stepNum: '01',
        titleEn: 'Webhook Capture',
        titleNe: '१. वेबकुक ट्रिगर (Webhook)',
        detailEn: 'Receives incoming WhatsApp / Website form JSON (`sender_phone`, `raw_message`, `timestamp`).',
        detailNe: 'ह्वाट्सएप वा वेबसाइट फारमबाट आएको सन्देश (फोन नम्बर र म्यासेज) तुरुन्तै प्राप्त गर्छ।',
        exampleEn: 'Works 24/7 even while the business owner sleeps.',
        exampleNe: 'व्यवसायी सुतेको बेला पनि राति-दिउँसो २४ घण्टा काम गर्छ।',
      },
      {
        stepNum: '02',
        titleEn: 'LLM JSON Structurer (Temp 0.1)',
        titleNe: '२. AI डेटा Extractor (Temp 0.1)',
        detailEn: 'Converts messy Nepali/English/Romanized text into clean JSON: `{intent, headcount, location, language}`.',
        detailNe: 'मिश्रित रोमन/नेपाली वाक्यबाट `{intent, headcount, location}` सफा JSON बनाउँछ।',
        exampleEn: 'Zero manual re-typing needed by office staff.',
        exampleNe: 'कर्मचारीले हातले टाइप गरिरहनु पर्दैन।',
      },
      {
        stepNum: '03',
        titleEn: 'Deterministic Price Lookup + CRM Log',
        titleNe: '३. मूल्य हिसाब र शिटमा रेकर्ड',
        detailEn: 'Multiplies headcount × real rate from your Google Sheet/DB (not AI guesswork!) and logs the lead.',
        detailNe: 'गुगल शिट वा डेटाबेसको असली दररेट अनुसार हिसाब निकाल्छ र रेकर्ड राख्छ।',
        exampleEn: '30 guests × रू 850 = रू 25,500 exact subtotal.',
        exampleNe: '३० जना × रू ८५० = रू २५,५०० ठिक हिसाब।',
      },
      {
        stepNum: '04',
        titleEn: 'Polite Reply + Owner Alert',
        titleNe: '४. विनम्र उत्तर र मालिकलाई सूचना',
        detailEn: 'Sends personalized bilingual confirmation back + pings manager on WhatsApp/Telegram.',
        detailNe: 'ग्राहकलाई तुरुन्तै नम्र नेपाली/अंग्रेजी उत्तर पठाउँछ र म्यानेजरलाई अलर्ट पठाउँछ।',
        exampleEn: 'Response time drops from 4 hours to 2 seconds -> 3x higher conversion!',
        exampleNe: 'उत्तर दिने समय ४ घण्टाबाट २ सेकेन्डमा झर्छ -> बिक्री ३ गुणा बढ्छ!',
      },
    ],
    sections: [
      {
        headingEn: '1. Building This With Zero Monthly Server Fees (n8n + Free API)',
        headingNe: '१. शून्य वा न्यून खर्चमा यो प्रोजेक्ट कसरी सेटअप गर्ने?',
        bodyEn:
          'Step 1: Spin up n8n (cloud or local Docker) or Make.com (free 1,000 ops/mo).\nStep 2: Add an HTTP/WhatsApp Webhook trigger node.\nStep 3: Connect a Gemini Flash or OpenRouter `:free` LLM node with Temperature 0.1 and `Response Format: JSON`.\nStep 4: Add a Google Sheets / PostgreSQL node + Email/WhatsApp sender node. Always include an Error Catch branch so failed runs notify you!',
        bodyNe:
          'चरण १: Make.com (निःशुल्क १,००० अपरेशन) वा n8n खाता खोल्नुहोस्।\nचरण २: Webhook ट्रिगर नोड थप्नुहोस्।\nचरण ३: Google Gemini Flash वा OpenRouter `:free` मोडल जोडेर Temperature ०.१ र JSON आउटपुट राख्नुहोस्।\nचरण ४: Google Sheet नोड र इमेल/ह्वाट्सएप रिप्लाई नोड जोड्नुहोस्। त्रुटि पत्ता लगाउने Error Branch राख्न नभुल्नुहोस्!',
      },
      {
        headingEn: '2. Testing Edge Cases Before Going Live With Clients',
        headingNe: '२. ग्राहककहाँ चलाउनुअघि परीक्षण गर्नुपर्ने ५ कठिन अवस्था',
        bodyEn:
          'Before turning your automation live for a real Nepali business, feed it 5 tricky messages: (1) Pure Romanized Nepali ("dai 2ta momo pathau"), (2) Mixed typo/voice transcript, (3) Angry complaint requiring immediate human escalation, (4) Out-of-hours midnight inquiry, and (5) Spam / gibberish link. Confirm your workflow handles all 5 gracefully!',
        bodyNe:
          'अटोमेसन लाइभ गर्नुअघि ५ कठिन परीक्षण गर्नुहोस्: (१) रोमन नेपाली ("dai 2ta momo pathau"), (२) हिज्जे बिग्रिएको म्यासेज, (३) रिसाएको ग्राहकको गुनासो (जसमा सिधै मानिसलाई खबर जाने), (४) मध्यरातको सोधपुछ र (५) नक्कली स्प्याम म्यासेज!',
      },
    ],
    dataTable: {
      titleEn: 'Production Automation Stack Options',
      titleNe: 'प्रोजेक्ट निर्माणका लागि लोकप्रिय अटोमेसन प्लेटफर्महरू',
      headersEn: ['Platform', 'Free Tier', 'Best For'],
      headersNe: ['प्लेटफर्म', 'निःशुल्क टियर', 'कसको लागि उत्तम?'],
      rowsEn: [
        ['n8n (Self-Hosted / Cloud)', 'Unlimited self-hosted / Docker', 'Full control, custom code, bank privacy'],
        ['Make.com (Visual Flows)', '1,000 free operations / mo', 'Beginners, rapid visual WhatsApp/Sheet apps'],
        ['Zapier', '100 tasks / mo', 'Simple 2-step office integrations'],
        ['Google Apps Script', 'Free inside Google Workspace', 'Sheet -> Gemini API -> Gmail directly'],
      ],
      rowsNe: [
        ['n8n (आफ्नै सर्भर / क्लाउड)', 'सेल्फ-होस्टमा असीमित र निःशुल्क', 'पूर्ण नियन्त्रण, गोपनीयता र जटिल लजिक'],
        ['Make.com (भिजुअल)', 'महिनाको १,००० कार्य निःशुल्क', 'शुरुवाती र छिटो गुगल शिट/ह्वाट्सएप प्रोजेक्ट'],
        ['Zapier', 'महिनाको १०० कार्य', 'साधारण २-चरण अफिस कार्य'],
        ['Google Apps Script', 'गुगल खातामा पूर्ण निःशुल्क', 'सिधै गुगल शिट र जिमेल अटोमेसन'],
      ],
    },
    projectMilestoneEn:
      'Milestone 10: Test a real messy message inside our Live 4-Node Automation Simulator below and save your project webhook JSON plan.',
    projectMilestoneNe:
      'प्रोजेक्ट चरण १०: तलको लाइभ अटोमेसन सिमुलेटरमा ग्राहकको सन्देश हालेर ४ वटै नोड कसरी चल्छन् प्रत्यक्ष चलाएर हेर्नुहोस्।',
    projectPromptHintEn: 'Try clicking "Run 4-Node Pipeline" on sample Nepali/English inputs below!',
    projectPromptHintNe: 'तलको सिमुलेटरमा "पाइपलाइन चलाउनुहोस्" थिचेर नतिजा हेर्नुहोस्!',
    keyTakeawaysEn: [
      'Always keep Temperature = 0.1 and enforce strict JSON schemas inside automation nodes.',
      'Calculate prices and inventory using spreadsheets/databases—never let AI guess prices.',
      'Instant 2-second automated replies multiply lead conversion rates for any SME.',
    ],
    keyTakeawaysNe: [
      'अटोमेसन नोडभित्र सधैं Temperature = ०.१ र सफा JSON ढाँचा प्रयोग गर्नुहोस्।',
      'मूल्य र मौज्दातको हिसाब स्प्रेडसिट/डेटाबेसबाटै गर्नुहोस्, AI बाट होइन।',
      'ग्राहकलाई २ सेकेन्डमै सटीक उत्तर दिँदा व्यापारिक रूपान्तरण (Sales) कैयौं गुणा बढ्छ।',
    ],
    quiz: [
      {
        id: 'ch10_q1',
        questionEn: 'Inside an order automation pipeline, where should total bill arithmetic (qty × unit_price) happen?',
        questionNe: 'अर्डर अटोमेसन पाइपलाइनमा कुल बिलको हिसाब (संख्या × मूल्य) कहाँ गरिनुपर्छ?',
        optionsEn: [
          'In a deterministic formula/database node after AI extracts the item & quantity.',
          'Inside a creative poem-writing AI prompt at Temp 0.9.',
          'By guessing roughly.',
          'Never calculate totals.',
        ],
        optionsNe: [
          'AI ले सामान र संख्या निकालेपछि पक्का गणितीय सूत्र वा डेटाबेस नोडमा।',
          'Temperature ०.९ भएको कविता लेख्ने प्रम्प्ट भित्र।',
          'अन्तिम अनुमान लगाएर।',
          'हिसाब नै नगर्ने।',
        ],
        correctIndex: 0,
        explanationEn: 'Separate language extraction (AI) from exact arithmetic (Code/Spreadsheet) for 100% billing integrity.',
        explanationNe: 'भाषा बुझ्ने काम AI लाई र अंकगणितको काम कोड/शिटलाई दिँदा बिलिङ कहिल्यै बिग्रँदैन।',
      },
      {
        id: 'ch10_q2',
        questionEn: 'Why include an Error Handling branch inside n8n or Make workflows?',
        questionNe: 'n8n वा Make वर्कफ्लोमा Error Handling शाखा किन राख्नु आवश्यक हुन्छ?',
        optionsEn: [
          'So temporary internet glitches or malformed inputs alert you safely instead of silently losing customer orders.',
          'To delete all sheets.',
          'To increase token costs.',
          'To slow down the website.',
        ],
        optionsNe: [
          'कुनै कारणले इन्टरनेट वा डेटा बिग्रिएमा अर्डर नहराई मालिकलाई तुरुन्तै खबर मिलोस् भन्न।',
          'शिट डिलिट गर्न।',
          'टोकन खर्च बढाउन।',
          'वेबसाइट ढिलो बनाउन।',
        ],
        correctIndex: 0,
        explanationEn: 'Production reliability depends on graceful error recovery and owner notifications.',
        explanationNe: 'व्यावसायिक प्रणालीमा त्रुटि सूचना राख्नाले एउटा पनि ग्राहक अर्डर छुट्दैन।',
      },
    ],
  },

  {
    id: 'ch-11-generative-media-story-video',
    number: 11,
    level: 'advanced',
    levelEn: 'Stage 3 · Architect',
    levelNe: 'तह ३ · उन्नत',
    titleEn: 'Chapter 11: Generative Media — Images, Video Editing, Stories & Story-Video Pipelines',
    titleNe: 'अध्याय ११: जेनेरेटिभ मिडिया — तस्विर, भिडियो सम्पादन, कथा र कथा-भिडियो निर्माण',
    subtitleEn: 'Learn visual prompt engineering, consistent characters, neural voiceovers, and cinematic story-video workflows.',
    subtitleNe: 'प्रोफेसनल AI फोटो प्रम्प्ट, एकरूप पात्र, नेपाली/अंग्रेजी आवाज र पूरा कथा-भिडियो बनाउने तरिका।',
    readingTimeEn: '10 min',
    readingTimeNe: '१० मिनेट',
    visualKey: 'media',
    labId: 'media_prompter',
    laymanHookEn:
      'Making an animated story or marketing video used to take a studio crew and lakhs of rupees. Today, one single person acts as Writer (LLM) + Illustrator (Flux/Midjourney) + Voice Artist (TTS) + Video Editor (Runway/CapCut) right from one laptop!',
    laymanHookNe:
      'पहिले एउटा एनिमेटेड कथा वा विज्ञापन भिडियो बनाउन स्टुडियो र लाखौं रुपैयाँ चाहिन्थ्यो। आज एउटै व्यक्तिले ल्यापटपबाटै लेखक (LLM), चित्रकार (Flux/Midjourney), आवाज कलाकार (TTS) र भिडियो सम्पादक (Runway/CapCut) को काम एउटै पाइपलाइनमा गर्न सक्छ!',
    flowchartTitleEn: 'End-to-End Story-to-Video Creation Pipeline',
    flowchartTitleNe: 'कथादेखि पूर्ण भिडियोसम्मको ५-चरण कार्यप्रवाह',
    flowchart: [
      {
        stepNum: '01',
        titleEn: 'Story Arc & Scene Breakdown (LLM)',
        titleNe: '१. कथा र दृश्य विभाजन (LLM)',
        detailEn: 'Ask an LLM for a 60-second hook + 6 numbered scenes with exact voiceover lines and camera directions.',
        detailNe: 'LLM लाई ६० सेकेन्डको कथा ६ वटा दृश्यमा बाँडी प्रत्येक दृश्यको संवाद र क्यामेरा दृश्य लेख्न लगाउनुहोस्।',
        exampleEn: 'Scene 1 (0–8s): Misty dawn over Mustang village; calm narrator hook.',
        exampleNe: 'दृश्य १: मुस्ताङको बिहानी हुस्सुमा सुरुवाती कथा वाक्य।',
      },
      {
        stepNum: '02',
        titleEn: 'Consistent Character Image Prompts',
        titleNe: '२. एकरूप पात्र सहित तस्विर निर्माण',
        detailEn: 'Keep hair, clothing, and art style identical in every prompt ("10-year-old boy in red woolen scarf, Pixar editorial style").',
        detailNe: 'प्रत्येक दृश्यमा पात्रको उमेर, पहिरन र रङ एउटै शब्दमा दोहोर्याउनुहोस् ताकि पात्र नबदलियोस्।',
        exampleEn: 'Use tools like Flux, Midjourney (--cref), or Google Imagen.',
        exampleNe: 'Flux, Midjourney वा Imagen मार्फत उच्च गुणस्तरका चित्र बनाउनुहोस्।',
      },
      {
        stepNum: '03',
        titleEn: 'Voiceover & Sound Design (TTS)',
        titleNe: '३. आवाज र पृष्ठभूमि संगीत (TTS)',
        detailEn: 'Generate clear, paced narration in Nepali or English; avoid flat robotic speed by adding natural pauses.',
        detailNe: 'कथाको भाव अनुसार स्पष्ट आवाज र हल्का पृष्ठभूमि संगीत तयार पार्नुहोस्।',
        exampleEn: 'ElevenLabs, Google Cloud Nepali TTS, or local Kokoro/Piper models.',
        exampleNe: 'नेपाली र अंग्रेजी दोनों भाषामा स्पष्ट भ्वाइसओभर तयार पार्न सकिन्छ।',
      },
      {
        stepNum: '04',
        titleEn: 'Motion & Video Assembly',
        titleNe: '४. मोसन, सम्पादन र क्याप्सन',
        detailEn: 'Animate still scenes subtly via Runway/Kling/Sora (Image-to-Video) or crisp Ken Burns pan + auto subtitles.',
        detailNe: 'तस्विरमा हल्का चाल (Image-to-Video) हालेर CapCut/Premiere मा सबटाइटल सहित जोड्नुहोस्।',
        exampleEn: 'Export 9:16 for Reels/TikTok or 16:9 for YouTube!',
        exampleNe: 'Reels/TikTok को लागि ९:१६ र YouTube को लागि १६:९ मा निर्यात गर्नुहोस्!',
      },
    ],
    sections: [
      {
        headingEn: '1. The 6-Part Image Prompt Anatomy',
        headingNe: '१. उत्कृष्ट AI तस्विर बनाउने ६-भागको सूत्र',
        bodyEn:
          'Never write just "Mountain tea shop". Use: [Subject] + [Action] + [Environment] + [Lighting] + [Camera/Lens] + [Style]. Example: "An elderly Nepali tea maker pouring steaming chiya, cozy wooden Annapurna teahouse, warm golden-hour window sunbeams, 35mm documentary lens, crisp natural editorial photo, no text overlays."',
        bodyNe:
          'सिधै "पहाडी चिया पसल" नलेख्नुहोस्। यो सूत्र प्रयोग गर्नुहोस्: [पात्र/विषय] + [कार्य] + [वातावरण] + [प्रकाश] + [क्यामेरा] + [शैली]। जस्तै: "तातो चिया खन्याउँदै गरेका वृद्ध बा, अन्नपूर्ण काठको चिया घर, सुनौलो बिहानीको घाम, ३५mm प्राकृतिक डकुमेन्ट्री शैली।"',
      },
      {
        headingEn: '2. Copyright, Deepfake Ethics & Transparent Watermarking',
        headingNe: '२. प्रतिलिपि अधिकार (Copyright) र नैतिक मिडिया नियम',
        bodyEn:
          'Never clone a real living person’s voice or face without explicit written consent, and never pass off AI-generated news footage as real photography. For educational videos, kids’ stories, and ads, always label AI visuals transparently and add your own original storytelling value.',
        bodyNe:
          'कसैको अनुमति बिना जीवित व्यक्तिको आवाज वा अनुहार नक्कल (Deepfake) नगर्नुहोस् र AI बाट बनेको दृश्यलाई वास्तविक समाचार भनी नफैलाउनुहोस्। बालकथा र विज्ञापनमा पारदर्शी भई सिर्जनशील प्रयोग गर्नु नै उत्तम अभ्यास हो।',
      },
    ],
    dataTable: {
      titleEn: 'Generative Media Toolbelt (Free & Pro)',
      titleNe: 'फोटो, आवाज र भिडियो निर्माणका प्रमुख AI औजारहरू',
      headersEn: ['Media Stage', 'Leading Tools', 'Free / Open-Source Alternative'],
      headersNe: ['मिडिया चरण', 'प्रमुख औजारहरू', 'निःशुल्क / खुला विकल्प'],
      rowsEn: [
        ['Photoreal & Art Images', 'Midjourney, Google Imagen 3, Ideogram', 'Flux.1 Schnell (Open Weights / HuggingFace)'],
        ['AI Video Clips (5–10s)', 'Runway Gen-3/4, Kling AI, Veo, Sora', 'Wan 2.1 / HunyuanVideo (Local GPU)'],
        ['AI Voiceover & Music', 'ElevenLabs, Suno, Udio', 'Edge-TTS / Piper / Bark (100% Free)'],
        ['Video Editing & Captions', 'CapCut Pro, Descript, Premiere AI', 'CapCut Free / DaVinci Resolve / FFmpeg'],
      ],
      rowsNe: [
        ['तस्विर र कला निर्माण', 'Midjourney, Google Imagen 3, Ideogram', 'Flux.1 Schnell (निःशुल्क खुला मोडल)'],
        ['AI भिडियो क्लिप (५–१० से.)', 'Runway, Kling AI, Google Veo, Sora', 'Wan 2.1 / HunyuanVideo (लोकल GPU)'],
        ['आवाज र संगीत (TTS/Music)', 'ElevenLabs, Suno, Udio', 'Edge-TTS / Piper (१००% निःशुल्क)'],
        ['भिडियो सम्पादन र सबटाइटल', 'CapCut Pro, Descript, Premiere AI', 'CapCut Free / DaVinci Resolve / FFmpeg'],
      ],
    },
    projectMilestoneEn:
      'Milestone 11: Craft a complete Image + Video Scene prompt for your business, classroom, or story using the Media Prompt Studio below.',
    projectMilestoneNe:
      'प्रोजेक्ट चरण ११: तलको मिडिया प्रम्प्ट स्टुडियो प्रयोग गरी आफ्नो कथा वा विज्ञापनको लागि एउटा पूर्ण दृश्य प्रम्प्ट तयार पार्नुहोस्।',
    projectPromptHintEn: 'Select lighting, lens, and subject style in the lab below.',
    projectPromptHintNe: 'तल प्रकाश, क्यामेरा र शैली छनोट गरी प्रम्प्ट बनाउनुहोस्।',
    keyTakeawaysEn: [
      'Specify Subject, Action, Lighting, Camera, and Aspect Ratio (16:9 vs 9:16) for pro visuals.',
      'Maintain character consistency by repeating exact visual descriptors across scenes.',
      'Combining LLM scripts + TTS voice + Image-to-Video enables solo creators to launch full channels.',
    ],
    keyTakeawaysNe: [
      'प्रोफेसनल तस्विरको लागि पात्र, कार्य, प्रकाश, क्यामेरा र साइज (१६:९ वा ९:१६) स्पष्ट लेख्नुहोस्।',
      'कथाको पात्र एउटै देखिन हरेक दृश्यमा उही पहिरन र अनुहारको विवरण दोहोर्याउनुहोस्।',
      'स्क्रिप्ट + आवाज + भिडियो क्लिपको संयोजनले एकल क्रिएटरलाई पनि पूर्ण स्टुडियो बनाउँछ।',
    ],
    quiz: [
      {
        id: 'ch11_q1',
        questionEn: 'How do you stop an AI storybook character from changing faces/clothes between Scene 1 and Scene 2?',
        questionNe: 'कथाको दृश्य १ र दृश्य २ मा पात्रको अनुहार र कपडा बदलिन नदिन के गर्नुपर्छ?',
        optionsEn: [
          'Reuse an identical character anchor description (age, scarf, jacket, style) or reference seed across every scene prompt.',
          'Ask AI to "surprise me every time".',
          'Delete Scene 1.',
          'Change aspect ratios on every frame.',
        ],
        optionsNe: [
          'हरेक दृश्यको प्रम्प्टमा पात्रको एउटै पहिरन, उमेर र शैलीको विवरण (Anchor) दोहोर्याउने वा Reference प्रयोग गर्ने।',
          'हरेक पटक फरक बनाउन भन्ने।',
          'दृश्य १ मेटाउने।',
          'साइज बदलिरहने।',
        ],
        correctIndex: 0,
        explanationEn: 'Consistent character descriptors (plus reference weights like --cref where supported) preserve visual continuity.',
        explanationNe: 'पात्रको हुलिया एउटै शब्दमा दोहोर्याउँदा कथा भरी पात्र एकनासको देखिन्छ।',
      },
      {
        id: 'ch11_q2',
        questionEn: 'Which aspect ratio should you choose when generating vertical Reels / TikTok / YouTube Shorts story-videos?',
        questionNe: 'टिकटक, रिल्स वा सर्ट्स (Shorts) को लागि ठाडो भिडियो बनाउँदा कुन Aspect Ratio छान्नुपर्छ?',
        optionsEn: ['9:16 (Vertical)', '16:9 (Widescreen TV)', '1:1 (Square)', '21:9 (Cinema)'],
        optionsNe: ['९:१६ (ठाडो/मोबाइल)', '१६:९ (तेर्सो/टिभी)', '१:१ (वर्गाकार)', '२१:९ (सिनेमा)'],
        correctIndex: 0,
        explanationEn: '9:16 fills 100% of vertical smartphone screens without ugly black bars.',
        explanationNe: '९:१६ साइजले मोबाइलको पूरै स्क्रिन भरिपूर्ण देखाउँछ।',
      },
    ],
  },

  {
    id: 'ch-12-free-apis-openrouter-local-ai',
    number: 12,
    level: 'advanced',
    levelEn: 'Stage 3 · Architect',
    levelNe: 'तह ३ · उन्नत',
    titleEn: 'Chapter 12: Free APIs, OpenRouter & Self-Deploying AI Models on Your Own Computer',
    titleNe: 'अध्याय १२: निःशुल्क API, OpenRouter र आफ्नै कम्प्युटरमा AI मोडल डिप्लोय गर्ने तरिका',
    subtitleEn: 'Run world-class Chat & Image models at $0 via OpenRouter/Google AI Studio—or 100% offline on your laptop with Ollama.',
    subtitleNe: 'बिनै डलर कार्ड निःशुल्क API चलाउने तरिका र इन्टरनेट बिना नै आफ्नै कम्प्युटरमा Chat तथा Image मोडल चलाउने गाइड।',
    readingTimeEn: '12 min',
    readingTimeNe: '१२ मिनेट',
    visualKey: 'local',
    labId: 'local_hardware',
    laymanHookEn:
      'Think of cloud APIs like ordering restaurant food every day, OpenRouter like a single menu card giving access to 100+ kitchens at once (including free ones!), and Ollama / LM Studio on your laptop like growing your own organic kitchen garden—once installed, zero bills, works offline on a mountain trek, and nobody ever sees what you cook!',
    laymanHookNe:
      'क्लाउड API होटलमा अर्डर गरेजस्तै हो; OpenRouter एउटै कार्डमा १०० वटा रेस्टुरेन्टको मेनु (जहाँ निःशुल्क परिकार पनि छन्!) पाएजस्तै हो; र आफ्नै ल्यापटपमा Ollama चलाउनु चाहिँ घरमै तरकारी फलाएजस्तै हो—इन्टरनेट नभएको दुर्गम गाउँमा पनि चल्छ, पैसा लाग्दैन र शतप्रतिशत गोप्य रहन्छ!',
    flowchartTitleEn: 'Your Two Sovereign Paths: $0 Cloud APIs vs. Offline Self-Hosted AI',
    flowchartTitleNe: 'दुई स्वायत्त बाटा: $० क्लाउड API बनाम अफलाइन सेल्फ-होस्टिङ',
    flowchart: [
      {
        stepNum: '01',
        titleEn: 'Google AI Studio (Free Developer Tier)',
        titleNe: '१. Google AI Studio (निःशुल्क API)',
        detailEn: 'Log in with Google -> click Get API Key -> run Gemini Flash up to 1,500 requests/day at $0 with no credit card!',
        detailNe: 'कुनै डलर कार्ड बिना नै गुगल खाताबाट API Key लिएर दिनको १,५०० पटकसम्म Gemini Flash निःशुल्क चलाउनुहोस्।',
        exampleEn: 'Ideal for students, hackathons, and medium apps in Nepal.',
        exampleNe: 'नेपाली विद्यार्थी र स्टार्टअपहरूको लागि वरदान।',
      },
      {
        stepNum: '02',
        titleEn: 'OpenRouter & Groq (Free Router)',
        titleNe: '२. OpenRouter र Groq (एकीकृत गेटवे)',
        detailEn: 'OpenRouter lets one OpenAI-compatible API key switch between Llama, DeepSeek, Qwen, Claude, and GPT models—plus `:free` endpoints!',
        detailNe: 'एउटै OpenRouter Key बाट सयौं मोडल र `:free` लेबल भएका Llama/DeepSeek/Qwen निःशुल्क चलाउन सकिन्छ।',
        exampleEn: 'Model slug e.g.: `meta-llama/llama-3.3-70b-instruct:free`.',
        exampleNe: 'कोडमा मोडलको नाम मात्र फेरेर तुरुन्तै मोडल स्विच गर्न मिल्छ।',
      },
      {
        stepNum: '03',
        titleEn: 'Ollama / LM Studio (Offline Chat)',
        titleNe: '३. Ollama र LM Studio (ल्यापटपमै Chat)',
        detailEn: 'Download Ollama -> run `ollama run qwen2.5:7b` or `llama3.2` in terminal -> connects to local `localhost:11434` offline!',
        detailNe: 'Ollama इन्स्टल गरी `ollama run llama3.2` टाइप गर्नासाथ इन्टरनेट बिना नै आफ्नै कम्प्युटरमा AI चल्छ।',
        exampleEn: 'Turns a normal 8GB–16GB laptop into an offline private AI studio.',
        exampleNe: 'साधारण ८GB–१६GB ल्यापटपमै पूर्ण गोप्य AI तयार हुन्छ।',
      },
      {
        stepNum: '04',
        titleEn: 'ComfyUI / Automatic1111 (Offline Images)',
        titleNe: '४. ComfyUI (ल्यापटपमै Image AI)',
        detailEn: 'On PCs with NVIDIA GPUs (8GB–24GB VRAM) or Apple Silicon, run Flux or SDXL locally with zero censorship or per-image fees.',
        detailNe: 'राम्रो ग्राफिक्स कार्ड (VRAM) भएको कम्प्युटरमा इन्टरनेट बिना नै असीमित उच्च गुणस्तरका तस्विर बनाउनुहोस्।',
        exampleEn: 'Used by design studios, game teams, and e-commerce photographers.',
        exampleNe: 'डिजाइन स्टुडियो र फोटोग्राफीका लागि अत्यधिक उपयोगी।',
      },
    ],
    sections: [
      {
        headingEn: '1. Checking Free APIs Safely & Avoiding Surprise Bills',
        headingNe: '१. निःशुल्क API प्रयोग गर्दा ध्यान दिनुपर्ने सुरक्षा नियम',
        bodyEn:
          '• Check Rate Limits Before Launching: Every free tier enforces RPM/RPD caps (e.g., 15–30 requests/min). Add client/server caching so identical questions don’t burn quota.\n• Never Expose API Keys in Frontend Code: Always keep keys inside `.env` on your backend proxy (`server.ts`) so attackers can’t steal your quota.\n• Set Hard Spending Caps: On OpenRouter or OpenAI, set a strict $5 monthly spend limit.',
        bodyNe:
          '• सीमा जाँच: निःशुल्क API मा प्रति मिनेट र प्रति दिन सीमा हुन्छ, त्यसैले क्यासिङ (Caching) राख्नुहोस्।\n• सुरक्षा: API Key कहिल्यै ब्राउजरको फ्रन्टएन्ड कोडमा नराख्नुहोस्—सधैं सर्भर (Backend `.env`) मा लुकाउनुहोस्।\n• खर्च सीमा: सशुल्क खाता भए अधिकतम $५ को मासिक सीमा (Spend Cap) सेट गर्नुहोस्।',
      },
      {
        headingEn: '2. Understanding Quantization (Q4 / Q8) & Self-Hosted WebUI Setup',
        headingNe: '२. Quantization (Q4) र आफ्नै ChatGPT जस्तो WebUI चलाउने तरिका',
        bodyEn:
          'Why does a giant 7-billion parameter model fit inside 4.5 GB RAM? Because Quantization (like `Q4_K_M`) gently compresses decimal precision without hurting everyday intelligence! Pair `Ollama` in the background with `Open WebUI` (a free browser interface) or `LM Studio` and you get a complete private ChatGPT-style screen running offline in Kathmandu or Pokhara!',
        bodyNe:
          '७ अर्ब प्यारामिटर भएको मोडल कसरी ४.५ GB RAM मै अट्छ? `Q4_K_M Quantization` प्रविधिले अनावश्यक दशमलव भार घटाएर सानो बनाउँछ। पृष्ठभूमिमा `Ollama` र अगाडि `Open WebUI` वा `LM Studio` चलाउँदा इन्टरनेट बिना नै आफ्नै निजी ChatGPT तयार हुन्छ!',
      },
    ],
    dataTable: {
      titleEn: 'Self-Deployment Hardware Cheat Sheet (Chat & Images)',
      titleNe: 'तपाईंको कम्प्युटरमा कुन लोकल AI मोडल चल्छ? (हार्डवेयर तालिका)',
      headersEn: ['Your Computer Specs', 'Best Local Chat Model (Ollama)', 'Image Model Capability'],
      headersNe: ['कम्प्युटरको क्षमता', 'चल्ने उत्कृष्ट Chat मोडल (Ollama)', 'तस्विर (Image) मोडल क्षमता'],
      rowsEn: [
        ['8 GB RAM Laptop (No GPU)', 'Llama 3.2 (3B) / Qwen 2.5 (3B) / Gemma 2 (2B)', 'Use Cloud Free Tiers (Flux HF) — too heavy locally'],
        ['16 GB RAM (Mac M1–M4 or 8GB VRAM)', 'Llama 3.1 (8B) / Qwen 2.5 (7B) / Mistral 7B', 'SDXL / Flux Schnell (Quantized, moderate speed)'],
        ['32 GB+ RAM or RTX 3090/4090 (24GB VRAM)', 'Qwen 2.5 (32B) / DeepSeek R1 Distill (32B)', 'Full Flux.1 Dev + Wan Video locally at high speed'],
      ],
      rowsNe: [
        ['८ GB RAM ल्यापटप (साधारण)', 'Llama 3.2 (3B) / Qwen 2.5 (3B) / Gemma 2 (2B)', 'क्लाउड निःशुल्क टियर प्रयोग गर्नु उपयुक्त'],
        ['१६ GB RAM / ८ GB ग्राफिक्स कार्ड', 'Llama 3.1 (8B) / Qwen 2.5 (7B) / Mistral 7B', 'SDXL र हल्का Flux तस्विर मोडल चल्छ'],
        ['३२ GB+ RAM वा २४ GB GPU वर्कस्टेशन', 'Qwen 2.5 (32B) / DeepSeek R1 (32B)', 'पूर्ण Flux.1 Dev र लोकल भिडियो मोडल तीव्र चल्छ'],
      ],
    },
    projectMilestoneEn:
      'Milestone 12 (Final Capstone): Check your laptop specs in the Hardware Sizer below, choose your Free API or Local Ollama deployment stack, and finalize your Capstone Blueprint!',
    projectMilestoneNe:
      'प्रोजेक्ट चरण १२ (अन्तिम चरण): तलको हार्डवेयर ल्याबमा आफ्नो ल्यापटपको क्षमता छान्नुहोस् र प्रोजेक्टको डिप्लोयमेन्ट योजना पूरा गर्नुहोस्!',
    projectPromptHintEn: 'Test your PC RAM/GPU below to see the exact `ollama run` command for your machine.',
    projectPromptHintNe: 'तल आफ्नो कम्प्युटरको RAM छानेर ठिक लोकल मोडल कमाण्ड हेर्नुहोस्।',
    keyTakeawaysEn: [
      'Google AI Studio, Groq, and OpenRouter `:free` allow building real AI apps without a Dollar Card.',
      'Ollama & LM Studio run capable open-weight AI 100% offline for total data privacy.',
      'Never commit or expose API keys in frontend React code—proxy through a backend.',
    ],
    keyTakeawaysNe: [
      'Google AI Studio, Groq र OpenRouter `:free` मार्फत डलर कार्ड बिना नै वास्तविक AI प्रोजेक्ट बनाउन सकिन्छ।',
      'Ollama र LM Studio ले १००% अफलाइन र गोप्य रूपमा आफ्नै ल्यापटपमा AI चलाउन दिन्छन्।',
      'सुरक्षाको लागि API Key सधैं सर्भर (.env) मा मात्र सुरक्षित राख्नुहोस्।',
    ],
    quiz: [
      {
        id: 'ch12_q1',
        questionEn: 'What does appending `:free` or filtering Free models on OpenRouter provide?',
        questionNe: 'OpenRouter मा `:free` मोडल प्रयोग गर्दा मुख्य फाइदा के हुन्छ?',
        optionsEn: [
          'Access to capable open-weight LLMs via one OpenAI-compatible API endpoint at $0 cost within rate limits.',
          'Free laptop hardware delivery.',
          'Unlimited internet bandwidth from telecom.',
          'Automatic banking loans.',
        ],
        optionsNe: [
          'एउटै API की मार्फत खुला स्रोतका शक्तिशाली LLM हरू निश्चित सीमाभित्र $० (निःशुल्क) मा चलाउन मिल्छ।',
          'निःशुल्क ल्यापटप घरमा डेलिभरी हुन्छ।',
          'असीमित इन्टरनेट डेटा आउँछ।',
          'स्वचालित बैंक ऋण पाइन्छ।',
        ],
        correctIndex: 0,
        explanationEn: 'OpenRouter unifies dozens of providers so builders can prototype free and swap models in 1 line of code.',
        explanationNe: 'OpenRouter ले एउटै मानक API भित्र दर्जनौं निःशुल्क र सशुल्क मोडल उपलब्ध गराउँछ।',
      },
      {
        id: 'ch12_q2',
        questionEn: 'If a laptop has only 8 GB RAM and no dedicated GPU, which local Ollama model will run smoothly without crashing?',
        questionNe: 'यदि ल्यापटपमा केवल ८ GB RAM छ र छुट्टै GPU छैन भने कुन लोकल Ollama मोडल सहजै चल्छ?',
        optionsEn: [
          'Llama 3.2 (3B) or Qwen 2.5 (3B)',
          'A giant 405B Parameter Model',
          'A 70B Model without quantization',
          'Full 32B Model in FP16',
        ],
        optionsNe: [
          'Llama 3.2 (3B) वा Qwen 2.5 (3B)',
          'विशाल ४०५B प्यारामिटर मोडल',
          '७०B मोडल',
          '३२B मोडल',
        ],
        correctIndex: 0,
        explanationEn: '3B quantized models take ~2–3 GB RAM, fitting comfortably inside an 8 GB laptop alongside your browser.',
        explanationNe: '3B साइजका मोडलले करिब २–३ GB RAM मात्र लिने हुँदा ८ GB ल्यापटपमा अड्किँदैनन्।',
      },
    ],
  },
];
