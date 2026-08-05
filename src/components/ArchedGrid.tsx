import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { ScrollWordHighlight } from "@/components/ScrollWordHighlight";

import concealedImg from "@/assets/images/CATALOGUE ARCHED CARDS/1.CONCEALED DOORS.png";
import slidingImg from "@/assets/images/CATALOGUE ARCHED CARDS/2.SLIDING SYSTEMS.png";
import showerImg from "@/assets/images/CATALOGUE ARCHED CARDS/3.SHOWER PARTITIONS.png";
import glassImg from "@/assets/images/CATALOGUE ARCHED CARDS/4.GLASS DOORS.png";
import modularImg from "@/assets/images/CATALOGUE ARCHED CARDS/5.MODULAR SYSTEM.png";
import armadioImg from "@/assets/images/CATALOGUE ARCHED CARDS/6.ARMADIO.png";
import doorHardwareImg from "@/assets/images/CATALOGUE ARCHED CARDS/7.DOOR HARDWARE.png";
import glassHardwareImg from "@/assets/images/CATALOGUE ARCHED CARDS/8.GLASS HARDWARE.png";
import specialImg from "@/assets/images/CATALOGUE ARCHED CARDS/9.SPECIAL APPLICATION.png";
import finishesImg from "@/assets/images/CATALOGUE ARCHED CARDS/10.FINISHES.png";

export const ARCHED_ITEMS = [
  { n: "01", title: "Concealed Doors", subtitle: "Wooden · Pivot · Acoustic", src: concealedImg, to: "/products/concealed-doors" },
  { n: "02", title: "Sliding Systems", subtitle: "Pocket · Synchro · Telescopic", src: slidingImg, to: "/products/sliding-systems" },
  { n: "03", title: "Shower Partitions", subtitle: "Vanity · DIV5000 · Pivot", src: showerImg, to: "/products/shower-partitions" },
  { n: "04", title: "Glass Doors", subtitle: "Swing · Pivot · Tilt+Slide", src: glassImg, to: "/products/glass-doors" },
  { n: "05", title: "Modular Systems", subtitle: "Pikappa · Etsecutive · Only", src: modularImg, to: "/products/modular-systems" },
  { n: "06", title: "Armadio Wardrobes", subtitle: "Tinted Glass · LED Profiles", src: armadioImg, to: "/products/armadio" },
  { n: "07", title: "Door Hardware", subtitle: "Comit · M&T · Didheya", src: doorHardwareImg, to: "/products/door-hardware" },
  { n: "08", title: "Glass Hardware", subtitle: "Hinges · Handles · Locks", src: glassHardwareImg, to: "/products/glass-hardware" },
  { n: "09", title: "Special Applications", subtitle: "Spacewall · Zeromur", src: specialImg, to: "/products/special-applications" },
  { n: "10", title: "Finishes", subtitle: "Satin Brass · Obsidian · Steel", src: finishesImg, to: "/finishes" },
];

function ArchCard({ item, index }: { item: (typeof ARCHED_ITEMS)[number]; index: number }) {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1, 0.96]);
  const y = useTransform(scrollYProgress, [0, 1], [30, -30]);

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
            alt={item.title}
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
              {item.title}
            </h3>
            <div className="mt-3 flex items-end justify-between border-t border-bone/15 pt-3">
              <p className="text-xs text-bone/60 font-light">{item.subtitle}</p>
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
  return (
    <section id="collections" className="relative bg-obsidian px-4 py-24 md:px-8 md:py-36 lg:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 grid grid-cols-1 items-end gap-8 md:mb-24 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-16">
          <div>
            <span className="text-eyebrow text-bone/50">§ II — Catalogue</span>
            {/* Scroll Word Highlight Effect */}
            <ScrollWordHighlight
              text="Nine chapters of architectural silence."
              className="text-display mt-6 text-5xl md:text-7xl lg:text-8xl leading-tight"
            />
          </div>
          <p className="text-sm text-bone/60 md:text-base md:pb-4 font-light leading-relaxed">
            Every collection begins with a threshold and ends in a detail — hardware
            drawn from Comit, M&amp;T, Didheya and AGB, integrated by hand into
            interiors built to be lived in slowly.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {ARCHED_ITEMS.map((item, i) => (
            <ArchCard key={item.n} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
