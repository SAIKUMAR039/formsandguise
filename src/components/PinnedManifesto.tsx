import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/lib/i18n";
import img1 from "@/assets/product-concealed.jpg";
import img2 from "@/assets/product-sliding.jpg";
import img3 from "@/assets/product-hardware.jpg";
import img4 from "@/assets/product-shadows.jpg";

const IMAGES = [img1, img2, img3, img4];

export function PinnedManifesto() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-66%"]);

  return (
    <section id="manifesto" className="relative bg-obsidian">
      {/* DESKTOP PINNED VIEW (Only on md+ screens to avoid mobile touch sticking) */}
      <div ref={ref} className="hidden md:block relative min-h-[220vh] px-8 lg:px-12">
        <div className="sticky top-0 mx-auto flex min-h-screen max-w-[1600px] items-center py-24">
          <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div className="lg:pr-8">
              {/* Main title & description updated per PDF Page 5 */}
              <h2 className="text-display mt-6 text-4xl md:text-6xl lg:text-7xl leading-tight">
                {t("partnerStatement")}
              </h2>
              <p className="mt-8 text-base md:text-lg text-bone/70 font-light leading-relaxed">
                {t("italyHeartbeat")}
              </p>
              <p className="mt-4 text-sm md:text-base text-bone/60 font-light leading-relaxed">
                {t("ourPhilosophy")}
              </p>
            </div>

            <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] border border-bone/10">
              <motion.div style={{ y }} className="absolute inset-x-0 top-0 flex flex-col gap-6">
                {IMAGES.map((k, i) => (
                  <img
                    key={i}
                    src={k}
                    alt="Manifesto detail"
                    className="h-[80vh] w-full object-cover rounded-2xl"
                  />
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE UNPINNED VIEW */}
      <div className="block md:hidden px-4 py-16 space-y-8">
        <div>
          <h2 className="text-display text-3xl leading-tight">
            {t("partnerStatement")}
          </h2>
          <p className="mt-4 text-sm text-bone/80 font-light leading-relaxed">
            {t("italyHeartbeat")}
          </p>
          <p className="mt-3 text-xs text-bone/60 font-light leading-relaxed">
            {t("ourPhilosophy")}
          </p>
        </div>

        {/* Mobile Horizontal Carousel */}
        <div className="flex gap-4 overflow-x-auto no-scrollbar -mx-4 px-4 py-2">
          {IMAGES.map((k, i) => (
            <img
              key={i}
              src={k}
              alt="Manifesto Mobile Detail"
              className="h-72 w-60 shrink-0 object-cover rounded-2xl border border-bone/15"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
