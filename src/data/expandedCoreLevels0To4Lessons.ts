import type { CurriculumLessonRecord } from './expandedBlueprintLessons';

/**
 * Remaining core bilingual lessons for Levels 0–4:
 * - Level 0 (5 chapters -> completes ALL 8/8 Level 0 orientation chapters): 0.2, 0.4, 0.5, 0.6, 0.8
 * - Level 1 (4 core chapters): 1.2, 1.4, 1.6, 1.7
 * - Level 2 (4 core chapters): 2.3, 2.5, 2.10, 2.18
 * - Level 3 (3 core chapters): 3.1, 3.13, 3.16
 * - Level 4 (4 core chapters): 4.1, 4.14, 4.16, 4.21
 */
export const EXPANDED_CORE_LEVELS_0_TO_4_EXTRA: CurriculumLessonRecord[] = [
  // ===================== LEVEL 0 (REMAINING 5 -> 8/8 COMPLETE) =====================
  {
    chapterId: '0.2',
    level: 0,
    titleEn: 'Internet Fundamentals',
    titleNe: 'इन्टरनेटका आधारभूत पक्षहरू',
    subtitleEn: 'How websites, browsers, servers, DNS, and cloud computing connect Nepal to the world.',
    subtitleNe: 'वेबसाइट, ब्राउजर, सर्भर, DNS र क्लाउड कम्प्युटिङले नेपाललाई संसारसँग कसरी जोड्छ।',
    estimatedMinutes: 15,
    difficulty: 'beginner',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'The internet is a global network linking phones, laptops, and giant computers called servers. When you type a web address like nepalai.tech in a browser, DNS finds the server’s number (IP address) and the server sends back the page you see.',
    simpleExplanationNe:
      'इन्टरनेट भनेको मोबाइल, ल्यापटप र ठूला सर्भर कम्प्युटरहरूलाई जोड्ने विश्वव्यापी सञ्जाल हो। जब तपाईं ब्राउजरमा nepalai.tech टाइप गर्नुहुन्छ, DNS ले त्यो सर्भरको ठेगाना (IP) पत्ता लगाउँछ र सर्भरले तपाईंलाई वेबसाइट पठाउँछ।',
    analogyEn:
      'Think of DNS as a phone contacts list: you remember the name "Prakash" instead of a 10-digit number. Cloud computing is like using NEA electricity from the grid instead of buying and maintaining a noisy diesel generator inside your house.',
    analogyNe:
      'DNS लाई मोबाइलको कन्ट्याक्ट लिस्ट जस्तै बुझ्नुहोस्: हामी लामो नम्बर सम्झनुको सट्टा नाम मात्र थिच्छौँ। क्लाउड कम्प्युटिङ भनेको घरमै जेनेरेटर राख्नुको सट्टा प्राधिकरणको बिजुली आवश्यकता अनुसार प्रयोग गर्नु जस्तै हो।',
    technicalDeepDiveEn:
      'Modern web traffic uses HTTPS (HTTP encrypted with TLS) so passwords and messages stay private in transit. DNS translates domain names to IPv4/IPv6 addresses, while cloud platforms host servers, databases, and AI models in regional data centers with automatic backups and scaling.',
    technicalDeepDiveNe:
      'आधुनिक वेबसाइटहरू HTTPS (TLS इन्क्रिप्सन सहितको HTTP) बाट चल्छन् जसले पासवर्ड र सन्देश सुरक्षित राख्छ। DNS ले डोमेन नामलाई IP ठेगानामा बदल्छ भने क्लाउड प्लेटफर्महरूले टाढाका डेटा सेन्टरमा सर्भर, डाटाबेस र एआई मोडलहरू चलाउँछन्।',
    workedExampleEn:
      'Opening a NepalAI lesson: Browser asks DNS for nepalai.tech → receives server IP → sends encrypted HTTPS GET request → server returns lesson HTML/JSON → browser renders text, diagrams, and audio player.',
    workedExampleNe:
      'नेपालएआई पाठ खोल्दा: ब्राउजरले DNS सँग nepalai.tech को ठेगाना सोध्छ → IP पाउँछ → HTTPS मार्फत अनुरोध पठाउँछ → सर्भरले पाठको डेटा पठाउँछ → स्क्रिनमा पाठ र चित्र देखिन्छ।',
    checklistEn: [
      'Check the padlock/HTTPS indicator in your browser address bar on two websites.',
      'Spot the difference between local files saved on your device and files stored in the cloud.',
      'List 2 cloud services you already use daily (e.g., Google Drive, Gmail, YouTube).',
    ],
    checklistNe: [
      'दुईवटा वेबसाइट खोलेर एड्रेस बारमा HTTPS र सुरक्षा लक जाँच गर्नुहोस्।',
      'तपाईंको डिभाइसमा रहेको फाइल र क्लाउडमा राखिएको फाइलबीचको फरक लेख्नुहोस्।',
      'तपाईंले दैनिक प्रयोग गर्ने २ क्लाउड सेवा (जस्तै Gmail, Google Drive) टिप्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q0-2-1',
        questionEn: 'What is the main job of DNS?',
        questionNe: 'DNS को मुख्य काम के हो?',
        optionsEn: [
          'Translates website names into IP addresses',
          'Replaces Wi-Fi routers',
          'Charges phone batteries',
          'Draws website logos',
        ],
        optionsNe: [
          'वेबसाइटको नामलाई IP ठेगानामा रूपान्तरण गर्ने',
          'वाइफाइ राउटर हटाउने',
          'मोबाइल चार्ज गर्ने',
          'लोगो बनाउने',
        ],
        correctIndex: 0,
        explanationEn: 'DNS acts like the internet’s directory, matching domain names to server IP addresses.',
        explanationNe: 'DNS ले इन्टरनेटको निर्देशिकाझैँ डोमेन नामलाई सर्भरको IP नम्बरसँग जोड्छ।',
      },
      {
        id: 'q0-2-2',
        questionEn: 'Why should you look for HTTPS when entering personal details online?',
        questionNe: 'व्यक्तिगत विवरण राख्दा HTTPS किन आवश्यक हुन्छ?',
        optionsEn: [
          'It encrypts data moving between your browser and the server',
          'It makes websites free',
          'It removes all ads automatically',
          'It works without internet',
        ],
        optionsNe: [
          'ब्राउजर र सर्भरबीच जाने डेटालाई इन्क्रिप्ट गरी सुरक्षित राख्छ',
          'वेबसाइट निःशुल्क बनाउँछ',
          'सबै विज्ञापन हटाउँछ',
          'इन्टरनेट बिना चल्छ',
        ],
        correctIndex: 0,
        explanationEn: 'HTTPS protects sensitive information from being read or tampered with in transit.',
        explanationNe: 'HTTPS ले पठाइएको गोप्य जानकारी बाटोमा अरूले पढ्न वा बदल्न नदिई सुरक्षित गर्छ।',
      },
      {
        id: 'q0-2-3',
        questionEn: 'Which example best describes cloud computing?',
        questionNe: 'क्लाउड कम्प्युटिङको सही उदाहरण कुन हो?',
        optionsEn: [
          'Renting online servers and AI models on demand',
          'Saving a paper notebook in a drawer',
          'Turning off airplane mode',
          'Installing a printer cable',
        ],
        optionsNe: [
          'आवश्यकता अनुसार अनलाइन सर्भर र एआई मोडल प्रयोग गर्नु',
          'कपीलाई दराजमा राख्नु',
          'एयरप्लेन मोड बन्द गर्नु',
          'प्रिन्टर केबल जोड्नु',
        ],
        correctIndex: 0,
        explanationEn: 'Cloud computing lets you access storage, databases, and compute over the internet without owning the hardware.',
        explanationNe: 'क्लाउड कम्प्युटिङमा भौतिक मेसिन नकिनी इन्टरनेटबाटै स्टोरेज र कम्प्युटिङ क्षमता प्रयोग गर्न सकिन्छ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '0.4',
    level: 0,
    titleEn: 'Programming Concepts',
    titleNe: 'प्रोग्रामिङका मूल अवधारणाहरू',
    subtitleEn: 'Logic, algorithms, variables, conditions, loops, and debugging made friendly.',
    subtitleNe: 'तर्क, एल्गोरिदम, भेरिएबल, सर्त (if/else), लुप र डिबगिङ सरल भाषामा।',
    estimatedMinutes: 15,
    difficulty: 'beginner',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'Programming is simply writing crystal-clear step-by-step instructions (an algorithm) for a computer to follow. Almost every app in the world is built from just four ideas: variables (storage boxes), conditions (if/else choices), loops (repeating steps), and debugging (fixing mistakes).',
    simpleExplanationNe:
      'प्रोग्रामिङ भनेको कम्प्युटरले बुझ्ने स्पष्ट क्रमिक निर्देशन (एल्गोरिदम) लेख्नु हो। संसारका प्रायः सबै एप चार आधारभूत कुराबाट बन्छन्: भेरिएबल (डेटा राख्ने बाकस), सर्त (if/else निर्णय), लुप (दोहोरिने काम) र डिबगिङ (गल्ती सच्याउने प्रक्रिया)।',
    analogyEn:
      'Making morning chiya is a real algorithm: store ingredients (variables), boil water until bubbling (loop), if milk is available add milk else serve black tea (condition), and if too sweet add hot water next time (debugging).',
    analogyNe:
      'बिहान चिया बनाउनु एक एल्गोरिदम हो: चिनी र पत्ती राख्नु (भेरिएबल), उम्लँदासम्म पकाउनु (लुप), दूध छ भने दूध चिया नत्र कालो चिया बनाउनु (सर्त), र गुलियो बढी भए अर्को पटक कम गर्नु (डिबगिङ)।',
    technicalDeepDiveEn:
      'Computers execute instructions literally with zero guessing. Clear naming, modular steps, boundary checks (handling empty input or zero division), and testing edge cases turn rough scripts into reliable software that powers AI pipelines and web platforms.',
    technicalDeepDiveNe:
      'कम्प्युटरले अनुमान नलगाई लेखिएको निर्देशन हुबहु पालना गर्छ। सफा नामकरण, साना भागमा विभाजन, खाली इनपुट वा शून्यले भाग हुने त्रुटिको जाँच, र परीक्षणले सामान्य कोडलाई भरपर्दो सफ्टवेयर बनाउँछ।',
    workedExampleEn:
      'Simple grading rule: score = 78 (variable) → if score >= 70 print "Pass" else print "Retry" (condition) → repeat for 30 students (loop). Output checks show 24 Pass, 6 Retry.',
    workedExampleNe:
      'साधारण नतिजा नियम: score = 78 (भेरिएबल) → यदि score >= 70 भए "Pass" नत्र "Retry" (सर्त) → ३० जना विद्यार्थीको लागि दोहोर्याउनुहोस् (लुप)।',
    checklistEn: [
      'Write a 5-step algorithm for a daily task like booking a bus ticket or sending money.',
      'Spot one condition (if/else) and one loop inside that everyday routine.',
      'Explain in one sentence what debugging means to a friend.',
    ],
    checklistNe: [
      'बस टिकट काट्ने वा पैसा पठाउने जस्ता दैनिक कामको ५-चरणीय एल्गोरिदम लेख्नुहोस्।',
      'त्यसमा एउटा if/else सर्त र एउटा दोहोरिने लुप पहिचान गर्नुहोस्।',
      'डिबगिङ के हो भनेर एक वाक्यमा साथीलाई सम्झाउने गरी लेख्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q0-4-1',
        questionEn: 'Which programming concept repeats an action for every item in a list?',
        questionNe: 'सूचीका प्रत्येक वस्तुमा एउटै काम दोहोर्याउने अवधारणालाई के भनिन्छ?',
        optionsEn: ['Loop', 'Variable', 'Password', 'Folder'],
        optionsNe: ['लुप (Loop)', 'भेरिएबल', 'पासवर्ड', 'फोल्डर'],
        correctIndex: 0,
        explanationEn: 'A loop runs a block of steps repeatedly until a condition or list ends.',
        explanationNe: 'लुपले कुनै सर्त पूरा नहुञ्जेल वा सूची नसकिञ्जेल काम दोहोर्याउँछ।',
      },
      {
        id: 'q0-4-2',
        questionEn: 'What does debugging mean?',
        questionNe: 'डिबगिङ (Debugging) भन्नाले के बुझिन्छ?',
        optionsEn: [
          'Finding and fixing mistakes in instructions or code',
          'Buying a faster laptop',
          'Turning off notifications',
          'Uploading photos online',
        ],
        optionsNe: [
          'निर्देशन वा कोडका गल्ती पत्ता लगाएर सच्याउनु',
          'नयाँ ल्यापटप किन्नु',
          'नोटिफिकेसन बन्द गर्नु',
          'फोटो अपलोड गर्नु',
        ],
        correctIndex: 0,
        explanationEn: 'Debugging systematically locates why output differs from expectations and fixes the root cause.',
        explanationNe: 'डिबगिङले अपेक्षित नतिजा किन आएन भनी पत्ता लगाई मूल कारण सच्याउँछ।',
      },
      {
        id: 'q0-4-3',
        questionEn: 'In "if score >= 70: pass", what is "score"?',
        questionNe: '"if score >= 70: pass" मा "score" के हो?',
        optionsEn: ['A variable storing a value', 'A loop counter only', 'A Wi-Fi address', 'A browser tab'],
        optionsNe: ['मान भण्डारण गर्ने भेरिएबल', 'केवल लुप', 'वाइफाइ ठेगाना', 'ब्राउजर ट्याब'],
        correctIndex: 0,
        explanationEn: 'A variable gives a readable name to a stored value so the condition can test it.',
        explanationNe: 'भेरिएबलले मानलाई नाम दिएर सुरक्षित राख्छ ताकि सर्तले जाँच गर्न सकोस्।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '0.5',
    level: 0,
    titleEn: 'Understanding AI',
    titleNe: 'एआई (AI) को सही बुझाइ',
    subtitleEn: 'How artificial intelligence differs from regular automation and where it shines.',
    subtitleNe: 'कृत्रिम बुद्धिमत्ता र सामान्य अटोमेसनबीचको फरक र एआईको वास्तविक शक्ति।',
    estimatedMinutes: 15,
    difficulty: 'beginner',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'Regular automation follows fixed human-written rules—like an alarm ringing at 6 AM every day. Artificial Intelligence learns patterns directly from examples, so it can handle messy real-world tasks like translating Nepali speech, spotting spam messages, or drafting emails.',
    simpleExplanationNe:
      'सामान्य अटोमेसनले मानिसले लेखेको निश्चित नियम मान्छ—जस्तै बिहान ६ बजे अलार्म बज्नु। एआईले भने धेरै उदाहरणबाट ढाँचा (pattern) आफैँ सिक्छ, त्यसैले नेपाली बोली अनुवाद गर्ने, स्पाम चिन्ने वा इमेल मस्यौदा गर्ने जटिल काम गर्न सक्छ।',
    analogyEn:
      'Automation is a traffic light switching strictly every 60 seconds. AI is an experienced traffic officer in Kathmandu who watches live congestion and adjusts lane flow dynamically when a festival procession arrives.',
    analogyNe:
      'अटोमेसन भनेको हरेक ६० सेकेन्डमा बत्ती बदल्ने ट्राफिक लाइट हो। एआई भनेको जात्रा वा भिडभाड हेरेर परिस्थिति अनुसार सवारी व्यवस्थापन गर्ने अनुभवी ट्राफिक प्रहरी जस्तै हो।',
    technicalDeepDiveEn:
      'Modern AI systems evolved from symbolic expert rules (1950s–1980s), to statistical machine learning (1990s–2010s), to deep neural networks and large foundation models (2020s). AI predicts probabilities over outputs rather than reasoning like a conscious human.',
    technicalDeepDiveNe:
      'आधुनिक एआई नियम-आधारित प्रणाली (१९५०–८०) बाट तथ्याङ्कीय मेसिन लर्निङ (१९९०–२०१०) हुँदै आजका डिप न्यूरल नेटवर्क र ठूला फाउन्डेसन मोडल (२०२०+) सम्म आइपुगेको हो। यसले मानव चेतना होइन, सम्भावनाको आधारमा उत्तर अनुमान गर्छ।',
    workedExampleEn:
      'Compare two SMS filters: Automation blocks messages containing the exact word "LOTTERY". AI recognizes clever scams like "L0T-TERY winner! Claim Rs 50k now" even with changed spelling.',
    workedExampleNe:
      'दुई SMS फिल्टर तुलना: अटोमेसनले "LOTTERY" शब्द मात्र रोक्छ। एआईले अक्षर बदलिएको "L0T-TERY विजेता!" जस्ता ठगी सन्देश पनि ढाँचा बुझेर रोक्छ।',
    checklistEn: [
      'Write 2 examples of fixed automation you use daily.',
      'Write 2 examples of AI features on your phone (e.g., voice typing, photo search).',
      'Test a Nepali prompt vs an English prompt on studio.nepalai.tech.',
    ],
    checklistNe: [
      'तपाईंले प्रयोग गर्ने २ सामान्य अटोमेसनका उदाहरण लेख्नुहोस्।',
      'मोबाइलमा भएका २ एआई सुविधा (जस्तै भ्वाइस टाइपिङ, फोटो खोज) टिप्नुहोस्।',
      'studio.nepalai.tech मा नेपाली र अंग्रेजी प्रम्प्ट परीक्षण गर्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q0-5-1',
        questionEn: 'What best distinguishes AI from traditional fixed automation?',
        questionNe: 'एआई र सामान्य अटोमेसनबीचको मुख्य फरक के हो?',
        optionsEn: [
          'AI learns flexible patterns from data rather than only fixed rules',
          'AI never uses electricity',
          'Automation can only run on phones',
          'AI always gives 100% perfect answers',
        ],
        optionsNe: [
          'एआईले निश्चित नियम मात्र होइन, डेटाबाट ढाँचा सिक्छ',
          'एआईलाई बिजुली चाहिँदैन',
          'अटोमेसन मोबाइलमा मात्र चल्छ',
          'एआईले सधैँ १००% सही उत्तर दिन्छ',
        ],
        correctIndex: 0,
        explanationEn: 'Unlike rigid scripts, AI generalizes patterns learned from examples to handle unseen inputs.',
        explanationNe: 'एआईले उदाहरणबाट सिकेको ढाँचा नयाँ परिस्थितिमा समेत प्रयोग गर्न सक्छ।',
      },
      {
        id: 'q0-5-2',
        questionEn: 'Which task is best solved by simple fixed automation?',
        questionNe: 'कुन काम साधारण अटोमेसनबाटै सबैभन्दा भरपर्दो तरिकाले हुन्छ?',
        optionsEn: [
          'Sending a receipt email immediately after checkout',
          'Translating handwritten Nepali poetry',
          'Summarizing a messy customer complaint call',
          'Drafting a creative marketing slogan',
        ],
        optionsNe: [
          'भुक्तानी भएपछि तुरुन्त रसिद इमेल पठाउनु',
          'हस्तलिखित नेपाली कविता अनुवाद गर्नु',
          'ग्राहकको फोन गुनासो सारांश गर्नु',
          'नयाँ विज्ञापन नारा बनाउनु',
        ],
        correctIndex: 0,
        explanationEn: 'Exact deterministic workflows should stay rule-based—cheaper, faster, and 100% predictable.',
        explanationNe: 'निश्चित नियमले चल्ने काम अटोमेसनमै छिटो, सस्तो र भरपर्दो हुन्छ।',
      },
      {
        id: 'q0-5-3',
        questionEn: 'Does modern AI possess human consciousness or emotions?',
        questionNe: 'के आधुनिक एआईमा मानिसको जस्तो चेतना र भावना हुन्छ?',
        optionsEn: [
          'No, it computes statistical patterns and predictions',
          'Yes, it truly feels happy and sad',
          'Only when connected to Wi-Fi',
          'Only in English language',
        ],
        optionsNe: [
          'हुँदैन, यसले केवल तथ्याङ्कीय ढाँचा र अनुमान गणना गर्छ',
          'हुन्छ, यसले साँच्चै खुशी र दुःख महसुस गर्छ',
          'वाइफाइ जोडेपछि मात्र हुन्छ',
          'अंग्रेजीमा मात्र हुन्छ',
        ],
        correctIndex: 0,
        explanationEn: 'AI outputs fluent language using math over patterns—human judgment and empathy remain uniquely human.',
        explanationNe: 'एआईले गणितीय अनुमानबाट भाषा बनाउँछ; वास्तविक संवेदना र विवेक मानिसमै हुन्छ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '0.6',
    level: 0,
    titleEn: 'AI Industry Overview',
    titleNe: 'एआई उद्योग र करियर परिदृश्य',
    subtitleEn: 'Key AI labs, products, real jobs, and opportunities for learners in Nepal.',
    subtitleNe: 'मुख्य एआई कम्पनीहरू, उत्पादन, रोजगारीका भूमिका र नेपालका अवसरहरू।',
    estimatedMinutes: 15,
    difficulty: 'beginner',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'You do not need to be a PhD scientist to build a career in AI. The industry needs diverse roles: everyday AI power users, prompt and workflow designers, data analysts, software engineers integrating APIs, educators, and founders solving local business problems.',
    simpleExplanationNe:
      'एआईमा करियर बनाउन PhD वैज्ञानिक हुनु अनिवार्य छैन। उद्योगलाई एआई उपकरण प्रयोगकर्ता, वर्कफ्लो डिजाइनर, डेटा विश्लेषक, API जोड्ने डेभलपर, प्रशिक्षक र स्थानीय समस्या समाधान गर्ने उद्यमीहरू सबैको आवश्यकता छ।',
    analogyEn:
      'Just like tourism in Pokhara creates opportunities for guides, hotel owners, chefs, photographers, and booking apps—not just airplane manufacturers—AI creates far more careers applying models than training them from scratch.',
    analogyNe:
      'पोखराको पर्यटनले जहाज बनाउने मात्र होइन गाइड, होटल व्यवसायी, सेफ र बुकिङ एप बनाउनेलाई अवसर दिएझैँ, एआईमा मोडल बनाउनेभन्दा त्यसलाई व्यवसायमा लागू गर्ने रोजगारी झन् धेरै छन्।',
    technicalDeepDiveEn:
      'The AI value chain has five layers: hardware chips (GPUs), cloud compute, foundation model labs (Google, OpenAI, Anthropic, Meta, Qwen), developer platforms/tools (APIs, vector DBs, frameworks), and vertical applications tailored to healthcare, tourism, retail, and finance.',
    technicalDeepDiveNe:
      'एआई उद्योगमा ५ तह छन्: हार्डवेयर चिप (GPU), क्लाउड कम्प्युट, फाउन्डेसन मोडल ल्याब (Google, OpenAI, Anthropic, Meta, Qwen), डेभलपर टुल/API, र शिक्षा, पर्यटन, स्वास्थ्य तथा व्यापारका लागि बनेका व्यावहारिक एपहरू।',
    workedExampleEn:
      'A Nepali digital agency saves a hotel group 15 hours/week by connecting a bilingual FAQ assistant, review summarizer, and automated booking confirmation—earning recurring NPR retainers without training a custom LLM.',
    workedExampleNe:
      'नेपालको एउटा सानो एजेन्सीले होटलका लागि द्विभाषिक FAQ सहायक र बुकिङ सन्देश प्रणाली बनाएर हप्तामा १५ घण्टा बचत गरी मासिक सेवा शुल्क कमाउन सक्छ।',
    checklistEn: [
      'Pick one AI industry layer (tools, data, apps, or business) that interests you most.',
      'List 2 local businesses in your town that could save time with AI assistants.',
      'Explore career pathways in the NepalAI Academy explorer tab.',
    ],
    checklistNe: [
      'तपाईंलाई सबैभन्दा मनपर्ने १ एआई क्षेत्र (टुल, डेटा, एप वा व्यवसाय) छान्नुहोस्।',
      'आफ्नो सहरका २ व्यवसाय लेख्नुहोस् जहाँ एआईले समय बचत गर्न सक्छ।',
      'नेपालएआई एकेडेमीमा विभिन्न सिकाइ मार्ग (Pathways) हेर्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q0-6-1',
        questionEn: 'Which layer of the AI ecosystem offers the most accessible opportunities for beginners and local startups?',
        questionNe: 'सुरुवाती विद्यार्थी र स्थानीय स्टार्टअपका लागि सबैभन्दा व्यावहारिक तह कुन हो?',
        optionsEn: [
          'Building vertical applications solving real local problems',
          'Manufacturing silicon GPU chips at home',
          'Building global undersea internet cables',
          'Training billion-dollar base models alone',
        ],
        optionsNe: [
          'स्थानीय समस्या समाधान गर्ने व्यावहारिक एआई एप र सेवा बनाउनु',
          'घरमै सिलिकन GPU चिप बनाउनु',
          'समुद्रमुनि इन्टरनेट केबल बिछ्याउनु',
          'एक्लै अर्बौँ डलरको बेस मोडल तालिम दिनु',
        ],
        correctIndex: 0,
        explanationEn: 'Most sustainable AI businesses build focused applications on top of existing APIs or open-weight models.',
        explanationNe: 'प्रायः सफल एआई व्यवसायले उपलब्ध API र मोडल प्रयोग गरेर स्थानीय समस्या समाधान गर्छन्।',
      },
      {
        id: 'q0-6-2',
        questionEn: 'Who can participate meaningfully in the AI industry?',
        questionNe: 'एआई उद्योगमा कसले अर्थपूर्ण योगदान र करियर बनाउन सक्छ?',
        optionsEn: [
          'Students, analysts, designers, developers, and domain experts',
          'Only mathematics professors',
          'Only residents of one country',
          'Only people over age 40',
        ],
        optionsNe: [
          'विद्यार्थी, विश्लेषक, डिजाइनर, डेभलपर र विषय विज्ञहरू',
          'केवल गणितका प्राध्यापकहरू',
          'एउटा मात्र देशका नागरिक',
          '४० वर्षमाथिका मात्र',
        ],
        correctIndex: 0,
        explanationEn: 'Domain knowledge (law, agriculture, health, hospitality) combined with AI literacy is extremely valuable.',
        explanationNe: 'कृषि, स्वास्थ्य, पर्यटन वा लेखा ज्ञानसँग एआई सीप जोडिँदा उच्च मूल्य सिर्जना हुन्छ।',
      },
      {
        id: 'q0-6-3',
        questionEn: 'Why are GPUs important to the AI industry?',
        questionNe: 'एआई उद्योगमा GPU किन महत्त्वपूर्ण छन्?',
        optionsEn: [
          'They perform massive parallel math needed to train and run AI models',
          'They only display bright colors',
          'They print invoices faster',
          'They store paper receipts',
        ],
        optionsNe: [
          'एआई मोडल तालिम र चलाउन आवश्यक विशाल समानान्तर गणित गणना गर्छन्',
          'रंग मात्र चम्किलो देखाउँछन्',
          'बिल प्रिन्ट मात्र गर्छन्',
          'कागज सुरक्षित राख्छन्',
        ],
        correctIndex: 0,
        explanationEn: 'GPUs accelerate matrix multiplication across thousands of small cores simultaneously.',
        explanationNe: 'GPU ले हजारौँ साना कोरबाट एकैपटक छिटो म्याट्रिक्स गणना गर्छ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '0.8',
    level: 0,
    titleEn: 'AI Learning Methodology',
    titleNe: 'एआई सिकाइको प्रभावकारी विधि',
    subtitleEn: 'Experiment, take sharp notes, verify every source, and build real habits.',
    subtitleNe: 'प्रयोग, स्पष्ट नोट, स्रोत प्रमाणीकरण र नियमित सिकाइ बानी निर्माण।',
    estimatedMinutes: 15,
    difficulty: 'beginner',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'Reading about AI alone will not make you fluent—just like watching football does not teach you to dribble. The fastest way to learn is a 4-step habit: read the concept, test it yourself, verify any factual claim from a real source, and save a short note of what worked.',
    simpleExplanationNe:
      'फुटबल हेरेर मात्र खेल्न नआएझैँ पढेर मात्र एआई सिकिँदैन। छिटो सिक्ने ४ बानी: विषय बुझ्नुहोस्, आफैँ प्रयोग गर्नुहोस्, तथ्यलाई मूल स्रोतसँग जाँच्नुहोस्, र के काम लाग्यो भन्ने छोटो नोट राख्नुहोस्।',
    analogyEn:
      'Learning AI is like keeping a cook’s recipe diary: whenever a dish turns out delicious—or fails—you write down the exact spice ratio so you can reproduce success and never repeat the same mistake.',
    analogyNe:
      'यो भान्सेको रेसिपी डायरी जस्तै हो: कुन तरिका सफल भयो वा बिग्रियो भनेर टिप्दा अर्को पटक छिटो राम्रो नतिजा निकाल्न सकिन्छ।',
    technicalDeepDiveEn:
      'Effective AI experimentation follows scientific discipline: change one variable at a time (prompt wording, context, or temperature), keep an evaluation log comparing outputs side-by-side, and always cross-check dates, numbers, tax rules, or citations against official primary documentation.',
    technicalDeepDiveNe:
      'प्रभावकारी प्रयोगमा एक पटकमा एउटा मात्र कुरा (प्रम्प्ट, सन्दर्भ वा तापमान) बदल्नुहोस्, नतिजा तुलना गरेर टिप्नुहोस्, र मिति, रकम, कानुन वा तथ्य सधैँ आधिकारिक स्रोतबाट पुष्टि गर्नुहोस्।',
    workedExampleEn:
      'Before citing a Nepal tax rule drafted by AI: note the AI claim → check ird.gov.np or Finance Act PDF → record the exact confirmed rate + date inside your personal study log.',
    workedExampleNe:
      'एआईले दिएको नेपालको कर दर प्रयोग गर्नुअघि: दाबी टिप्नुहोस् → ird.gov.np वा आर्थिक ऐन हेर्नुहोस् → पुष्टि भएको दर र मिति आफ्नो नोटमा सेभ गर्नुहोस्।',
    checklistEn: [
      'Start a simple study notebook (digital or paper) for your prompts and lessons.',
      'Fact-check one AI answer against an official website today.',
      'Set a realistic daily study target (e.g., 20 minutes per day).',
    ],
    checklistNe: [
      'आफ्ना प्रम्प्ट र मुख्य सिकाइ टिप्न एउटा डिजिटल वा कागजी नोटबुक सुरु गर्नुहोस्।',
      'आज एआईको एउटा उत्तरलाई आधिकारिक वेबसाइटसँग जाँचेर पुष्टि गर्नुहोस्।',
      'दैनिक कम्तीमा २० मिनेट नियमित पढ्ने लक्ष्य तय गर्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q0-8-1',
        questionEn: 'What should you always do before trusting dates, laws, or financial numbers from AI?',
        questionNe: 'एआईले दिएका मिति, कानुन वा वित्तीय अंक विश्वास गर्नुअघि के गर्नुपर्छ?',
        optionsEn: [
          'Verify them against an official primary source',
          'Share them instantly everywhere',
          'Ask the exact same AI to swear it is true',
          'Delete your notes',
        ],
        optionsNe: [
          'आधिकारिक मूल स्रोतबाट पुष्टि गर्नुपर्छ',
          'तुरुन्त सबैलाई सेयर गर्नुपर्छ',
          'त्यही एआईलाई कसम खुवाउनुपर्छ',
          'नोट मेटाउनुपर्छ',
        ],
        correctIndex: 0,
        explanationEn: 'Fluent AI responses can still contain confident errors—primary source verification prevents costly mistakes.',
        explanationNe: 'राम्रो भाषामा लेखिएको उत्तर पनि गलत हुन सक्छ; आधिकारिक स्रोत जाँच अनिवार्य छ।',
      },
      {
        id: 'q0-8-2',
        questionEn: 'When comparing two prompts, why change only one detail at a time?',
        questionNe: 'दुई प्रम्प्ट तुलना गर्दा एक पटकमा एउटा मात्र परिवर्तन किन गर्नुपर्छ?',
        optionsEn: [
          'So you clearly know which change improved or worsened the result',
          'Because computers break if you type two words',
          'To make internet bills higher',
          'To skip learning',
        ],
        optionsNe: [
          'कुन परिवर्तनले नतिजा राम्रो वा नराम्रो भयो स्पष्ट थाहा पाउन',
          'दुई शब्द लेख्दा कम्प्युटर बिग्रन्छ',
          'इन्टरनेट खर्च बढाउन',
          'सिकाइ छल्न',
        ],
        correctIndex: 0,
        explanationEn: 'Controlled testing isolates cause and effect, building reliable engineering intuition.',
        explanationNe: 'नियन्त्रित परीक्षणले सही कारण पत्ता लगाउन मद्दत गर्छ।',
      },
      {
        id: 'q0-8-3',
        questionEn: 'Which habit leads to the fastest lasting mastery of AI?',
        questionNe: 'एआईमा छिटो र दिगो दक्षता कुन बानीले दिन्छ?',
        optionsEn: [
          'Learn, practice hands-on, verify sources, and document notes',
          'Read titles once without practicing',
          'Memorize buzzwords only',
          'Never ask questions',
        ],
        optionsNe: [
          'बुझ्ने, हाते अभ्यास गर्ने, स्रोत जाँच्ने र नोट राख्ने',
          'अभ्यास नगरी शीर्षक मात्र पढ्ने',
          'कठिन शब्द मात्र कण्ठ गर्ने',
          'कहिल्यै प्रश्न नसोध्ने',
        ],
        correctIndex: 0,
        explanationEn: 'Active experimentation with reflection cements both conceptual clarity and practical skill.',
        explanationNe: 'सक्रिय अभ्यास र नोट लेखनले सैद्धान्तिक र व्यावहारिक दुवै दक्षता बलियो बनाउँछ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },

  // ===================== LEVEL 1 (4 CORE REMAINING) =====================
  {
    chapterId: '1.2',
    level: 1,
    titleEn: 'Types of AI',
    titleNe: 'एआईका प्रकारहरू (Narrow, AGI, ASI)',
    subtitleEn: 'Distinguishing real Narrow AI today from research concepts like AGI and Superintelligence.',
    subtitleNe: 'आज प्रयोगमा रहेको Narrow AI र अनुसन्धान अवधारणा (AGI/ASI) बीचको भिन्नता।',
    estimatedMinutes: 15,
    difficulty: 'beginner',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'Every AI product available today—including chatbots, image generators, GPS routing, and fraud detectors—is Narrow AI (Weak AI): brilliant at specific learned tasks, not broadly conscious. Artificial General Intelligence (AGI) and Superintelligence remain theoretical research goals, not finished tools.',
    simpleExplanationNe:
      'आज उपलब्ध सबै एआई उपकरण—च्याटबट, छवि निर्माण, नक्सा वा ठगी पहिचान—Narrow AI हुन्। यिनीहरू विशेष कार्यमा मात्र उत्कृष्ट हुन्छन्। मानव बराबर सबै काम गर्न सक्ने AGI र मानवभन्दा अगाडिको Superintelligence हालसम्म अनुसन्धानको विषय मात्र हुन्।',
    analogyEn:
      'A calculator beats every human at multiplication yet cannot write a poem or ride a bicycle. Today’s AI assistants are super-powered specialist tools—not sci-fi robots living among us.',
    analogyNe:
      'क्याल्कुलेटरले गुणा गर्न सबै मानिसलाई जित्छ तर कविता लेख्न वा साइकल चलाउन सक्दैन। आजका एआईहरू शक्तिशाली विशेषज्ञ उपकरण मात्र हुन्, चलचित्रका जस्ता सचेत रोबोट होइनन्।',
    technicalDeepDiveEn:
      'Taxonomies distinguish capability scope (Narrow vs General vs Superintelligence) and operational style (reactive, limited memory, theory of mind—research, self-aware—hypothetical). Realistic engineering plans always design around Narrow AI strengths and guardrails.',
    technicalDeepDiveNe:
      'एआईलाई क्षमता (Narrow, AGI, ASI) र कार्यपद्धति (reactive, limited memory) का आधारमा वर्गीकरण गरिन्छ। व्यावसायिक योजना बनाउँदा सधैँ वर्तमान Narrow AI को वास्तविक क्षमता र सीमा अनुसार डिजाइन गर्नुपर्छ।',
    workedExampleEn:
      'Evaluating a vendor pitch: if someone claims to sell "fully autonomous AGI that replaces your entire company overnight," flag it as marketing hype—ask for measured benchmarks on one narrow task.',
    workedExampleNe:
      'बजारमा कसैले "तपाईंको पूरा अफिस एक्लै चलाउने AGI" बेच्ने दाबी गरेमा सतर्क हुनुहोस्; विशिष्ट कार्यको परीक्षण नतिजा माग्नुहोस्।',
    checklistEn: [
      'Classify 3 AI tools you know as Narrow AI and note each tool’s main limitation.',
      'Explain the difference between Narrow AI and AGI in plain language.',
      'Practice evaluating AI capabilities critically on studio.nepalai.tech.',
    ],
    checklistNe: [
      '३ एआई उपकरणको नाम र ती प्रत्येकको एउटा सीमा लेख्नुहोस्।',
      'Narrow AI र AGI बीचको फरक सरल नेपालीमा लेख्नुहोस्।',
      'studio.nepalai.tech मा मोडल क्षमताको परीक्षण गर्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q1-2-1',
        questionEn: 'Which category covers all deployed AI products available today?',
        questionNe: 'आज उपलब्ध सबै व्यावहारिक एआई उपकरण कुन वर्गमा पर्छन्?',
        optionsEn: ['Narrow AI', 'Artificial Superintelligence', 'Conscious Human AI', 'Time-Travel AI'],
        optionsNe: ['Narrow AI', 'Superintelligence', 'सचेत मानव एआई', 'टाइम-ट्राभल एआई'],
        correctIndex: 0,
        explanationEn: 'All real-world AI models today operate within specific trained capabilities (Narrow AI).',
        explanationNe: 'आजका सबै एआई उपकरण निश्चित कार्यमा सीमित Narrow AI हुन्।',
      },
      {
        id: 'q1-2-2',
        questionEn: 'What best describes AGI (Artificial General Intelligence)?',
        questionNe: 'AGI को सही परिचय कुन हो?',
        optionsEn: [
          'A research concept for AI matching broad human cognitive adaptability',
          'A smartphone camera filter',
          'An Excel formula',
          'A type of Wi-Fi modem',
        ],
        optionsNe: [
          'मानिस सरह विविध बौद्धिक काम गर्न सक्ने अनुसन्धान अवधारणा',
          'मोबाइल क्यामेरा फिल्टर',
          'एक्सेल फर्मुला',
          'वाइफाइ मोडेम',
        ],
        correctIndex: 0,
        explanationEn: 'AGI describes general-purpose adaptability across tasks and remains an active research target.',
        explanationNe: 'AGI अझै अनुसन्धानकै चरणमा रहेको व्यापक बौद्धिक क्षमताको लक्ष्य हो।',
      },
      {
        id: 'q1-2-3',
        questionEn: 'Why should businesses avoid buying hype labeled "100% AGI"?',
        questionNe: 'व्यवसायले "१००% AGI" जस्ता अतिरञ्जित दाबीबाट किन जोगिनुपर्छ?',
        optionsEn: [
          'Because real value comes from measurable performance on specific tasks',
          'Because software never runs on computers',
          'Because Narrow AI is illegal',
          'Because AI cannot read text',
        ],
        optionsNe: [
          'वास्तविक मूल्य विशिष्ट कार्यमा नाप्न सकिने नतिजाबाट आउँछ',
          'सफ्टवेयर कम्प्युटरमा चल्दैन',
          'Narrow AI गैरकानुनी हो',
          'एआईले पाठ पढ्न सक्दैन',
        ],
        correctIndex: 0,
        explanationEn: 'Evaluate systems using concrete task accuracy, safety checks, and ROI instead of sci-fi labels.',
        explanationNe: 'ठूला नाराभन्दा कामको गुणस्तर, सुरक्षा र प्रतिफल जाँचेर निर्णय लिनुपर्छ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '1.4',
    level: 1,
    titleEn: 'Traditional AI',
    titleNe: 'परम्परागत एआई र नियम-आधारित प्रणाली',
    subtitleEn: 'Rule-based systems, expert trees, search, and planning—still essential today.',
    subtitleNe: 'नियम-आधारित प्रणाली, निर्णय रूख (Decision Tree) र खोज एल्गोरिदमको महत्त्व।',
    estimatedMinutes: 15,
    difficulty: 'beginner',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'Before modern LLMs, AI meant carefully written rules, decision trees, and search algorithms. Traditional AI is still hugely valuable whenever decisions must be 100% transparent, auditable, fast, and legally exact—like tax slabs, banking eligibility, or shortest-route navigation.',
    simpleExplanationNe:
      'आधुनिक LLM आउनुअघि एआई भनेको स्पष्ट नियम, निर्णय रूख र खोज एल्गोरिदम थियो। कर गणना, बैंकिङ नियम वा नक्साको छोटो बाटो जस्ता १००% पारदर्शी र कानुनी रूपमा ठीक हुनुपर्ने काममा परम्परागत एआई आज पनि अनिवार्य छ।',
    analogyEn:
      'Think of a government counter checklist: if citizenship + form + stamp are present → approve; else → return with exact missing item. Nobody wants a creative chatbot guessing their passport eligibility.',
    analogyNe:
      'सरकारी कार्यालयको चेकलिस्ट सम्झिनुहोस्: नागरिकता + फारम + टिकट छ भने स्वीकृत, नत्र कुन कागजात पुग्यो/पुगेन भनी स्पष्ट फिर्ता। पासपोर्ट नियममा अनुमान होइन स्पष्ट नियम चाहिन्छ।',
    technicalDeepDiveEn:
      'Symbolic AI includes IF-THEN expert rules, heuristic search (A* pathfinding), constraint satisfaction (timetabling), and deterministic decision trees. Modern production systems often pair LLMs (for understanding text) with rule engines (for safe final decisions).',
    technicalDeepDiveNe:
      'परम्परागत एआईमा IF-THEN नियम, खोज एल्गोरिदम (A*), समयतालिका अनुकूलन र निर्णय रूख पर्दछन्। आधुनिक प्रणालीमा भाषा बुझ्न LLM र अन्तिम सुरक्षित निर्णय लिन नियम इन्जिन सँगै प्रयोग गरिन्छ।',
    workedExampleEn:
      'Hybrid Nepal loan desk: AI extracts salary & ID text from PDF scans → deterministic rule engine applies exact NRB debt-to-income cap → human officer approves.',
    workedExampleNe:
      'नेपाली बैंक कर्जा प्रणाली: एआईले PDF बाट तलब र विवरण पढ्छ → निश्चित नियम इन्जिनले राष्ट्र बैंकको सीमा जाँच्छ → अधिकृतले स्वीकृत गर्छन्।',
    checklistEn: [
      'Sketch a 3-branch decision tree for approving a student discount.',
      'List 1 place where rules beat LLMs for safety and accuracy.',
      'Combine rules + AI prompt thinking on studio.nepalai.tech.',
    ],
    checklistNe: [
      'विद्यार्थी छुट स्वीकृत गर्ने ३-चरणको निर्णय रूख कोर्नुहोस्।',
      'सुरक्षा र शुद्धताका लागि LLM भन्दा नियम राम्रो हुने १ उदाहरण लेख्नुहोस्।',
      'studio.nepalai.tech मा नियमसहितको प्रम्प्ट अभ्यास गर्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q1-4-1',
        questionEn: 'What is the biggest strength of rule-based traditional AI?',
        questionNe: 'नियम-आधारित परम्परागत एआईको सबैभन्दा ठूलो सबल पक्ष के हो?',
        optionsEn: [
          'Transparent, predictable, and exact auditable logic',
          'Writing fictional stories',
          'Generating oil paintings',
          'Never needing clear rules',
        ],
        optionsNe: [
          'पारदर्शी, अनुमानयोग्य र जाँच्न मिल्ने स्पष्ट तर्क',
          'काल्पनिक कथा लेख्नु',
          'तेलचित्र बनाउनु',
          'नियम नै नचाहिनु',
        ],
        correctIndex: 0,
        explanationEn: 'Every output traces directly to an explicit rule, which is essential in finance, tax, and compliance.',
        explanationNe: 'हरेक नतिजा कुन नियमबाट आयो भनी स्पष्ट देखाउन सकिने हुँदा कर र बैंकिङमा उपयोगी हुन्छ।',
      },
      {
        id: 'q1-4-2',
        questionEn: 'Why do real products often combine LLMs with deterministic rules?',
        questionNe: 'वास्तविक प्रणालीहरूमा LLM सँग निश्चित नियम किन जोडिन्छ?',
        optionsEn: [
          'LLMs handle flexible language while rules enforce strict safety and math',
          'Because two bugs cancel out',
          'To make pages slower',
          'To hide errors from users',
        ],
        optionsNe: [
          'LLM ले भाषा बुझ्छ भने नियमले कडा सुरक्षा र सही हिसाब सुनिश्चित गर्छ',
          'दुई गल्तीले सही हुन्छ भनेर',
          'पेज ढिलो बनाउन',
          'गल्ती लुकाउन',
        ],
        correctIndex: 0,
        explanationEn: 'Hybrid architectures deliver natural UX without sacrificing compliance or arithmetic accuracy.',
        explanationNe: 'हाइब्रिड प्रणालीले सहज भाषा र कडा शुद्धता दुवै प्रदान गर्छ।',
      },
      {
        id: 'q1-4-3',
        questionEn: 'Which algorithm finds the shortest route on a road map?',
        questionNe: 'सडक नक्सामा छोटो बाटो पत्ता लगाउने एल्गोरिदम कुन वर्गमा पर्छ?',
        optionsEn: ['Heuristic search (e.g., A*)', 'Random guessing', 'Image blurring', 'Audio compression'],
        optionsNe: ['खोज एल्गोरिदम (जस्तै A*)', 'अनियमित अनुमान', 'चित्र धमिलो बनाउने', 'अडियो कम्प्रेसन'],
        correctIndex: 0,
        explanationEn: 'Search algorithms systematically explore map nodes to guarantee efficient paths.',
        explanationNe: 'खोज एल्गोरिदमले नक्साका बाटाहरू क्रमशः जाँचेर सबैभन्दा छोटो मार्ग निकाल्छ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '1.6',
    level: 1,
    titleEn: 'AI vs Human Intelligence',
    titleNe: 'एआई बनाम मानव बुद्धिमत्ता',
    subtitleEn: 'Comparing speed, memory, creativity, ethics, and judgment honestly.',
    subtitleNe: 'गति, स्मरण, सिर्जनशीलता, नैतिकता र विवेकमा एआई र मानिसबीचको तुलना।',
    estimatedMinutes: 15,
    difficulty: 'beginner',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'AI excels at speed, pattern scanning across millions of documents, and tireless repetition. Humans excel at real-world common sense, empathy, moral responsibility, cultural nuance, and owning consequences. The strongest teams pair AI speed with human judgment.',
    simpleExplanationNe:
      'एआई गति, लाखौँ कागजात छिटो पढ्ने क्षमता र कहिल्यै नथाक्ने काममा अब्बल छ। मानिस व्यावहारिक सुझबुझ, संवेदना, नैतिक जिम्मेवारी, सांस्कृतिक मर्म र निर्णयको जवाफदेही लिनमा अद्वितीय छ। उत्कृष्ट काम एआई र मानव सहकार्यबाट हुन्छ।',
    analogyEn:
      'Think of AI like a sharp calculator or microscope: it multiplies your ability, yet the doctor—not the microscope—understands the patient’s fear and takes responsibility for the treatment.',
    analogyNe:
      'एआईलाई माइक्रोस्कोप जस्तै सम्झिनुहोस्: यसले हेर्ने क्षमता बढाउँछ, तर बिरामीको पीडा बुझ्ने र उपचारको जिम्मेवारी लिने काम सधैँ डाक्टरकै हुन्छ।',
    technicalDeepDiveEn:
      'LLMs lack embodied physical experience, true causal understanding, and intrinsic moral values. High-stakes workflows require human-in-the-loop (HITL) approval gates where accountability clearly remains with qualified professionals.',
    technicalDeepDiveNe:
      'LLM सँग भौतिक संसारको अनुभव, वास्तविक कारण-असर बोध र आन्तरिक नैतिक मूल्य हुँदैन। त्यसैले संवेदनशील काममा मानव स्वीकृति (Human-in-the-loop) अनिवार्य मानिन्छ।',
    workedExampleEn:
      'Drafting a condolence or school discipline letter: AI can polish spelling and structure in seconds, while a human reviews tone, cultural respect, and personal empathy before sending.',
    workedExampleNe:
      'शोक सन्देश वा विद्यालयको पत्र: एआईले भाषा र ढाँचा मिलाइदिन सक्छ, तर भाव, मर्यादा र सांस्कृतिक सम्मान सधैँ मानिसले हेरेर मात्र पठाउनुपर्छ।',
    checklistEn: [
      'List 2 tasks you should happily delegate to AI.',
      'List 2 decisions that must always stay under human responsibility.',
      'Review a human-in-the-loop example in studio.nepalai.tech.',
    ],
    checklistNe: [
      'एआईलाई जिम्मा दिन मिल्ने २ काम लेख्नुहोस्।',
      'सधैँ मानव जिम्मेवारीमै राख्नुपर्ने २ निर्णय लेख्नुहोस्।',
      'studio.nepalai.tech मा मस्यौदा र मानव समीक्षाको अभ्यास गर्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q1-6-1',
        questionEn: 'Who holds ethical and legal responsibility when an AI-drafted medical or legal document causes harm?',
        questionNe: 'एआईले बनाएको स्वास्थ्य वा कानुनी कागजातले क्षति पुर्‍याए जिम्मेवारी कसको हुन्छ?',
        optionsEn: [
          'The human / organization approving and publishing it',
          'The laptop screen',
          'Nobody at all',
          'The keyboard manufacturer',
        ],
        optionsNe: [
          'त्यो स्वीकृत र जारी गर्ने मानिस वा संस्थाको',
          'ल्यापटप स्क्रिनको',
          'कसैको पनि हुँदैन',
          'किबोर्ड बनाउने कम्पनीको',
        ],
        correctIndex: 0,
        explanationEn: 'AI is a tool and cannot be held legally accountable—humans remain responsible for outputs they adopt.',
        explanationNe: 'एआई उपकरण मात्र हो; प्रयोग गर्ने र स्वीकृत गर्ने व्यक्ति वा संस्था नै कानुनी रूपमा जवाफदेही हुन्छ।',
      },
      {
        id: 'q1-6-2',
        questionEn: 'Where does AI clearly outperform humans?',
        questionNe: 'कुन कार्यमा एआई स्पष्ट रूपमा मानिसभन्दा छिटो हुन्छ?',
        optionsEn: [
          'Scanning and summarizing thousands of text records in seconds',
          'Genuine empathy during grief',
          'Moral accountability in court',
          'Understanding unspoken family traditions automatically',
        ],
        optionsNe: [
          'हजारौँ कागजात केही सेकेन्डमै पढेर सारांश बनाउनु',
          'दुःखमा वास्तविक मानवीय सहानुभूति देखाउनु',
          'अदालतमा नैतिक जिम्मेवारी लिनु',
          'अव्यक्त पारिवारिक परम्परा स्वतः बुझ्नु',
        ],
        correctIndex: 0,
        explanationEn: 'Scale, speed, and consistent processing make AI unbeatable for bulk drafting and extraction.',
        explanationNe: 'ठूलो परिमाणको पाठ प्रशोधन र गतिमा एआई अत्यन्त प्रभावकारी हुन्छ।',
      },
      {
        id: 'q1-6-3',
        questionEn: 'What does "human-in-the-loop" mean?',
        questionNe: '"Human-in-the-loop" भन्नाले के बुझिन्छ?',
        optionsEn: [
          'A qualified person reviews and approves AI outputs before action',
          'Removing all computers',
          'Running AI with zero oversight',
          'Letting AI auto-delete backups',
        ],
        optionsNe: [
          'अन्तिम निर्णयअघि दक्ष व्यक्तिले एआईको उत्तर समीक्षा र स्वीकृत गर्नु',
          'सबै कम्प्युटर हटाउनु',
          'निगरानी बिना एआई चलाउनु',
          'ब्याकअप मेटाउन दिनु',
        ],
        correctIndex: 0,
        explanationEn: 'Human-in-the-loop keeps safety, ethics, and domain judgment firmly in control.',
        explanationNe: 'यसले सुरक्षा, नैतिकता र सही निर्णय मानव नियन्त्रणमै सुरक्षित राख्छ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '1.7',
    level: 1,
    titleEn: 'AI Applications Across Industries',
    titleNe: 'विभिन्न क्षेत्रमा एआईका उपयोगहरू',
    subtitleEn: 'Practical AI impact in Nepal’s healthcare, agriculture, education, hospitality, and retail.',
    subtitleNe: 'नेपालको स्वास्थ्य, कृषि, शिक्षा, पर्यटन र खुद्रा व्यापारमा एआईका वास्तविक प्रयोग।',
    estimatedMinutes: 15,
    difficulty: 'beginner',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'Real AI value starts with everyday problems: translating lab reports into plain Nepali, alerting farmers to crop diseases from leaf photos, helping students practice bilingual quizzes, answering tourist booking questions 24/7, and tracking shop inventory automatically.',
    simpleExplanationNe:
      'एआईको वास्तविक उपयोग दैनिक समस्यामा हुन्छ: मेडिकल रिपोर्ट सरल नेपालीमा बुझाउने, पातको फोटो हेरेर बालीको रोग चिन्ने, विद्यार्थीलाई द्विभाषिक अभ्यास गराउने, पर्यटकलाई २४ घण्टा उत्तर दिने र पसलको स्टक व्यवस्थापन गर्ने।',
    analogyEn:
      'Electricity didn’t just replace candles—it powered rice cookers, hospitals, and internet towers. Similarly, AI isn’t one app; it plugs quietly into every sector to remove slow bottlenecks.',
    analogyNe:
      'बिजुलीले बत्ती मात्र होइन अस्पताल, मिल र टावर सबै चलाएझैँ, एआई कुनै एक एप होइन—यसले हरेक क्षेत्रको काम छिटो र सहज बनाउँछ।',
    technicalDeepDiveEn:
      'Successful vertical adoption maps a measurable KPI (e.g., wait time, accuracy, revenue), uses clean localized datasets (Devanagari, Nepali crop species, NRB regulations), and starts with low-risk internal pilot tests before customer-facing rollout.',
    technicalDeepDiveNe:
      'सफल प्रयोगका लागि मापन गर्न मिल्ने लक्ष्य (जस्तै समय बचत वा शुद्धता), स्थानीय नेपाली डेटा (देवनागरी, नेपाली बाली, नियम) र सानो पाइलट परीक्षणबाट सुरु गर्नुपर्छ।',
    workedExampleEn:
      'Thamel guesthouse pilot: bilingual Nepali/English FAQ bot drafts replies to WhatsApp room inquiries → cuts response delay from 3 hours to 1 minute while staff confirm final prices.',
    workedExampleNe:
      'ठमेलको गेस्टहाउस उदाहरण: द्विभाषिक FAQ सहायकले व्हाट्सएप प्रश्नको मस्यौदा १ मिनेटमै तयार गर्छ र कर्मचारीले अन्तिम मूल्य पुष्टि गरी पठाउँछन्।',
    checklistEn: [
      'Choose one sector (agriculture, education, health, retail, or tourism).',
      'Write down 1 slow task in that sector that AI could assist today.',
      'Draft a quick problem-to-solution idea in studio.nepalai.tech.',
    ],
    checklistNe: [
      'एउटा क्षेत्र (कृषि, शिक्षा, स्वास्थ्य, व्यापार वा पर्यटन) छान्नुहोस्।',
      'त्यसमा एआईले छिटो बनाउन सक्ने १ ढिलो काम लेख्नुहोस्।',
      'studio.nepalai.tech मा समाधानको सानो रूपरेखा बनाउनुहोस्।',
    ],
    quiz: [
      {
        id: 'q1-7-1',
        questionEn: 'How can AI help farmers in rural Nepal realistically?',
        questionNe: 'ग्रामीण नेपालका किसानलाई एआईले कसरी व्यावहारिक मद्दत गर्न सक्छ?',
        optionsEn: [
          'Identifying plant leaf diseases via phone camera with treatment guidance',
          'Growing crops without soil or water',
          'Replacing sunlight',
          'Printing real fertilizer',
        ],
        optionsNe: [
          'मोबाइल फोटोबाट बालीको रोग पहिचान गरी उपचार सुझाव दिएर',
          'माटो र पानी बिना बाली फलाएर',
          'घामको सट्टा काम गरेर',
          'कागजबाट मल छापेर',
        ],
        correctIndex: 0,
        explanationEn: 'Computer vision on affordable smartphones helps diagnose pests early when agronomists are far away.',
        explanationNe: 'कृषि विज्ञ नजिक नभएको ठाउँमा मोबाइल क्यामेराले रोग छिटो चिन्न मद्दत गर्छ।',
      },
      {
        id: 'q1-7-2',
        questionEn: 'What is the safest way for a hospital or school to launch an AI feature?',
        questionNe: 'अस्पताल वा विद्यालयमा एआई सुरु गर्ने सबैभन्दा सुरक्षित तरिका कुन हो?',
        optionsEn: [
          'Start with a small low-risk pilot reviewed by human experts',
          'Replace all doctors or teachers overnight',
          'Deploy with zero testing',
          'Upload private patient records publicly',
        ],
        optionsNe: [
          'मानव विज्ञको निगरानीमा सानो, कम जोखिमयुक्त पाइलटबाट सुरु गर्ने',
          'सबै डाक्टर वा शिक्षक रातारात हटाउने',
          'परीक्षण बिना सीधै लागू गर्ने',
          'गोप्य विवरण सार्वजनिक गर्ने',
        ],
        correctIndex: 0,
        explanationEn: 'Scoped pilots validate real accuracy and privacy controls safely before scaling.',
        explanationNe: 'सानो पाइलट परीक्षणले शुद्धता र गोपनीयता सुरक्षित राख्न सघाउँछ।',
      },
      {
        id: 'q1-7-3',
        questionEn: 'Why is localized Nepali data important for AI products in Nepal?',
        questionNe: 'नेपालका एआई उत्पादनमा स्थानीय नेपाली डेटा किन महत्त्वपूर्ण छ?',
        optionsEn: [
          'Models understand Nepali script, local laws, and real context accurately',
          'Foreign data always knows Nepal VAT slabs',
          'Localized data removes need for backups',
          'It makes phones waterproof',
        ],
        optionsNe: [
          'मोडलले देवनागरी, स्थानीय कानुन र वास्तविक सन्दर्भ सही बुझ्न',
          'विदेशी डेटाले नेपालको कर नियम स्वतः जान्दछ',
          'ब्याकअप नचाहिन',
          'मोबाइल वाटरप्रुफ बनाउन',
        ],
        correctIndex: 0,
        explanationEn: 'Local language and policy grounding drastically lowers cultural and factual errors.',
        explanationNe: 'स्थानीय भाषा र नियमले सांस्कृतिक तथा तथ्यगत गल्ती धेरै घटाउँछ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },

  // ===================== LEVEL 2 (4 CORE REMAINING) =====================
  {
    chapterId: '2.3',
    level: 2,
    titleEn: 'Statistics for AI',
    titleNe: 'एआईका लागि तथ्याङ्कशास्त्र',
    subtitleEn: 'Mean, median, variance, standard deviation, and why outliers matter.',
    subtitleNe: 'औसत (Mean), मध्यिका (Median), Variance र असामान्य मान (Outliers) को बुझाइ।',
    estimatedMinutes: 18,
    difficulty: 'intermediate',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'Statistics helps us summarize thousands of numbers into a clear story. Mean is the ordinary average, median is the middle value, and standard deviation tells you how widely numbers spread out—crucial for spotting unusual spikes or noisy data before training AI.',
    simpleExplanationNe:
      'तथ्याङ्कशास्त्रले हजारौँ अंकलाई सरल निष्कर्षमा बदल्छ। औसत (Mean), मध्य मान (Median), र Standard Deviation ले डेटा कति छरिएको छ भन्ने देखाउँछ—जुन एआई तालिमअघि गल्ती र असामान्य मान (Outliers) पत्ता लगाउन जरुरी हुन्छ।',
    analogyEn:
      'Imagine 9 friends earn Rs 30,000/month and 1 billionaire walks into the tea shop. The mean jumps unfairly high, making everyone look rich—while the median (Rs 30,000) tells the honest typical story.',
    analogyNe:
      'चिया पसलमा ९ जनाको तलब रु ३०,००० र १ जनाको रु १ करोड भयो भने औसत (Mean) असामान्य रूपमा उच्च देखिन्छ। तर मध्यिका (Median) रु ३०,००० ले वास्तविक स्थिति देखाउँछ।',
    technicalDeepDiveEn:
      'Descriptive stats guide preprocessing: mean imputation works well on symmetric distributions, whereas skewed features benefit from median imputation or log transforms. High variance alerts engineers to outliers, sensor bugs, or heterogeneous cohorts.',
    technicalDeepDiveNe:
      'डेटा सफाइमा तथ्याङ्कले मार्गदर्शन गर्छ: सन्तुलित डेटामा Mean र छरिएको/असामान्य मान भएको डेटामा Median उपयुक्त हुन्छ। उच्च Variance ले डेटामा त्रुटि वा ठूलो विविधता रहेको संकेत गर्छ।',
    workedExampleEn:
      'Daily momo sales: [40, 42, 41, 39, 43, 250]. Mean ≈ 75.8 (skewed by festival catering!), Median = 41.5 (true normal day).',
    workedExampleNe:
      'दैनिक म:म बिक्री: [40, 42, 41, 39, 43, 250]। Mean = 75.8 (चाडपर्वको एकदिनले बढेको), Median = 41.5 (सामान्य दिनको सही बिक्री)।',
    checklistEn: [
      'Compute mean and median for 5 daily expenses of your week.',
      'Spot whether one unusually large expense distorted the mean.',
      'Test a Python stats snippet in studio.nepalai.tech.',
    ],
    checklistNe: [
      'आफ्नो हप्ताका ५ दैनिक खर्चको Mean र Median निकाल्नुहोस्।',
      'कुनै एक ठूलो खर्चले Mean लाई कति असर गर्यो जाँच गर्नुहोस्।',
      'studio.nepalai.tech मा Python बाट तथ्याङ्क अभ्यास गर्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q2-3-1',
        questionEn: 'Which summary measure is least distorted by one extreme outlier?',
        questionNe: 'एउटा असामान्य ठूलो मान (Outlier) ले कुन सूचकलाई सबैभन्दा कम असर गर्छ?',
        optionsEn: ['Median', 'Mean', 'Maximum', 'Sum'],
        optionsNe: ['मध्यिका (Median)', 'औसत (Mean)', 'अधिकतम मान', 'योगफल'],
        correctIndex: 0,
        explanationEn: 'Median depends only on the middle position, ignoring how extreme the top or bottom value is.',
        explanationNe: 'Median केवल बीचको स्थानमा निर्भर हुने हुँदा अत्यधिक ठूलो/सानो मानले बिगार्दैन।',
      },
      {
        id: 'q2-3-2',
        questionEn: 'What does a high standard deviation tell you?',
        questionNe: 'उच्च Standard Deviation ले के संकेत गर्छ?',
        optionsEn: [
          'Values are spread widely far from the average',
          'All values are identical',
          'There are zero rows in the file',
          'The chart color is blue',
        ],
        optionsNe: [
          'मानहरू औसतबाट धेरै टाढासम्म छरिएका छन्',
          'सबै मान बराबर छन्',
          'फाइल खाली छ',
          'चार्ट निलो छ',
        ],
        correctIndex: 0,
        explanationEn: 'Low standard deviation means tight consistency; high means wide variability.',
        explanationNe: 'कम भए मानहरू एकअर्काको नजिक हुन्छन्; धेरै भए व्यापक उतारचढाव हुन्छ।',
      },
      {
        id: 'q2-3-3',
        questionEn: 'Why inspect outliers before training an ML model?',
        questionNe: 'ML मोडल तालिमअघि Outliers किन जाँच्नुपर्छ?',
        optionsEn: [
          'They may be data-entry errors or special events that skew predictions',
          'Models require all numbers to be zero',
          'Outliers make computers reboot',
          'Statistics forbids checking data',
        ],
        optionsNe: [
          'ती डेटा गल्ती वा विशेष घटना हुन सक्छन् जसले अनुमान बिगार्न सक्छन्',
          'मोडललाई सबै मान शून्य चाहिन्छ',
          'कम्प्युटर रिस्टार्ट हुन्छ',
          'तथ्याङ्कले जाँच्न रोक्छ',
        ],
        correctIndex: 0,
        explanationEn: 'Understanding whether an outlier is a typo or real rare event prevents corrupted models.',
        explanationNe: 'टाइपिङ गल्ती हो कि वास्तविक घटना भनी छुट्ट्याए मात्र मोडल सही बन्छ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '2.5',
    level: 2,
    titleEn: 'Linear Algebra for AI',
    titleNe: 'एआईका लागि रेखीय बीजगणित (Vectors & Matrices)',
    subtitleEn: 'Scalars, vectors, matrices, and why GPUs love matrix multiplication.',
    subtitleNe: 'स्केलर, भेक्टर, म्याट्रिक्स र GPU मा म्याट्रिक्स गुणनको भूमिका।',
    estimatedMinutes: 18,
    difficulty: 'intermediate',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'AI cannot read words or images directly—it turns everything into grids of numbers. A single number is a scalar (e.g., 25°C), an ordered list of numbers is a vector (e.g., [price, rating, distance]), and a whole table of vectors is a matrix.',
    simpleExplanationNe:
      'एआईले अक्षर वा फोटो सीधै बुझ्दैन—यसले सबैलाई संख्याको तालिकामा बदल्छ। एउटै संख्या स्केलर (25°C), संख्याको सूची भेक्टर ([मूल्य, रेटिङ, दूरी]), र धेरै भेक्टरको तालिका म्याट्रिक्स हो।',
    analogyEn:
      'A grocery bill line item price is a scalar. One shopper’s basket [rice, oil, dal] is a vector. An entire week’s sales register with 50 shoppers as rows and products as columns is a matrix.',
    analogyNe:
      'चामलको मूल्य एक स्केलर हो। एक ग्राहकको झोला [चामल, तेल, दाल] एक भेक्टर हो। ५० जना ग्राहकको पूरै बिक्री खाता म्याट्रिक्स हो।',
    technicalDeepDiveEn:
      'Neural networks compute weighted sums via matrix multiplication (Y = WX + b). Dot products measure alignment between vectors—the core mathematical engine behind semantic similarity search, embeddings, and Transformer self-attention.',
    technicalDeepDiveNe:
      'न्यूरल नेटवर्कले म्याट्रिक्स गुणन (Y = WX + b) बाट गणना गर्छ। दुई भेक्टरबीचको समानता नाप्ने डट प्रोडक्ट (dot product) नै Embeddings र Attention को मूल आधार हो।',
    workedExampleEn:
      'Dot product check: user preference [action=1, comedy=0] vs Movie A [0.9, 0.1] → score 0.90; Movie B [0.1, 0.9] → score 0.10. Higher dot product means better match!',
    workedExampleNe:
      'समानता उदाहरण: प्रयोगकर्ताको रुचि [एक्सन=1, कमेडी=0] र फिल्म A [0.9, 0.1] → स्कोर 0.90; फिल्म B [0.1, 0.9] → स्कोर 0.10।',
    checklistEn: [
      'Write one real-world item (a phone or laptop) as a 3-number vector.',
      'Check how rows × columns define matrix dimensions.',
      'Explore embeddings math interactively in Chapter 4.12 or studio.nepalai.tech.',
    ],
    checklistNe: [
      'एउटा मोबाइल वा ल्यापटपलाई ३-संख्याको भेक्टरमा लेख्नुहोस्।',
      'पङ्क्ति × स्तम्भ (rows × columns) ले म्याट्रिक्स आकार कसरी बताउँछ बुझ्नुहोस्।',
      'studio.nepalai.tech मा NumPy भेक्टर प्रयोग गर्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q2-5-1',
        questionEn: 'What is a vector in AI and data science?',
        questionNe: 'एआई र डेटा साइन्समा भेक्टर (Vector) के हो?',
        optionsEn: [
          'An ordered list of numbers representing features or meaning',
          'Only a geometric drawing',
          'A computer monitor cable',
          'An audio speaker',
        ],
        optionsNe: [
          'विशेषता वा अर्थ जनाउने संख्याहरूको क्रमित सूची',
          'केवल चित्र मात्र',
          'मोनिटर केबल',
          'स्पिकर',
        ],
        correctIndex: 0,
        explanationEn: 'Every embedding, feature row, and image channel starts as ordered numerical vectors.',
        explanationNe: 'Embedding, फिचर र डेटा पङ्क्तिहरू सबै भेक्टरका रूपमा राखिन्छन्।',
      },
      {
        id: 'q2-5-2',
        questionEn: 'What shape is a table with 100 students and 5 exam scores each?',
        questionNe: '१०० विद्यार्थी र ५ विषयको अंक भएको तालिकाको म्याट्रिक्स आकार कति हुन्छ?',
        optionsEn: ['100 × 5', '5 × 5', '100 × 100', '105 × 1'],
        optionsNe: ['100 × 5', '5 × 5', '100 × 100', '105 × 1'],
        correctIndex: 0,
        explanationEn: 'Matrix dimensions are written as rows × columns (100 rows by 5 columns).',
        explanationNe: 'म्याट्रिक्स आकार जहिल्यै पङ्क्ति × स्तम्भ (100 × 5) लेखिन्छ।',
      },
      {
        id: 'q2-5-3',
        questionEn: 'Why is matrix multiplication central to LLMs?',
        questionNe: 'LLM मा म्याट्रिक्स गुणन किन केन्द्रमा हुन्छ?',
        optionsEn: [
          'It processes huge batches of weights and tokens simultaneously on GPUs',
          'It deletes old emails',
          'It formats HTML buttons',
          'It compresses Wi-Fi signals',
        ],
        optionsNe: [
          'GPU मा एकैपटक धेरै वेट र टोकनहरूको गणना छिटो गर्न',
          'पुरानो इमेल मेटाउन',
          'HTML बटन सजाउन',
          'वाइफाइ सिग्नल घटाउन',
        ],
        correctIndex: 0,
        explanationEn: 'Neural layer transforms and attention weights are fundamentally fast matrix multiplications.',
        explanationNe: 'न्यूरल लेयर र अटेन्सन दुवै मुख्य रूपमा छिटो म्याट्रिक्स गुणनबाट चल्छन्।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '2.10',
    level: 2,
    titleEn: 'Python Control Structures',
    titleNe: 'पाइथन नियन्त्रण संरचना (if/else र Loops)',
    subtitleEn: 'Direct program flow with conditions, for/while loops, and clean branching.',
    subtitleNe: 'सर्तहरू (if/elif/else) र for/while लुपद्वारा कोडको प्रवाह नियन्त्रण।',
    estimatedMinutes: 18,
    difficulty: 'intermediate',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'Control structures decide which lines of Python code run and how many times. Use if/elif/else to make choices, for loops to walk through every item in a dataset, and while loops to keep going until a stop condition is met.',
    simpleExplanationNe:
      'नियन्त्रण संरचनाले पाइथन कोडको कुन लाइन कहिले र कति पटक चल्ने तय गर्छ। निर्णयका लागि if/elif/else, सूचीका हरेक डेटा जाँच्न for लुप र सर्त पूरा नहुञ्जेल दोहोर्याउन while लुप प्रयोग गरिन्छ।',
    analogyEn:
      'A teacher checking 40 exam papers uses a for loop ("for each paper"), an if/elif/else rule ("90+ Distinction, 70+ Pass, else Retry"), and stops cleanly once the stack is empty.',
    analogyNe:
      '४० वटा कापी जाँच्ने शिक्षकले हरेक कापीमा (for लुप) अंक अनुसार श्रेणी छुट्याउँछन् (if/elif/else) र कापी सकिएपछि रोक्छन्।',
    technicalDeepDiveEn:
      'Python relies on indentation (4 spaces) rather than curly braces to define code blocks. Combine break (exit early), continue (skip noisy rows), and guard clauses to keep nested logic flat, readable, and bug-resistant.',
    technicalDeepDiveNe:
      'पाइथनले ब्लक छुट्याउन इन्डेन्टेसन (४ स्पेस) प्रयोग गर्छ। अनावश्यक गहिरो कोड घटाउन break, continue र स्पष्ट सर्त क्रम प्रयोग गर्नु राम्रो अभ्यास हो।',
    workedExampleEn:
      'scores = [92, 65, 78]\nfor s in scores:\n    if s >= 90: print("Distinction")\n    elif s >= 70: print("Pass")\n    else: print("Review")',
    workedExampleNe:
      'scores = [92, 65, 78]\nfor s in scores:\n    if s >= 90: print("विशिष्ट")\n    elif s >= 70: print("उत्तीर्ण")\n    else: print("पुनः अभ्यास")',
    checklistEn: [
      'Trace the worked example above by hand and predict all 3 printed lines.',
      'Spot why checking ">= 90" before ">= 70" matters in elif chains.',
      'Run a custom Python loop test in studio.nepalai.tech.',
    ],
    checklistNe: [
      'माथिको उदाहरणको ३ लाइनको आउटपुट पहिले अनुमान गरेर लेख्नुहोस्।',
      'elif मा ">= 70" भन्दा पहिले ">= 90" किन जाँच्नुपर्छ बुझ्नुहोस्।',
      'studio.nepalai.tech मा आफ्नै Python लुप परीक्षण गर्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q2-10-1',
        questionEn: 'How does Python know which lines belong inside an "if" or "for" block?',
        questionNe: 'पाइथनले "if" वा "for" भित्र कुन लाइन पर्छन् भनेर कसरी चिन्छ?',
        optionsEn: ['Consistent indentation (spaces)', 'Font size', 'Line color', 'File extension only'],
        optionsNe: ['समान इन्डेन्टेसन (स्पेस) बाट', 'फन्ट साइजबाट', 'रंगबाट', 'फाइल नामबाट मात्र'],
        correctIndex: 0,
        explanationEn: 'Python uses consistent 4-space indentation to group block statements cleanly.',
        explanationNe: 'पाइथनमा ४-स्पेस इन्डेन्टेसनले कोड ब्लक छुट्याउँछ।',
      },
      {
        id: 'q2-10-2',
        questionEn: 'If you check "if score >= 70" BEFORE "elif score >= 90", what prints for score = 95?',
        questionNe: 'यदि "score >= 90" भन्दा पहिले "score >= 70" राखे 95 अंकमा के प्रिन्ट हुन्छ?',
        optionsEn: ['The >= 70 branch runs first and skips >= 90', 'Both branches run', 'Python crashes', 'Nothing prints'],
        optionsNe: ['पहिलो >= 70 कै नतिजा चल्छ र >= 90 छाड्छ', 'दुवै चल्छन्', 'पाइथन क्र्यास हुन्छ', 'केही आउँदैन'],
        correctIndex: 0,
        explanationEn: 'In if/elif chains, Python executes only the FIRST true branch—order strictest thresholds first.',
        explanationNe: 'if/elif मा पहिलो सत्य सर्त मात्र चल्छ, त्यसैले कडा सर्त पहिले राख्नुपर्छ।',
      },
      {
        id: 'q2-10-3',
        questionEn: 'Which keyword skips the rest of the current loop iteration and moves to the next item?',
        questionNe: 'चालु लुपको बाँकी काम छाडेर अर्को वस्तुमा जाने किवर्ड कुन हो?',
        optionsEn: ['continue', 'print', 'import', 'return'],
        optionsNe: ['continue', 'print', 'import', 'return'],
        correctIndex: 0,
        explanationEn: 'continue skips malformed or blank rows cleanly while keeping the loop running.',
        explanationNe: 'continue ले खाली वा गल्ती डेटा पङ्क्ति छाडेर लुप अगाडि बढाउँछ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '2.18',
    level: 2,
    titleEn: 'Data Cleaning Essentials',
    titleNe: 'डेटा सफाइ (Data Cleaning)',
    subtitleEn: 'Fixing missing values, duplicates, typos, and inconsistent formats before ML.',
    subtitleNe: 'ML अघि खाली मान, दोहोरिएका पङ्क्ति, हिज्जे गल्ती र ढाँचा नमिल्ने समस्या समाधान।',
    estimatedMinutes: 18,
    difficulty: 'intermediate',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'In real life, spreadsheets are messy: blank cells, duplicate customers, "Kathmandu / KTM / काठमाडौँ" written three different ways, and negative prices. Data scientists spend up to 60–80% of project time cleaning data—because garbage in always creates garbage out.',
    simpleExplanationNe:
      'वास्तविक डेटा सधैँ सफा हुँदैन: खाली कोठा, दोहोरिएका ग्राहक, "Kathmandu / KTM / काठमाडौँ" फरक-फरक लेखाइ, र गलत अंक हुन्छन्। खराब डेटाबाट सधैँ खराब नतिजा आउने हुँदा ६०–८०% समय डेटा सफाइमा जान्छ।',
    analogyEn:
      'Before cooking dal-bhat, you wash rice and remove small stones. No expensive rice cooker (or giant AI model) can make tasty food out of unwashed grain full of pebbles.',
    analogyNe:
      'भात पकाउनुअघि चामल केलाएर ढुङ्गा फालेजस्तै हो। जति महँगो मेसिन (वा एआई मोडल) भए पनि फोहोर डेटाबाट राम्रो नतिजा आउँदैन।',
    technicalDeepDiveEn:
      'Standardize schemas (UTF-8 encoding, ISO dates YYYY-MM-DD, normalized lowercase keys), deduplicate by stable IDs, inspect missingness patterns (drop vs median/mode fill), validate domain bounds, and always preserve an untouched raw copy for auditability.',
    technicalDeepDiveNe:
      'डेटा सफाइमा UTF-8 र YYYY-MM-DD मिति मानकीकरण, दोहोरिएका रेकर्ड हटाउने, खाली मान जाँचेर भर्ने वा हटाउने, सीमा प्रमाणीकरण गर्ने र मूल फाइल सधैँ सुरक्षित ब्याकअप राख्ने गर्नुपर्छ।',
    workedExampleEn:
      'Cleaning city names: map {"ktm": "Kathmandu", "kathmandu": "Kathmandu", "काठमाडौँ": "Kathmandu"} so sales analytics combine all Kathmandu orders instead of splitting them into 3 tiny buckets.',
    workedExampleNe:
      'सहर नाम मिलाउने: {"ktm", "kathmandu", "काठमाडौँ"} लाई एउटै "Kathmandu" बनाएपछि बिक्री रिपोर्ट सही जोडिन्छ।',
    checklistEn: [
      'Spot 3 common errors inside any Excel or CSV sheet you have at home/work.',
      'Standardize dates to YYYY-MM-DD format.',
      'Always keep an untouched backup copy of raw data before cleaning.',
    ],
    checklistNe: [
      'आफ्नो कुनै एक्सेल वा CSV फाइलमा ३ सामान्य गल्ती पत्ता लगाउनुहोस्।',
      'सबै मितिलाई YYYY-MM-DD ढाँचामा मिलाउनुहोस्।',
      'सफाइ गर्नुअघि मूल कच्चा डेटाको सुरक्षित कपी राख्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q2-18-1',
        questionEn: 'Why should you keep an untouched copy of raw data before cleaning?',
        questionNe: 'सफाइ गर्नुअघि कच्चा डेटाको मूल कपी किन सुरक्षित राख्नुपर्छ?',
        optionsEn: [
          'So you can recover or audit mistakes made during cleaning',
          'To waste disk space',
          'Because Python refuses cleaned files',
          'To hide numbers',
        ],
        optionsNe: [
          'सफाइ गर्दा गल्ती भए मूल डेटाबाट फेरि जाँच र पुनःप्राप्ति गर्न',
          'डिस्क भर्न मात्र',
          'पाइथनले सफा फाइल मान्दैन',
          'अंक लुकाउन',
        ],
        correctIndex: 0,
        explanationEn: 'Immutable raw backups guarantee reproducibility and safe recovery from accidental transforms.',
        explanationNe: 'मूल डेटा सुरक्षित राख्दा गल्ती सच्याउन र नतिजा प्रमाणित गर्न सजिलो हुन्छ।',
      },
      {
        id: 'q2-18-2',
        questionEn: 'What problem happens if "KTM", "Kathmandu", and "kathmandu " are left unnormalized?',
        questionNe: '"KTM", "Kathmandu" र "kathmandu " नमिलाए विश्लेषणमा के समस्या आउँछ?',
        optionsEn: [
          'Analytics split one city into three separate inaccurate rows',
          'The laptop screen flips upside down',
          'Revenue magically triples',
          'Duplicates disappear automatically',
        ],
        optionsNe: [
          'एउटै सहर ३ फरक भागमा बाँडिएर गलत रिपोर्ट आउँछ',
          'स्क्रिन उल्टो हुन्छ',
          'आम्दानी तीन गुणा हुन्छ',
          'दोहोरिएको डेटा आफैँ हट्छ',
        ],
        correctIndex: 0,
        explanationEn: 'Consistent casing, trimming whitespace, and lookup mapping prevent fragmented counts.',
        explanationNe: 'अक्षर, खाली ठाउँ र नाम मानकीकरण नगरे कुल योगफल र ग्राफ गलत आउँछ।',
      },
      {
        id: 'q2-18-3',
        questionEn: 'What does "Garbage In, Garbage Out" mean in AI?',
        questionNe: 'एआईमा "Garbage In, Garbage Out" भन्नाले के बुझिन्छ?',
        optionsEn: [
          'Poor-quality training data produces unreliable AI predictions',
          'AI cleans dirty rooms automatically',
          'Bigger GPUs fix wrong labels automatically',
          'Delete all backups before launch',
        ],
        optionsNe: [
          'खराब गुणस्तरको डेटाबाट भरपर्दो एआई अनुमान आउँदैन',
          'एआईले फोहोर कोठा सफा गर्छ',
          'ठूलो GPU ले गलत लेबल आफैँ मिलाउँछ',
          'सबै ब्याकअप मेटाउनुपर्छ',
        ],
        correctIndex: 0,
        explanationEn: 'Data quality sets the ceiling for how accurate and fair any AI model can become.',
        explanationNe: 'कुनै पनि एआई मोडलको शुद्धता र निष्पक्षता मुख्य रूपमा डेटाको गुणस्तरमा निर्भर गर्छ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },

  // ===================== LEVEL 3 (3 CORE REMAINING) =====================
  {
    chapterId: '3.1',
    level: 3,
    titleEn: 'Machine Learning Fundamentals',
    titleNe: 'मेसिन लर्निङका आधारभूत सिद्धान्त',
    subtitleEn: 'Features, labels, training vs inference, and how models learn from examples.',
    subtitleNe: 'फिचर, लेबल, तालिम (Training) बनाम अनुमान (Inference) को स्पष्ट बुझाइ।',
    estimatedMinutes: 20,
    difficulty: 'intermediate',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'In classic programming, humans write rules + feed data to get answers. In Machine Learning, humans feed data + known answers so the computer discovers the mathematical rules automatically during training—then applies them to brand-new examples during inference.',
    simpleExplanationNe:
      'सामान्य प्रोग्रामिङमा मानिसले नियम र डेटा दिन्छ अनि उत्तर आउँछ। मेसिन लर्निङमा हामी डेटा र सही उत्तर (लेबल) दिन्छौँ, र कम्प्युटरले तालिम (Training) को क्रममा आफैँ नियम सिक्छ—त्यसपछि नयाँ डेटामा अनुमान (Inference) गर्छ।',
    analogyEn:
      'Training is studying past SEE exam papers with the answer key. Inference is sitting inside the real exam hall answering unseen questions using what you learned.',
    analogyNe:
      'तालिम (Training) भनेको उत्तरकुञ्जी सहित पुराना प्रश्नपत्र अभ्यास गर्नु हो। अनुमान (Inference) भनेको परीक्षा हलमा नयाँ प्रश्नको उत्तर लेख्नु हो।',
    technicalDeepDiveEn:
      'Split data cleanly into training, validation, and held-out test sets before fitting parameters. Never evaluate a model on rows it memorized during training; true ML value comes from generalization to unseen real-world distributions.',
    technicalDeepDiveNe:
      'डेटासेटलाई तालिम (Training), भ्यालिडेसन र परीक्षण (Test) भागमा छुट्याएर मात्र मोडल बनाइन्छ। मोडलको वास्तविक योग्यता तालिममा नदेखेको नयाँ डेटामा कति सही काम गर्छ भन्नेबाट नापिन्छ।',
    workedExampleEn:
      'Kathmandu house rent model: Features (sq ft, bedrooms, distance to ring road) + Label (actual NPR rent) → train model → predict fair rent for an unlisted apartment.',
    workedExampleNe:
      'काठमाडौं कोठा भाडा अनुमान: फिचर (क्षेत्रफल, कोठा संख्या, रिंगरोड दूरी) + लेबल (वास्तविक भाडा) → तालिम → नयाँ फ्ल्याटको अनुमानित भाडा।',
    checklistEn: [
      'Identify the input features and target label for one problem you care about.',
      'Explain training vs inference in two clear sentences.',
      'Test an ML scenario prompt on studio.nepalai.tech.',
    ],
    checklistNe: [
      'तपाईंको एउटा समस्याका लागि इनपुट फिचर र लक्ष्य लेबल छुट्याउनुहोस्।',
      'तालिम (Training) र अनुमान (Inference) बीचको फरक दुई वाक्यमा लेख्नुहोस्।',
      'studio.nepalai.tech मा ML उदाहरण अभ्यास गर्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q3-1-1',
        questionEn: 'What is the difference between training and inference?',
        questionNe: 'Training र Inference बीचको मुख्य फरक के हो?',
        optionsEn: [
          'Training learns parameters from examples; inference predicts on new inputs',
          'Training is faster and uses zero data',
          'Inference deletes the model weights',
          'They are identical words',
        ],
        optionsNe: [
          'Training ले उदाहरणबाट सिक्छ; Inference ले नयाँ डेटामा अनुमान गर्छ',
          'Training मा डेटा चाहिँदैन',
          'Inference ले मोडल मेटाउँछ',
          'दुवै एउटै शब्द हुन्',
        ],
        correctIndex: 0,
        explanationEn: 'Training optimizes weights offline; inference runs the trained model to serve predictions.',
        explanationNe: 'तालिममा मोडलले प्यारामिटर सिक्छ, इन्फरेन्समा सिकेको मोडलले नतिजा दिन्छ।',
      },
      {
        id: 'q3-1-2',
        questionEn: 'Why must we keep a separate unseen test set?',
        questionNe: 'नदेखेको छुट्टै Test Set किन राख्नुपर्छ?',
        optionsEn: [
          'To honestly measure how well the model generalizes beyond memorized data',
          'To make training slower',
          'Because spreadsheets require three tabs',
          'To reduce image resolution',
        ],
        optionsNe: [
          'मोडलले रटेको हो कि साँच्चै सिक्यो भनी इमान्दारीपूर्वक जाँच्न',
          'तालिम ढिलो बनाउन',
          'एक्सेलको नियमले',
          'चित्र सानो बनाउन',
        ],
        correctIndex: 0,
        explanationEn: 'Testing on training rows hides overfitting and creates dangerously fake accuracy scores.',
        explanationNe: 'तालिमकै डेटाले जाँचेमा ओभरफिटिङ लुक्छ र नतिजा भ्रमपूर्ण हुन्छ।',
      },
      {
        id: 'q3-1-3',
        questionEn: 'In predicting house rent from size and bedrooms, what is the "label"?',
        questionNe: 'क्षेत्रफल र कोठाबाट घर भाडा अनुमान गर्दा "लेबल" कुन हो?',
        optionsEn: ['The actual house rent value', 'The programmer’s name', 'The laptop battery level', 'The date saved'],
        optionsNe: ['वास्तविक घर भाडा रकम', 'प्रोग्रामरको नाम', 'ब्याट्री प्रतिशत', 'सेभ मिति'],
        correctIndex: 0,
        explanationEn: 'The label is the target outcome the model tries to learn and predict.',
        explanationNe: 'मोडलले सिक्न र अनुमान गर्न खोज्ने मुख्य उत्तर नै लेबल हो।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '3.13',
    level: 3,
    titleEn: 'Neural Network Fundamentals',
    titleNe: 'न्यूरल नेटवर्कका आधारभूत तत्व',
    subtitleEn: 'Neurons, layers, weights, biases, and activations—the building blocks of Deep Learning.',
    subtitleNe: 'न्यूरन, तह (Layers), वेट, बायस र एक्टिभेसन फंक्सनको सरल व्याख्या।',
    estimatedMinutes: 20,
    difficulty: 'intermediate',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'A neural network is a stack of simple math units called neurons arranged in layers: an input layer reads numbers, hidden layers combine patterns (edges → shapes → objects), and an output layer delivers the prediction. Weights control how strongly each input matters.',
    simpleExplanationNe:
      'न्यूरल नेटवर्क भनेको तह-तहमा जोडिएका सरल गणितीय न्यूरनहरूको समूह हो: इनपुट तहले डेटा लिन्छ, लुकेका (Hidden) तहले जटिल ढाँचा बनाउँछन् र आउटपुट तहले अनुमान दिन्छ। वेट (Weights) ले कुन सूचना कति महत्त्वपूर्ण छ भन्ने तय गर्छ।',
    analogyEn:
      'Think of a team reviewing a trekking permit: junior clerks check raw details (hidden layer 1), supervisors verify safety combinations (hidden layer 2), and the director signs Approve or Review (output layer). Each clue carries a different weight.',
    analogyNe:
      'पदयात्रा अनुमति समीक्षा टोली सम्झिनुहोस्: सहायकले कागजात हेर्छन् (तह १), अधिकृतले जोखिम मूल्याङ्कन गर्छन् (तह २) र निर्देशकले अन्तिम निर्णय दिन्छन् (आउटपुट)।',
    technicalDeepDiveEn:
      'Each neuron computes z = Σ(wᵢxᵢ) + b, then passes z through a nonlinear activation function (such as ReLU = max(0, z)). Without nonlinearity, stacking 100 layers would collapse into a single simple linear line unable to learn complex patterns.',
    technicalDeepDiveNe:
      'प्रत्येक न्यूरनले z = Σ(wᵢxᵢ) + b गणना गरेर ReLU जस्तो नन-लिनियर एक्टिभेसन फंक्सनमा पठाउँछ। नन-लिनियारिटी नभए १०० तह थप्दा पनि नेटवर्कले जटिल ढाँचा सिक्न सक्दैन।',
    workedExampleEn:
      'Single neuron deciding whether to carry an umbrella: rain_prob=0.8 (w=2.0), dark_clouds=1 (w=1.5), bias=-2.0 → z = 1.6 + 1.5 - 2.0 = +1.1 → Yes, take an umbrella!',
    workedExampleNe:
      'छाता बोक्ने निर्णय न्यूरन: वर्षा सम्भावना=0.8 (w=2.0), कालो बादल=1 (w=1.5), बायस=-2.0 → z = +1.1 → हो, छाता बोक्नुहोस्!',
    checklistEn: [
      'Identify the 3 layer types: input, hidden, and output.',
      'Explain what a weight does in one everyday sentence.',
      'Explore deep learning concepts hands-on on studio.nepalai.tech.',
    ],
    checklistNe: [
      'इनपुट, हिडन र आउटपुट ३ तह चिन्नुहोस्।',
      'वेट (Weight) को काम एक सरल वाक्यमा लेख्नुहोस्।',
      'studio.nepalai.tech मा न्यूरल नेटवर्क उदाहरण अभ्यास गर्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q3-13-1',
        questionEn: 'What does a "weight" control inside a neural network?',
        questionNe: 'न्यूरल नेटवर्कभित्र "Weight" ले के नियन्त्रण गर्छ?',
        optionsEn: [
          'How strongly an input signal influences the neuron’s output',
          'How heavy the laptop feels',
          'The screen brightness',
          'The font color',
        ],
        optionsNe: [
          'इनपुट संकेतले न्यूरनको नतिजामा पार्ने प्रभावको बल',
          'ल्यापटपको तौल',
          'स्क्रिनको उज्यालो',
          'फन्टको रंग',
        ],
        correctIndex: 0,
        explanationEn: 'During training, the network adjusts weights so useful signals get amplified and noisy ones shrink.',
        explanationNe: 'तालिमका क्रममा उपयोगी संकेत बढाउन र कमजोर संकेत घटाउन वेट समायोजन हुन्छ।',
      },
      {
        id: 'q3-13-2',
        questionEn: 'Why are nonlinear activation functions like ReLU needed?',
        questionNe: 'ReLU जस्ता नन-लिनियर एक्टिभेसन फंक्सन किन चाहिन्छ?',
        optionsEn: [
          'So stacked layers can learn rich, curved, complex patterns',
          'To slow down the GPU',
          'To delete bias terms',
          'To turn text into images automatically',
        ],
        optionsNe: [
          'तह-तहका नेटवर्कले जटिल र गैर-रेखीय ढाँचा सिक्न सकून् भनेर',
          'GPU ढिलो बनाउन',
          'बायस हटाउन',
          'पाठलाई चित्र बनाउन',
        ],
        correctIndex: 0,
        explanationEn: 'Without nonlinear activations, a deep network is mathematically equivalent to a single linear equation.',
        explanationNe: 'नन-लिनियर एक्टिभेसन बिना जति गहिरो नेटवर्क बनाए पनि एक सरल रेखा जत्तिकै सीमित हुन्छ।',
      },
      {
        id: 'q3-13-3',
        questionEn: 'In "Deep Learning", what does the word "Deep" refer to?',
        questionNe: '"Deep Learning" मा "Deep" शब्दले के जनाउँछ?',
        optionsEn: [
          'Many stacked hidden layers between input and output',
          'Running servers underwater',
          'Extremely dark theme colors',
          'Using long passwords',
        ],
        optionsNe: [
          'इनपुट र आउटपुटबीच धेरै लुकेका (Hidden) तहहरू हुनु',
          'सर्भर पानीमुनि राख्नु',
          'अँध्यारो थिम प्रयोग गर्नु',
          'लामो पासवर्ड राख्नु',
        ],
        correctIndex: 0,
        explanationEn: 'Depth lets lower layers learn simple parts and upper layers compose abstract concepts.',
        explanationNe: 'धेरै तह हुँदा तलका तहले साना भाग र माथिका तहले जटिल अवधारणा सिक्छन्।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '3.16',
    level: 3,
    titleEn: 'Backpropagation Intuition',
    titleNe: 'ब्याकप्रोपागेसन (Backpropagation) को बुझाइ',
    subtitleEn: 'How networks measure error and nudge millions of weights in the right direction.',
    subtitleNe: 'नेटवर्कले गल्ती नापेर लाखौँ वेट कसरी सही दिशामा सुधार्छ।',
    estimatedMinutes: 20,
    difficulty: 'intermediate',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'Backpropagation is simply how a neural network learns from its mistakes. First it makes a guess (forward pass), measures how wrong the guess was (loss), then traces blame backward through every layer so each weight makes a tiny correction (gradient descent).',
    simpleExplanationNe:
      'ब्याकप्रोपागेसन भनेको नेटवर्कले आफ्नै गल्तीबाट सिक्ने तरिका हो। पहिले अनुमान गर्छ (forward pass), कति गल्ती भयो नाप्छ (loss), अनि पछाडि फर्केर प्रत्येक वेटलाई थोरै सुधार (gradient descent) गर्न लगाउँछ।',
    analogyEn:
      'A soup tastes too salty (loss). Walking backward from the bowl to the pot, you ask how much salt each helper added and nudge next batch’s pinch slightly lower—not throwing away the whole kitchen.',
    analogyNe:
      'तरकारी नुनिलो भए (loss), कति नुन कसले कति हाल्यो भनेर पछाडि फर्किएर जाँच्दै अर्को पटक अलि-अलि कम गर्ने तरिका नै ब्याकप्रोपागेसन हो।',
    technicalDeepDiveEn:
      'Using the calculus chain rule, backpropagation computes ∂Loss/∂w efficiently for every parameter in one backward sweep. Optimizers like Adam multiply gradients by an adaptive learning rate so steps stay stable instead of overshooting.',
    technicalDeepDiveNe:
      'क्याल्कुलसको चेन रुल प्रयोग गरी ब्याकप्रोपागेसनले प्रत्येक वेटको ग्रेडियन्ट (∂Loss/∂w) निकाल्छ। Adam जस्ता अप्टिमाइजरले सही लर्निङ रेटमा वेट अद्यावधिक गर्छन्।',
    workedExampleEn:
      'If learning rate is too huge, updates jump past the valley and loss explodes. If learning rate is tiny, training crawls forever. Balanced learning rates descend smoothly to low error.',
    workedExampleNe:
      'लर्निङ रेट धेरै ठूलो भए उत्तर उफ्रिँदै बिग्रन्छ, धेरै सानो भए तालिम अत्यन्त ढिलो हुन्छ। सन्तुलित दरले गल्ती सहजै घटाउँछ।',
    checklistEn: [
      'Trace the 4 steps: Forward Pass → Loss → Backprop Gradients → Weight Update.',
      'Explain why tiny learning rates are slow and huge rates unstable.',
      'Practice optimization concepts in studio.nepalai.tech.',
    ],
    checklistNe: [
      '४ चरण क्रमशः लेख्नुहोस्: Forward → Loss → Backprop → Weight Update।',
      'धेरै सानो र धेरै ठूलो लर्निङ रेटको बेफाइदा लेख्नुहोस्।',
      'studio.nepalai.tech मा अप्टिमाइजेसन अभ्यास गर्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q3-16-1',
        questionEn: 'What does a loss function measure?',
        questionNe: 'लस फंक्सन (Loss Function) ले के नाप्छ?',
        optionsEn: [
          'How far the model’s prediction is from the true answer',
          'How fast internet downloads run',
          'Battery temperature',
          'File name length',
        ],
        optionsNe: [
          'मोडलको अनुमान वास्तविक सही उत्तरभन्दा कति टाढा छ',
          'इन्टरनेट डाउनलोड गति',
          'ब्याट्री तातोपन',
          'फाइल नाम लम्बाइ',
        ],
        correctIndex: 0,
        explanationEn: 'Lower loss means predictions match target labels more closely.',
        explanationNe: 'लस जति कम भयो, मोडलको अनुमान त्यति नै सही हुँदै जान्छ।',
      },
      {
        id: 'q3-16-2',
        questionEn: 'Which mathematical rule allows backpropagation to assign blame layer by layer?',
        questionNe: 'ब्याकप्रोपागेसनले तह-तहमा गल्तीको योगदान निकाल्न कुन नियम प्रयोग गर्छ?',
        optionsEn: ['Calculus chain rule', 'Color wheel rule', 'Alphabetical sorting', 'DNS lookup'],
        optionsNe: ['क्याल्कुलसको चेन रुल', 'रंग चक्र नियम', 'वर्णमाला क्रम', 'DNS खोज'],
        correctIndex: 0,
        explanationEn: 'The chain rule multiplies local derivatives backward to find each weight’s sensitivity to error.',
        explanationNe: 'चेन रुलले पछाडि फर्किएर प्रत्येक वेटको प्रभाव निकाल्छ।',
      },
      {
        id: 'q3-16-3',
        questionEn: 'What typically happens if the learning rate is set way too high?',
        questionNe: 'लर्निङ रेट अत्यधिक ठूलो राख्दा के हुन्छ?',
        optionsEn: [
          'Updates overshoot the optimal point and training becomes unstable',
          'Accuracy instantly hits 100%',
          'Disk storage doubles',
          'Weights freeze permanently',
        ],
        optionsNe: [
          'सुधारले सही बिन्दु नाघेर तालिम अस्थिर हुन्छ',
          'शुद्धता तुरुन्त १००% पुग्छ',
          'स्टोरेज दोब्बर हुन्छ',
          'वेट स्थिर हुन्छ',
        ],
        correctIndex: 0,
        explanationEn: 'Overshooting causes loss to bounce wildly or diverge instead of settling smoothly.',
        explanationNe: 'अत्यधिक ठूलो पाइला चाल्दा गल्ती घट्नुको सट्टा अस्थिर भएर बढ्न सक्छ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },

  // ===================== LEVEL 4 (4 CORE REMAINING) =====================
  {
    chapterId: '4.1',
    level: 4,
    titleEn: 'Introduction to Generative AI',
    titleNe: 'जेनेरेटिभ एआईको परिचय',
    subtitleEn: 'From classifying existing data to generating brand-new text, images, audio, and code.',
    subtitleNe: 'पुरानो डेटा वर्गीकरणबाट नयाँ पाठ, चित्र, अडियो र कोड सिर्जना गर्ने प्रविधि।',
    estimatedMinutes: 18,
    difficulty: 'intermediate',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'Traditional discriminative AI answers "Is this photo a cat or a dog?" Generative AI goes a step further and creates brand-new content—writing Nepali essays, generating illustrations, synthesizing warm voiceovers, or drafting working code—by learning the underlying structure of language and media.',
    simpleExplanationNe:
      'परम्परागत एआईले "यो बिरालो हो कि कुकुर?" भनेर छुट्याउँथ्यो। जेनेरेटिभ एआईले भाषा र चित्रको गहिरो ढाँचा सिकेर बिल्कुल नयाँ पाठ, चित्र, आवाज र कोड सिर्जना गर्छ।',
    analogyEn:
      'Discriminative AI is an art judge who identifies whether a painting is by a classical master. Generative AI is an apprentice painter who studied thousands of canvases and paints a brand-new original scene.',
    analogyNe:
      'छुट्याउने एआई कलाको परीक्षक हो भने जेनेरेटिभ एआई हजारौँ चित्र अध्ययन गरेर नयाँ चित्र कोर्ने कलाकार जस्तै हो।',
    technicalDeepDiveEn:
      'Foundation models pretrain across massive multimodal corpora to model probability distributions P(output | prompt). Once pretrained, a single base model can summarize, translate, code, or reason across zero-shot instructions and downstream fine-tuning.',
    technicalDeepDiveNe:
      'फाउन्डेसन मोडलहरूले विशाल डेटामा P(output | prompt) सम्भावना सिक्छन्। एउटै मोडलले सारांश, अनुवाद, कोडिङ र नयाँ सामग्री सिर्जना जस्ता अनेक काम गर्न सक्छ।',
    workedExampleEn:
      'One marketing workflow: spam filter (discriminative) flags junk emails, while Generative AI drafts personalized bilingual responses and promotional banners for legitimate inquiries.',
    workedExampleNe:
      'एउटै व्यावसायिक काममा: स्पाम फिल्टरले फालतू इमेल रोक्छ (वर्गीकरण), जेनेरेटिभ एआईले ग्राहकका प्रश्नको द्विभाषिक उत्तर र पोस्टर तयार गर्छ।',
    checklistEn: [
      'Write 1 example of discriminative AI and 1 example of generative AI.',
      'List 3 modalities modern generative AI can produce.',
      'Compare text, code, and structured JSON generation on studio.nepalai.tech.',
    ],
    checklistNe: [
      'छुट्याउने र सिर्जना गर्ने एआईका १–१ उदाहरण लेख्नुहोस्।',
      'जेनेरेटिभ एआईले बनाउने ३ प्रकारका माध्यम (Text, Image, Audio) टिप्नुहोस्।',
      'studio.nepalai.tech मा पाठ र JSON निर्माण परीक्षण गर्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q4-1-1',
        questionEn: 'What distinguishes generative AI from discriminative classifiers?',
        questionNe: 'जेनेरेटिभ एआई र वर्गीकरण एआईबीचको मुख्य फरक के हो?',
        optionsEn: [
          'Generative AI creates new content rather than only labeling existing inputs',
          'Generative AI only sorts spreadsheets',
          'Classifiers run without math',
          'They have zero differences',
        ],
        optionsNe: [
          'जेनेरेटिभ एआईले लेबल मात्र नलगाई नयाँ सामग्री सिर्जना गर्छ',
          'यसले स्प्रेडसिट मात्र क्रमबद्ध गर्छ',
          'वर्गीकरणमा गणित चाहिँदैन',
          'कुनै फरक छैन',
        ],
        correctIndex: 0,
        explanationEn: 'Discriminative models draw boundaries between labels; generative models sample new coherent outputs.',
        explanationNe: 'वर्गीकरणले श्रेणी छुट्याउँछ; जेनेरेटिभले नयाँ पाठ, चित्र वा अडियो बनाउँछ।',
      },
      {
        id: 'q4-1-2',
        questionEn: 'What is a "Foundation Model"?',
        questionNe: '"Foundation Model" भन्नाले के बुझिन्छ?',
        optionsEn: [
          'A broadly pretrained base model adaptable to many tasks',
          'A concrete building blueprint',
          'A one-line calculator script',
          'A printer driver',
        ],
        optionsNe: [
          'विशाल डेटामा तालिम पाएको र धेरै कार्यमा प्रयोग हुने मुख्य मोडल',
          'भवनको नक्सा',
          'साधारण क्याल्कुलेटर',
          'प्रिन्टर ड्राइभर',
        ],
        correctIndex: 0,
        explanationEn: 'Foundation models serve as flexible backbones for chat, search, coding, and multimodal apps.',
        explanationNe: 'फाउन्डेसन मोडल विभिन्न च्याट, खोज, कोडिङ र मल्टिमोडल एपको साझा आधार हो।',
      },
      {
        id: 'q4-1-3',
        questionEn: 'Can generative AI still invent confident falsehoods?',
        questionNe: 'के जेनेरेटिभ एआईले अझै आत्मविश्वासका साथ गलत तथ्य बनाउन सक्छ?',
        optionsEn: [
          'Yes—verification and grounding remain essential',
          'Never under any condition',
          'Only on weekends',
          'Only when offline',
        ],
        optionsNe: [
          'सक्छ—तथ्य जाँच र स्रोत आधार सधैँ जरुरी हुन्छ',
          'कहिल्यै सक्दैन',
          'शनिबार मात्र',
          'अफलाइन हुँदा मात्र',
        ],
        correctIndex: 0,
        explanationEn: 'Because models sample plausible tokens probabilistically, hallucinations require human/source checks.',
        explanationNe: 'सम्भावनाका आधारमा शब्द चुन्ने हुँदा गलत दाबी (hallucination) रोक्न स्रोत जाँच आवश्यक हुन्छ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '4.14',
    level: 4,
    titleEn: 'Transformer Architecture',
    titleNe: 'ट्रान्सफर्मर (Transformer) संरचना',
    subtitleEn: 'Why the 2017 Transformer unlocked modern LLMs through parallel self-attention.',
    subtitleNe: '२०१७ को ट्रान्सफर्मर संरचनाले आधुनिक LLM क्रान्ति कसरी सम्भव बनायो।',
    estimatedMinutes: 20,
    difficulty: 'intermediate',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'Older language models read sentences painfully slowly one word at a time, forgetting the beginning of long paragraphs. The Transformer reads ALL words simultaneously in parallel and connects distant meanings using self-attention—making massive modern LLMs possible.',
    simpleExplanationNe:
      'पुराना भाषा मोडलले वाक्य एक-एक शब्द गरी ढिलो पढ्थे र सुरुका कुरा बिर्सन्थे। ट्रान्सफर्मरले पूरै वाक्यका सबै शब्द एकैपटक पढ्छ र सेल्फ-अटेन्सनमार्फत टाढाका शब्दबीचको सम्बन्ध जोड्छ।',
    analogyEn:
      'Instead of reading a book through a tiny keyhole moving left to right, a Transformer opens the entire page under bright light so your eyes connect a pronoun on line 20 straight back to the character on line 2.',
    analogyNe:
      'सानो प्वालबाट एक-एक अक्षर पढ्नुको सट्टा पूरै पाना एकैपटक उज्यालोमा हेरेर सुरुको र अन्त्यको सम्बन्ध तुरुन्त बुझ्नु जस्तै हो।',
    technicalDeepDiveEn:
      'Each Transformer block stacks Multi-Head Self-Attention, residual skip connections, Layer Normalization, and a Feed-Forward Network. Encoder-only models (BERT) excel at understanding/embeddings; Decoder-only models (Gemini, GPT, Claude, Llama) excel at autoregressive generation.',
    technicalDeepDiveNe:
      'प्रत्येक ट्रान्सफर्मर ब्लकमा Multi-Head Self-Attention, Residual Connection, Layer Norm र Feed-Forward Network हुन्छन्। Encoder मोडल (BERT) बुझाइ/Embedding का लागि र Decoder मोडल (Gemini, GPT, Claude) पाठ सिर्जनाका लागि प्रयोग हुन्छन्।',
    workedExampleEn:
      'Translating "रामले उसलाई पुस्तक दियो किनभने ऊ पढ्न चाहन्थ्यो": parallel self-attention links "ऊ" cleanly back to context across the full sentence before predicting the next token.',
    workedExampleNe:
      'लामो वाक्य अनुवाद गर्दा ट्रान्सफर्मरले एकैपटक सबै शब्द हेरेर "ऊ" कसलाई भनिएको हो सही सन्दर्भ समात्छ।',
    checklistEn: [
      'Explain why parallel reading beat slow word-by-word RNNs.',
      'Note the difference between Encoder (understanding) and Decoder (generation).',
      'Inspect attention intuition inside studio.nepalai.tech.',
    ],
    checklistNe: [
      'एकैपटक समानान्तर पठन किन RNN भन्दा छिटो भयो लेख्नुहोस्।',
      'Encoder र Decoder मोडलबीचको फरक टिप्नुहोस्।',
      'studio.nepalai.tech मा ट्रान्सफर्मर व्यवहार परीक्षण गर्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q4-14-1',
        questionEn: 'What major advantage did the Transformer introduce over older RNNs?',
        questionNe: 'पुराना RNN भन्दा ट्रान्सफर्मरको मुख्य फाइदा के थियो?',
        optionsEn: [
          'Parallel processing of whole sequences using self-attention',
          'Removing GPUs completely',
          'Working only on 3-word sentences',
          'Zero memory needed',
        ],
        optionsNe: [
          'सेल्फ-अटेन्सन मार्फत पूरै वाक्य एकैपटक समानान्तर प्रशोधन गर्नु',
          'GPU नै हटाउनु',
          '३ शब्दमा मात्र चल्नु',
          'मेमोरी नचाहिनु',
        ],
        correctIndex: 0,
        explanationEn: 'Parallelism unlocked dramatic scaling on modern GPU clusters and far better long-context recall.',
        explanationNe: 'समानान्तर प्रशोधनले ठूला GPU मा विशाल मोडल तालिम र लामो सन्दर्भ स्मरण सम्भव बनायो।',
      },
      {
        id: 'q4-14-2',
        questionEn: 'Which Transformer family powers modern chat LLMs generating text token by token?',
        questionNe: 'टोकन-बाइ-टोकन पाठ बनाउने आधुनिक च्याट LLM कुन संरचनामा आधारित हुन्छन्?',
        optionsEn: ['Decoder-only Transformers', 'Printer spoolers', 'Spreadsheet macros', 'HTML tables'],
        optionsNe: ['Decoder-only ट्रान्सफर्मर', 'प्रिन्टर स्पुलर', 'एक्सेल म्याक्रो', 'HTML तालिका'],
        correctIndex: 0,
        explanationEn: 'Causal decoder blocks attend strictly to earlier tokens to predict the next token accurately.',
        explanationNe: 'Decoder ब्लकले अघिल्ला टोकन हेरेर अर्को टोकन क्रमशः अनुमान गर्छ।',
      },
      {
        id: 'q4-14-3',
        questionEn: 'Why do Transformer blocks include residual skip connections?',
        questionNe: 'ट्रान्सफर्मरमा residual skip connections किन राखिन्छ?',
        optionsEn: [
          'To stabilize gradient flow across dozens of deep layers',
          'To erase previous sentences',
          'To increase token cost',
          'To turn off attention',
        ],
        optionsNe: [
          'धेरै गहिरा तहहरूमा ग्रेडियन्ट प्रवाह स्थिर राख्न',
          'अघिल्ला वाक्य मेटाउन',
          'टोकन खर्च बढाउन',
          'अटेन्सन बन्द गर्न',
        ],
        correctIndex: 0,
        explanationEn: 'Skip connections prevent vanishing gradients, enabling very deep, reliable networks.',
        explanationNe: 'यसले गहिरो नेटवर्कमा जानकारी र ग्रेडियन्ट कमजोर हुन दिँदैन।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '4.16',
    level: 4,
    titleEn: 'Context Window',
    titleNe: 'कन्टेक्स्ट विन्डो (Context Window)',
    subtitleEn: 'Understanding token memory limits, truncation, cost, and smart context packing.',
    subtitleNe: 'टोकन स्मरण सीमा, कटौती (Truncation), लागत र स्मार्ट सन्दर्भ व्यवस्थापन।',
    estimatedMinutes: 18,
    difficulty: 'intermediate',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'A model’s context window is its short-term working desk: the maximum number of tokens (input prompt + conversation history + uploaded files + reply) it can see at one single time. Anything outside that window is forgotten or cut off.',
    simpleExplanationNe:
      'कन्टेक्स्ट विन्डो भनेको मोडलको छोटो अवधिको काम गर्ने टेबल हो—एक पटकमा यसले पढ्न र देख्न सक्ने अधिकतम टोकन (प्रश्न + च्याट इतिहास + फाइल + उत्तर) संख्या। त्यो सीमाभन्दा बाहिरको कुरा मोडलले देख्दैन।',
    analogyEn:
      'If your study desk holds 10 open books, trying to pile 50 books pushes the oldest ones off the floor. Smart students keep only the 3 relevant chapters open right in front of them.',
    analogyNe:
      'टेबलमा १० वटा किताब मात्र अट्छन् भने ५० वटा राख्दा पुराना भुइँमा खस्छन्। त्यसैले आवश्यक सन्दर्भ मात्र सफासँग राख्नुपर्छ।',
    technicalDeepDiveEn:
      'Even with large 128k–1M token windows, stuffing irrelevant text raises latency, cost, and "lost-in-the-middle" recall errors. Production apps use summarization, sliding windows, and Retrieval-Augmented Generation (RAG) to pass only sharp, verified snippets.',
    technicalDeepDiveNe:
      'धेरै ठूलो कन्टेक्स्ट विन्डो भए पनि अनावश्यक पाठ भर्दा खर्च, ढिलाइ र बीचको तथ्य बिर्सिने जोखिम बढ्छ। त्यसैले सारांश र RAG बाट आवश्यक सटीक अंश मात्र पठाउनु उत्तम हुन्छ।',
    workedExampleEn:
      'Analyzing a 300-page annual report: instead of pasting everything blindly, retrieve the 5 relevant budget sections + ask the LLM to cite page numbers cleanly.',
    workedExampleNe:
      '३०० पृष्ठको रिपोर्ट पूरै टाँस्नुको सट्टा बजेटसँग सम्बन्धित ५ सटीक खण्ड मात्र छानी पृष्ठ नम्बर सहित उत्तर निकाल्नु छिटो र सस्तो हुन्छ।',
    checklistEn: [
      'Remember that context window counts BOTH your input AND the model’s output.',
      'Start a fresh chat when switching to a completely unrelated topic.',
      'Try focused context prompts in studio.nepalai.tech.',
    ],
    checklistNe: [
      'कन्टेक्स्ट विन्डोले तपाईंको प्रश्न र मोडलको उत्तर दुवैको टोकन गन्छ भन्ने याद राख्नुहोस्।',
      'नयाँ विषयमा जाँदा छुट्टै नयाँ च्याट सुरु गर्नुहोस्।',
      'studio.nepalai.tech मा संक्षिप्त र सटीक सन्दर्भ अभ्यास गर्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q4-16-1',
        questionEn: 'What counts toward an LLM’s context window?',
        questionNe: 'LLM को कन्टेक्स्ट विन्डोमा के-के गनिन्छ?',
        optionsEn: [
          'System rules, history, prompt, attachments, AND generated reply',
          'Only the user’s final single word',
          'Only images, never text',
          'Internet bandwidth speed',
        ],
        optionsNe: [
          'निर्देशन, च्याट इतिहास, प्रश्न, फाइल र मोडलको उत्तर सबै',
          'प्रयोगकर्ताको अन्तिम शब्द मात्र',
          'चित्र मात्र',
          'इन्टरनेट गति',
        ],
        correctIndex: 0,
        explanationEn: 'Every token inside the active request consumes context budget and affects latency/cost.',
        explanationNe: 'एक अनुरोधभित्र गएका र फर्केका सबै टोकनले कन्टेक्स्ट सीमा प्रयोग गर्छन्।',
      },
      {
        id: 'q4-16-2',
        questionEn: 'Why not paste an entire unrelated 500-page archive into every prompt?',
        questionNe: 'हरेक प्रम्प्टमा ५०० पृष्ठको असम्बन्धित फाइल किन टाँस्नु हुँदैन?',
        optionsEn: [
          'It wastes cost, slows replies, and lowers focus on key facts',
          'It makes answers strictly shorter',
          'It prevents spelling errors automatically',
          'LLMs charge zero for huge inputs',
        ],
        optionsNe: [
          'खर्च र ढिलाइ बढाउँछ अनि मुख्य तथ्यमा ध्यान घट्छ',
          'उत्तर सधैँ छोटो हुन्छ',
          'हिज्जे गल्ती हट्छ',
          'ठूलो इनपुट निःशुल्क हुन्छ',
        ],
        correctIndex: 0,
        explanationEn: 'Focused retrieval delivers sharper, faster, cheaper, and more grounded responses.',
        explanationNe: 'आवश्यक अंश मात्र दिँदा उत्तर छिटो, सस्तो र बढी सटीक आउँछ।',
      },
      {
        id: 'q4-16-3',
        questionEn: 'Which technique retrieves only the most relevant snippets before calling the LLM?',
        questionNe: 'LLM बोलाउनुअघि आवश्यक सटीक अंश मात्र खोज्ने प्रविधि कुन हो?',
        optionsEn: ['RAG (Retrieval-Augmented Generation)', 'JPEG compression', 'DNS caching', 'Audio muting'],
        optionsNe: ['RAG (Retrieval-Augmented Generation)', 'JPEG कम्प्रेसन', 'DNS क्यासिङ', 'अडियो म्युट'],
        correctIndex: 0,
        explanationEn: 'RAG pairs semantic search with an LLM so responses stay grounded in relevant sources.',
        explanationNe: 'RAG ले खोजिएका सटीक स्रोत अंश मात्र मोडललाई दिएर विश्वसनीय उत्तर बनाउँछ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    chapterId: '4.21',
    level: 4,
    titleEn: 'Inference & Sampling Controls',
    titleNe: 'इन्फरेन्स र स्याम्प्लिङ (Temperature, Top-k, Top-p)',
    subtitleEn: 'Tuning creativity vs reliability for coding, math, JSON, and storytelling.',
    subtitleNe: 'कोडिङ, गणित, JSON र सिर्जनात्मक लेखनका लागि Temperature र Top-p नियन्त्रण।',
    estimatedMinutes: 18,
    difficulty: 'intermediate',
    status: 'published',
    version: '1.0',
    instructorName: 'Prakash Suvedi',
    simpleExplanationEn:
      'When an LLM predicts the next token, it produces probabilities for thousands of candidates. Temperature controls how bold or safe the pick is: low temperature (0.0–0.2) gives consistent, factual outputs ideal for JSON and coding; higher temperature (0.7–1.0) adds variety for brainstorming and stories.',
    simpleExplanationNe:
      'अर्को टोकन छान्दा LLM ले हजारौँ शब्दको सम्भावना निकाल्छ। कम Temperature (0.0–0.2) ले स्थिर र सटीक नतिजा (कोडिङ, JSON, हिसाब) दिन्छ भने उच्च Temperature (0.7–1.0) ले कथा र विचार मन्थनमा विविधता ल्याउँछ।',
    analogyEn:
      'Temperature 0 is like a careful accountant following the exact ledger every day. Temperature 0.9 is like a festival songwriter experimenting with fresh rhymes and creative metaphors.',
    analogyNe:
      'Temperature 0 भनेको सधैँ एकै नियम मान्ने लेखापाल हो। Temperature 0.9 भनेको नयाँ-नयाँ शब्द र लय खोज्ने गीतकार जस्तै हो।',
    technicalDeepDiveEn:
      'Temperature scales logits before softmax. Top-k restricts sampling to the k likeliest tokens, while Top-p (nucleus sampling) keeps the smallest subset whose cumulative probabilities reach p (e.g., 0.9). Note: even temperature 0 improves consistency but never guarantees factual truth without grounding.',
    technicalDeepDiveNe:
      'Temperature ले softmax अघिको स्कोर समायोजन गर्छ। Top-k ले शीर्ष k शब्द मात्र राख्छ भने Top-p ले कुल सम्भावना p (जस्तै 0.9) पुग्ने सानो समूह मात्र छान्छ। Temperature 0 राख्दा स्थिरता बढ्छ तर तथ्य जाँच अझै आवश्यक रहन्छ।',
    workedExampleEn:
      'Invoice data extraction API → set temperature = 0.0 + strict JSON schema. Tourism slogan brainstormer → set temperature = 0.8 + top_p = 0.92.',
    workedExampleNe:
      'बिलबाट डेटा निकाल्दा → temperature = 0.0 र JSON ढाँचा राख्नुहोस्। पर्यटन नारा सोच्दा → temperature = 0.8 र top_p = 0.92 राख्नुहोस्।',
    checklistEn: [
      'Match low temperature (0–0.2) to factual, code, and structured JSON tasks.',
      'Match higher temperature (0.7–0.9) to creative brainstorming.',
      'Compare output consistency directly inside studio.nepalai.tech.',
    ],
    checklistNe: [
      'तथ्य, कोडिङ र JSON का लागि कम temperature (0–0.2) प्रयोग गर्नुहोस्।',
      'नयाँ विचार र लेखनका लागि उच्च temperature (0.7–0.9) प्रयोग गर्नुहोस्।',
      'studio.nepalai.tech मा फरक temperature को नतिजा तुलना गर्नुहोस्।',
    ],
    quiz: [
      {
        id: 'q4-21-1',
        questionEn: 'Which temperature setting is best for strict JSON extraction and tax calculations?',
        questionNe: 'कडा JSON निकासी र कर हिसाबका लागि कुन temperature उपयुक्त हुन्छ?',
        optionsEn: ['Low (0.0 to 0.2)', 'Very high (1.5)', 'Random every second', 'Negative 5'],
        optionsNe: ['कम (0.0 देखि 0.2)', 'धेरै उच्च (1.5)', 'हरेक सेकेन्ड अनियमित', 'ऋणात्मक ५'],
        correctIndex: 0,
        explanationEn: 'Low temperature favors top-probability deterministic tokens, reducing format drift and surprise wording.',
        explanationNe: 'कम temperature ले सबैभन्दा भरपर्दो टोकन छान्ने हुँदा ढाँचा बिग्रन पाउँदैन।',
      },
      {
        id: 'q4-21-2',
        questionEn: 'What does Top-p (nucleus sampling) do?',
        questionNe: 'Top-p (nucleus sampling) ले के गर्छ?',
        optionsEn: [
          'Limits choices to the smallest set of top tokens summing to probability p',
          'Deletes the user prompt',
          'Forces every answer to be 10 words',
          'Translates English to Nepali automatically',
        ],
        optionsNe: [
          'कुल सम्भावना p पुग्ने सबैभन्दा सानो शीर्ष टोकन समूह मात्र छान्छ',
          'प्रश्न मेटाउँछ',
          'उत्तर १० शब्दमा सीमित गर्छ',
          'स्वतः नेपालीमा अनुवाद गर्छ',
        ],
        correctIndex: 0,
        explanationEn: 'Top-p cuts off tiny low-probability tail words that can cause weird or nonsensical phrasing.',
        explanationNe: 'Top-p ले अत्यन्त कमजोर र असंगत शब्दहरू छनोटबाट बाहिर राख्छ।',
      },
      {
        id: 'q4-21-3',
        questionEn: 'Does setting Temperature to 0 guarantee zero factual hallucinations?',
        questionNe: 'के Temperature 0 राख्दा गलत दाबी (hallucination) कहिल्यै हुँदैन?',
        optionsEn: [
          'No—it makes outputs consistent, not automatically factually true',
          'Yes, it verifies every website automatically',
          'Yes, it adds live internet search automatically',
          'Yes, it updates laws automatically',
        ],
        optionsNe: [
          'होइन—यसले उत्तर स्थिर बनाउँछ, स्वतः सत्य बनाउँदैन',
          'हो, यसले सबै वेबसाइट जाँच्छ',
          'हो, यसले इन्टरनेट खोज थप्छ',
          'हो, यसले कानुन अद्यावधिक गर्छ',
        ],
        correctIndex: 0,
        explanationEn: 'A model can consistently repeat a misconception at temperature 0; RAG and human checks remain vital.',
        explanationNe: 'Temperature 0 मा पनि मोडलले एउटै गलत उत्तर दोहोर्याउन सक्छ; स्रोत जाँच जरुरी छ।',
      },
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
];
