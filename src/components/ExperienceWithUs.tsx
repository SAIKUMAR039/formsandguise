import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/lib/i18n";
import portraitImg from "@/assets/product-concealed.jpg";
import bannerImg from "@/assets/product-modular.jpg";

export function ExperienceWithUs() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  const PILLARS = [
    {
      title: "Unbound Convention",
      description: "Every extraordinary space is an exercise in precision. Beyond precedent.",
    },
    {
      title: "Complimentary Perspective",
      description: "Every extraordinary space is an exercise in precision. Form and shadow aligned.",
    },
    {
      title: "Passion with Cohesion",
      description: "Every extraordinary space is an exercise in precision. Material harmony resolved.",
    },
    {
      title: "Sustainability",
      description: "Every extraordinary space is an exercise in precision. Enduring architectural lifecycle.",
    },
  ];

  return (
    <section ref={ref} className="relative bg-obsidian text-bone px-4 py-24 md:px-8 md:py-36 lg:px-12 border-b border-bone/10">
      <div className="mx-auto max-w-[1600px]">
        {/* Section Title */}
        <div className="mb-14 md:mb-20">
          <span className="text-eyebrow text-bone/50 tracking-[0.25em]">OUR ETHOS</span>
          <h2 className="text-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-light tracking-tight mt-4 text-bone">
            {t("experienceWithUs")}
          </h2>
        </div>

        {/* 2-Column: Left 2x2 Pillars Grid, Right Portrait Image */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16 items-center">
          {/* Left: 2x2 Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
            {PILLARS.map((p, idx) => (
              <div
                key={idx}
                className="group relative p-8 rounded-[24px] bg-graphite/40 border border-bone/10 hover:border-bone/30 transition-all duration-500"
              >
                <div className="text-eyebrow text-bone/40 text-xs tracking-widest mb-4">
                  0{idx + 1}
                </div>
                <h3 className="font-serif italic text-2xl md:text-3xl text-bone mb-3 group-hover:translate-x-1 transition-transform">
                  {p.title}
                </h3>
                <p className="text-xs md:text-sm text-bone/60 font-light leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>

          {/* Right: Portrait Image matching PDF Page 4 */}
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[32px] md:rounded-[44px] border border-bone/15 shadow-2xl">
            <motion.img
              style={{ y: portraitY }}
              src={portraitImg}
              alt="Experience Forms & Guise"
              className="absolute inset-0 h-[115%] w-full object-cover scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent" />
          </div>
        </div>

        {/* Bottom Banner matching PDF Page 4: "A partner to design visionaries..." */}
        <div className="mt-20 md:mt-28 relative aspect-[21/6] w-full overflow-hidden rounded-[24px] md:rounded-[36px] border border-bone/15">
          <img
            src={bannerImg}
            alt="A partner to design visionaries"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-obsidian/75 backdrop-blur-[2px] flex items-center justify-center px-6 text-center">
            <h4 className="text-display text-xl sm:text-3xl md:text-4xl lg:text-5xl font-serif italic text-bone max-w-4xl tracking-wide leading-tight">
              A partner to design visionaries where elegance meets functionality.
            </h4>
          </div>
        </div>
      </div>
    </section>
  );
}
