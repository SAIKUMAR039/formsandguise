import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { getStoredBlogs } from "@/lib/data-store";

export function BlogCarousel() {
  const { lang, t } = useLanguage();
  const blogs = getStoredBlogs(lang);
  const trackRef = useRef<HTMLDivElement | null>(null);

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
            <span className="text-eyebrow text-bone/50">{t("journalSectionHeader")}</span>
            <h2 className="text-display mt-6 text-5xl md:text-7xl">
              {t("notesFromWorkshop")}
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
          {blogs.map((p) => (
            <Link
              key={p.id}
              to={`/journal/$slug` as any}
              params={{ slug: p.slug }}
              className="group relative w-[82vw] shrink-0 snap-start sm:w-[52vw] md:w-[40vw] lg:w-[30vw] xl:w-[24vw]"
            >
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-bone/10 bg-graphite">
                  <img
                    src={p.coverImage}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 top-0 flex justify-between p-4">
                    <span className="glass rounded-full px-3 py-1 text-eyebrow">{p.category}</span>
                    <span className="text-eyebrow text-bone/70">{p.date}</span>
                  </div>
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <h3 className="text-display text-2xl leading-tight md:text-3xl">
                    {p.title}
                  </h3>
                  <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <p className="mt-2 text-xs text-bone/50">{p.readTime}</p>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
