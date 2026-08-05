import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

import hero1 from "@/assets/images/HERO SLIDER/1.png";
import hero2 from "@/assets/images/HERO SLIDER/2.png";
import hero3 from "@/assets/images/HERO SLIDER/3.png";
import hero4 from "@/assets/images/HERO SLIDER/4.png";
import hero5 from "@/assets/images/HERO SLIDER/5.png";
import hero6 from "@/assets/images/HERO SLIDER/6.png";
import hero7 from "@/assets/images/HERO SLIDER/7.png";
import hero8 from "@/assets/images/HERO SLIDER/8.png";
import hero9 from "@/assets/images/HERO SLIDER/9.png";
import hero10 from "@/assets/images/HERO SLIDER/10.png";

const SLIDES = [
  {
    src: hero1,
    eyebrow: "Chapter 01 — Concealed Doors",
    line1: "Thresholds",
    line2: "that disappear.",
    caption: "Concealed pivot and flush doors, hand-fitted in wenge and aluminium core.",
  },
  {
    src: hero2,
    eyebrow: "Chapter 02 — Sliding Systems",
    line1: "Rooms in",
    line2: "quiet motion.",
    caption: "Pocket, telescopic and synchro systems for continuous space.",
  },
  {
    src: hero3,
    eyebrow: "Chapter 03 — Shower Partitions",
    line1: "Light held",
    line2: "in stillness.",
    caption: "Frameless shower partitions and pivoting glass envelopes.",
  },
  {
    src: hero4,
    eyebrow: "Chapter 04 — Glass Doors",
    line1: "Transparency",
    line2: "& structure.",
    caption: "Minimal swing, tilt-and-slide and frameless glass thresholds.",
  },
  {
    src: hero5,
    eyebrow: "Chapter 05 — Modular Systems",
    line1: "Spatial division",
    line2: "& rhythm.",
    caption: "Pikappa fluted panelling and Etsecutive room dividers.",
  },
  {
    src: hero6,
    eyebrow: "Chapter 06 — Armadio Wardrobes",
    line1: "Elegance in",
    line2: "concealment.",
    caption: "Tinted glass wardrobes with aluminum LED profile integration.",
  },
  {
    src: hero7,
    eyebrow: "Chapter 07 — Door Hardware",
    line1: "Tactile",
    line2: "precision.",
    caption: "Italian lever handles, magnetic latches and 3D concealed hinges.",
  },
  {
    src: hero8,
    eyebrow: "Chapter 08 — Glass Hardware",
    line1: "Refined",
    line2: "glass fittings.",
    caption: "Heavy-duty glass-to-glass hinges and floor spring pivots.",
  },
  {
    src: hero9,
    eyebrow: "Chapter 09 — Special Applications",
    line1: "Bespoke",
    line2: "architectural solutions.",
    caption: "Spacewall integrated systems and Zeromur sub-frame technology.",
  },
  {
    src: hero10,
    eyebrow: "Chapter 10 — Finishes",
    line1: "PVD & Metallic",
    line2: "craftsmanship.",
    caption: "Satin Brass, Matt Obsidian Black, Antique Bronze and Smoked Steel.",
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
          <motion.img
            src={slide.src}
            alt={slide.eyebrow}
            style={{ y }}
            className="h-[115%] w-full object-cover object-center"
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
              className="max-w-5xl"
            >
              <span className="text-eyebrow text-bone/70">{slide.eyebrow}</span>
              <h1 className="text-display mt-6 text-[clamp(3rem,10vw,10.5rem)]">
                <span className="block">{slide.line1}</span>
                <span className="block italic text-bone/90">{slide.line2}</span>
              </h1>
              <p className="mt-6 max-w-md text-sm text-bone/60 md:text-base font-light leading-relaxed">
                {slide.caption}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Slide indicators - Loading bars only (No numericals) */}
          <div className="mt-4 flex items-center justify-between border-t border-bone/15 pt-6 overflow-x-auto no-scrollbar">
            <div className="flex gap-3">
              {SLIDES.map((s, idx) => (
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
