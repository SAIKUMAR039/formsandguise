import { useState, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LenisProvider } from "@/components/LenisProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { getStoredProducts, ProductSubCategory } from "@/lib/data-store";
import { useLanguage } from "@/lib/i18n";
import { ArrowLeft, Check, ArrowUpRight, Info, ChevronRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

export const Route = createFileRoute("/products/$slug/")({
  head: ({ params }) => {
    const products = getStoredProducts();
    const product = products.find((p) => p.slug === params.slug);
    return {
      meta: [
        { title: `${product?.title || "Product"} | Forms & Guise` },
        { name: "description", content: product?.description || "" },
      ],
    };
  },
  component: ProductDetail,
});

function SubSystemInteractiveCard({
  sub,
  idx,
  slug,
}: {
  sub: ProductSubCategory;
  idx: number;
  slug: string;
}) {
  const { t } = useLanguage();
  const isEven = idx % 2 === 0;
  const subPageUrl = `/products/${slug}/${sub.id}`;
  const containerRef = useRef<HTMLDivElement>(null);

  // ADL Design inspired smooth scroll parallax & depth scale loop
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const cardScale = useTransform(scrollYProgress, [0, 0.4, 0.8, 1], [0.94, 1, 1, 0.96]);
  const imageY = useTransform(scrollYProgress, [0, 1], [-25, 25]);

  // Mouse-tracking glare
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const isHardware = slug === "door-hardware" || slug === "glass-hardware";
  const modelCount = sub.models?.length || (isHardware ? 10 : 0);

  return (
    <motion.div
      ref={containerRef}
      style={{ scale: cardScale }}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
        isEven ? "" : "lg:grid-flow-dense"
      }`}
    >
      {/* Interactive Image Container */}
      <Link
        to={subPageUrl as any}
        className={`relative aspect-[4/3] rounded-[36px] md:rounded-[44px] overflow-hidden glass border border-bone/15 group cursor-pointer block ${
          isEven ? "" : "lg:col-start-2"
        }`}
      >
        <div
          onMouseMove={handleMouseMove}
          className="relative w-full h-full"
        >
          <motion.img
            style={{ y: imageY }}
            src={sub.image}
            alt={sub.name}
            className="w-full h-[115%] object-cover transition-transform duration-1000 ease-out group-hover:scale-108"
          />

          {/* Micro-interaction gradient sweep layer */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-500 opacity-0 group-hover:opacity-100"
            style={{
              background: `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(255,255,255,0.18), transparent 40%)`,
            }}
          />

          {/* Floating Hover CTA */}
          <div className="absolute bottom-5 right-5 glass px-4 py-2 rounded-full text-eyebrow text-xs text-bone border border-bone/20 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            <span>{isHardware ? "Explore All Models" : t("exploreSubSystem")}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </div>
        </div>
      </Link>

      {/* Content side */}
      <div className={isEven ? "" : "lg:col-start-1"}>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border border-bone/15 text-eyebrow text-xs text-bone/60 mb-3">
          <span>{sub.code || `SUB-SYSTEM ${sub.id}`}</span>
          {isHardware && modelCount > 0 && (
            <>
              <span>&middot;</span>
              <span className="text-bone/80 font-mono">{modelCount} Models Available</span>
            </>
          )}
        </div>
        <h2 className="text-display text-4xl md:text-5xl font-light text-bone">
          {sub.name}
        </h2>
        <p className="mt-4 text-base text-bone/70 leading-relaxed font-light">
          {sub.description}
        </p>

        {/* Features list */}
        <div className="mt-8 space-y-3">
          {sub.features.map((feat, fIdx) => (
            <motion.div
              key={feat}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: fIdx * 0.1 }}
              className="flex items-center gap-3.5 text-sm text-bone/90 font-light group/feat"
            >
              <div className="h-5.5 w-5.5 rounded-full border border-bone/20 glass flex items-center justify-center text-bone transition-colors group-hover/feat:border-bone group-hover/feat:bg-bone group-hover/feat:text-obsidian">
                <Check className="h-3 w-3" />
              </div>
              <span>{feat}</span>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            to={subPageUrl as any}
            className="group relative inline-flex items-center gap-2 rounded-full border border-bone/30 bg-bone/10 px-7 py-3.5 text-eyebrow text-bone transition-all duration-300 hover:bg-bone hover:text-obsidian hover:shadow-[0_10px_30px_rgba(255,255,255,0.15)]"
          >
            <span>{isHardware ? "Explore All Models" : t("discoverMore")}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-eyebrow text-bone/60 hover:text-bone transition-colors"
          >
            {t("requestSample")}
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

function ProductDetail() {
  const { lang, t } = useLanguage();
  const { slug } = Route.useParams();
  const products = getStoredProducts(lang);
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="min-h-screen bg-obsidian text-bone flex flex-col items-center justify-center p-6">
        <h1 className="text-display text-4xl">Product Category Not Found</h1>
        <Link to="/products" className="mt-6 text-eyebrow text-bone/60 underline">
          {t("backToCatalogue")}
        </Link>
      </div>
    );
  }

  return (
    <LenisProvider>
      <div className="relative min-h-screen bg-obsidian text-bone">
        <Header />

        <main className="pt-32 pb-24 px-4 md:px-8 lg:px-12 max-w-[1600px] mx-auto">
          {/* Breadcrumb navigation */}
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-eyebrow text-bone/50 hover:text-bone transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> {t("backToCatalogue")}
          </Link>

          {/* Hero Section */}
          <div className="mt-8 border-b border-bone/10 pb-16">
            <h1 className="text-display text-5xl md:text-7xl lg:text-8xl mt-4 font-light tracking-tight">
              {product.title}
            </h1>
            <p className="mt-4 text-display text-2xl italic text-bone/70 max-w-3xl">
              "{product.tagline}"
            </p>

            {/* SEO & Architectural Spec Matter Block */}
            <div className="mt-10 glass rounded-3xl p-6 md:p-8 max-w-4xl border border-bone/15">
              <div className="flex items-center gap-2 text-eyebrow text-bone/60 mb-3">
                <Info className="h-4 w-4" /> Architectural Specification Notes
              </div>
              <p className="text-sm md:text-base text-bone/80 leading-relaxed font-light">
                {product.seoMatter}
              </p>
            </div>
          </div>

          {/* Sub-categories List with ADL Design Looping Depth Scroll */}
          <div className="mt-16 space-y-32">
            {product.subCategories.map((sub, idx) => (
              <SubSystemInteractiveCard
                key={sub.id}
                sub={sub}
                idx={idx}
                slug={product.slug}
              />
            ))}
          </div>
        </main>

        <Footer />
        <StickyMobileBar />
      </div>
    </LenisProvider>
  );
}
