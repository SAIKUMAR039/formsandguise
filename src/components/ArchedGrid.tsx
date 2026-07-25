import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import concealed from "@/assets/product-concealed.jpg";
import sliding from "@/assets/product-sliding.jpg";
import shower from "@/assets/product-shower.jpg";
import glass from "@/assets/product-glass.jpg";
import modular from "@/assets/product-modular.jpg";
import hardware from "@/assets/product-hardware.jpg";
import shadows from "@/assets/product-shadows.jpg";

const ITEMS = [
  { n: "01", title: "Concealed Doors", subtitle: "Wooden · Pivot · Acoustic", src: concealed, to: "/products/concealed-doors" },
  { n: "02", title: "Sliding Systems", subtitle: "Pocket · Synchro · Telescopic", src: sliding, to: "/products/sliding-systems" },
  { n: "03", title: "Shower Partitions", subtitle: "Vanity · DIV5000 · Pivot", src: shower, to: "/products/shower-partitions" },
  { n: "04", title: "Glass Doors", subtitle: "Swing · Pivot · Tilt+Slide", src: glass, to: "/products/glass-doors" },
  { n: "05", title: "Modular & Armadio", subtitle: "Pikappa · Etsecutive · Only", src: modular, to: "/products/modular-systems" },
  { n: "06", title: "Door Hardware", subtitle: "Comit · M&T · Didheya", src: hardware, to: "/products/door-hardware" },
  { n: "07", title: "Glass Hardware", subtitle: "Hinges · Handles · Locks", src: shadows, to: "/products/glass-hardware" },
  { n: "08", title: "Finishes", subtitle: "Bronze · Steel · Oak", src: concealed, to: "/finishes" },
  { n: "09", title: "Special Applications", subtitle: "Spacewall · Zeromur", src: sliding, to: "/products/special-applications" },
];

function ArchCard({ item, index }: { item: (typeof ITEMS)[number]; index: number }) {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1, 0.96]);
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <Link to={item.to as any} className="block group">
      <motion.article
        ref={ref}
        style={{ scale }}
        className="relative"
      >
        <div className="arch relative aspect-[3/4] w-full bg-graphite rounded-[32px] overflow-hidden border border-bone/10">
          <motion.img
            style={{ y }}
            src={item.src}
            alt={item.title}
            loading="lazy"
            className="absolute inset-0 h-[110%] w-full scale-105 object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
          <div className="absolute inset-x-0 top-0 flex justify-between p-5">
            <span className="text-eyebrow text-bone/80">{item.n}</span>
            <span className="text-eyebrow text-bone/60">Collection</span>
          </div>
          <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
            <h3 className="text-display text-3xl md:text-4xl">{item.title}</h3>
            <div className="mt-2 flex items-end justify-between">
              <p className="text-xs text-bone/60">{item.subtitle}</p>
              <ArrowUpRight className="h-5 w-5 -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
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
        <div className="mb-16 grid grid-cols-1 items-end gap-8 md:mb-24 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-16">
          <div>
            <span className="text-eyebrow text-bone/50">§ II — Catalogue</span>
            <h2 className="text-display mt-6 text-5xl md:text-7xl lg:text-8xl">
              Nine chapters of<br />
              <span className="italic">architectural silence.</span>
            </h2>
          </div>
          <p className="text-sm text-bone/60 md:text-base md:pb-4">
            Every collection begins with a threshold and ends in a detail — hardware
            drawn from Comit, M&amp;T, Didheya and AGB, integrated by hand into
            interiors built to be lived in slowly.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {ITEMS.map((item, i) => (
            <ArchCard key={item.n} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
