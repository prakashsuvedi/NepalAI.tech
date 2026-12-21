import { Language } from '../types';

export interface Translations {
  nav: {
    home: string;
    directory: string;
    daily: string;
    free: string;
    consulting: string;
    compliance: string;
    caseStudies: string;
    services: string;
    toolsDirectory: string;
    freeTools: string;
    automation: string;
    dailyTools: string;
    studio: string;
    stackCalculator: string;
    bookConsultation: string;
    adminPanel: string;
    toggleTheme: string;
    switchLanguage: string;
    selectedTools: string;
    zenMode: string;
    exitZenMode: string;
  };
  hero: {
    liveStudioPill: string;
    primaryCta: string;
    secondaryCta: string;
    liveSandboxTitle: string;
    launchStudioCta: string;
    activePreset: string;
    samplePrompt: string;
    backendStack: string;
  };
  about: {
    badge: string;
    title: string;
    subtitle: string;
    missionHeading: string;
    missionBody: string;
    visionHeading: string;
    visionBody: string;
    pillarsTitle: string;
    pillar1Title: string;
    pillar1Desc: string;
    pillar2Title: string;
    pillar2Desc: string;
    pillar3Title: string;
    pillar3Desc: string;
    pillar4Title: string;
    pillar4Desc: string;
    stats: {
      stat1Val: string;
      stat1Label: string;
      stat2Val: string;
      stat2Label: string;
      stat3Val: string;
      stat3Label: string;
      stat4Val: string;
      stat4Label: string;
    };
    techStackHeading: string;
  };
  studioBanner: {
    badge: string;
    title: string;
    subtitle: string;
    openStudio: string;
    exploreAll: string;
    features: {
      videoTitle: string;
      videoDesc: string;
      voiceTitle: string;
      voiceDesc: string;
      chatTitle: string;
      chatDesc: string;
      ocrTitle: string;
      ocrDesc: string;
    };
  };
  caseStudies: {
    badge: string;
    title: string;
    subtitle: string;
    filterAll: string;
    viewDetails: string;
    keyMetric: string;
    clientLabel: string;
    durationLabel: string;
  };
  consulting: {
    badge: string;
    title: string;
    subtitle: string;
    bookAdvisory: string;
    deliverablesLabel: string;
    idealForLabel: string;
    startingFrom: string;
    durationLabel: string;
    popularBadge: string;
  };
  tools: {
    badge: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    paymentFilterLabel: string;
    allPayments: string;
    esewaKhalti: string;
    dollarCard: string;
    freeTier: string;
    worksDirectly: string;
    needsVpn: string;
    addToStack: string;
    inStack: string;
    viewStack: string;
    visitOfficial: string;
    toolsFound: string;
  };
  dailyTools: {
    badge: string;
    title: string;
    subtitle: string;
    tabLetter: string;
    tabUnicode: string;
    tabTax: string;
    tabMarket: string;
    tabWorkflow: string;
  };
  automation: {
    badge: string;
    title: string;
    subtitle: string;
    pipelineSimulatorTitle: string;
    workflowPills: {
      whatsappCrm: string;
      docOcr: string;
      meetingVoice: string;
      marketAlerts: string;
      citizenGov: string;
    };
  };
  faq: {
    badge: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    paymentGuideCardTitle: string;
    paymentGuideCardDesc: string;
    consultingGuideCardTitle: string;
    consultingGuideCardDesc: string;
    noResults: string;
    clearSearch: string;
    stillQuestions: string;
    stillQuestionsSub: string;
    contactSupport: string;
  };
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    directTitle: string;
    directSubtitle: string;
    emailLabel: string;
    emailVal: string;
    whatsappLabel: string;
    whatsappVal: string;
    officeLabel: string;
    officeVal: string;
    hoursLabel: string;
    hoursVal: string;
    whatsappChatBtn: string;
    successTitle: string;
    successMessage: string;
    sendAnother: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailInputLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    orgLabel: string;
    orgPlaceholder: string;
    serviceLabel: string;
    serviceOptionDefault: string;
    budgetLabel: string;
    budgetOptionDefault: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
  };
  footer: {
    tagline: string;
    rights: string;
    quickLinks: string;
    studioPlatform: string;
    contactUs: string;
    nepalLocations: string;
    privacyPolicy: string;
  };
  backToTop: {
    label: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      directory: 'Tools Directory',
      daily: 'Daily AI',
      free: 'Free AI & News',
      consulting: 'Consulting',
      compliance: 'Compliance & FAQ',
      caseStudies: 'Case Studies',
      services: 'Consulting',
      toolsDirectory: 'AI Tools Directory',
      freeTools: 'Free APIs & Data',
      automation: 'AI Automation',
      dailyTools: 'Daily AI Tools',
      studio: 'NepalAI Studio',
      stackCalculator: 'Stack Calculator',
      bookConsultation: 'Book Consultation',
      adminPanel: 'Admin Panel',
      toggleTheme: 'Toggle theme',
      switchLanguage: 'नेपाली',
      selectedTools: 'Selected Tools',
      zenMode: 'Zen Reading Mode',
      exitZenMode: 'Exit Zen Mode',
    },
    hero: {
      liveStudioPill: 'NepalAI Platform',
      primaryCta: 'Explore Services',
      secondaryCta: 'View Utilities',
      liveSandboxTitle: 'Live Utility Preview',
      launchStudioCta: 'Open Studio',
      activePreset: 'Active Utility',
      samplePrompt: 'Interactive Preview',
      backendStack: 'Verified Local Rails',
    },
    about: {
      badge: 'Nepal-First Architecture',
      title: 'Engineered for Nepal’s Daily Workflows',
      subtitle:
        'Local payment settlement, native Devanagari models, and regulatory compliance on reliable infrastructure.',
      missionHeading: 'Our Mission',
      missionBody:
        'Building reliable AI systems that preserve Nepali languages, citizen privacy, and institutional compliance.',
      visionHeading: 'Enterprise Execution',
      visionBody:
        'Empowering banks, government agencies, and businesses with compliant AI systems.',
      pillarsTitle: 'Four Core Pillars',
      pillar1Title: 'Devanagari Intelligence',
      pillar1Desc:
        'Vernacular language models, Devanagari OCR, and natural voice synthesis.',
      pillar2Title: 'Local Payment Rails',
      pillar2Desc:
        'Direct NPR settlements and official VAT invoicing via eSewa, Khalti, and FonePay.',
      pillar3Title: 'Regulatory Grounding',
      pillar3Desc:
        'Grounded in Nepal Rastra Bank foreign exchange directives and IRD tax rules.',
      pillar4Title: 'Data Privacy & Control',
      pillar4Desc:
        'Clear privacy isolation with zero vendor lock-in for learners and organizations.',
      stats: {
        stat1Val: '21+',
        stat1Label: 'Verified Tools',
        stat2Val: 'NRB',
        stat2Label: 'Live Forex',
        stat3Val: '2081/82',
        stat3Label: 'Tax Engine',
        stat4Val: 'NPR',
        stat4Label: 'Local Billing',
      },
      techStackHeading: 'Infrastructure Standards',
    },
    studioBanner: {
      badge: 'Multimodal Studio',
      title: 'Creative & Intelligence Studio',
      subtitle:
        'Production tools for video, Devanagari neural voice, and document extraction.',
      openStudio: 'Open Studio',
      exploreAll: 'View All Tools',
      features: {
        videoTitle: 'Sora-2 Video Director',
        videoDesc: 'High-definition video generation with prompt-guided motion.',
        voiceTitle: 'Devanagari Neural Voice',
        voiceDesc: 'Natural 24kHz Nepali speech synthesis and voice cloning.',
        chatTitle: 'HamroAI Assistant',
        chatDesc: 'Bilingual Devanagari and English assistant grounded in Nepal regulations.',
        ocrTitle: 'Document OCR',
        ocrDesc: 'Structured extraction from Nepali citizenship, land titles, and bills.',
      },
    },
    caseStudies: {
      badge: 'Case Studies',
      title: 'Proven Implementations',
      subtitle:
        'Production systems delivered for commercial banks, government bodies, and businesses.',
      filterAll: 'All Domains',
      viewDetails: 'View Details',
      keyMetric: 'Primary Impact',
      clientLabel: 'Sector',
      durationLabel: 'Timeline',
    },
    consulting: {
      badge: 'Enterprise Advisory',
      title: 'AI Consulting & Architecture Services',
      subtitle:
        'Senior engineers in Kathmandu delivering fixed-scope sprints with full IP transfer.',
      bookAdvisory: 'Schedule Consultation',
      deliverablesLabel: 'Key Deliverables',
      idealForLabel: 'Ideal For',
      startingFrom: 'Starting at',
      durationLabel: 'Timeline',
      popularBadge: 'Most Popular',
    },
    tools: {
      badge: 'Nepal Ecosystem Directory',
      title: 'Verified AI Tools & Payment Directory',
      subtitle:
        'Comprehensive guide to AI tools verified for direct Nepal connectivity, eSewa/Khalti enablement, and dollar card limits.',
      searchPlaceholder: 'Search AI tools by name, task, or payment method...',
      allCategories: 'All Categories',
      paymentFilterLabel: 'Payment Compatibility',
      allPayments: 'All Payment Methods',
      esewaKhalti: 'eSewa / Khalti Supported',
      dollarCard: 'Nepal $500 Dollar Card',
      freeTier: 'Generous Free Tier',
      worksDirectly: 'Direct Nepal IP Access',
      needsVpn: 'Requires Proxy / VPN',
      addToStack: 'Add to Stack',
      inStack: 'In Stack',
      viewStack: 'Review AI Stack',
      visitOfficial: 'Official Site',
      toolsFound: 'tools available',
    },
    dailyTools: {
      badge: 'Essential Daily AI Utilities',
      title: 'Practical AI Tools for Daily Nepali Life',
      subtitle:
        'Instant, browser-ready utilities crafted for citizens, freelancers, students, and businesses in Nepal — with zero setup required.',
      tabLetter: 'Formal Letter Builder',
      tabUnicode: 'Devanagari Polish',
      tabTax: 'Dollar Card & Tax',
      tabMarket: 'Kalimati Produce',
      tabWorkflow: 'Automation Blueprint',
    },
    automation: {
      badge: 'Smart Workflow Automation',
      title: 'Automated AI Pipelines for Nepal Workflows',
      subtitle:
        'Eliminate repetitive manual tasks across WhatsApp, Nepali document OCR, voice meeting minutes, and financial alerts with zero-code AI triggers.',
      pipelineSimulatorTitle: 'Interactive Nepal Workflow Simulator',
      workflowPills: {
        whatsappCrm: 'WhatsApp / Viber Order Bot',
        docOcr: 'Nagarikta & Bill OCR to Sheets',
        meetingVoice: 'Nepali Voice-to-Action Items',
        marketAlerts: 'Kalimati & NEPSE Auto-Broadcaster',
        citizenGov: 'Sarkari Sahayata Checklist Bot',
      },
    },
    faq: {
      badge: 'Clear Answers for Nepal',
      title: 'Frequently Asked Questions',
      subtitle:
        'Everything you need to know about paying for AI tools in Nepal, eSewa/Khalti support, enterprise consulting, and sovereign Devanagari models.',
      searchPlaceholder: 'Search questions by keyword, topic, or payment method...',
      paymentGuideCardTitle: 'eSewa / Khalti vs. Dollar Card',
      paymentGuideCardDesc:
        'Global AI tools typically require a $500 NRB Dollar Card. Use NepalAI Studio (studio.nepalai.tech) for direct NPR billing via FonePay and local wallets.',
      consultingGuideCardTitle: '2-Week Enterprise MVP Sprint',
      consultingGuideCardDesc:
        'We scope, build, test, and deploy customized AI architectures on-premise or cloud for Nepali banks and enterprises under NDA.',
      noResults: 'No questions match your current search criteria.',
      clearSearch: 'Clear search and show all questions',
      stillQuestions: 'Have a specific technical or institutional question?',
      stillQuestionsSub:
        'Our Kathmandu-based AI architects are available for a direct technical consultation or custom scoping call.',
      contactSupport: 'Schedule Free Discovery Call',
    },
    contact: {
      badge: 'Start Your AI Project',
      title: 'Get in Touch with NepalAI',
      subtitle:
        'Discuss your enterprise AI initiative, request an on-premise architecture consultation, or explore custom Devanagari model training.',
      directTitle: 'Direct Contact & Physical Hubs',
      directSubtitle: 'Connect directly with our engineering architects across Nepal.',
      emailLabel: 'Official Correspondence',
      emailVal: 'contact@nepalai.tech',
      whatsappLabel: 'Direct WhatsApp Support',
      whatsappVal: '+977-9800000000',
      officeLabel: 'Primary Hubs',
      officeVal: 'Kathmandu, Lalitpur & Pokhara, Nepal',
      hoursLabel: 'Consulting Hours',
      hoursVal: 'Sun – Fri: 9:00 AM – 6:00 PM NPT',
      whatsappChatBtn: 'Chat on WhatsApp',
      successTitle: 'Inquiry Submitted Successfully!',
      successMessage:
        'Dhanyabad! Our senior AI consultant will review your project requirements and get back to you within 24 business hours.',
      sendAnother: 'Submit Another Inquiry',
      formTitle: 'Schedule Technical Advisory & Scoping',
      formSubtitle: 'Fill in your project details below for a prompt, confidential response.',
      nameLabel: 'Full Name *',
      namePlaceholder: 'e.g., Aarav Sharma',
      emailInputLabel: 'Work / Personal Email *',
      emailPlaceholder: 'aarav@organization.com.np',
      phoneLabel: 'Phone / WhatsApp',
      phonePlaceholder: '+977-98XXXXXXXX',
      orgLabel: 'Organization / Company',
      orgPlaceholder: 'e.g., Himalayan FinTech Ltd.',
      serviceLabel: 'Area of Interest / Service',
      serviceOptionDefault: 'Select an AI Service or Solution...',
      budgetLabel: 'Estimated Project Budget',
      budgetOptionDefault: 'Select Budget Range...',
      messageLabel: 'Project Requirements / Problem Statement *',
      messagePlaceholder: 'Briefly describe your objectives, existing data infrastructure, or desired AI pipeline...',
      submitBtn: 'Send Consultation Request',
      submittingBtn: 'Transmitting Request...',
    },
    footer: {
      tagline:
        'Nepal’s bilingual AI academy, everyday utility suite, and technical advisory platform — built for local languages, payments, and privacy.',
      rights: 'All rights reserved. Built for Nepal by Scamspike Solutions.',
      quickLinks: 'Navigation',
      studioPlatform: 'NepalAI Platform',
      contactUs: 'Direct Inquiries',
      nepalLocations: 'Kathmandu, Lalitpur & Pokhara, Nepal',
      privacyPolicy: 'Privacy Policy',
    },
    backToTop: {
      label: 'Back to top',
    },
  },
  ne: {
    nav: {
      home: 'गृहपृष्ठ',
      directory: 'टुल्स डाइरेक्टरी',
      daily: 'दैनिक एआई',
      free: 'निःशुल्क एआई र समाचार',
      consulting: 'परामर्श सेवा',
      compliance: 'नियम तथा मद्दत',
      caseStudies: 'केस स्टडीज',
      services: 'परामर्श सेवाहरू',
      toolsDirectory: 'टुल्स डाइरेक्टरी',
      freeTools: 'निःशुल्क एआई र डेटा',
      automation: 'अटोमेसन',
      dailyTools: 'दैनिक टुल्स',
      studio: 'नेपाल एआई स्टुडियो',
      stackCalculator: 'स्ट्याक क्याल्कुलेटर',
      bookConsultation: 'निःशुल्क परामर्श',
      adminPanel: 'कन्फिग प्यानल',
      toggleTheme: 'थिम परिवर्तन गर्नुहोस्',
      switchLanguage: 'English',
      selectedTools: 'छानिएका टुल्स',
      zenMode: 'ध्यान / पठन मोड',
      exitZenMode: 'जेन मोड बन्द गर्नुहोस्',
    },
    hero: {
      liveStudioPill: 'नेपालएआई प्लेटफर्म',
      primaryCta: 'सेवाहरू हेर्नुहोस्',
      secondaryCta: 'टुल्स डाइरेक्टरी',
      liveSandboxTitle: 'प्रत्यक्ष उपयोगिता पूर्वावलोकन',
      launchStudioCta: 'स्टुडियो खोल्नुहोस्',
      activePreset: 'सक्रिय टुल',
      samplePrompt: 'पूर्वावलोकन परिदृश्य',
      backendStack: 'स्थानीय पूर्वाधार',
    },
    about: {
      badge: 'नेपाल अनुकूल प्रविधि',
      title: 'नेपालको भाषा र दैनिक काम अनुसार निर्मित',
      subtitle:
        'स्थानीय भुक्तानी प्रणाली, देवनागरी भाषा प्रविधि र राष्ट्र बैंक नियम अनुकूल भरपर्दो संरचना।',
      missionHeading: 'हाम्रो उद्देश्य',
      missionBody:
        'नेपाली भाषा, प्रयोगकर्ताको गोपनीयता र संस्थागत नियमको सम्मान गर्दै सरल र भरपर्दो एआई प्रणाली निर्माण गर्नु।',
      visionHeading: 'संस्थागत कार्यान्वयन',
      visionBody:
        'बैंक, वित्तीय संस्था र नेपाली व्यवसायहरूका लागि सुरक्षित र व्यावहारिक एआई प्रणाली।',
      pillarsTitle: '४ मुख्य आधारहरू',
      pillar1Title: 'देवनागरी भाषा प्रविधि',
      pillar1Desc:
        'नेपाली भाषा मोडल, देवनागरी कागजात OCR र प्राकृतिक नेपाली आवाज।',
      pillar2Title: 'स्थानीय भुक्तानी (NPR)',
      pillar2Desc:
        'eSewa, Khalti र FonePay मार्फत सिधै रुपैयाँमा भ्याट बिलिङ।',
      pillar3Title: 'नियमन र कर अनुपालन',
      pillar3Desc:
        'नेपाल राष्ट्र बैंकको विदेशी मुद्रा दर र आन्तरिक राजस्व कर नियमसँग मिल्ने प्रणाली।',
      pillar4Title: 'निजी डेटा सुरक्षा',
      pillar4Desc:
        'प्रत्येक प्रयोगकर्ता र संस्थाको डेटा पूर्ण सुरक्षा र गोपनीयता नियन्त्रणमा।',
      stats: {
        stat1Val: '२१+',
        stat1Label: 'प्रमाणित टुल्स',
        stat2Val: 'NRB',
        stat2Label: 'विदेशी मुद्रा दर',
        stat3Val: '२०८१/८२',
        stat3Label: 'आयकर इन्जिन',
        stat4Val: 'NPR',
        stat4Label: 'स्थानीय बिलिङ',
      },
      techStackHeading: 'प्रमाणित प्राविधिक मापदण्डहरू',
    },
    studioBanner: {
      badge: 'मल्टिमोडल स्टुडियो',
      title: 'रचनात्मक तथा व्यावसायिक स्टुडियो',
      subtitle:
        'भिडियो, नेपाली आवाज र कागजात OCR — नेपाली सिर्जनाकर्ता र व्यवसायहरूका लागि।',
      openStudio: 'स्टुडियो सुरु गर्नुहोस्',
      exploreAll: 'सबै टुल्स',
      features: {
        videoTitle: 'सोरा-२ भिडियो स्टुडियो',
        videoDesc: 'प्रम्प्टमा आधारित उच्च गुणस्तरीय भिडियो निर्माण।',
        voiceTitle: 'देवनागरी न्युरल आवाज',
        voiceDesc: 'प्राकृतिक नेपाली आवाज र टेक्स्ट-टु-स्पीच।',
        chatTitle: 'हाम्रो एआई सहायक',
        chatDesc: 'नेपाली कानुनी र कर नियम बुझ्ने द्विभाषिक सहायक।',
        ocrTitle: 'कागजात OCR',
        ocrDesc: 'नागरिकता, लालपुर्जा र बिलको स्वचालित डिजिटल विवरण।',
      },
    },
    caseStudies: {
      badge: 'सफल परियोजनाहरू',
      title: 'व्यावहारिक कार्यान्वयनहरू',
      subtitle:
        'बैंक, सरकारी निकाय र व्यवसायहरूमा प्रत्यक्ष रूपमा प्रयोगमा रहेका प्रणालीहरू।',
      filterAll: 'सबै क्षेत्र',
      viewDetails: 'विवरण हेर्नुहोस्',
      keyMetric: 'प्रमुख नतिजा',
      clientLabel: 'क्षेत्र',
      durationLabel: 'अवधि',
    },
    consulting: {
      badge: 'NPR र USD मा परामर्श',
      title: 'संस्थागत एआई परामर्श र निर्माण सेवा',
      subtitle:
        'काठमाडौंस्थित अनुभवी इन्जिनियरहरूसँग प्रत्यक्ष प्राविधिक सहकार्य र पूर्ण कोड स्वामित्व।',
      bookAdvisory: 'परामर्श बुक गर्नुहोस्',
      deliverablesLabel: 'मुख्य नतिजाहरू',
      idealForLabel: 'कसका लागि उपयुक्त',
      startingFrom: 'सुरुवाती शुल्क',
      durationLabel: 'समयावधि',
      popularBadge: 'सबैभन्दा लोकप्रिय',
    },
    tools: {
      badge: 'नेपाल पहुँच र भुक्तानी गाइड',
      title: 'प्रमाणित एआई टुल्स डाइरेक्टरी',
      subtitle:
        'नेपालबाट सिधै चल्ने, eSewa/Khalti समर्थन र डलर कार्ड बिना वा $५०० सीमाभित्र चल्ने प्रमुख एआई टुल्सको तुलना।',
      searchPlaceholder: 'टुलको नाम, काम वा भुक्तानी विधिबाट खोज्नुहोस्...',
      allCategories: 'सबै श्रेणी',
      paymentFilterLabel: 'भुक्तानी सुविधा',
      allPayments: 'सबै विधि',
      esewaKhalti: 'eSewa / Khalti समर्थित',
      dollarCard: 'नेपाल $५०० डलर कार्ड',
      freeTier: 'निःशुल्क चल्ने',
      worksDirectly: 'नेपालबाट सिधै चल्ने',
      needsVpn: 'भीपीएन आवश्यक',
      addToStack: 'स्ट्याकमा थप्नुहोस्',
      inStack: 'छानिएको छ',
      viewStack: 'मेरो स्ट्याक हेर्नुहोस्',
      visitOfficial: 'आधिकारिक साइट',
      toolsFound: 'टुल्स उपलब्ध',
    },
    dailyTools: {
      badge: 'दैनिक जीवनका अत्यावश्यक एआई टुल्स',
      title: 'नेपाली जनजीवनका लागि व्यावहारिक एआई उपकरणहरू',
      subtitle:
        'नागरिक, विद्यार्थी, फ्रिलान्सर र व्यवसायीहरूका लागि तुरुन्तै चलाउन सकिने व्यावहारिक नेपाली एआई टुल्स।',
      tabLetter: 'नेपाली निवेदन र सिफारिस',
      tabUnicode: 'देवनागरी व्याकरण शुद्धिकरण',
      tabTax: 'डलर कार्ड र कर क्याल्कुलेटर',
      tabMarket: 'कालिमाटी तरकारी भाउ',
      tabWorkflow: 'अटोमेसन रेसिपी जेनेरेटर',
    },
    automation: {
      badge: 'स्मार्ट कार्यतालिका अटोमेसन',
      title: 'नेपाली परिवेशका लागि निर्मित एआई अटोमेसन पाइपलाइन',
      subtitle:
        'ह्वाट्सएप अर्डर, देवनागरी कागजात ओसीआर, अडियो माइन्युट र बजार मूल्य प्रसारणलाई स्वचालित बनाउनुहोस्।',
      pipelineSimulatorTitle: 'अटोमेसन पाइपलाइन सिमुलेटर',
      workflowPills: {
        whatsappCrm: 'ह्वाट्सएप / भाइबर अर्डर बोट',
        docOcr: 'नागरिकता तथा बिल ओसीआर',
        meetingVoice: 'नेपाली अडियो माइन्युट विश्लेषण',
        marketAlerts: 'कालिमाटी र नेप्से अटो-अलर्ट',
        citizenGov: 'सरकारी सेवा सहयात्री गाइड',
      },
    },
    faq: {
      badge: 'नेपालका लागि स्पष्ट उत्तरहरू',
      title: 'बारम्बार सोधिने प्रश्नहरू (FAQ)',
      subtitle:
        'नेपालमा एआई टुल्सको भुक्तानी, ईसेवा/खल्ती समर्थन, इन्टरप्राइज परामर्श र देवनागरी मोडेलहरूबारे सम्पूर्ण जानकारी।',
      searchPlaceholder: 'शब्द, विषय वा भुक्तानी विधिबाट प्रश्न खोज्नुहोस्...',
      paymentGuideCardTitle: 'eSewa / Khalti र डलर कार्ड',
      paymentGuideCardDesc:
        'विदेशी एआई टुल्सका लागि बैंकको $५०० डलर कार्ड चाहिन्छ। नेपाल एआई स्टुडियो (studio.nepalai.tech) मा FonePay वा स्थानीय वालेटबाट नेपाली रुपैयाँमै भुक्तानी गर्न सकिन्छ।',
      consultingGuideCardTitle: '२-हप्ते इन्टरप्राइज एमभीपी स्प्रिन्ट',
      consultingGuideCardDesc:
        'हामी नेपाली बैंक र संस्थाहरूका लागि कानुनी गोपनीयता सम्झौता (NDA) अन्तर्गत आफ्नै सर्भरमा कस्टम एआई प्रणाली निर्माण र स्थापना गर्दछौं।',
      noResults: 'तपाईंको खोजी अनुसार कुनै प्रश्न फेला परेन।',
      clearSearch: 'खोजी हटाउनुहोस् र सबै प्रश्न हेर्नुहोस्',
      stillQuestions: 'के तपाईंको कुनै विशेष प्राविधिक वा संस्थागत प्रश्न छ?',
      stillQuestionsSub:
        'हाम्रा काठमाडौंमा रहेका एआई आर्किटेक्टहरूसँग प्रत्यक्ष प्राविधिक छलफल वा निःशुल्क परामर्श तालिका मिलाउनुहोस्।',
      contactSupport: 'परामर्श तालिका मिलाउनुहोस्',
    },
    contact: {
      badge: 'एआई परियोजना सुरु गर्नुहोस्',
      title: 'NepalAI सँग सम्पर्क गर्नुहोस्',
      subtitle:
        'तपाईंको संस्थाको एआई आवश्यकता, आफ्नै सर्भरमा स्थापना (On-Premises), वा कस्टम देवनागरी मोडेल तालिमबारे छलफल गर्नुहोस्।',
      directTitle: 'प्रत्यक्ष सम्पर्क तथा भौतिक केन्द्रहरू',
      directSubtitle: 'नेपालभर रहेका हाम्रा इन्जिनियरहरूसँग सिधै जोडिनुहोस्।',
      emailLabel: 'आधिकारिक इमेल',
      emailVal: 'contact@nepalai.tech',
      whatsappLabel: 'ह्वाट्सएप सिधा सम्पर्क',
      whatsappVal: '+977-9800000000',
      officeLabel: 'प्रमुख केन्द्रहरू',
      officeVal: 'काठमाडौं, ललितपुर र पोखरा, नेपाल',
      hoursLabel: 'कार्य समय',
      hoursVal: 'आइतबार – शुक्रबार: बिहान ९:०० – साँझ ६:०० NPT',
      whatsappChatBtn: 'WhatsApp मा च्याट गर्नुहोस्',
      successTitle: 'सम्पर्क अनुरोध सफलतापूर्वक प्राप्त भयो!',
      successMessage:
        'धन्यवाद! हाम्रा वरिष्ठ एआई सल्लाहकारले तपाईंको परियोजनाको विवरण अध्ययन गरी २४ घण्टाभित्र सम्पर्क गर्नुहुनेछ।',
      sendAnother: 'अर्को सन्देश पठाउनुहोस्',
      formTitle: 'प्राविधिक परामर्श तथा स्कोपिङ अनुरोध',
      formSubtitle: 'शीघ्र र गोप्य परामर्शका लागि तल आफ्नो परियोजनाको विवरण भर्नुहोस्।',
      nameLabel: 'पूरा नाम *',
      namePlaceholder: 'जस्तै: आरभ शर्मा',
      emailInputLabel: 'कार्य / व्यक्तिगत इमेल *',
      emailPlaceholder: 'aarav@organization.com.np',
      phoneLabel: 'फोन / ह्वाट्सएप',
      phonePlaceholder: '+977-९८XXXXXXXX',
      orgLabel: 'संस्था / कम्पनी',
      orgPlaceholder: 'जस्तै: हिमालयन फिनटेक प्रा.लि.',
      serviceLabel: 'सेवा / चासोको क्षेत्र',
      serviceOptionDefault: 'सेवा वा समाधान छान्नुहोस्...',
      budgetLabel: 'अनुमानित परियोजना बजेट',
      budgetOptionDefault: 'बजेट दायरा छान्नुहोस्...',
      messageLabel: 'परियोजनाको आवश्यकता / समस्या विवरण *',
      messagePlaceholder: 'तपाईंको उद्देश्य, हालको डेटा पूर्वाधार वा चाहेको एआई प्रणालीबारे छोटकरीमा लेख्नुहोस्...',
      submitBtn: 'परामर्श अनुरोध पठाउनुहोस्',
      submittingBtn: 'पठाउँदैछ...',
    },
    footer: {
      tagline:
        'नेपालको सरल एआई सिकाइ मञ्च, दैनिक उपकरण र संस्थागत परामर्श केन्द्र — नेपाली भाषा, स्थानीय भुक्तानी र गोपनीयता मैत्री।',
      rights: 'सर्वाधिकार सुरक्षित। स्क्यामस्पाइक सोलुसन्सद्वारा नेपालका लागि निर्मित।',
      quickLinks: 'मुख्य खण्डहरू',
      studioPlatform: 'नेपालएआई मञ्च',
      contactUs: 'सिधा सम्पर्क',
      nepalLocations: 'काठमाडौं, ललितपुर र पोखरा, नेपाल',
      privacyPolicy: 'गोपनीयता नीति',
    },
    backToTop: {
      label: 'माथि जानुहोस्',
    },
  },
};
