import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, X, ArrowUpRight, Globe, ChevronDown } from "lucide-react";
import logoAsset from "@/assets/forms-guise-white.svg";
import { LANGUAGES, useLanguage, LanguageCode } from "@/lib/i18n";

const logoSrc =
  typeof logoAsset === "string"
    ? logoAsset
    : (logoAsset as any)?.src || (logoAsset as any)?.url || logoAsset;

const NAV = [
  { labelKey: "systems", to: "/products" },
  { labelKey: "finishes", to: "/finishes" },
  { labelKey: "projects", to: "/projects" },
  { labelKey: "journal", to: "/journal" },
  { labelKey: "contact", to: "/contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [langMenu, setLangMenu] = useState(false);
  const { lang, changeLanguage, t } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const activeLangObj = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  const handleLanguageChange = (code: LanguageCode) => {
    changeLanguage(code);
    setLangMenu(false);
    if (typeof window !== "undefined") {
      const path = window.location.pathname;
      if (code === "ar" && path === "/") {
        navigate({ to: "/ar" });
      } else if (code === "en" && path === "/ar") {
        navigate({ to: "/" });
      }
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "px-3 pt-3 md:px-6 md:pt-4" : "px-0 pt-0"
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between transition-all duration-500 ${
            scrolled
              ? "glass max-w-7xl rounded-full px-4 py-2.5 md:px-6"
              : "max-w-full px-4 py-5 md:px-10"
          }`}
        >
          <Link to="/" className="flex items-center gap-2">
            <img
              src={logoSrc}
              alt="Forms & Guise"
              className="h-6 w-auto md:h-7 lg:h-8 object-contain transition-all"
            />
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to as any}
                className="text-eyebrow text-bone/70 transition-colors hover:text-bone text-[11px] tracking-[0.2em]"
                activeProps={{ className: "text-bone font-medium" }}
              >
                {t(n.labelKey)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {/* Language Switcher Dropdown (Client Page 1 PDF Request) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangMenu(!langMenu)}
                className="glass flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-medium tracking-wider text-bone/80 hover:text-bone border border-bone/15 transition-all"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>{activeLangObj.short}</span>
                <ChevronDown className={`h-3 w-3 transition-transform ${langMenu ? "rotate-180" : ""}`} />
              </button>

              {langMenu && (
                <div className="absolute right-0 mt-2 w-36 rounded-2xl glass border border-bone/20 p-1.5 shadow-2xl z-50">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => handleLanguageChange(l.code)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[11px] tracking-wider transition-colors ${
                        lang === l.code
                          ? "bg-bone text-obsidian font-medium"
                          : "text-bone/70 hover:text-bone hover:bg-bone/10"
                      }`}
                    >
                      <span>{l.label}</span>
                      <span className="text-[10px] opacity-60">{l.short}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/contact"
              className="group hidden items-center gap-2 rounded-full border border-bone/20 bg-bone px-5 py-2.5 text-[11px] font-medium tracking-[0.2em] text-obsidian uppercase transition-all hover:bg-bone/90 md:inline-flex"
            >
              {t("letsTalk")}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <button
              aria-label="Menu"
              onClick={() => setOpen(true)}
              className="glass inline-flex h-11 w-11 items-center justify-center rounded-full md:hidden"
            >
              <Menu className="h-5 w-5 text-bone" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] transition-all duration-500 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div
          className="absolute inset-0 bg-obsidian/80 backdrop-blur-2xl"
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute inset-y-0 right-0 flex w-full max-w-sm flex-col justify-between border-l border-bone/10 bg-obsidian/95 px-8 pt-8 pb-10 transition-transform duration-500 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between">
              <Link to="/" onClick={() => setOpen(false)}>
                <img
                  src={logoSrc}
                  alt="Forms & Guise"
                  className="h-6 w-auto object-contain"
                />
              </Link>
              <button
                aria-label="Close"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-bone/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-12 flex flex-col gap-1">
              {NAV.map((n, i) => (
                <Link
                  key={n.to}
                  to={n.to as any}
                  onClick={() => setOpen(false)}
                  className="group flex items-baseline justify-between border-b border-bone/10 py-4"
                >
                  <span className="text-display text-3xl italic">{t(n.labelKey)}</span>
                  <span className="text-eyebrow text-ash">
                    0{i + 1}
                  </span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="space-y-4">
            {/* Mobile language picker */}
            <div className="flex gap-2 justify-center">
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  onClick={() => {
                    handleLanguageChange(l.code);
                    setOpen(false);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs transition-colors ${
                    lang === l.code ? "bg-bone text-obsidian font-medium" : "text-bone/60 hover:text-bone"
                  }`}
                >
                  {l.short}
                </button>
              ))}
            </div>

            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="group inline-flex w-full items-center justify-between rounded-full bg-bone px-6 py-4 text-eyebrow text-obsidian"
            >
              {t("beginInquiry")}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
