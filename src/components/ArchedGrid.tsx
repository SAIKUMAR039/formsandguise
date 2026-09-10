import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

import concealedImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/1.CONCEALED DOORS.png";
import slidingImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/2. SLIDING SYSTEMS.png";
import showerImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/3. SHOWER PARTITIONS.png";
import glassImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/4. GLASS DOORS.png";
import modularImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/5. Modular systems.png";
import armadioImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/6.Armadio.png";
import doorHardwareImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/7. Door Hardware.png";
import glassHardwareImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/8.Glass Hardware.png";
import specialImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/9. SPECIAL aPPLICATIONS.png";

export const ARCHED_ITEMS = [
  { id: "1", n: "01", titleKey: "cat1_title", subKey: "cat1_sub", src: concealedImg, to: "/products/concealed-doors" },
  { id: "2", n: "02", titleKey: "cat2_title", subKey: "cat2_sub", src: slidingImg, to: "/products/sliding-systems" },
  { id: "3", n: "03", titleKey: "cat3_title", subKey: "cat3_sub", src: showerImg, to: "/products/shower-partitions" },
  { id: "4", n: "04", titleKey: "cat4_title", subKey: "cat4_sub", src: glassImg, to: "/products/glass-doors" },
  { id: "5", n: "05", titleKey: "cat5_title", subKey: "cat5_sub", src: modularImg, to: "/products/modular-systems" },
  { id: "6", n: "06", titleKey: "cat6_title", subKey: "cat6_sub", src: armadioImg, to: "/products/armadio" },
  { id: "7", n: "07", titleKey: "cat7_title", subKey: "cat7_sub", src: doorHardwareImg, to: "/products/door-hardware" },
  { id: "8", n: "08", titleKey: "cat8_title", subKey: "cat8_sub", src: glassHardwareImg, to: "/products/glass-hardware" },
  { id: "9", n: "09", titleKey: "cat9_title", subKey: "cat9_sub", src: specialImg, to: "/products/special-applications" },
];

function ArchCard({ item }: { item: (typeof ARCHED_ITEMS)[number] }) {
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
      <motion.article
        ref={ref}
        style={{ scale }}
        className="relative"
      >
        <div className="arch relative aspect-[3/4] w-full bg-graphite rounded-[36px] overflow-hidden border border-bone/10 transition-all duration-700 group-hover:border-bone/40 group-hover:shadow-[0_20px_50px_rgba(255,255,255,0.08)]">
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
              <div className="h-9 w-9 rounded-full glass border border-bone/20 flex items-center justify-center text-bone transition-all duration-300 group-hover:bg-bone group-hover:text-obsidian group-hover:scale-110">
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </Link>
  );
}

export function ArchedGrid() {
  const { t } = useLanguage();

  return (
    <section id="collections" className="relative bg-obsidian px-4 py-20 md:px-8 md:py-32 lg:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 grid grid-cols-1 items-start gap-8 md:mb-24 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-16">
          <div>
            <h2 className="text-display text-3xl md:text-5xl lg:text-6xl leading-tight">
              {t("formsTruth")}
            </h2>
            <h2 className="text-display mt-4 text-3xl md:text-5xl lg:text-6xl leading-tight">
              {t("guiseTruth")}
            </h2>
          </div>
          <div className="space-y-4">
            <p className="text-base md:text-xl text-bone/90 font-light leading-relaxed">
              {t("craftedIntro")}
            </p>
            <p className="text-base md:text-xl text-bone font-medium leading-relaxed italic">
              {t("welcomeStandard")}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {ARCHED_ITEMS.map((item) => (
            <ArchCard key={item.n} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
