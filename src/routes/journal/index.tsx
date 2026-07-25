import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LenisProvider } from "@/components/LenisProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { getStoredBlogs } from "@/lib/data-store";
import { ArrowUpRight, Search, Clock, Calendar } from "lucide-react";

export const Route = createFileRoute("/journal/")({
  head: () => ({
    meta: [
      { title: "Journal & Architectural Insights | Forms & Guise" },
      {
        name: "description",
        content:
          "Articles on concealed door engineering, Italian ironmongery, and acoustic glass partitions.",
      },
    ],
  }),
  component: JournalIndex,
});

function JournalIndex() {
  const blogs = getStoredBlogs();
  const [query, setQuery] = useState("");

  const filtered = blogs.filter(
    (b) =>
      b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.summary.toLowerCase().includes(query.toLowerCase()) ||
      b.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <LenisProvider>
      <div className="relative min-h-screen bg-obsidian text-bone">
        <Header />

        <main className="pt-32 pb-24 px-4 md:px-8 lg:px-12 max-w-[1600px] mx-auto">
          <div className="border-b border-bone/10 pb-12">
            <div className="text-eyebrow text-bone/50">PAGE 12.0 — EDITORIAL JOURNAL</div>
            <h1 className="text-display text-5xl md:text-7xl lg:text-8xl mt-4 font-light tracking-tight">
              Design <span className="italic text-bone/60">Journal</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base md:text-lg text-bone/70 font-light leading-relaxed">
              Perspectives on minimal threshold design, hardware ergonomics, acoustic engineering, and material innovation.
            </p>

            <div className="mt-10 relative max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-bone/40" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles & topics..."
                className="w-full bg-bone/5 border border-bone/15 rounded-full py-3.5 pl-11 pr-5 text-sm text-bone placeholder:text-bone/40 focus:outline-none focus:border-bone/40 transition-colors"
              />
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((post) => (
              <Link
                key={post.id}
                to={`/journal/$slug` as any}
                params={{ slug: post.slug }}
                className="group glass border border-bone/10 rounded-[32px] p-6 hover:border-bone/30 transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[20px]">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 glass px-3 py-1 rounded-full text-eyebrow text-[10px] text-bone">
                      {post.category}
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="flex items-center gap-3 text-eyebrow text-bone/40 text-[11px]">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {post.date}
                      </span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {post.readTime}
                      </span>
                    </div>

                    <h2 className="text-display text-2xl font-light mt-3 text-bone group-hover:text-bone">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-sm text-bone/60 line-clamp-2 leading-relaxed font-light">
                      {post.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-bone/10 flex items-center justify-between text-eyebrow text-bone/40 text-[11px]">
                  <span>By {post.author}</span>
                  <div className="h-8 w-8 rounded-full border border-bone/20 flex items-center justify-center text-bone transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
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
