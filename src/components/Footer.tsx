import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/forms-guise-white.svg";
import { useLanguage } from "@/lib/i18n";

const logoSrc =
  typeof logoAsset === "string"
    ? logoAsset
    : (logoAsset as any)?.src || (logoAsset as any)?.url || logoAsset;

const COLS = [
  {
    title: "Collections",
    links: [
      { label: "Concealed Doors", to: "/products/concealed-doors" },
      { label: "Sliding Systems", to: "/products/sliding-systems" },
      { label: "Shower Partitions", to: "/products/shower-partitions" },
      { label: "Glass Doors", to: "/products/glass-doors" },
      { label: "Modular Systems", to: "/products/modular-systems" },
      { label: "Armadio Wardrobes", to: "/products/armadio" },
    ],
  },
  {
    title: "Hardware",
    links: [
      { label: "Door Hardware", to: "/products/door-hardware" },
      { label: "Glass Hardware", to: "/products/glass-hardware" },
      { label: "Special Applications", to: "/products/special-applications" },
      { label: "Architectural Finishes", to: "/finishes" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "Projects Portfolio", to: "/projects" },
      { label: "Design Journal", to: "/journal" },
      { label: "Showroom & Contact", to: "/contact" },
    ],
  },
];

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-obsidian px-4 pt-16 pb-10 md:px-8 lg:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 gap-10 border-t border-bone/10 pt-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Link to="/">
              <img src={logoSrc} alt="Forms & Guise" className="h-6 w-auto object-contain" />
            </Link>
            <p className="mt-6 max-w-xs text-sm text-bone/70 leading-relaxed font-light">
              {t("italianSystems")}
              <br />
              Ibn Battuta Gate Offices, Dubai — Milano.
            </p>
          </div>
          {COLS.map((c) => (
            <div key={c.title}>
              <div className="text-eyebrow text-bone/50">{c.title}</div>
              <ul className="mt-5 space-y-3 text-sm text-bone/80">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to as any} className="transition-colors hover:text-bone font-light">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Large Logo Banner */}
        <div className="mt-16 hidden md:block border-t border-bone/10 pt-10">
          <img src={logoSrc} alt="FORMS & GUISE" className="w-full h-auto max-h-36 object-contain opacity-90" />
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-bone/10 pt-6 text-eyebrow text-bone/40 text-[11px]">
          <span>© MMXXVI Forms &amp; Guise</span>
          <span>Crafted in Dubai · Milano</span>
          <Link to="/admin" className="opacity-30 hover:opacity-100 transition-opacity">
            Portal
          </Link>
        </div>
      </div>
    </footer>
  );
}
