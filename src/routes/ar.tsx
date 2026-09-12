import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { useLanguage } from "@/lib/i18n";
import { LenisProvider } from "@/components/LenisProvider";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ArchedGrid } from "@/components/ArchedGrid";
import { BentoIntro } from "@/components/BentoIntro";
import { PinnedManifesto } from "@/components/PinnedManifesto";
import { BlogCarousel } from "@/components/BlogCarousel";
import { Newsletter } from "@/components/Newsletter";
import { ContactHub } from "@/components/ContactHub";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";

export const Route = createFileRoute("/ar")({
  head: () => ({
    meta: [
      { title: "Forms & Guise — الأنظمة المعمارية والإكسسوارات الإيطالية" },
      {
        name: "description",
        content:
          "أبواب مخفية، أنظمة سحب، قواطع دش، وأبواب زجاجية وإكسسوارات معمارية إيطالية 100%.",
      },
      { property: "og:title", content: "Forms & Guise — الأنظمة المعمارية الإيطالية" },
      {
        property: "og:description",
        content: "أنظمة معمارية فاخرة — أبواب مخفية، أنظمة سحب، قواطع زجاجية وتشطيبات.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ArabicHome,
});

function ArabicHome() {
  const { changeLanguage } = useLanguage();

  useEffect(() => {
    changeLanguage("ar");
  }, [changeLanguage]);

  return (
    <LenisProvider>
      <div className="relative min-h-screen bg-obsidian text-bone" dir="rtl">
        <Header />
        <main>
          <Hero />
          <ArchedGrid />
          <PinnedManifesto />
          <BentoIntro />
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
