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

import mobileHero1 from "@/assets/images/img/mobile hero sliders/1.png";
import mobileHero2 from "@/assets/images/img/mobile hero sliders/2.png";
import mobileHero3 from "@/assets/images/img/mobile hero sliders/3.png";
import mobileHero4 from "@/assets/images/img/mobile hero sliders/4.png";
import mobileHero5 from "@/assets/images/img/mobile hero sliders/5.png";
import mobileHero6 from "@/assets/images/img/mobile hero sliders/6.png";
import mobileHero7 from "@/assets/images/img/mobile hero sliders/7.png";
import mobileHero8 from "@/assets/images/img/mobile hero sliders/8.png";

const SLIDES = [
  { src: hero1, mobileSrc: mobileHero1, caption: "Concealed Wooden Doors are modern Identity." },
  { src: hero2, mobileSrc: mobileHero2, caption: "Rooms in quiet Motion" },
  { src: hero3, mobileSrc: mobileHero3, caption: "Tactile Function Made In Italy" },
  { src: hero4, mobileSrc: mobileHero4, caption: "Perfect Spatial division & rhythm of light with our minimal Sliding systems" },
  { src: hero5, mobileSrc: mobileHero5, caption: "Italian Craftsmanship for U.A.E" },
  { src: hero6, mobileSrc: mobileHero6, caption: "Light held in Stillness" },
  { src: hero7, mobileSrc: mobileHero7, caption: "Bespoke Solutions" },
  { src: hero8, mobileSrc: mobileHero8, caption: "Ultra Slim Shower Partitions" },
  { src: hero9, mobileSrc: mobileHero8, caption: "Your Wardrobe redefined" },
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
  const caption = t(`hero${slideKey}_cap`) || slide.caption;

  return (
    <section id="top" className="relative h-[100svh] w-full overflow-hidden bg-obsidian">
      {/* Full-bleed layered slides */}
      <div className="absolute inset-0 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            {/* Responsive orientation: mobile-specific crop on mobile, full desktop crop on md+ */}
            <picture className="block h-[115%] w-full">
              {slide.mobileSrc && (
                <source media="(max-width: 768px)" srcSet={slide.mobileSrc} />
              )}
              <motion.img
                src={slide.src}
                alt=""
                style={{ y }}
                className="h-full w-full object-cover object-top md:object-center"
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-b from-obsidian/40 via-obsidian/20 to-obsidian" />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian/75 via-transparent to-transparent" />
          </motion.div>
        </AnimatePresence>
      </div>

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
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-4xl"
            >
              <p className="text-xl md:text-3xl lg:text-4xl text-bone/90 font-light leading-snug tracking-tight">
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
