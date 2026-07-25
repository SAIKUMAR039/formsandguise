import { useRef, useState } from "react";
import { motion, useMotionValue } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import b1 from "@/assets/blog-1.jpg";
import b2 from "@/assets/blog-2.jpg";
import b3 from "@/assets/blog-3.jpg";
import b4 from "@/assets/blog-4.jpg";

const POSTS = [
  { img: b1, cat: "Materials", date: "05.07.26", title: "On the intelligence of blackened brass.", read: "6 min" },
  { img: b2, cat: "Detail", date: "22.06.26", title: "The disappearing jamb: a study in shadow gaps.", read: "8 min" },
  { img: b3, cat: "Studio", date: "14.05.26", title: "How a sample tells the truth of a room.", read: "5 min" },
  { img: b4, cat: "Projects", date: "02.04.26", title: "A villa above Jumeirah, told through its thresholds.", read: "9 min" },
];

export function BlogCarousel() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [w, setW] = useState(0);
  const x = useMotionValue(0);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
  };

  return (
    <section id="journal" className="relative bg-obsidian px-4 py-24 md:px-8 md:py-36 lg:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="text-eyebrow text-bone/50">§ IV — Journal</span>
            <h2 className="text-display mt-6 text-5xl md:text-7xl">
              Notes from the <span className="italic">workshop.</span>
            </h2>
          </div>
          <div className="hidden gap-3 md:flex">
            <button
              aria-label="Previous"
              onClick={() => scrollBy(-1)}
              className="glass inline-flex h-12 w-12 items-center justify-center rounded-full transition-colors hover:bg-bone/10"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              aria-label="Next"
              onClick={() => scrollBy(1)}
              className="glass inline-flex h-12 w-12 items-center justify-center rounded-full transition-colors hover:bg-bone/10"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 md:gap-6"
        >
          {POSTS.map((p, i) => (
            <motion.a
              key={i}
              href="#"
              whileHover={{ y: -8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="group relative w-[82vw] shrink-0 snap-start sm:w-[52vw] md:w-[40vw] lg:w-[30vw] xl:w-[24vw]"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-bone/10 bg-graphite">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-transparent" />
                <div className="absolute inset-x-0 top-0 flex justify-between p-4">
                  <span className="glass rounded-full px-3 py-1 text-eyebrow">{p.cat}</span>
                  <span className="text-eyebrow text-bone/70">{p.date}</span>
                </div>
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <h3 className="text-display text-2xl leading-tight md:text-3xl">
                  {p.title}
                </h3>
                <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <p className="mt-2 text-xs text-bone/50">{p.read} read</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
