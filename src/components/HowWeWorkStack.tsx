import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/lib/i18n";
import { Compass, Eye, ShieldCheck, Hammer, Sparkles } from "lucide-react";

import step1Img from "@/assets/product-concealed.jpg";
import step2Img from "@/assets/product-sliding.jpg";
import step3Img from "@/assets/product-hardware.jpg";
import step4Img from "@/assets/product-glass.jpg";
import step5Img from "@/assets/product-shadows.jpg";

interface StepCardData {
  step: string;
  num: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  icon: typeof Compass;
}

const STEPS: StepCardData[] = [
  {
    step: "STEP I",
    num: "01",
    title: "VISION & PROVENANCE",
    tagline: "Exploration of intent & spatial atmosphere",
    description:
      "Every commission begins with an intimate exploration of intent, architectural context, and the atmosphere you wish to inhabit. It's where we begin to shape it. Whether you have a clear vision or only glimmers of an idea, our team will guide you through a comprehensive consultation process that will begin to shape your project design.",
    image: step1Img,
    icon: Compass,
  },
  {
    step: "STEP II",
    num: "02",
    title: "THE CURATION",
    tagline: "Harmonizing systems, finishes & tactile weights",
    description:
      "Every commission begins with an intimate exploration of intent, architectural context, and the atmosphere you wish to inhabit. It's where we begin to shape it. Whether you have a clear vision or only glimmers of an idea, our team will guide you through a comprehensive consultation process that will begin to shape your project design.",
    image: step2Img,
    icon: Eye,
  },
  {
    step: "STEP III",
    num: "03",
    title: "AUTHORIZATION & PRODUCTION",
    tagline: "Italian fabrication & technical verification",
    description:
      "Every commission begins with an intimate exploration of intent, architectural context, and the atmosphere you wish to inhabit. It's where we begin to shape it. Whether you have a clear vision or only glimmers of an idea, our team will guide you through a comprehensive consultation process that will begin to shape your project design.",
    image: step3Img,
    icon: Hammer,
  },
  {
    step: "STEP IV",
    num: "04",
    title: "REALIZATION",
    tagline: "Precision site integration & zero-tolerance installation",
    description:
      "Every commission begins with an intimate exploration of intent, architectural context, and the atmosphere you wish to inhabit. It's where we begin to shape it. Whether you have a clear vision or only glimmers of an idea, our team will guide you through a comprehensive consultation process that will begin to shape your project design.",
    image: step4Img,
    icon: ShieldCheck,
  },
  {
    step: "STEP V",
    num: "05",
    title: "STEWARDSHIP",
    tagline: "Enduring lifecycle support & architectural continuity",
    description:
      "Every commission begins with an intimate exploration of intent, architectural context, and the atmosphere you wish to inhabit. It's where we begin to shape it. Whether you have a clear vision or only glimmers of an idea, our team will guide you through a comprehensive consultation process that will begin to shape your project design.",
    image: step5Img,
    icon: Sparkles,
  },
];

function StepTile({
  step,
  index,
  total,
}: {
  step: StepCardData;
  index: number;
  total: number;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start start"],
  });

  const IconComponent = step.icon;

  // Staggered top offset so cards stack and overlap like tiles
  const topOffset = 100 + index * 24;

  return (
    <div
      ref={containerRef}
      className="sticky w-full mb-12"
      style={{ top: `${topOffset}px` }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[32px] md:rounded-[44px] bg-[#141416] border border-bone/20 p-8 sm:p-10 md:p-12 lg:p-14 shadow-[0_-15px_40px_rgba(0,0,0,0.7)] backdrop-blur-md"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] gap-8 md:gap-12 items-center">
          {/* Left: Step details */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <span className="glass px-3.5 py-1 rounded-full text-eyebrow text-bone/90 text-xs tracking-[0.2em] border border-bone/15">
                {step.step}
              </span>
              <span className="text-eyebrow text-bone/40 text-xs">
                {step.num} / 0{total}
              </span>
            </div>

            <h3 className="text-display text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight text-bone">
              {step.title}
            </h3>

            <p className="text-xs sm:text-sm font-sans italic text-bone/60 tracking-wide">
              {step.tagline}
            </p>

            <p className="text-xs sm:text-sm md:text-base text-bone/70 font-light leading-relaxed max-w-2xl pt-2">
              {step.description}
            </p>

            <div className="pt-4 flex items-center gap-3 text-bone/50 text-xs">
              <div className="h-8 w-8 rounded-full glass border border-bone/15 flex items-center justify-center">
                <IconComponent className="h-4 w-4 text-bone/80" />
              </div>
              <span className="uppercase tracking-widest text-[11px]">Bespoke Consultation Milestone</span>
            </div>
          </div>

          {/* Right: Step Visual / Thematic Imagery */}
          <div className="relative aspect-[4/3] lg:aspect-[1/1] w-full overflow-hidden rounded-[24px] md:rounded-[32px] border border-bone/15 bg-obsidian">
            <img
              src={step.image}
              alt={step.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 z-10">
              <span className="text-[10px] text-bone/60 tracking-widest uppercase font-mono">
                {step.step} Architectural Milestone
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function HowWeWorkStack() {
  const { t } = useLanguage();

  return (
    <section className="relative bg-obsidian text-bone px-4 py-24 md:px-8 md:py-36 lg:px-12 border-b border-bone/10">
      <div className="mx-auto max-w-[1500px]">
        {/* Header matching PDF Page 5: HOW WE WORK / KNOW OUR DNA */}
        <div className="mb-16 md:mb-24 text-center max-w-3xl mx-auto">
          <span className="text-eyebrow text-bone/50 tracking-[0.25em]">
            {t("howWeWork")}
          </span>
          <h2 className="text-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-light tracking-tight mt-4 text-bone">
            {t("knowOurDna")}
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-bone/50 font-light tracking-wide">
            Scroll down to explore each milestone in our architectural commissioning process.
          </p>
        </div>

        {/* Overlapping Sticky Tiles Container */}
        <div className="relative">
          {STEPS.map((step, idx) => (
            <StepTile
              key={step.num}
              step={step}
              index={idx}
              total={STEPS.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
