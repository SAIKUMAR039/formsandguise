import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/lib/i18n";

import hero1 from "@/assets/images/img/HERO SLIDER/1.png";
import hero2 from "@/assets/images/img/HERO SLIDER/2.png";
import hero3 from "@/assets/images/img/HERO SLIDER/3.png";
import hero4 from "@/assets/images/img/HERO SLIDER/4.png";
import hero5 from "@/assets/images/img/HERO SLIDER/5.png";
import hero6 from "@/assets/images/img/HERO SLIDER/6.png";
import hero7 from "@/assets/images/img/HERO SLIDER/7.png";
import hero8 from "@/assets/images/img/HERO SLIDER/8.png";
import hero9 from "@/assets/images/img/HERO SLIDER/9.png";

const SLIDES = [
  {
    src: hero1,
    line1: "Concealed Wooden Doors",
    line2: "are modern Identity.",
    caption: "Flush wooden doors with hidden frames creating a seamless wall transition.",
  },
  {
    src: hero2,
    line1: "Rooms in",
    line2: "quiet Motion",
    caption: "Pocket, synchro and telescopic sliding systems for fluid spatial flow.",
  },
  {
    src: hero3,
    line1: "Tactile Function",
    line2: "Made In Italy",
    caption: "Architectural glass shower enclosures and precision hardware.",
  },
  {
    src: hero4,
    line1: "Perfect Spatial Division",
    line2: "& Rhythm of Light",
    caption: "Minimal sliding systems creating fluid harmony and spatial division between rooms.",
  },
  {
    src: hero5,
    line1: "Italian Craftsmanship",
    line2: "for U.A.E",
    caption: "Pikappa fluted panelling and Etsecutive executive space dividers.",
  },
  {
    src: hero6,
    line1: "Light held in",
    line2: "Stillness",
    caption: "Tinted glass wardrobes with aluminum LED profile integration.",
  },
  {
    src: hero7,
    line1: "Bespoke",
    line2: "Solutions",
    caption: "Italian lever handles, magnetic latches and 3D concealed hinges.",
  },
  {
    src: hero8,
    line1: "Ultra Slim",
    line2: "Shower Partitions",
    caption: "Heavy-duty glass-to-glass hinges and floor spring pivots.",
  },
  {
    src: hero9,
    line1: "Your Wardrobe",
    line2: "redefined",
    caption: "Spacewall integrated systems and Zeromur sub-frame technology.",
  },
];

const DURATION = 6000;

export function Hero() {
  const [i, setI] = useState(0);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 200]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);

  useEffect(() => {
    const t = setTimeout(() => setI((v) => (v + 1) % SLIDES.length), DURATION);
    return () => clearTimeout(t);
  }, [i]);

  const slide = SLIDES[i];
  const { t } = useLanguage();

  const slideKey = i + 1;
  const line1 = t(`hero${slideKey}_l1`) || slide.line1;
  const line2 = t(`hero${slideKey}_l2`) || slide.line2;
  const caption = t(`hero${slideKey}_cap`) || slide.caption;

  return (
    <section id="top" className="relative h-[100svh] w-full overflow-hidden bg-obsidian">
      {/* Layered slides */}
      <AnimatePresence mode="sync">
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          {/* Mobile adapted orientation (object-top prevents bottom image trimming) */}
          <motion.img
            src={slide.src}
            alt=""
            style={{ y }}
            className="h-[115%] w-full object-cover object-top md:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/50 via-obsidian/20 to-obsidian" />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/75 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Grain overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.6'/></svg>\")",
        }}
      />

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 flex h-full flex-col justify-end px-6 pb-16 md:px-10 md:pb-24 lg:px-16 lg:pb-28"
      >
        <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={`text-${i}`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-6xl"
            >
              {/* Responsive title clamp preventing text overflow across all viewports */}
              <h1 className="text-display mt-4 text-[clamp(2.5rem,7vw,8rem)] leading-[0.95] tracking-tight max-w-full">
                <span className="block">{line1}</span>
                <span className="block italic text-bone/90">{line2}</span>
              </h1>
              <p className="mt-6 max-w-md text-sm text-bone/60 md:text-base font-light leading-relaxed">
                {caption}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Slide indicators - Loading bars only */}
          <div className="mt-4 flex items-center justify-between border-t border-bone/15 pt-6 overflow-x-auto no-scrollbar">
            <div className="flex gap-3">
              {SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  className="group flex flex-col items-start gap-2 text-left shrink-0"
                >
                  <span className="relative block h-[2px] w-12 overflow-hidden bg-bone/20 md:w-20 rounded-full">
                    {idx === i && (
                      <motion.span
                        key={`bar-${i}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: DURATION / 1000, ease: "linear" }}
                        style={{ transformOrigin: "left" }}
                        className="absolute inset-0 block bg-bone"
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
