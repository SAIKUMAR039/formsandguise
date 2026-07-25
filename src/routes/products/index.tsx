import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LenisProvider } from "@/components/LenisProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { getStoredProducts } from "@/lib/data-store";
import { ArrowUpRight, Search, Layers } from "lucide-react";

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

          {/* Grid of categories */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((cat) => (
              <Link
                key={cat.id}
                to={`/products/$slug` as any}
                params={{ slug: cat.slug }}
                className="group glass border border-bone/10 rounded-[32px] p-6 hover:border-bone/30 transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[20px]">
                    <img
                      src={cat.coverImage}
                      alt={cat.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 glass px-3 py-1 rounded-full text-eyebrow text-[10px] text-bone">
                      {cat.categoryNumber}
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="flex items-center justify-between">
                      <h2 className="text-display text-2xl font-light text-bone group-hover:text-bone">
                        {cat.title}
                      </h2>
                      <div className="h-9 w-9 rounded-full border border-bone/20 flex items-center justify-center text-bone transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-bone/60 line-clamp-2 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-bone/10 flex items-center justify-between text-eyebrow text-bone/40 text-[11px]">
                  <span className="flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5" />
                    {cat.subCategories.length} Sub-systems
                  </span>
                  <span>Explore Collection →</span>
                </div>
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
