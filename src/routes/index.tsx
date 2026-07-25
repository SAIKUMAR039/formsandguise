import { createFileRoute } from "@tanstack/react-router";
import { LenisProvider } from "@/components/LenisProvider";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { ArchedGrid } from "@/components/ArchedGrid";
import { BentoIntro } from "@/components/BentoIntro";
import { PinnedManifesto } from "@/components/PinnedManifesto";
import { BlogCarousel } from "@/components/BlogCarousel";
import { Newsletter } from "@/components/Newsletter";
import { ContactHub } from "@/components/ContactHub";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { EditModeToggle } from "@/components/EditModeToggle";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Forms & Guise — Architectural Hardware & Threshold Systems" },
      {
        name: "description",
        content:
          "Concealed doors, sliding systems, shower partitions and architectural hardware. Editorial thresholds, hand-fitted in Dubai and Milano.",
      },
      { property: "og:title", content: "Forms & Guise — Architectural Hardware" },
      {
        property: "og:description",
        content:
          "Editorial architectural hardware — concealed doors, sliding systems, glass partitions and finishes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <LenisProvider>
      <div className="relative min-h-screen bg-obsidian text-bone">
        <Header />
        <main>
          <Hero />
          <Marquee />
          <BentoIntro />
          <ArchedGrid />
          <PinnedManifesto />
          <BlogCarousel />
          <Newsletter />
          <ContactHub />
        </main>
        <Footer />
        <StickyMobileBar />
        
      </div>
    </LenisProvider>
  );
}
