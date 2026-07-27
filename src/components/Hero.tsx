import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import hero1 from "@/assets/hero-1.png";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";

const SLIDES = [
  {
    src: hero1,
    eyebrow: "Chapter 01 — Concealed",
    line1: "Thresholds",
    line2: "that disappear.",
    caption: "Concealed pivot doors, hand-fitted in wenge and aluminium core.",
  },
  {
    src: hero2,
    eyebrow: "Chapter 02 — Sliding",
    line1: "Rooms in",
    line2: "quiet motion.",
    caption: "Pocket, telescopic and synchro systems for continuous space.",
  },
  {
    src: hero3,
    eyebrow: "Chapter 03 — Glass",
    line1: "Light held",
    line2: "in stillness.",
    caption: "Frameless shower partitions and pivoting glass envelopes.",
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
            alt=""
            style={{ y }}
            className="h-[115%] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/40 via-obsidian/20 to-obsidian" />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/70 via-transparent to-transparent" />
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
        className="relative z-10 flex h-full flex-col justify-end px-6 pb-24 md:px-10 md:pb-28 lg:px-16 lg:pb-32"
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
              <p className="mt-6 max-w-md text-sm text-bone/60 md:text-base">
                {slide.caption}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Slide indicators */}
          <div className="mt-4 flex flex-wrap items-end justify-between gap-6 border-t border-bone/15 pt-6">
            <div className="flex gap-8">
              {SLIDES.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  className="group flex flex-col items-start gap-2 text-left"
                >
                  <span
                    className={`text-eyebrow transition-colors ${
                      idx === i ? "text-bone" : "text-bone/40 group-hover:text-bone/70"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="relative block h-px w-14 overflow-hidden bg-bone/20 md:w-20">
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
            <div className="hidden items-center gap-3 text-eyebrow text-bone/50 md:flex">
              <ArrowDown className="h-3.5 w-3.5" />
              Scroll to explore
            </div>
          </div>
        </div>
      </motion.div>

      {/* Corner meta */}
      <div className="pointer-events-none absolute bottom-6 right-6 hidden text-right md:block">
        <div className="text-eyebrow text-bone/40">Est. Since MMXVI</div>
        <div className="text-eyebrow text-bone/40">Dubai · Milano</div>
      </div>
    </section>
  );
}
