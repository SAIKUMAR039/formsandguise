import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LenisProvider } from "@/components/LenisProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { getStoredProducts } from "@/lib/data-store";
import { ArrowUpRight, Search, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Products & Systems | Forms & Guise" },
      {
        name: "description",
        content:
          "Explore Concealed Doors, Sliding Systems, Shower Partitions, Glass Doors, Modular Systems, Armadio, Door Hardware, and Glass Hardware.",
      },
    ],
  }),
  component: ProductsIndex,
});

function ProductsIndex() {
  const categories = getStoredProducts();
  const [search, setSearch] = useState("");

  const filtered = categories.filter(
    (c) =>
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase()) ||
      c.subCategories.some((s) => s.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <LenisProvider>
      <div className="relative min-h-screen bg-obsidian text-bone">
        <Header />

        <main className="pt-32 pb-24 px-4 md:px-8 lg:px-12 max-w-[1600px] mx-auto">
          {/* Header section */}
          <div className="border-b border-bone/10 pb-12">
            <div className="text-eyebrow text-bone/50">ARCHITECTURAL CATALOGUE</div>
            <h1 className="text-display text-5xl md:text-7xl lg:text-8xl mt-4 font-light tracking-tight">
              Systems <span className="italic text-bone/60">&amp;</span> Collections
            </h1>
            <p className="mt-6 max-w-2xl text-base md:text-lg text-bone/70 font-light leading-relaxed">
              Precision Italian ironmongery, concealed flush doors, modular partitioning matrices, and custom glass hardware hand-fitted in Dubai and Milano.
            </p>

            {/* Search Bar */}
            <div className="mt-10 relative max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-bone/40" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search concealed doors, sliding systems, hinges..."
                className="w-full bg-bone/5 border border-bone/15 rounded-full py-3.5 pl-11 pr-5 text-sm text-bone placeholder:text-bone/40 focus:outline-none focus:border-bone/40 transition-colors"
              />
            </div>
          </div>

          {/* 3-Column Arched Card Grid Layout (PDF Page 8 & 9 Request) */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((cat, idx) => (
              <Link
                key={cat.id}
                to={`/products/$slug` as any}
                params={{ slug: cat.slug }}
                className="block group"
              >
                <motion.article className="relative">
                  <div className="arch relative aspect-[3/4] w-full bg-graphite rounded-[36px] overflow-hidden border border-bone/10 transition-all duration-700 group-hover:border-bone/40 group-hover:shadow-[0_20px_50px_rgba(255,255,255,0.08)]">
                    <img
                      src={cat.coverImage}
                      alt={cat.title}
                      loading="lazy"
                      className="absolute inset-0 h-[115%] w-full scale-105 object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-obsidian via-obsidian/30 to-transparent opacity-90 transition-opacity group-hover:opacity-75" />

                    {/* Top pill indicator */}
                    <div className="absolute inset-x-0 top-0 flex justify-between p-6 z-10">
                      <span className="text-eyebrow text-bone/80 px-3 py-1 rounded-full glass border border-bone/10 text-xs">
                        0{idx + 1}
                      </span>
                      <span className="text-eyebrow text-bone/60 flex items-center gap-1 text-[10px]">
                        <Sparkles className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" /> Collection
                      </span>
                    </div>

                    {/* Bottom title info */}
                    <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 z-10">
                      <h3 className="text-display text-3xl md:text-4xl text-bone group-hover:translate-x-1 transition-transform duration-500">
                        {cat.title}
                      </h3>
                      <div className="mt-3 flex items-end justify-between border-t border-bone/15 pt-3">
                        <p className="text-xs text-bone/60 font-light line-clamp-1">
                          {cat.subCategories.map((s) => s.name).slice(0, 3).join(" · ")}
                        </p>
                        <div className="h-9 w-9 rounded-full glass border border-bone/20 flex items-center justify-center text-bone transition-all duration-300 group-hover:bg-bone group-hover:text-obsidian group-hover:scale-110 shrink-0">
                          <ArrowUpRight className="h-4 w-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              </Link>
            ))}
          </div>
        </main>

        <Footer />
        <StickyMobileBar />
      </div>
    </LenisProvider>
  );
}
