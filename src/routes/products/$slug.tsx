import { useState, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LenisProvider } from "@/components/LenisProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { getStoredProducts, ProductSubCategory } from "@/lib/data-store";
import { ArrowLeft, Check, ArrowUpRight, Info, Sparkles, ChevronRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

export const Route = createFileRoute("/products/$slug")({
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
  const isEven = idx % 2 === 0;
  const subPageUrl = `/products/$slug/$subId`;
  const cardRef = useRef<HTMLDivElement>(null);

  // Mouse-tracking micro interaction glare
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <motion.div
      id={`sub-${sub.id}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
        isEven ? "" : "lg:grid-flow-dense"
      }`}
    >
      {/* Interactive Image Container with Mouse Beam Glare (ADL Design inspired) */}
      <Link
        to={subPageUrl as any}
        params={{ slug, subId: sub.id }}
        className={`relative aspect-[4/3] rounded-[36px] overflow-hidden glass border border-bone/15 group cursor-pointer ${
          isEven ? "" : "lg:col-start-2"
        }`}
      >
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative w-full h-full"
        >
          <img
            src={sub.image}
            alt={sub.name}
            className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-108"
          />

          {/* Micro-interaction gradient sweep layer */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-500 opacity-0 group-hover:opacity-100"
            style={{
              background: `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(255,255,255,0.18), transparent 40%)`,
            }}
          />

          {/* Code badge */}
          <div className="absolute top-5 left-5 glass px-4 py-1.5 rounded-full text-eyebrow text-xs text-bone border border-bone/20 flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-bone/70" />
            <span>{sub.code}</span>
          </div>

          {/* Interactive Floating Hover CTA */}
          <div className="absolute bottom-5 right-5 glass px-4 py-2 rounded-full text-eyebrow text-xs text-bone border border-bone/20 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            <span>Explore Sub-System</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </div>
        </div>
      </Link>

      {/* Content side */}
      <div className={isEven ? "" : "lg:col-start-1"}>
        <div className="text-eyebrow text-bone/40 flex items-center gap-2">
          <span>SYSTEM {sub.id}</span>
          <span className="h-1 w-1 rounded-full bg-bone/40" />
          <span className="text-bone/60">{sub.code}</span>
        </div>

        <h2 className="text-display text-4xl md:text-5xl font-light mt-3 text-bone">
          {sub.name}
        </h2>
        <p className="mt-4 text-base text-bone/70 leading-relaxed font-light">
          {sub.description}
        </p>

        {/* Features list with staggered checkmark micro-animations */}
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
            params={{ slug, subId: sub.id }}
            className="group relative inline-flex items-center gap-2 rounded-full border border-bone/30 bg-bone/10 px-7 py-3.5 text-eyebrow text-bone transition-all duration-300 hover:bg-bone hover:text-obsidian hover:shadow-[0_10px_30px_rgba(255,255,255,0.15)]"
          >
            <span>Discover More</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-eyebrow text-bone/60 hover:text-bone transition-colors"
          >
            Request Sample Spec →
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

function ProductDetail() {
  const { slug } = Route.useParams();
  const products = getStoredProducts();
  const product = products.find((p) => p.slug === slug);
  const [activeSubId, setActiveSubId] = useState<string>("");

  if (!product) {
    return (
      <div className="min-h-screen bg-obsidian text-bone flex flex-col items-center justify-center p-6">
        <h1 className="text-display text-4xl">Product Category Not Found</h1>
        <Link to="/products" className="mt-6 text-eyebrow text-bone/60 underline">
          Back to Catalogue
        </Link>
      </div>
    );
  }

  const scrollToSub = (id: string) => {
    setActiveSubId(id);
    const el = document.getElementById(`sub-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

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
            <ArrowLeft className="h-4 w-4" /> Back to Catalogue
          </Link>

          {/* Hero Section */}
          <div className="mt-8 border-b border-bone/10 pb-16">
            <div className="text-eyebrow text-bone/50">{product.categoryNumber}</div>
            <h1 className="text-display text-5xl md:text-7xl lg:text-8xl mt-4 font-light tracking-tight">
              {product.title}
            </h1>
            <p className="mt-4 text-display text-2xl italic text-bone/70 max-w-3xl">
              "{product.tagline}"
            </p>

            {/* SEO & AEO Matter Block */}
            <div className="mt-10 glass rounded-3xl p-6 md:p-8 max-w-4xl border border-bone/15">
              <div className="flex items-center gap-2 text-eyebrow text-bone/60 mb-3">
                <Info className="h-4 w-4" /> Architectural Specification Notes (SEO / GEO Matter)
              </div>
              <p className="text-sm md:text-base text-bone/80 leading-relaxed font-light">
                {product.seoMatter}
              </p>
            </div>
          </div>

          {/* ADL Design Sticky Interactive Quick-Nav Bar */}
          <div className="sticky top-20 z-40 my-8 py-3 bg-obsidian/80 backdrop-blur-xl border-y border-bone/10 -mx-4 px-4 md:-mx-8 md:px-8 lg:-mx-12 lg:px-12">
            <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
              <span className="text-eyebrow text-bone/40 text-[11px] shrink-0">SUB-SYSTEMS INDEX:</span>
              <div className="flex items-center gap-2">
                {product.subCategories.map((sub) => {
                  const isActive = activeSubId === sub.id;
                  return (
                    <button
                      key={sub.id}
                      onClick={() => scrollToSub(sub.id)}
                      className={`px-4 py-1.5 rounded-full text-eyebrow text-xs transition-all shrink-0 border ${
                        isActive
                          ? "bg-bone text-obsidian border-bone font-medium"
                          : "glass border-bone/15 text-bone/70 hover:text-bone hover:border-bone/40"
                      }`}
                    >
                      {sub.code} · {sub.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sub-categories List with ADL Micro-Interactions */}
          <div className="mt-12 space-y-32">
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
