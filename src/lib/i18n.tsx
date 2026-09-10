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
    hero1_l1: "Concealed Wooden Doors",
    hero1_l2: "are modern Identity.",
    hero1_cap: "Flush wooden doors with hidden frames creating a seamless wall transition.",

    hero2_l1: "Rooms in",
    hero2_l2: "quiet Motion",
    hero2_cap: "Pocket, synchro and telescopic sliding systems for fluid spatial flow.",

    hero3_l1: "Tactile Function",
    hero3_l2: "Made In Italy",
    hero3_cap: "Architectural glass shower enclosures and precision hardware.",

    hero4_l1: "Perfect Spatial Division",
    hero4_l2: "& Rhythm of Light",
    hero4_cap: "Minimal sliding systems creating fluid harmony and spatial division between rooms.",

    hero5_l1: "Italian Craftsmanship",
    hero5_l2: "for U.A.E",
    hero5_cap: "Pikappa fluted panelling and Etsecutive executive space dividers.",

    hero6_l1: "Light held in",
    hero6_l2: "Stillness",
    hero6_cap: "Tinted glass wardrobes with aluminum LED profile integration.",

    hero7_l1: "Bespoke",
    hero7_l2: "Solutions",
    hero7_cap: "Italian lever handles, magnetic latches and 3D concealed hinges.",

    hero8_l1: "Ultra Slim",
    hero8_l2: "Shower Partitions",
    hero8_cap: "Minimal glass shower enclosures with water-tight concealed channels.",

    hero9_l1: "Your Wardrobe",
    hero9_l2: "redefined",
    hero9_cap: "Coplanar flush wardrobe hardware and integrated luxury dressing accessories.",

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
    hero1_l1: "Porte in Legno a Scomparsa",
    hero1_l2: "sono l'Identità moderna.",
    hero1_cap: "Porte in legno a filo muro con telai invisibili per una transizione continua.",

    hero2_l1: "Stanze in",
    hero2_l2: "silenzioso Movimento",
    hero2_cap: "Sistemi scorrevoli a scomparsa, sincro e telescopici per una fluidità spaziale.",

    hero3_l1: "Funzione Tattile",
    hero3_l2: "Made In Italy",
    hero3_cap: "Box doccia in vetro architettonico e ferramenta di alta precisione.",

    hero4_l1: "Perfetta Divisione Spaziale",
    hero4_l2: "& Ritmo della Luce",
    hero4_cap: "Sistemi scorrevoli minimali per un'armonia fluida e divisione degli ambienti.",

    hero5_l1: "Artigianato Italiano",
    hero5_l2: "per gli U.A.E",
    hero5_cap: "Pannelli cannettati Pikappa e divisori esecutivi Etsecutive.",

    hero6_l1: "Luce custode nel",
    hero6_l2: "Silenzio",
    hero6_cap: "Armadi in vetro fumé con profili LED integrati in alluminio.",

    hero7_l1: "Soluzioni",
    hero7_l2: "Su Misura",
    hero7_cap: "Maniglie italiane, serrature magnetiche e cerniere invisibili 3D.",

    hero8_l1: "Partizioni Doccia",
    hero8_l2: "Ultra Sottili",
    hero8_cap: "Box doccia in vetro minimale con canaline ermetiche a scomparsa.",

    hero9_l1: "Il Tuo Guardaroba",
    hero9_l2: "ridefinito",
    hero9_cap: "Meccanismi complanari per armadi e accessori sartoriali di lusso.",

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
    hero1_l1: "الأبواب الخشبية المخفية",
    hero1_l2: "هي الهوية الحديثة.",
    hero1_cap: "أبواب خشبية مخفية مع إطارات غير مرئية لإنشاء انتقال سلس للجدار.",

    hero2_l1: "غرف في",
    hero2_l2: "حركة هادئة",
    hero2_cap: "أنظمة سحب مخفية ومتزامنة وتلسكوبية لانسيابية مكانية كاملة.",

    hero3_l1: "الوظيفة الملموسة",
    hero3_l2: "صنع في إيطاليا",
    hero3_cap: "كابينات دش زجاجية معمارية وإكسسوارات فائقة الدقة.",

    hero4_l1: "تقسيم مكاني مثالي",
    hero4_l2: "وإيقاع الضوء",
    hero4_cap: "أنظمة سحب حد أدنى لتوفير تناغم سلس وتوزيع ذكي بين الغرف.",

    hero5_l1: "الحرفية الإيطالية",
    hero5_l2: "لدولة الإمارات العربية المتحدة",
    hero5_cap: "تكسيات بيكابا المضلعة وفواصل الكاتيب التنفيذية.",

    hero6_l1: "الضوء المحفوظ في",
    hero6_l2: "الهدوء",
    hero6_cap: "خزائن زجاجية ملونة مع إضاءة LED مدمجة في ألومنيوم أنيق.",

    hero7_l1: "حلول",
    hero7_l2: "حسب الطلب",
    hero7_cap: "مقابض إيطالية وفاصل مغناطيسي ومفصلات مخفية ثلاثية الأبعاد.",

    hero8_l1: "فواصل الدش",
    hero8_l2: "فائقة النحافة",
    hero8_cap: "كابينات زجاجية معمارية مع مجاري مخفية عازلة للماء.",

    hero9_l1: "خزانتك",
    hero9_l2: "بمفهوم جديد",
    hero9_cap: "آليات سحب متوازية وإكسسوارات خزائن ملابس فاخرة.",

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
    hero1_l1: "Скрытые Деревянные Двери",
    hero1_l2: "современная Идентичность.",
    hero1_cap: "Двери вровень со стеной со скрытыми коробами для бесшовного перехода.",

    hero2_l1: "Комнаты в",
    hero2_l2: "тихом Движении",
    hero2_cap: "Пенальные, синхронные и телескопические раздвижные системы.",

    hero3_l1: "Тактильная Функция",
    hero3_l2: "Сделано в Италии",
    hero3_cap: "Архитектурные стеклянные душевые ограждения и высокоточная фурнитура.",

    hero4_l1: "Идеальное Деление Пространства",
    hero4_l2: "& Ритм Света",
    hero4_cap: "Минималистичные раздвижные системы для гармоничной зонировки помещений.",

    hero5_l1: "Итальянское Мастерство",
    hero5_l2: "для О.А.Э",
    hero5_cap: "Рифленые панели Pikappa и премиальные перегородки Etsecutive.",

    hero6_l1: "Свет в",
    hero6_l2: "Тишине",
    hero6_cap: "Гардеробные из тонированного стекла с встроенным светодиодным профилем.",

    hero7_l1: "Индивидуальные",
    hero7_l2: "Решения",
    hero7_cap: "Итальянские ручки, магнитные замки и скрытые 3D-петли.",

    hero8_l1: "Ультратонкие",
    hero8_l2: "Душевые Перегородки",
    hero8_cap: "Минималистичные стеклянные перегородки со скрытым водонепроницаемым профилем.",

    hero9_l1: "Ваш Гардероб",
    hero9_l2: "в новом формате",
    hero9_cap: "Компланарные механизмы для шкафов и аксессуары премиум-класса.",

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
