import { createFileRoute } from "@tanstack/react-router";
import { LenisProvider } from "@/components/LenisProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { getStoredFinishes } from "@/lib/data-store";
import { Sparkles, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/finishes")({
  head: () => ({
    meta: [
      { title: "Architectural Finishes | Forms & Guise" },
      {
        name: "description",
        content:
          "PVD coatings, brushed brass, anodized bronze, and obsidian black luxury door hardware finishes.",
      },
    ],
  }),
  component: FinishesPage,
});

function FinishesPage() {
  const finishes = getStoredFinishes();

  return (
    <LenisProvider>
      <div className="relative min-h-screen bg-obsidian text-bone">
        <Header />

        <main className="pt-32 pb-24 px-4 md:px-8 lg:px-12 max-w-[1600px] mx-auto">
          <div className="border-b border-bone/10 pb-12">
            <div className="text-eyebrow text-bone/50">PAGE 10.0 — FINISHES MATRIX</div>
            <h1 className="text-display text-5xl md:text-7xl lg:text-8xl mt-4 font-light tracking-tight">
              Architectural <span className="italic text-bone/60">Finishes</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base md:text-lg text-bone/70 font-light leading-relaxed">
              Curated PVD electroplated and anodized metal treatments offering 10x abrasion resistance and zero fingerprint smudging.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {finishes.map((fin) => (
              <div
                key={fin.id}
                className="glass border border-bone/10 rounded-[32px] p-6 hover:border-bone/30 transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-square overflow-hidden rounded-[24px] border border-bone/15">
                    <img
                      src={fin.swatchImage}
                      alt={fin.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 glass px-3 py-1 rounded-full text-eyebrow text-xs">
                      {fin.code}
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="text-eyebrow text-bone/40 flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5" /> {fin.type}
                    </div>
                    <h2 className="text-display text-2xl font-light mt-1 text-bone">
                      {fin.name}
                    </h2>
                    <p className="mt-3 text-sm text-bone/60 leading-relaxed font-light">
                      {fin.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-bone/10 flex items-center justify-between text-eyebrow text-bone/40 text-[11px]">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5" /> PVD Protected
                  </span>
                  <a href="/contact" className="hover:text-bone underline">
                    Request Swatch
                  </a>
                </div>
              </div>
            ))}
          </div>
        </main>

        <Footer />
        <StickyMobileBar />
      </div>
    </LenisProvider>
  );
}
