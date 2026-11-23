import { createFileRoute } from "@tanstack/react-router";
import { LenisProvider } from "@/components/LenisProvider";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrueDesignSection } from "@/components/TrueDesignSection";
import { ExperienceWithUs } from "@/components/ExperienceWithUs";
import { HowWeWorkStack } from "@/components/HowWeWorkStack";
import { StatsBar } from "@/components/StatsBar";
import { BentoIntro } from "@/components/BentoIntro";
import { FAQSection } from "@/components/FAQSection";
import { BlogCarousel } from "@/components/BlogCarousel";
import { Newsletter } from "@/components/Newsletter";
import { FormsGuiseStatement } from "@/components/FormsGuiseStatement";
import { ContactHub } from "@/components/ContactHub";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";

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
          {/* 1. Hero Slider (No Change) */}
          <Hero />

          {/* 2. True Design Is Not Born by Chance (PDF Page 3) */}
          <TrueDesignSection />

          {/* 3. EXPERIENCE WITH US (PDF Page 4) */}
          <ExperienceWithUs />

          {/* 4. HOW WE WORK / KNOW OUR DNA - Interactive Overlapping Tiles (PDF Pages 5-7) */}
          <HowWeWorkStack />

          {/* 5. Key Metrics / Stats Bar (PDF Page 7) */}
          <StatsBar />

          {/* 6. Our Featured Projects - Bento Grid (PDF Page 7) */}
          <BentoIntro />

          {/* 7. Frequently Asked Questions - Accordion (PDF Page 8) */}
          <FAQSection />

          {/* 8. Design Journal (Notes from the workshop) (PDF Page 2 & 8) */}
          <BlogCarousel />

          {/* 9. Correspondence / Newsletter (PDF Page 2 & 8) */}
          <Newsletter />

          {/* 10. Shifted Brand Truth Statement: FORMS / GUISE (PDF Page 2 & 9) */}
          <FormsGuiseStatement />

          {/* 11. Begin an inquiry (PDF Page 2 & 9) */}
          <ContactHub />
        </main>
        <Footer />
        <StickyMobileBar />
      </div>
    </LenisProvider>
  );
}
