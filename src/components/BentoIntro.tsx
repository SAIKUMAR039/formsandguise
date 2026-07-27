import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import hero1 from "@/assets/hero-1.png";
import product1 from "@/assets/product-concealed.jpg";
import product2 from "@/assets/product-hardware.jpg";

const easing = [0.22, 1, 0.36, 1] as const;

export function BentoIntro() {
  return (
    <section id="collections" className="relative bg-obsidian px-4 py-24 md:px-8 md:py-32 lg:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-12 flex items-end justify-between">
          <span className="text-eyebrow text-bone/50" data-edit-id="bento-eyebrow">
            § II — Composition
          </span>
          <span className="hidden text-eyebrow text-bone/40 md:inline">Featured · 2026</span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {/* Large card */}
          <motion.a
            href="#projects"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.9, ease: easing }}
            className="group relative col-span-1 overflow-hidden rounded-3xl border border-bone/10 md:col-span-2 md:row-span-2"
          >
            <div className="relative aspect-[4/3] md:aspect-auto md:h-full md:min-h-[640px]">
              <img
                src={hero1}
                alt="Signature concealed pivot"
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
              <div className="absolute inset-x-0 top-0 flex justify-between p-6 md:p-8">
                <span className="glass rounded-full px-3 py-1 text-eyebrow" data-edit-id="bento-a-tag">
                  Signature
                </span>
                <ArrowUpRight className="h-5 w-5 opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
                <h3
                  className="text-display text-4xl md:text-6xl lg:text-7xl"
                  data-edit-id="bento-a-title"
                >
                  The concealed <span className="italic">pivot.</span>
                </h3>
              </div>
            </div>
          </motion.a>

          {/* Small card 1 */}
          <motion.a
            href="#projects"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.9, delay: 0.1, ease: easing }}
            className="group relative overflow-hidden rounded-3xl border border-bone/10"
          >
            <div className="relative aspect-[5/4] md:aspect-auto md:h-[308px]">
              <img
                src={product1}
                alt="Sliding systems"
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-transparent" />
              <div className="absolute inset-x-0 top-0 flex justify-between p-5">
                <span className="glass rounded-full px-3 py-1 text-eyebrow" data-edit-id="bento-b-tag">
                  Sliding
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h4
                  className="text-display text-2xl md:text-3xl"
                  data-edit-id="bento-b-title"
                >
                  Rooms in <span className="italic">motion.</span>
                </h4>
              </div>
            </div>
          </motion.a>

          {/* Small card 2 */}
          <motion.a
            href="#projects"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.9, delay: 0.2, ease: easing }}
            className="group relative overflow-hidden rounded-3xl border border-bone/10"
          >
            <div className="relative aspect-[5/4] md:aspect-auto md:h-[308px]">
              <img
                src={product2}
                alt="Hardware & finishes"
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-transparent" />
              <div className="absolute inset-x-0 top-0 flex justify-between p-5">
                <span className="glass rounded-full px-3 py-1 text-eyebrow" data-edit-id="bento-c-tag">
                  Hardware
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h4
                  className="text-display text-2xl md:text-3xl"
                  data-edit-id="bento-c-title"
                >
                  Blackened <span className="italic">brass.</span>
                </h4>
              </div>
            </div>
          </motion.a>
        </div>

        <p
          className="text-display mx-auto mt-10 max-w-3xl text-center text-lg italic text-bone/70 md:text-2xl"
          data-edit-id="bento-caption"
        >
          A composition of thresholds — <strong className="not-italic font-medium text-bone">weight, silence and shadow</strong> — resolved into a single language of detail.
        </p>
      </div>
    </section>
  );
}
