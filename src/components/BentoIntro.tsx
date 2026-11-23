import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import hero1 from "@/assets/hero-1.png";
import product1 from "@/assets/product-concealed.jpg";
import product2 from "@/assets/product-hardware.jpg";

const easing = [0.22, 1, 0.36, 1] as const;

export function BentoIntro() {
  const { t } = useLanguage();

  return (
    <section id="collections" className="relative bg-obsidian px-4 py-20 md:px-8 md:py-28 lg:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-10 md:mb-14">
          <span className="text-eyebrow text-bone/50 tracking-[0.25em]">ARCHITECTURAL HIGHLIGHTS</span>
          <h2 className="text-display text-4xl sm:text-5xl md:text-6xl font-serif font-light text-bone tracking-tight mt-3">
            {t("ourFeaturedProjects")}
          </h2>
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
                  {t("signatureTag")}
                </span>
                <ArrowUpRight className="h-5 w-5 opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
                <h3
                  className="text-display text-4xl md:text-6xl lg:text-7xl"
                  data-edit-id="bento-a-title"
                >
                  {t("concealedPivotTitle")}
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
                  {t("slidingTag")}
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h4
                  className="text-display text-2xl md:text-3xl"
                  data-edit-id="bento-b-title"
                >
                  {t("roomsInMotionTitle")}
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
                  {t("hardwareTag")}
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h4
                  className="text-display text-2xl md:text-3xl"
                  data-edit-id="bento-c-title"
                >
                  {t("blackenedBrassTitle")}
                </h4>
              </div>
            </div>
          </motion.a>
        </div>

        {/* Brand quote updated per PDF Page 7 */}
        <p
          className="text-display mx-auto mt-12 max-w-4xl text-center text-lg italic text-bone/80 md:text-2xl font-light"
          data-edit-id="bento-caption"
        >
          {t("ourPhilosophy")}
        </p>
      </div>
    </section>
  );
}
