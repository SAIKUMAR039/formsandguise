import React, { createContext, useContext, useState, useEffect } from "react";

export type LanguageCode = "en" | "ar";

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  short: string;
  dir: "ltr" | "rtl";
}

export const LANGUAGES: LanguageOption[] = [
  { code: "en", label: "English", short: "EN", dir: "ltr" },
  { code: "ar", label: "العربية", short: "AR", dir: "rtl" },
];

export const TRANSLATIONS: Record<LanguageCode, Record<string, string>> = {
  en: {
    // Header & Nav
    systems: "Systems",
    finishes: "Finishes",
    projects: "Projects",
    journal: "Journal",
    contact: "Contact",
    letsTalk: "Let's Talk",

    // Hero Section
    hero1_cap: "Concealed Wooden Doors are modern Identity.",
    hero2_cap: "Rooms in quiet Motion",
    hero3_cap: "Tactile Function Made In Italy",
    hero4_cap: "Perfect Spatial division & rhythm of light with our minimal Sliding systems",
    hero5_cap: "Italian Craftsmanship for U.A.E",
    hero6_cap: "Light held in Stillness",
    hero7_cap: "Bespoke Solutions",
    hero8_cap: "Ultra Slim Shower Partitions",
    hero9_cap: "Your Wardrobe redefined",

    // Arched Grid & Statement
    formsTruth: "FORMS gives you the truth of the OBJECT",
    guiseTruth: "GUISE gives you the truth of the EXPERIENCE",
    craftedIntro:
      "Born from a passion for minimalist architecture and Italian Artisanal heritage, Forms & Guise provide the UAE's most discerning clients with a curated selection of Concealed doors systems, Luxury door hardware, Glass & Modular systems that bridge the gap between ENGINEERING and ART.",
    welcomeStandard: "Welcome to the new standard of Architectural Elegance in the UAE",

    // Arched Collection Titles & Subtitles
    cat1_title: "Concealed Doors",
    cat1_sub: "Hinged · Pivot · Acoustic",

    cat2_title: "Sliding Systems",
    cat2_sub: "Pocket · Synchro · Rotoslide",

    cat3_title: "Shower Partitions",
    cat3_sub: "Hinged · Sliding · Pivot",

    cat4_title: "Glass Doors",
    cat4_sub: "Hinged · Pivot · Partitions",

    cat5_title: "Modular Systems",
    cat5_sub: "Boiserie · Free Stand · Structures",

    cat6_title: "Armadio",
    cat6_sub: "Walkins · Wardrobes · Pensiles",

    cat7_title: "Door Hardware",
    cat7_sub: "Lever · Pull · Hinges · Locks",

    cat8_title: "Glass Hardware",
    cat8_sub: "Lever · Pull · Hinges · Locks",

    cat9_title: "Special Applications",
    cat9_sub: "Pocketspaces",

    // Section Titles
    designJournal: "Design Journal",
    trueDesignTitle1: "True Design Is Not Born by Chance",
    trueDesignTitle2: "It's A Perfect Creative form of Aesthetics & Functionality",
    trueDesignNarrative1: "Every extraordinary space is an exercise in precision.",
    trueDesignNarrative2: "Great spaces are rarely the work of a single hand. As dedicated solution provider, we tap into an extensive network of manufacturers with bespoke craftsmen to assemble the idea for your project—guiding your inspiration seamlessly, orchestrating the precise alignment of material, form, and craft required to steward an architectural vision from conception to completion.",
    trueDesignNarrative3: "Step into our world, where your vision takes enduring form.",
    experienceWithUs: "EXPERIENCE WITH US",
    howWeWork: "HOW WE WORK",
    knowOurDna: "KNOW OUR DNA",
    ourFeaturedProjects: "Our Featured Projects",
    faqTitle: "Frequently Asked Questions",

    // Manifesto
    manifestoHeadline: "We do not make doors.",
    manifestoBody: "We make the moments between rooms — the pause, the pivot, the near-silent movement of weight on a bearing so precise you forget it exists.",
    partnerStatement: "A partner to design visionaries where elegance meets functionality",
    italyHeartbeat: "Italy is the world's heartbeat for design, and it is the exclusive source of our collections. We partner with factories of uncompromising Craftsmanship, Architectural Innovation, patented technology in northern Italy & bring the 100% Made In Italy seal to the Middle East.",
    ourPhilosophy: "Our Philosophy: Uncompromising Craftsmanship; Tactile Experience; Architectural Innovation & \"La Bellezza Funzionale\"",

    // Contact & Forms
    beginInquiry: "Begin an inquiry.",
    contactSubtitle: "A sample request or site consultation or project inquiry – our product leaders will get back to you in 24Hrs to help you in the process.",
    showroomVisit: "Showroom Visit",
    siteConsultation: "Site Consultation",
    sampleRequests: "Sample Requests",
    projectsInquiry: "Projects Inquiry",
    submitInquiry: "Submit Inquiry",
    replyTime: "REPLY TIME",
    coverage: "COVERAGE",
    atelier: "ATELIER",
    address: "ADDRESS",

    // General CTAs & Buttons
    catalogue: "Catalogue",
    exploreCollection: "Explore Collection →",
    discoverMore: "Discover More",
    requestSample: "Request Sample Spec →",
    inquireProject: "Inquire For Project",
    requestCad: "Request CAD / DWG Drawings & BIM",
    viewMatrix: "View Technical Matrix",
    prevSub: "PREVIOUS SUB-SYSTEM",
    nextSub: "NEXT SUB-SYSTEM",
    backToCatalogue: "Back to Main Catalogue",
    backToCategory: "Back to Category",
    allRightsReserved: "Forms & Guise. All rights reserved.",
    italianSystems: "100% Italian Architectural & Modular Systems.",
    searchPlaceholder: "Search concealed doors, sliding systems, hinges...",
    exploreSubSystem: "Explore Sub-System",
    architecturalNotes: "Architectural Specification Notes",
    characteristics: "Key System Characteristics",
    qualityGuarantee: "GUARANTEED QUALITY & TESTING",
    applicationGallery: "ARCHITECTURAL APPLICATION GALLERY",
    finishesTitle: "Architectural Finishes & PVD Metallurgy",
    finishesDesc: "Curated PVD vacuum deposition coatings, electro-anodized aluminium, and rare hand-finished patinas engineered for extreme durability.",
    projectsTitle: "Architectural Portfolio",
    projectsDesc: "Curated private residences, luxury hospitality suites, and commercial towers across Dubai, Abu Dhabi, and the GCC.",
    journalTitle: "Design Journal & Monograph",
    journalDesc: "Insights into minimalist architecture, Italian ironmongery engineering, and spatial acoustics.",
    contactTitle: "Atelier & Consultation",
    collections: "Collections",
    hardware: "Hardware",
    studio: "Studio",

    // Bento Intro
    featured2026: "Featured · 2026",
    signatureTag: "Signature",
    concealedPivotTitle: "The concealed pivot.",
    slidingTag: "Sliding",
    roomsInMotionTitle: "Rooms in motion.",
    hardwareTag: "Hardware",
    blackenedBrassTitle: "Blackened brass.",

    // Blog Carousel
    journalSectionHeader: "§ IV — Journal",
    notesFromWorkshop: "Notes from the workshop.",
    minRead: "min read",

    // Newsletter
    correspondenceHeader: "§ VI — Correspondence",
    joinOurNewsletter: "Join our newsletter.",
    newsletterSub: "Seasonal dispatches on materials, detailing and new work. No noise.",
    nameLabel: "*Name",
    emailLabel: "*Email",
    companyLabel: "*Company",
    joinBtn: "Join",
    subscribedBtn: "Subscribed",

    // Contact Hub
    directContact: "Direct Contact",
    showroomOffice: "SHOWROOM & OFFICE",
    phoneConsultation: "PHONE CONSULTATION",
    emailEnquiries: "EMAIL ENQUIRIES",
    fullName: "Full name",
    companyStudio: "Company / studio",
    phoneField: "Phone",
    projectBrief: "Project brief",
    projectBriefPlaceholder: "Tell us about openings, timeline and any references…",
    dropzoneText: "Drop drawings, PDFs or images — up to 6 files",
    orClickBrowse: "or click to browse",
    receivedOk: "Received",

    // Sticky Bar
    talkButton: "Let's talk",
  },

  ar: {
    // Header & Nav
    systems: "الأنظمة",
    finishes: "اللمسات الأخيرة",
    projects: "المشاريع",
    journal: "المجلة",
    contact: "اتصل بنا",
    letsTalk: "تحدث معنا",

    // Hero Section
    hero1_cap: "الأبواب الخشبية المخفية هي الهوية الحديثة.",
    hero2_cap: "غرف في حركة هادئة",
    hero3_cap: "الوظيفة الملموسة صنع في إيطاليا",
    hero4_cap: "تقسيم مكاني مثالي وإيقاع الضوء مع أنظمة السحب الحد الأدنى",
    hero5_cap: "الحرفية الإيطالية لدولة الإمارات العربية المتحدة",
    hero6_cap: "الضوء المحفوظ في الهدوء",
    hero7_cap: "حلول حسب الطلب",
    hero8_cap: "فواصل الدش فائقة النحافة",
    hero9_cap: "خزانتك بمفهوم جديد",

    // Arched Grid & Statement
    formsTruth: "FORMS تمنحك حقيقة العنصر المعماري",
    guiseTruth: "GUISE تمنحك حقيقة التجربة الحركية",
    craftedIntro:
      "نبعت Forms & Guise من الشغف بالعمارة البسيطة والتراث الحرفي الإيطالي، لتقدم لعملائها في الإمارات مجموعة منتقاة من الأبواب المخفية، الإكسسوارات الفاخرة، والأنظمة الزجاجية التي تجمع بين الهندسة والفن.",
    welcomeStandard: "أهلاً بك في المعيار الجديد للأناقة المعمارية في الإمارات",

    // Arched Collection Titles & Subtitles
    cat1_title: "الأبواب المخفية",
    cat1_sub: "مفصلات · محور · عازل للصوت",

    cat2_title: "أنظمة السحب",
    cat2_sub: "جداري · متزامن · روتوسلايد",

    cat3_title: "قواطع الدش",
    cat3_sub: "مفصلات · سحب · محور",

    cat4_title: "الأبواب الزجاجية",
    cat4_sub: "مفصلات · محور · قواطع",

    cat5_title: "الأنظمة النمطية",
    cat5_sub: "بوايزري · قائم بذاته · هياكل",

    cat6_title: "أرماديو (Armadio)",
    cat6_sub: "غرف ملابس · خزائن · وحدات معلقة",

    cat7_title: "إكسسوارات الأبواب",
    cat7_sub: "مقابض · سحب · مفصلات · أقفال",

    cat8_title: "إكسسوارات الزجاج",
    cat8_sub: "مقابض · مفصلات · أقفال",

    cat9_title: "تطبيقات خاصة",
    cat9_sub: "بوكيت سبيسز (Pocketspaces)",

    // Section Titles
    designJournal: "مجلة التصميم",
    trueDesignTitle1: "التصميم الحقيقي لا يولد صدفة",
    trueDesignTitle2: "إنه التناغم الإبداعي الأمثل بين الجمالية والوظيفة",
    trueDesignNarrative1: "كل مساحة استثنائية هي تمرين في الدقة والكمال.",
    trueDesignNarrative2: "المساحات الرائعة نادراً ما تكون نتاج يد واحدة. كمزود حلول متخصص، نتصل بشبكة واسعة من المصانع والحرفيين لتجسيد فكرة مشروعك.",
    trueDesignNarrative3: "ادخل إلى عالمنا، حيث تتخذ رؤيتك شكلاً معماريًا خالدًا.",
    experienceWithUs: "تجربتك معنا",
    howWeWork: "كيف نعمل",
    knowOurDna: "تعرف على هويتنا (DNA)",
    ourFeaturedProjects: "مشاريعنا المميزة",
    faqTitle: "الأسئلة الشائعة",

    // Manifesto
    manifestoHeadline: "نحن لا نصنع مجرد أبواب.",
    manifestoBody: "نحن نصنع اللحظات الفاصلة بين الغرف — التوقف، الدوران، والحركة السلسة الهادئة للوزن على محاور فائقة الدقة تجعلك تنسى وجودها.",
    partnerStatement: "شريك للمبدعين والمصممين حيث تلتقي الأناقة مع الوظيفة",
    italyHeartbeat: "إيطاليا هي نبض العالم في التصميم، وهي المصدر الحصري لمجموعاتنا. نحن نتشارك مع مصانع ذات حرفية عالية وتكنولوجيا موثقة في شمال إيطاليا لننقل ختم \"صنع في إيطاليا 100%\" إلى الشرق الأوسط.",
    ourPhilosophy: "فلسفتنا: حرفية لا تقبل المساومة؛ تجربة ملموسة؛ ابتكار معماري والجمال الوظيفي",

    // Contact & Forms
    beginInquiry: "ابدأ الاستفسار.",
    contactSubtitle: "سواء كان طلب عينة أو استشارة موقع أو استفسار عن مشروع – سيتواصل معك مهندسونا خلال 24 ساعة.",
    showroomVisit: "زيارة المعرض",
    siteConsultation: "استشارة الموقع",
    sampleRequests: "طلب عينات",
    projectsInquiry: "استفسار مشروع",
    submitInquiry: "إرسال الطلب",
    replyTime: "وقت الرد",
    coverage: "التغطية",
    atelier: "المعرض",
    address: "العنوان",

    // General CTAs & Buttons
    catalogue: "الكتالوج",
    exploreCollection: "استكشف المجموعة ←",
    discoverMore: "اكتشف المزيد",
    requestSample: "طلب مواصفات العينة ←",
    inquireProject: "طلب استفسار للمشروع",
    requestCad: "طلب رسومات CAD / DWG و BIM",
    viewMatrix: "عرض جدول المواصفات الفنية",
    prevSub: "النظام الفرعي السابق",
    nextSub: "النظام الفرعي التالي",
    backToCatalogue: "العودة إلى الكتالوج الرئيسي",
    backToCategory: "العودة إلى الفئة",
    allRightsReserved: "Forms & Guise. جميع الحقوق محفوظة.",
    italianSystems: "أنظمة معمارية ونمطية إيطالية 100%.",
    searchPlaceholder: "ابحث في الأبواب المخفية، أنظمة السحب، المفصلات...",
    exploreSubSystem: "استكشف النظام الفرعي",
    architecturalNotes: "ملاحظات المواصفات المعمارية",
    characteristics: "المميزات الرئيسية للنظام",
    qualityGuarantee: "جودة واختبارات مضمونة",
    applicationGallery: "معرض التطبيقات المعمارية",
    finishesTitle: "اللمسات المعمارية وتقنية PVD",
    finishesDesc: "طلاءات PVD عالية المقاومة، ألومنيوم مؤكسد، وتشطيبات يدوية فاخرة.",
    projectsTitle: "المشاريع المعمارية",
    projectsDesc: "مشاريع سكنية فاخرة، أجنحة فندقية، وأبراج تجارية في دبي، أبوظبي ودول الخليج.",
    journalTitle: "المجلة المعمارية",
    journalDesc: "رؤى مقالية في العمارة البسيطة والهندسة الإيطالية والصلابة الصوتية.",
    contactTitle: "المعرض والاستشارات",
    collections: "المجموعات",
    hardware: "الإكسسوارات",
    studio: "الاستوديو",

    // Bento Intro
    featured2026: "المميز · 2026",
    signatureTag: "بصمة مميزة",
    concealedPivotTitle: "الأبواب المحورية المخفية.",
    slidingTag: "أنظمة السحب",
    roomsInMotionTitle: "غرف في حركة هادئة.",
    hardwareTag: "الإكسسوارات",
    blackenedBrassTitle: "النحاس المسود الفاخر.",

    // Blog Carousel
    journalSectionHeader: "§ IV — المجلة",
    notesFromWorkshop: "ملاحظات من الورشة المعمارية.",
    minRead: "دقائق قراءة",

    // Newsletter
    correspondenceHeader: "§ VI — المراسلات",
    joinOurNewsletter: "اشترك في نشرتنا المعمارية.",
    newsletterSub: "تقارير موسمية عن المواد، التفاصيل والمشاريع الجديدة. بدون إزعاج.",
    nameLabel: "*الاسم",
    emailLabel: "*البريد الإلكتروني",
    companyLabel: "*الشركة",
    joinBtn: "انضمام",
    subscribedBtn: "تم الاشتراك",

    // Contact Hub
    directContact: "التواصل المباشر",
    showroomOffice: "المعرض والمكتب الرئيسي",
    phoneConsultation: "استشارة هاتفية",
    emailEnquiries: "استفسارات البريد الإلكتروني",
    fullName: "الاسم الكامل",
    companyStudio: "الشركة / الاستوديو",
    phoneField: "رقم الهاتف",
    projectBrief: "تفاصيل المشروع",
    projectBriefPlaceholder: "أخبرنا عن الفتحات، الجدول الزمني أو أي متطلبات...",
    dropzoneText: "أفلت المخططات أو ملفات PDF أو الصور — حتى 6 ملفات",
    orClickBrowse: "أو انقر للتصفح",
    receivedOk: "تم الاستلام",

    // Sticky Bar
    talkButton: "تحدث معنا",
  },
};

interface LanguageContextType {
  lang: LanguageCode;
  changeLanguage: (code: LanguageCode) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANG_KEY = "fg_lang_v2";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<LanguageCode>("en");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = localStorage.getItem(LANG_KEY) as LanguageCode;
    if (saved && TRANSLATIONS[saved]) {
      setLang(saved);
      const langObj = LANGUAGES.find((l) => l.code === saved);
      document.documentElement.dir = langObj?.dir || "ltr";
      document.documentElement.lang = saved;
    }
  }, []);

  const changeLanguage = (newLang: LanguageCode) => {
    setLang(newLang);
    if (typeof window !== "undefined") {
      localStorage.setItem(LANG_KEY, newLang);
    }
    const langObj = LANGUAGES.find((l) => l.code === newLang);
    document.documentElement.dir = langObj?.dir || "ltr";
    document.documentElement.lang = newLang;
  };

  const t = (key: string): string => {
    return TRANSLATIONS[lang]?.[key] || TRANSLATIONS.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    // Fallback if used outside provider
    return {
      lang: "en" as LanguageCode,
      changeLanguage: () => {},
      t: (key: string) => TRANSLATIONS.en[key] || key,
    };
  }
  return context;
}
