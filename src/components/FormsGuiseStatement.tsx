import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useLanguage } from "@/lib/i18n";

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

export function FormsGuiseStatement() {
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
    <section className="relative bg-obsidian text-bone px-4 py-24 md:px-8 md:py-36 lg:px-12 border-t border-bone/10">
      <div
        ref={containerRef}
        className="mx-auto max-w-[1600px] grid grid-cols-1 items-stretch gap-10 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-16 py-8 md:py-12"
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
    </section>
  );
}
