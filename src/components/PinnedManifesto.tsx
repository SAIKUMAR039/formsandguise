import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import img1 from "@/assets/product-concealed.jpg";
import img2 from "@/assets/product-sliding.jpg";
import img3 from "@/assets/product-hardware.jpg";
import img4 from "@/assets/product-shadows.jpg";

const IMAGES = [img1, img2, img3, img4];


export function PinnedManifesto() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-66%"]);

  return (
    <section id="projects" className="relative bg-obsidian">
      <div ref={ref} className="relative min-h-[220vh] px-4 md:px-8 lg:px-12">
        <div className="sticky top-0 mx-auto flex min-h-screen max-w-[1600px] items-center py-24">
          <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div className="lg:pr-8">
              <span className="text-eyebrow text-bone/50">§ III — Manifesto</span>
              <h2 className="text-display mt-6 text-5xl md:text-7xl lg:text-8xl">
                We do not make<br />
                <span className="italic">doors.</span>
              </h2>
              <p className="mt-8 max-w-md text-sm text-bone/60 md:text-base">
                We make the moments between rooms — the pause, the pivot,
                the near-silent movement of weight on a bearing so precise
                you forget it exists.
              </p>
              <div className="mt-10 flex flex-col gap-4 border-t border-bone/10 pt-6 text-eyebrow text-bone/60">
                <div className="flex justify-between"><span>Workshops</span><span className="text-bone">Dubai · Milano</span></div>
                <div className="flex justify-between"><span>Founded</span><span className="text-bone">MMXVI</span></div>
                <div className="flex justify-between"><span>Projects</span><span className="text-bone">312</span></div>
              </div>
            </div>

            <div className="relative hidden aspect-[4/5] overflow-hidden rounded-sm border border-bone/10 lg:block">
              <motion.div style={{ y }} className="absolute inset-x-0 top-0 flex flex-col gap-6">
                {IMAGES.map((k, i) => (
                  <img
                    key={i}
                    src={k}
                    alt=""
                    className="h-[80vh] w-full object-cover"
                  />
                ))}
              </motion.div>
            </div>

            {/* mobile stack */}
            <div className="flex gap-4 overflow-x-auto no-scrollbar lg:hidden -mx-4 px-4">
              {IMAGES.map((k, i) => (
                <img
                  key={i}
                  src={k}
                  alt=""
                  className="h-80 w-64 shrink-0 object-cover rounded-sm border border-bone/10"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
