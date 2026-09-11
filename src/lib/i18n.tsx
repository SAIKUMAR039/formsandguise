import React, { createContext, useContext, useState, useEffect } from "react";

export type LanguageCode = "en" | "it" | "ar" | "ru";

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  short: string;
  dir: "ltr" | "rtl";
}

export const LANGUAGES: LanguageOption[] = [
  { code: "en", label: "English", short: "EN", dir: "ltr" },
  { code: "it", label: "Italiano", short: "IT", dir: "ltr" },
  { code: "ar", label: "العربية", short: "AR", dir: "rtl" },
  { code: "ru", label: "Русский", short: "RU", dir: "ltr" },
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
    cat2_sub: "Pocket · Synchro · Partitions",

    cat3_title: "Shower Partitions",
    cat3_sub: "Hinged · Sliding · Pivot",

    cat4_title: "Glass Doors",
    cat4_sub: "Hinged · Pivot · Partitions",

    cat5_title: "Modular Systems",
    cat5_sub: "Wall · Free Stand",

    cat6_title: "Armadio Wardrobes",
    cat6_sub: "Modern · Bespoke",

    cat7_title: "Door Hardware",
    cat7_sub: "Lever · Pull · Hinges · Locks",

    cat8_title: "Glass Hardware",
    cat8_sub: "Lever · Pull · Hinges · Locks",

    cat9_title: "Special Applications",
    cat9_sub: "Pockets · Spaces",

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
  },

  it: {
    // Header & Nav
    systems: "Sistemi",
    finishes: "Finiture",
    projects: "Progetti",
    journal: "Giornale",
    contact: "Contatto",
    letsTalk: "Parliamo",

    // Hero Section
    hero1_cap: "Porte in Legno a Scomparsa sono l'Identità moderna.",
    hero2_cap: "Stanze in silenzioso Movimento",
    hero3_cap: "Funzione Tattile Made In Italy",
    hero4_cap: "Perfetta Divisione Spaziale & Ritmo della Luce con i nostri sistemi scorrevoli minimali",
    hero5_cap: "Artigianato Italiano per gli U.A.E",
    hero6_cap: "Luce custode nel Silenzio",
    hero7_cap: "Soluzioni Su Misura",
    hero8_cap: "Partizioni Doccia Ultra Sottili",
    hero9_cap: "Il Tuo Guardaroba ridefinito",

    // Arched Grid & Statement
    formsTruth: "FORMS vi offre la verità dell'OGGETTO",
    guiseTruth: "GUISE vi offre la verità dell'ESPERIENZA",
    craftedIntro:
      "Nato dalla passione per l'architettura minimale e l'eredità artigianale italiana, Forms & Guise offre ai clienti più esigenti degli EAU una selezione di porte a scomparsa, ferramenta di lusso e sistemi modulari in vetro che uniscono INGEGNERIA e ARTE.",
    welcomeStandard: "Benvenuti nel nuovo standard di Eleganza Architettonica negli EAU",

    // Arched Collection Titles & Subtitles
    cat1_title: "Porte a Scomparsa",
    cat1_sub: "Battente · Bilico · Acustiche",

    cat2_title: "Sistemi Scorrevoli",
    cat2_sub: "A Scomparsa · Sincro · Pareti",

    cat3_title: "Parete Doccia",
    cat3_sub: "Battente · Scorrevole · Bilico",

    cat4_title: "Porte in Vetro",
    cat4_sub: "Battente · Bilico · Partizioni",

    cat5_title: "Sistemi Modulari",
    cat5_sub: "Parete · Autoportante",

    cat6_title: "Armadio Guardaroba",
    cat6_sub: "Moderno · Su Misura",

    cat7_title: "Ferramenta Porte",
    cat7_sub: "Maniglie · Maniglioni · Cerniere · Serrature",

    cat8_title: "Ferramenta Vetro",
    cat8_sub: "Maniglie · Cerniere · Serrature",

    cat9_title: "Applicazioni Speciali",
    cat9_sub: "Controtelai · Spazi Speciali",

    // Manifesto
    manifestoHeadline: "Non facciamo semplici porte.",
    manifestoBody: "Creiamo i momenti tra le stanze — la pausa, il perno, il movimento quasi silenzioso del peso su un cuscinetto così preciso che ci si dimentica della sua esistenza.",
    partnerStatement: "Un partner per i visionari del design dove l'eleganza incontra la funzionalità",
    italyHeartbeat: "L'Italia è il cuore pulsante del design mondiale ed è la fonte esclusiva delle nostre collezioni. Collaboriamo con fabbriche dal know-how rigoroso nel nord Italia per portare il sigillo 100% Made in Italy in Medio Oriente.",
    ourPhilosophy: "La Nostra Filosofia: Artigianato Senza Compromessi; Esperienza Tattile; Innovazione Architettonica e \"La Bellezza Funzionale\"",

    // Contact & Forms
    beginInquiry: "Inizia una richiesta.",
    contactSubtitle: "Che si tratti di un campione, una consulenza in cantiere o una richiesta di progetto – i nostri tecnici vi risponderanno entro 24 ore.",
    showroomVisit: "Visita Showroom",
    siteConsultation: "Consulenza in Cantiere",
    sampleRequests: "Richiesta Campioni",
    projectsInquiry: "Richiesta Progetto",
    submitInquiry: "Invia Richiesta",
    replyTime: "TEMPO DI RISPOSTA",
    coverage: "COPERTURA",
    atelier: "ATELIER",
    address: "INDIRIZZO",

    // General CTAs & Buttons
    catalogue: "Catalogo",
    exploreCollection: "Esplora Collezione →",
    discoverMore: "Scopri di più",
    requestSample: "Richiedi Scheda Campione →",
    inquireProject: "Richiedi Per Progetto",
    requestCad: "Richiedi Disegni CAD / DWG e BIM",
    viewMatrix: "Vedi Matrice Tecnica",
    prevSub: "SUB-SISTEMA PRECEDENTE",
    nextSub: "SUB-SISTEMA SUCCESSIVO",
    backToCatalogue: "Torna al Catalogo",
    backToCategory: "Torna alla Categoria",
    allRightsReserved: "Forms & Guise. Tutti i diritti riservati.",
    italianSystems: "Sistemi Modulari e Architettonici 100% Italiani.",
    searchPlaceholder: "Cerca porte a scomparsa, sistemi scorrevoli, cerniere...",
    exploreSubSystem: "Esplora Sub-Sistema",
    architecturalNotes: "Note di Specifica Architettonica",
    characteristics: "Caratteristiche Principali del Sistema",
    qualityGuarantee: "QUALITÀ E TEST GARANTITI",
    applicationGallery: "GALLERIA APPLICAZIONI ARCHITETTONICHE",
    finishesTitle: "Finiture Architettoniche & Metallurgia PVD",
    finishesDesc: "Rivestimenti PVD sottovuoto, alluminio elettro-anodizzato e patine artigianali ad alta resistenza.",
    projectsTitle: "Portfolio Architettonico",
    projectsDesc: "Residenze private di lusso, suite alberghiere e torri commerciali a Dubai, Abu Dhabi e nel GCC.",
    journalTitle: "Giornale di Design e Monografie",
    journalDesc: "Approfondimenti su architettura minimale, ingegneria della ferramenta italiana e acustica spaziale.",
    contactTitle: "Atelier & Consulenza",
    collections: "Collezioni",
    hardware: "Ferramenta",
    studio: "Studio",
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
    cat2_sub: "جداري · متزامن · قواطع",

    cat3_title: "قواطع الدش",
    cat3_sub: "مفصلات · سحب · محور",

    cat4_title: "الأبواب الزجاجية",
    cat4_sub: "مفصلات · محور · قواطع",

    cat5_title: "الأنظمة النمطية",
    cat5_sub: "جداري · قائم بذاته",

    cat6_title: "خزائن الملابس",
    cat6_sub: "حديث · حسب الطلب",

    cat7_title: "إكسسوارات الأبواب",
    cat7_sub: "مقابض · سحب · مفصلات · أقفال",

    cat8_title: "إكسسوارات الزجاج",
    cat8_sub: "مقابض · مفصلات · أقفال",

    cat9_title: "تطبيقات خاصة",
    cat9_sub: "جيوب جدارية · مساحات خاصة",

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
  },

  ru: {
    // Header & Nav
    systems: "Системы",
    finishes: "Отделки",
    projects: "Проекты",
    journal: "Журнал",
    contact: "Контакты",
    letsTalk: "Связаться",

    // Hero Section
    hero1_cap: "Скрытые Деревянные Двери — современная Идентичность.",
    hero2_cap: "Комнаты в тихом Движении",
    hero3_cap: "Тактильная Функция Сделано в Италии",
    hero4_cap: "Идеальное Деление Пространства и Ритм Света с нашими минималистичными раздвижными системами",
    hero5_cap: "Итальянское Мастерство для О.А.Э",
    hero6_cap: "Свет в Тишине",
    hero7_cap: "Индивидуальные Решения",
    hero8_cap: "Ультратонкие Душевые Перегородки",
    hero9_cap: "Ваш Гардероб в новом формате",

    // Arched Grid & Statement
    formsTruth: "FORMS раскрывает вам правду ОБЪЕКТА",
    guiseTruth: "GUISE раскрывает вам правду ОПЫТА",
    craftedIntro:
      "Созданный из страсти к минималистичной архитектуре и итальянскому ремесленному наследию, Forms & Guise предлагает клиентам в ОАЭ скрытые двери, фурнитуру и модульные стеклянные системы, объединяющие ИНЖЕНЕРИЮ и ИСКУССТВО.",
    welcomeStandard: "Добро пожаловать в новый стандарт архитектурной элегантности в ОАЭ",

    // Arched Collection Titles & Subtitles
    cat1_title: "Скрытые Двери",
    cat1_sub: "Распашные · Поворотные · Звукоизоляционные",

    cat2_title: "Раздвижные Системы",
    cat2_sub: "Пенальные · Синхронные · Перегородки",

    cat3_title: "Душевые Перегородки",
    cat3_sub: "Распашные · Раздвижные · Поворотные",

    cat4_title: "Стеклянные Двери",
    cat4_sub: "Распашные · Поворотные · Перегородки",

    cat5_title: "Модульные Системы",
    cat5_sub: "Настенные · Отдельностоящие",

    cat6_title: "Гардеробные Armadio",
    cat6_sub: "Современные · На заказ",

    cat7_title: "Дверная Фурнитура",
    cat7_sub: "Ручки · Ручки-скобы · Петли · Замки",

    cat8_title: "Фурнитура для Стекла",
    cat8_sub: "Ручки · Петли · Замки",

    cat9_title: "Специальные Решения",
    cat9_sub: "Пеналы · Особые пространства",

    // Manifesto
    manifestoHeadline: "Мы не просто делаем двери.",
    manifestoBody: "Мы создаем моменты между комнатами — паузу, поворот, бесшумное движение веса на подшипнике настолько точном, что вы забываете о его существовании.",
    partnerStatement: "Партнер для архитекторов, где элегантность встречается с функциональностью",
    italyHeartbeat: "Италия — сердце мирового дизайна, и она является эксклюзивным источником наших коллекций. Мы сотрудничаем с фабриками северной Италии, принося знак «100% Made in Italy» на Ближний Восток.",
    ourPhilosophy: "Наша Философия: Бескомпромиссное Мастерство; Тактильный Опыт; Архитектурные Инновации и Функциональная Красота",

    // Contact & Forms
    beginInquiry: "Отправить запрос.",
    contactSubtitle: "Запрос образцов, консультация на объекте или проектный запрос — наши инженеры ответят вам в течение 24 часов.",
    showroomVisit: "Визит в Шоурум",
    siteConsultation: "Консультация на Объекте",
    sampleRequests: "Запрос Образцов",
    projectsInquiry: "Проектный Запрос",
    submitInquiry: "Отправить Запрос",
    replyTime: "ВРЕМЯ ОТВЕТА",
    coverage: "ОХВАТ",
    atelier: "АТЕЛЬЕ",
    address: "АДРЕС",

    // General CTAs & Buttons
    catalogue: "Каталог",
    exploreCollection: "Обзор Коллекции →",
    discoverMore: "Узнать больше",
    requestSample: "Запросить Образец →",
    inquireProject: "Запросить для Проекта",
    requestCad: "Запросить Чертежи CAD / DWG и BIM",
    viewMatrix: "Спецификация",
    prevSub: "ПРЕДЫДУЩАЯ СИСТЕМА",
    nextSub: "СЛЕДУЮЩАЯ СИСТЕМА",
    backToCatalogue: "Назад в Каталог",
    backToCategory: "Назад в Категорию",
    allRightsReserved: "Forms & Guise. Все права защищены.",
    italianSystems: "100% Итальянские Архитектурные и Модульные Системы.",
    searchPlaceholder: "Поиск скрытых дверей, раздвижных систем, петель...",
    exploreSubSystem: "Обзор подсистемы",
    architecturalNotes: "Архитектурные спецификации",
    characteristics: "Ключевые характеристики системы",
    qualityGuarantee: "ГАРАНТИЯ КАЧЕСТВА И ИСПЫТАНИЯ",
    applicationGallery: "ГАЛЕРЕЯ АРХИТЕКТУРНЫХ РЕШЕНИЙ",
    finishesTitle: "Архитектурные Отделки и Металлургия PVD",
    finishesDesc: "PVD напыления в вакууме, анодированный алюминий и ремесленные патины высокого качества.",
    projectsTitle: "Архитектурное Портфолио",
    projectsDesc: "Частные резиденции, отели и коммерческие башни в Дубае, Абу-Даби и странах Персидского залива.",
    journalTitle: "Журнал Дизайна и Монографии",
    journalDesc: "Статьи о минималистичной архитектуре, итальянской фурнитуре и акустике.",
    contactTitle: "Ателье и Консультации",
    collections: "Коллекции",
    hardware: "Фурнитура",
    studio: "Студия",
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
