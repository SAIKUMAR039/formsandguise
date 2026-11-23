import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/lib/i18n";
import interiorImg from "@/assets/product-shadows.jpg";

export function TrueDesignSection() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);
  const imgY = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  return (
    <section ref={ref} className="relative bg-obsidian text-bone px-4 py-24 md:px-8 md:py-36 lg:px-12 border-b border-bone/10">
      <div className="mx-auto max-w-[1600px]">
        {/* Two-column layout matching PDF Page 3 */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20 items-start">
          {/* Left Column: Narrative description */}
          <div className="space-y-6 text-bone/70 font-light leading-relaxed text-base md:text-lg lg:text-xl">
            <p className="font-serif italic text-2xl md:text-3xl text-bone leading-snug">
              {t("trueDesignNarrative1")}
            </p>
            <p className="pt-2 text-bone/75 text-sm md:text-base lg:text-lg leading-relaxed">
              {t("trueDesignNarrative2")}
            </p>
            <p className="pt-2 font-medium text-bone/90 text-sm md:text-base tracking-wide">
              {t("trueDesignNarrative3")}
            </p>
          </div>

          {/* Right Column: Prominent Display Typography */}
          <div className="lg:pl-6 space-y-6">
            <h2 className="text-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-light leading-[1.08] tracking-tight text-bone">
              {t("trueDesignTitle1")}
            </h2>
            <h3 className="text-display text-3xl sm:text-4xl md:text-5xl font-serif italic font-light leading-[1.12] tracking-tight text-bone/80">
              {t("trueDesignTitle2")}
            </h3>
          </div>
        </div>

        {/* Bottom Full-Width Architectural Interior Image */}
        <div className="mt-16 md:mt-24 relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden rounded-[28px] md:rounded-[40px] border border-bone/15 shadow-2xl">
          <motion.img
            style={{ scale: imgScale, y: imgY }}
            src={interiorImg}
            alt="Forms & Guise Architectural Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-10">
            <span className="text-eyebrow text-bone/70 text-[10px] md:text-xs tracking-[0.25em] uppercase glass px-3 py-1 rounded-full border border-bone/10">
              Atmosphere &amp; Proportion
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
