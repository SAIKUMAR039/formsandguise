import { useState, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LenisProvider } from "@/components/LenisProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { useLanguage } from "@/lib/i18n";
import { ArrowUpRight, Search, Sparkles } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

import concealedImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/1.CONCEALED DOORS.png";
import slidingImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/2. SLIDING SYSTEMS.png";
import showerImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/3. SHOWER PARTITIONS.png";
import glassImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/4. GLASS DOORS.png";
import modularImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/5. Modular systems.png";
import armadioImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/6.Armadio.png";
import doorHardwareImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/7. Door Hardware.png";
import glassHardwareImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/8.Glass Hardware.png";
import specialImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/9. SPECIAL aPPLICATIONS.png";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Products & Systems | Forms & Guise" },
      {
        name: "description",
        content:
          "Explore Concealed Doors, Sliding Systems, Shower Partitions, Glass Doors, Modular Systems, Armadio, Door Hardware, and Glass Hardware.",
      },
    ],
  }),
  component: ProductsIndex,
});

const SYSTEM_COLLECTIONS = [
  { id: "1", n: "01", slug: "concealed-doors", titleKey: "cat1_title", subKey: "cat1_sub", src: concealedImg, to: "/products/concealed-doors" },
  { id: "2", n: "02", slug: "sliding-systems", titleKey: "cat2_title", subKey: "cat2_sub", src: slidingImg, to: "/products/sliding-systems" },
  { id: "3", n: "03", slug: "shower-partitions", titleKey: "cat3_title", subKey: "cat3_sub", src: showerImg, to: "/products/shower-partitions" },
  { id: "4", n: "04", slug: "glass-doors", titleKey: "cat4_title", subKey: "cat4_sub", src: glassImg, to: "/products/glass-doors" },
  { id: "5", n: "05", slug: "modular-systems", titleKey: "cat5_title", subKey: "cat5_sub", src: modularImg, to: "/products/modular-systems" },
  { id: "6", n: "06", slug: "armadio", titleKey: "cat6_title", subKey: "cat6_sub", src: armadioImg, to: "/products/armadio" },
  { id: "7", n: "07", slug: "door-hardware", titleKey: "cat7_title", subKey: "cat7_sub", src: doorHardwareImg, to: "/products/door-hardware" },
  { id: "8", n: "08", slug: "glass-hardware", titleKey: "cat8_title", subKey: "cat8_sub", src: glassHardwareImg, to: "/products/glass-hardware" },
  { id: "9", n: "09", slug: "special-applications", titleKey: "cat9_title", subKey: "cat9_sub", src: specialImg, to: "/products/special-applications" },
];

function InteractiveSystemCard({ item }: { item: (typeof SYSTEM_COLLECTIONS)[number] }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1, 0.96]);
  const y = useTransform(scrollYProgress, [0, 1], [30, -30]);

  const title = t(item.titleKey);
  const subtitle = t(item.subKey);

  return (
    <Link to={item.to as any} className="block group">
      <motion.article ref={ref} style={{ scale }} className="relative">
        <div className="relative aspect-[3/4] w-full bg-graphite rounded-[36px] md:rounded-[44px] overflow-hidden border border-bone/15 transition-all duration-700 group-hover:border-bone/50 group-hover:shadow-[0_20px_50px_rgba(255,255,255,0.08)]">
          <motion.img
            style={{ y }}
            src={item.src}
            alt={title}
            loading="lazy"
            className="absolute inset-0 h-[115%] w-full scale-105 object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
          />

          {/* Micro-interaction light sweep gradient */}
          <div className="absolute inset-0 bg-gradient-to-tr from-obsidian via-obsidian/30 to-transparent opacity-90 transition-opacity group-hover:opacity-75" />

          {/* Interactive top bar */}
          <div className="absolute inset-x-0 top-0 flex justify-between p-6 z-10">
            <span className="text-eyebrow text-bone/80 px-3 py-1 rounded-full glass border border-bone/10 text-xs">
              {item.n}
            </span>
            <span className="text-eyebrow text-bone/60 flex items-center gap-1 text-[10px]">
              <Sparkles className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" /> Collection
            </span>
          </div>

          {/* Interactive content bottom */}
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 z-10">
            <h3 className="text-display text-3xl md:text-4xl text-bone group-hover:translate-x-1 transition-transform duration-500">
              {title}
            </h3>
            <div className="mt-3 flex items-end justify-between border-t border-bone/15 pt-3">
              <p className="text-xs text-bone/60 font-light">{subtitle}</p>
              <div className="h-9 w-9 rounded-full glass border border-bone/20 flex items-center justify-center text-bone transition-all duration-300 group-hover:bg-bone group-hover:text-obsidian group-hover:scale-110 shrink-0">
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </Link>
  );
}

function ProductsIndex() {
  const { t } = useLanguage();
  const [search, setSearch] = useState("");

  const filtered = SYSTEM_COLLECTIONS.filter((c) => {
    const title = t(c.titleKey).toLowerCase();
    const sub = t(c.subKey).toLowerCase();
    const q = search.toLowerCase();
    return title.includes(q) || sub.includes(q);
  });

  return (
    <LenisProvider>
      <div className="relative min-h-screen bg-obsidian text-bone">
        <Header />

        <main className="pt-32 pb-24 px-4 md:px-8 lg:px-12 max-w-[1600px] mx-auto">
          {/* Header section */}
          <div className="border-b border-bone/10 pb-12">
            <div className="text-eyebrow text-bone/50">{t("catalogue").toUpperCase()}</div>
            <h1 className="text-display text-5xl md:text-7xl lg:text-8xl mt-4 font-light tracking-tight">
              {t("systems")} <span className="italic text-bone/60">&amp;</span> {t("collections")}
            </h1>
            <p className="mt-6 max-w-2xl text-base md:text-lg text-bone/70 font-light leading-relaxed">
              {t("craftedIntro")}
            </p>

            {/* Search Bar */}
            <div className="mt-10 relative max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-bone/40" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("searchPlaceholder")}
                className="w-full bg-bone/5 border border-bone/15 rounded-full py-3.5 pl-11 pr-5 text-sm text-bone placeholder:text-bone/40 focus:outline-none focus:border-bone/40 transition-colors"
              />
            </div>
          </div>

          {/* Interactive Arched Cards Grid with Parallax and Scale UX */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((item) => (
              <InteractiveSystemCard key={item.id} item={item} />
            ))}
          </div>
        </main>

        <Footer />
        <StickyMobileBar />
      </div>
    </LenisProvider>
  );
}
