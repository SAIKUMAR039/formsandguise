import { useState, useEffect } from "react";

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
    systems: "Systems",
    finishes: "Finishes",
    projects: "Projects",
    journal: "Journal",
    contact: "Contact",
    letsTalk: "Let's Talk",
    beginInquiry: "Begin an inquiry",
    catalogue: "Catalogue",
    exploreCollection: "Explore Collection →",
    discoverMore: "Discover More",
    requestSample: "Request Sample Spec →",
    showroomVisit: "Showroom Visit",
    siteConsultation: "Site Consultation",
    sampleRequests: "Sample Requests",
    projectsInquiry: "Projects Inquiry",
    submitInquiry: "Submit Inquiry",
    replyTime: "REPLY TIME",
    coverage: "COVERAGE",
    atelier: "ATELIER",
    address: "ADDRESS",
  },
  it: {
    systems: "Sistemi",
    finishes: "Finiture",
    projects: "Progetti",
    journal: "Giornale",
    contact: "Contatto",
    letsTalk: "Parliamo",
    beginInquiry: "Avvia una richiesta",
    catalogue: "Catalogo",
    exploreCollection: "Esplora Collezione →",
    discoverMore: "Scopri di più",
    requestSample: "Richiedi Campione →",
    showroomVisit: "Visita Showroom",
    siteConsultation: "Consulenza sul posto",
    sampleRequests: "Richieste Campioni",
    projectsInquiry: "Richiesta Progetto",
    submitInquiry: "Invia Richiesta",
    replyTime: "TEMPO DI RISPOSTA",
    coverage: "COPERTURA",
    atelier: "ATELIER",
    address: "INDIRIZZO",
  },
  ar: {
    systems: "الأنظمة",
    finishes: "اللمسات الأخيرة",
    projects: "المشاريع",
    journal: "المجلة",
    contact: "اتصل بنا",
    letsTalk: "تحدث معنا",
    beginInquiry: "ابدأ الاستفسار",
    catalogue: "الكتالوج",
    exploreCollection: "استكشف المجموعة ←",
    discoverMore: "اكتشف المزيد",
    requestSample: "طلب عينة مواصفات ←",
    showroomVisit: "زيارة المعرض",
    siteConsultation: "استشارة في الموقع",
    sampleRequests: "طلبات العينات",
    projectsInquiry: "استفسار عن مشروع",
    submitInquiry: "إرسال الاستفسار",
    replyTime: "وقت الرد",
    coverage: "التغطية",
    atelier: "استوديو",
    address: "العنوان",
  },
  ru: {
    systems: "Системы",
    finishes: "Отделки",
    projects: "Проекты",
    journal: "Журнал",
    contact: "Контакты",
    letsTalk: "Связаться",
    beginInquiry: "Отправить запрос",
    catalogue: "Каталог",
    exploreCollection: "Обзор коллекции →",
    discoverMore: "Узнать больше",
    requestSample: "Запросить образец →",
    showroomVisit: "Визит в шоурум",
    siteConsultation: "Консультация на объекте",
    sampleRequests: "Запрос образцов",
    projectsInquiry: "Проектный запрос",
    submitInquiry: "Отправить",
    replyTime: "ВРЕМЯ ОТВЕТА",
    coverage: "ОХВАТ",
    atelier: "АТЕЛЬЕ",
    address: "АДРЕС",
  },
};

const LANG_KEY = "fg_lang_v1";

export function useLanguage() {
  const [lang, setLang] = useState<LanguageCode>("en");

  useEffect(() => {
    const saved = localStorage.getItem(LANG_KEY) as LanguageCode;
    if (saved && TRANSLATIONS[saved]) {
      setLang(saved);
      document.documentElement.dir = LANGUAGES.find((l) => l.code === saved)?.dir || "ltr";
      document.documentElement.lang = saved;
    }
  }, []);

  const changeLanguage = (newLang: LanguageCode) => {
    setLang(newLang);
    localStorage.setItem(LANG_KEY, newLang);
    const langObj = LANGUAGES.find((l) => l.code === newLang);
    document.documentElement.dir = langObj?.dir || "ltr";
    document.documentElement.lang = newLang;
  };

  const t = (key: string): string => {
    return TRANSLATIONS[lang]?.[key] || TRANSLATIONS.en[key] || key;
  };

  return { lang, changeLanguage, t };
}
