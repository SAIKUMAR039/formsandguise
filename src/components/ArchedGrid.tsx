import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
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
        <div className="relative aspect-[3/4] w-full bg-graphite rounded-t-[180px] sm:rounded-t-[240px] rounded-b-[36px] overflow-hidden border border-bone/15 transition-all duration-700 group-hover:border-bone/50 group-hover:shadow-[0_20px_50px_rgba(255,255,255,0.08)]">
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

function ScrollWord({
  word,
  progress,
  range,
  className = "",
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  className?: string;
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  const color = useTransform(progress, range, ["rgba(245, 242, 235, 0.2)", "rgba(245, 242, 235, 1)"]);
  const textShadow = useTransform(
    progress,
    range,
    ["0px 0px 0px rgba(255,255,255,0)", "0px 0px 10px rgba(255,255,255,0.2)"]
  );

  return (
    <motion.span
      style={{ opacity, color, textShadow }}
      className={`inline-block mr-[0.28em] transition-colors duration-150 ${className}`}
    >
      {word}
    </motion.span>
  );
}

function ScrollStatementHeader() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.35"],
  });

  const formsText = t("formsTruth");
  const guiseText = t("guiseTruth");
  const introText = t("craftedIntro");
  const welcomeText = t("welcomeStandard");

  const formsWords = formsText.split(" ");
  const guiseWords = guiseText.split(" ");
  const introWords = introText.split(" ");
  const welcomeWords = welcomeText.split(" ");

  const totalWords = formsWords.length + guiseWords.length + introWords.length + welcomeWords.length;

  let wordCounter = 0;

  return (
    <div
      ref={containerRef}
      className="mb-16 grid grid-cols-1 items-stretch gap-10 md:mb-24 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-16 py-8 md:py-12"
    >
      {/* Left Column Statement */}
      <div className="flex flex-col justify-between space-y-8 py-1 md:space-y-12">
        <h2 className="text-2xl sm:text-4xl md:text-[2.6rem] lg:text-[3.2rem] font-serif leading-[1.18] tracking-tight">
          {formsWords.map((word, i) => {
            const index = wordCounter++;
            const start = index / totalWords;
            const end = Math.min(1, (index + 1.6) / totalWords);
            const isCapital = word === "FORMS" || word === "OBJECT" || (word === word.toUpperCase() && word.length > 1);

            return (
              <ScrollWord
                key={`forms-${i}`}
                word={word}
                progress={scrollYProgress}
                range={[start, end]}
                className={isCapital ? "font-serif uppercase font-normal tracking-wide" : "font-serif italic font-light"}
              />
            );
          })}
        </h2>

        <h2 className="text-2xl sm:text-4xl md:text-[2.6rem] lg:text-[3.2rem] font-serif leading-[1.18] tracking-tight">
          {guiseWords.map((word, i) => {
            const index = wordCounter++;
            const start = index / totalWords;
            const end = Math.min(1, (index + 1.6) / totalWords);
            const isCapital = word === "GUISE" || word === "EXPERIENCE" || (word === word.toUpperCase() && word.length > 1);

            return (
              <ScrollWord
                key={`guise-${i}`}
                word={word}
                progress={scrollYProgress}
                range={[start, end]}
                className={isCapital ? "font-serif uppercase font-normal tracking-wide" : "font-serif italic font-light"}
              />
            );
          })}
        </h2>
      </div>

      {/* Right Column Statement */}
      <div className="flex flex-col justify-between py-1 space-y-6 md:space-y-8">
        <p className="text-base sm:text-lg md:text-xl font-sans font-light leading-relaxed">
          {introWords.map((word, i) => {
            const index = wordCounter++;
            const start = index / totalWords;
            const end = Math.min(1, (index + 1.6) / totalWords);
            const isHighlight = word === "ENGINEERING" || word === "ART." || word === "ART";

            return (
              <ScrollWord
                key={`intro-${i}`}
                word={word}
                progress={scrollYProgress}
                range={[start, end]}
                className={isHighlight ? "font-semibold tracking-wider uppercase text-bone" : "font-light"}
              />
            );
          })}
        </p>

        <p className="text-base sm:text-lg md:text-xl font-sans font-medium italic leading-relaxed pt-2">
          {welcomeWords.map((word, i) => {
            const index = wordCounter++;
            const start = index / totalWords;
            const end = Math.min(1, (index + 1.6) / totalWords);

            return (
              <ScrollWord
                key={`welcome-${i}`}
                word={word}
                progress={scrollYProgress}
                range={[start, end]}
                className="font-medium italic"
              />
            );
          })}
        </p>
      </div>
    </div>
  );
}

export function ArchedGrid() {
  return (
    <section id="collections" className="relative bg-obsidian px-4 py-20 md:px-8 md:py-32 lg:px-12">
      <div className="mx-auto max-w-[1600px]">
        {/* Top & Bottom Line-Aligned Scroll-Driven Statement Header */}
        <ScrollStatementHeader />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {ARCHED_ITEMS.map((item) => (
            <ArchCard key={item.n} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
