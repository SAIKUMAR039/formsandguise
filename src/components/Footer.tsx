import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/forms-guise-white.svg";
import { useLanguage } from "@/lib/i18n";

const logoSrc =
  typeof logoAsset === "string"
    ? logoAsset
    : (logoAsset as any)?.src || (logoAsset as any)?.url || logoAsset;

export function Footer() {
  const { t } = useLanguage();

  const cols = [
    {
      title: t("collections"),
      links: [
        { label: t("cat1_title"), to: "/products/concealed-doors" },
        { label: t("cat2_title"), to: "/products/sliding-systems" },
        { label: t("cat3_title"), to: "/products/shower-partitions" },
        { label: t("cat4_title"), to: "/products/glass-doors" },
        { label: t("cat5_title"), to: "/products/modular-systems" },
        { label: t("cat6_title"), to: "/products/armadio" },
      ],
    },
    {
      title: t("hardware"),
      links: [
        { label: t("cat7_title"), to: "/products/door-hardware" },
        { label: t("cat8_title"), to: "/products/glass-hardware" },
        { label: t("cat9_title"), to: "/products/special-applications" },
        { label: t("finishes"), to: "/finishes" },
      ],
    },
    {
      title: t("studio"),
      links: [
        { label: t("projects"), to: "/projects" },
        { label: t("journal"), to: "/journal" },
        { label: t("contact"), to: "/contact" },
      ],
    },
  ];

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
          {cols.map((c) => (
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
