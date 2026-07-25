import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { LenisProvider } from "@/components/LenisProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { getStoredProjects, ProjectItem } from "@/lib/data-store";
import { ArrowUpRight, MapPin, Calendar, X } from "lucide-react";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects & Portfolio | Forms & Guise" },
      {
        name: "description",
        content:
          "Selected architectural projects featuring concealed doors, sliding systems, and luxury ironmongery in Dubai and worldwide.",
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const projects = getStoredProjects();
  const [selectedProj, setSelectedProj] = useState<ProjectItem | null>(null);

  return (
    <LenisProvider>
      <div className="relative min-h-screen bg-obsidian text-bone">
        <Header />

        <main className="pt-32 pb-24 px-4 md:px-8 lg:px-12 max-w-[1600px] mx-auto">
          <div className="border-b border-bone/10 pb-12">
            <div className="text-eyebrow text-bone/50">PAGE 11.0 — PORTFOLIO</div>
            <h1 className="text-display text-5xl md:text-7xl lg:text-8xl mt-4 font-light tracking-tight">
              Architectural <span className="italic text-bone/60">Projects</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base md:text-lg text-bone/70 font-light leading-relaxed">
              Curated luxury private villas, penthouses, and executive developments across Dubai, Abu Dhabi, and international locations.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((proj) => (
              <div
                key={proj.id}
                onClick={() => setSelectedProj(proj)}
                className="group glass border border-bone/10 rounded-[32px] p-6 hover:border-bone/30 transition-all duration-500 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[20px]">
                    <img
                      src={proj.coverImage}
                      alt={proj.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 glass px-3 py-1 rounded-full text-eyebrow text-[10px] text-bone flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {proj.location}
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="flex items-center justify-between">
                      <h2 className="text-display text-2xl font-light text-bone">{proj.title}</h2>
                      <div className="h-9 w-9 rounded-full border border-bone/20 flex items-center justify-center text-bone transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-bone/60 line-clamp-2 leading-relaxed font-light">
                      {proj.description}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-bone/10 flex items-center justify-between text-eyebrow text-bone/40 text-[11px]">
                  <span>{proj.category}</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {proj.year}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </main>

        {/* Modal for Project Detail */}
        {selectedProj && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-obsidian/85 backdrop-blur-2xl">
            <div className="glass max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-[36px] p-6 md:p-10 border border-bone/20 relative text-bone">
              <button
                onClick={() => setSelectedProj(null)}
                className="absolute top-6 right-6 h-10 w-10 rounded-full border border-bone/20 flex items-center justify-center hover:bg-bone/10 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="text-eyebrow text-bone/40">{selectedProj.location} · {selectedProj.year}</div>
              <h2 className="text-display text-4xl md:text-5xl mt-2">{selectedProj.title}</h2>
              <p className="mt-4 text-base text-bone/70 leading-relaxed font-light">
                {selectedProj.description}
              </p>

              <div className="mt-8 space-y-4">
                <div className="text-eyebrow text-bone/50">PROJECT VISUAL GALLERY</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedProj.gallery.map((img, i) => (
                    <div key={i} className="aspect-[4/3] rounded-2xl overflow-hidden glass border border-bone/15">
                      <img src={img} alt={selectedProj.title} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-bone/10 flex items-center justify-between">
                <a
                  href="/contact"
                  className="rounded-full bg-bone px-6 py-3 text-eyebrow text-obsidian font-medium hover:bg-bone/90 transition-colors"
                >
                  Discuss Similar Project
                </a>
                <button
                  onClick={() => setSelectedProj(null)}
                  className="text-eyebrow text-bone/60 hover:text-bone"
                >
                  Close Window
                </button>
              </div>
            </div>
          </div>
        )}

        <Footer />
        <StickyMobileBar />
      </div>
    </LenisProvider>
  );
}
