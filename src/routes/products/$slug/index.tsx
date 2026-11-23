import { useState, useRef, useMemo } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { LenisProvider } from "@/components/LenisProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { getStoredProducts, ProductSubCategory, ProductCategory } from "@/lib/data-store";
import { useLanguage } from "@/lib/i18n";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ArrowUpRight,
  Info,
  ChevronRight,
  Search,
  Sliders,
  Sparkles,
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import hero7 from "@/assets/images/img/HERO SLIDER/7.png";
import hero8 from "@/assets/images/img/HERO SLIDER/8.png";
import {
  getHardwareDivisionModels,
  findHardwareModelAnywhere,
  HardwareModel,
} from "@/lib/hardware-data";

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

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const cardScale = useTransform(scrollYProgress, [0, 0.4, 0.8, 1], [0.94, 1, 1, 0.96]);
  const imageY = useTransform(scrollYProgress, [0, 1], [-25, 25]);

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

/* =========================================================================
   HARDWARE SPOTLIGHT VIEW (Door Hardware & Glass Hardware)
   01 Hero Spotlight | 02 Browse by Style | 04 Collection Grid (Modern Cards)
   ========================================================================= */
function HardwareSpotlightView({ product }: { product: ProductCategory }) {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const isDoor = product.slug === "door-hardware";

  // Spotlight Slides for Section 01
  const spotlightSlides = useMemo(() => {
    if (isDoor) {
      return [
        {
          num: "01",
          modelId: "exa",
          modelName: "EXA",
          subtitle: "Solid Brass Luxury Handle",
          divisionId: "7.1",
          heading: "A handle for every story.",
          tagline: "Italian design. Distinctive finishes. Timeless forms.",
          image: hero7,
          finishes: [
            { name: "Antique Brass", color: "#7A5E35" },
            { name: "Polished Brass", color: "#D4AF37" },
            { name: "Matte Black", color: "#1C1C1E" },
            { name: "Satin Chrome", color: "#B2B2B4" },
            { name: "Venetian Bronze", color: "#594432" },
          ],
        },
        {
          num: "02",
          modelId: "nilo",
          modelName: "NILO",
          subtitle: "Refined Contemporary",
          divisionId: "7.1",
          heading: "Curvature in quiet motion.",
          tagline: "Graceful continuous curvature inspired by fluid minimalism.",
          image: "/images/hardware/Nilo-Polishbrass.png",
          finishes: [
            { name: "Polished Brass", color: "#D4AF37" },
            { name: "Matte Black", color: "#1C1C1E" },
            { name: "Antique Brass", color: "#7A5E35" },
            { name: "Satin Brass", color: "#C6A052" },
            { name: "Satin Chrome", color: "#B2B2B4" },
          ],
        },
        {
          num: "03",
          modelId: "pentagono",
          modelName: "PENTAGONO",
          subtitle: "Geometric Architectural",
          divisionId: "7.1",
          heading: "Architectural precision.",
          tagline: "Sharp pentagonal facets engineered for bold spatial character.",
          image: "/images/hardware/pentagono-venetian-bronze-800x600-1.jpg",
          finishes: [
            { name: "Venetian Bronze", color: "#594432" },
            { name: "Matte Black", color: "#1C1C1E" },
            { name: "Satin Chrome", color: "#B2B2B4" },
            { name: "Polished Brass", color: "#D4AF37" },
            { name: "Satin Brass", color: "#C6A052" },
          ],
        },
      ];
    } else {
      return [
        {
          num: "01",
          modelId: "girovetro-pivot",
          modelName: "GIROVETRO PIVOT",
          subtitle: "Invisible Glass Pivot Hinge",
          divisionId: "8.1",
          heading: "Engineered clarity for glass architecture.",
          tagline: "Precision Italian glass fittings. Concealed hinges. Architectural patch locks.",
          image: hero8,
          finishes: [
            { name: "Satin Stainless", color: "#A8A8A8" },
            { name: "Matte Black", color: "#1C1C1E" },
            { name: "Polished Chrome", color: "#E5E5E7" },
            { name: "PVD Gold", color: "#D4AF37" },
          ],
        },
        {
          num: "02",
          modelId: "hydraulic-glass-hinge",
          modelName: "HYDRAULIC HINGE",
          subtitle: "Self-Closing Dampered Motion",
          divisionId: "8.1",
          heading: "Controlled soft closing for glass doors.",
          tagline: "Hydraulic dampered closing mechanism with adjustable swing speeds.",
          image: "/images/hardware/Auto-Close.png",
          finishes: [
            { name: "Satin Stainless", color: "#A8A8A8" },
            { name: "Matte Black", color: "#1C1C1E" },
            { name: "Polished Chrome", color: "#E5E5E7" },
          ],
        },
        {
          num: "03",
          modelId: "central-glass-privacy-lock",
          modelName: "GLASS PATCH LOCK",
          subtitle: "Architectural Security Patch",
          divisionId: "8.3",
          heading: "Minimalist security & privacy.",
          tagline: "Frameless glass patch lock engineered for contemporary interior partitions.",
          image: "/images/hardware/Glass-Patch-Lock.png",
          finishes: [
            { name: "Matte Black", color: "#1C1C1E" },
            { name: "Satin Chrome", color: "#B2B2B4" },
            { name: "PVD Brass", color: "#D4AF37" },
          ],
        },
      ];
    }
  }, [isDoor]);

  const [activeSlide, setActiveSlide] = useState(0);
  const currentSlide = spotlightSlides[activeSlide] || spotlightSlides[0];

  // Style categories for Section 02
  const styleCategories = useMemo(() => {
    if (isDoor) {
      return [
        { id: "ALL", name: "All Collections", subtitle: "110 Verified Models", divisionId: "7.1" },
        { id: "7.1", name: "Door Handles", subtitle: "Contemporary Levers", divisionId: "7.1" },
        { id: "7.2", name: "Heritage Italian", subtitle: "Timeless Classic Forms", divisionId: "7.2" },
        { id: "7.3", name: "Pull Handles", subtitle: "Architectural Entrance", divisionId: "7.3" },
        { id: "7.4", name: "Sliding Hardware", subtitle: "Flush Pocket & Glide", divisionId: "7.4" },
        { id: "7.5", name: "Flushed Handles", subtitle: "Minimalist Recessed", divisionId: "7.5" },
        { id: "7.6", name: "Concealed Hinges", subtitle: "3D Adjustable Hydraulic", divisionId: "7.6" },
        { id: "7.7", name: "Locks & Mortices", subtitle: "Silent Magnetic Latches", divisionId: "7.7" },
      ];
    } else {
      return [
        { id: "ALL", name: "All Glass Hardware", subtitle: "Complete Collection", divisionId: "8.1" },
        { id: "8.1", name: "Glass Hinges", subtitle: "Hydraulic & Pivot", divisionId: "8.1" },
        { id: "8.2", name: "Patch Fittings", subtitle: "Connectors & Clamps", divisionId: "8.2" },
        { id: "8.3", name: "Glass Locks", subtitle: "Privacy & Magnetic", divisionId: "8.3" },
      ];
    }
  }, [isDoor]);

  const [selectedStyle, setSelectedStyle] = useState<string>("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFinish, setSelectedFinish] = useState("ALL");

  // Load models based on selected style or all
  const rawModels = useMemo(() => {
    if (isDoor) {
      if (selectedStyle === "ALL") {
        const divs = ["7.1", "7.2", "7.3", "7.4", "7.5", "7.6", "7.7"];
        const map = new Map<string, HardwareModel>();
        divs.forEach((id) => {
          getHardwareDivisionModels(id).forEach((m) => {
            if (!map.has(m.id)) map.set(m.id, m);
          });
        });
        return Array.from(map.values());
      }
      return getHardwareDivisionModels(selectedStyle);
    } else {
      if (selectedStyle === "ALL") {
        const divs = ["8.1", "8.2", "8.3"];
        const map = new Map<string, HardwareModel>();
        divs.forEach((id) => {
          getHardwareDivisionModels(id).forEach((m) => {
            if (!map.has(m.id)) map.set(m.id, m);
          });
        });
        return Array.from(map.values());
      }
      return getHardwareDivisionModels(selectedStyle);
    }
  }, [isDoor, selectedStyle]);

  // Extract finishes for filter chips
  const finishOptions = useMemo(() => {
    const set = new Set<string>();
    rawModels.forEach((m) => m.finishes.forEach((f) => set.add(f.name.toUpperCase())));
    return ["ALL", ...Array.from(set)];
  }, [rawModels]);

  // Filtered models by search & finish
  const filteredModels = useMemo(() => {
    return rawModels.filter((m) => {
      const matchSearch =
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (m.subtitle && m.subtitle.toLowerCase().includes(searchTerm.toLowerCase())) ||
        m.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchFinish =
        selectedFinish === "ALL" ||
        m.finishes.some((f) => f.name.toUpperCase().includes(selectedFinish));

      return matchSearch && matchFinish;
    });
  }, [rawModels, searchTerm, selectedFinish]);

  const scrollToGrid = () => {
    const el = document.getElementById("collection-grid");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openModel = (modelId: string, customDivId?: string) => {
    const div = customDivId || findHardwareModelAnywhere(modelId)?.divisionId || (isDoor ? "7.1" : "8.1");
    navigate({
      to: `/products/$slug/$subId` as any,
      params: { slug: product.slug, subId: div },
      search: { model: modelId },
    });
  };

  return (
    <LenisProvider>
      <div className="relative min-h-screen bg-obsidian text-bone">
        <Header />

        <main className="pt-32 pb-24 px-4 md:px-8 lg:px-12 max-w-[1600px] mx-auto">
          {/* Breadcrumb navigation */}
          <div className="flex flex-wrap items-center gap-3 text-eyebrow text-xs text-bone/50 border-b border-bone/10 pb-6 mb-12">
            <Link to="/" className="hover:text-bone transition-colors">
              Home
            </Link>
            <span>&gt;</span>
            <Link to="/products" className="hover:text-bone transition-colors">
              {t("catalogue")}
            </Link>
            <span>&gt;</span>
            <span className="text-bone font-medium">{product.title}</span>
          </div>

          {/* 01 HERO SPOTLIGHT SECTION */}
          <section className="mb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Column: Editorial Headline & Actions */}
              <div className="lg:col-span-5 space-y-6">
                <div className="text-eyebrow text-xs text-bone/60 uppercase tracking-widest flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-bone/60" />
                  01 Hero Spotlight
                </div>

                <h1 className="text-display text-4xl sm:text-6xl md:text-7xl font-light text-bone tracking-tight leading-[1.05]">
                  {currentSlide.heading}
                </h1>

                <p className="text-base sm:text-lg text-bone/70 font-light leading-relaxed max-w-lg">
                  {currentSlide.tagline}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-6">
                  <button
                    onClick={scrollToGrid}
                    className="group inline-flex items-center gap-2 rounded-full border border-bone/40 bg-bone/10 px-6 py-3 text-eyebrow text-xs text-bone hover:bg-bone hover:text-obsidian hover:border-bone transition-all shadow-[0_4px_20px_rgba(255,255,255,0.08)]"
                  >
                    <span>{isDoor ? "EXPLORE HANDLES" : "EXPLORE GLASS HARDWARE"}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </button>

                  {/* 01 02 03 Indicators */}
                  <div className="flex items-center gap-3">
                    {spotlightSlides.map((slide, sIdx) => (
                      <button
                        key={slide.num}
                        onClick={() => setActiveSlide(sIdx)}
                        className={`text-xs font-mono transition-all pb-1 border-b-2 ${
                          activeSlide === sIdx
                            ? "text-bone border-bone font-medium"
                            : "text-bone/40 border-transparent hover:text-bone/70"
                        }`}
                      >
                        {slide.num}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Hero Visual Showcase with Ambient Lighting & Spotlight Card */}
              <div className="lg:col-span-7">
                <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-[32px] md:rounded-[40px] overflow-hidden glass border border-bone/20 group">
                  <img
                    src={currentSlide.image}
                    alt={currentSlide.modelName}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />

                  {/* Ambient Warm Gradient Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                  {/* Spotlight Model Floating Badge */}
                  <div
                    onClick={() => openModel(currentSlide.modelId, currentSlide.divisionId)}
                    className="absolute bottom-6 right-6 left-6 sm:left-auto glass rounded-2xl p-4 sm:p-5 border border-bone/25 flex items-center justify-between sm:gap-6 cursor-pointer hover:border-bone hover:bg-black/60 transition-all duration-300 backdrop-blur-md"
                  >
                    <div>
                      <div className="text-display text-lg font-light text-bone uppercase tracking-wider">
                        {currentSlide.modelName}
                      </div>
                      <div className="text-xs text-bone/60 font-light mt-0.5">
                        {currentSlide.subtitle}
                      </div>
                      {/* Color dots */}
                      <div className="mt-2.5 flex items-center gap-1.5">
                        {currentSlide.finishes.slice(0, 4).map((f) => (
                          <span
                            key={f.name}
                            title={f.name}
                            className="h-2.5 w-2.5 rounded-full border border-black/20"
                            style={{ backgroundColor: f.color }}
                          />
                        ))}
                        <span className="text-[10px] text-bone/50 ml-1 font-mono">+3</span>
                      </div>
                    </div>

                    <div className="h-9 w-9 rounded-full border border-bone/30 flex items-center justify-center text-bone hover:bg-bone hover:text-obsidian transition-colors shrink-0">
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 02 BROWSE BY STYLE SECTION */}
          <section className="mb-24 border-t border-bone/10 pt-16">
            <div className="mb-8">
              <div className="text-eyebrow text-xs text-bone/60 uppercase tracking-widest flex items-center gap-2 mb-3">
                <span className="h-1.5 w-1.5 rounded-full bg-bone/60" />
                02 Browse by Style
              </div>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h2 className="text-display text-3xl sm:text-5xl font-light text-bone tracking-tight">
                    Find your style.
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-bone/70 font-light">
                    Different forms. Same timeless elegance.
                  </p>
                </div>

                <div className="text-xs text-bone/50 font-mono">
                  {styleCategories.length} STYLISTIC COLLECTIONS
                </div>
              </div>
            </div>

            {/* Style Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {styleCategories.map((st) => (
                <button
                  key={st.id}
                  onClick={() => {
                    setSelectedStyle(st.id);
                    scrollToGrid();
                  }}
                  className={`text-left p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                    selectedStyle === st.id
                      ? "bg-bone text-obsidian border-bone shadow-lg"
                      : "glass border-bone/15 text-bone hover:border-bone/40 hover:bg-bone/5"
                  }`}
                >
                  <div>
                    <div
                      className={`text-xs font-mono uppercase tracking-wider mb-1 ${
                        selectedStyle === st.id ? "text-obsidian/60" : "text-bone/40"
                      }`}
                    >
                      Style
                    </div>
                    <div className="text-display text-lg font-light tracking-wide uppercase">
                      {st.name}
                    </div>
                  </div>
                  <div
                    className={`mt-3 text-xs font-light ${
                      selectedStyle === st.id ? "text-obsidian/80" : "text-bone/60"
                    }`}
                  >
                    {st.subtitle}
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* 04 COLLECTION GRID (MODERN CARDS) */}
          <section id="collection-grid" className="mb-24 border-t border-bone/10 pt-16">
            <div className="mb-8">
              <div className="text-eyebrow text-xs text-bone/60 uppercase tracking-widest flex items-center gap-2 mb-3">
                <span className="h-1.5 w-1.5 rounded-full bg-bone/60" />
                04 Collection Grid (Modern Cards)
              </div>

              <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
                {/* Search Input */}
                <div className="relative max-w-md w-full">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-bone/40" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search models (e.g. EXA, Vegas, Nilo, Pentagono...)"
                    className="w-full bg-bone/5 border border-bone/15 rounded-full py-3 pl-11 pr-5 text-sm text-bone placeholder:text-bone/40 focus:outline-none focus:border-bone/50 transition-colors"
                  />
                </div>

                {/* Model counter */}
                <div className="text-xs text-bone/60 font-mono self-center">
                  Showing <span className="text-bone font-bold">{filteredModels.length}</span> of {rawModels.length} Models
                </div>
              </div>

              {/* Finish filter chips */}
              {finishOptions.length > 2 && (
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-bone/40 mr-2 flex items-center gap-1">
                    <Sliders className="h-3 w-3" /> Filter by Finish:
                  </span>
                  {finishOptions.slice(0, 9).map((fin) => (
                    <button
                      key={fin}
                      onClick={() => setSelectedFinish(fin)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-light transition-all border ${
                        selectedFinish === fin
                          ? "bg-bone text-obsidian border-bone font-medium shadow-md"
                          : "glass border-bone/15 text-bone/60 hover:border-bone/40 hover:text-bone"
                      }`}
                    >
                      {fin}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Modern Cards Grid */}
            {filteredModels.length === 0 ? (
              <div className="text-center py-24 glass rounded-3xl border border-bone/10">
                <p className="text-bone/60 text-lg">No models found matching your search.</p>
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedFinish("ALL");
                    setSelectedStyle("ALL");
                  }}
                  className="mt-4 px-6 py-2.5 rounded-full border border-bone/20 text-xs text-bone hover:bg-bone hover:text-obsidian transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
                {filteredModels.map((m) => (
                  <motion.div
                    key={m.id}
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => openModel(m.id)}
                    className="group cursor-pointer rounded-[26px] md:rounded-[32px] bg-[#141416] border border-bone/15 p-4 md:p-5 flex flex-col justify-between transition-all duration-500 hover:border-bone/60 hover:shadow-[0_20px_45px_rgba(255,255,255,0.08)]"
                  >
                    <div>
                      {/* Inner Cream Canvas - Full Size Image (Ticked Checkmark Design) */}
                      <div className="relative aspect-[4/3] w-full mb-4 flex items-center justify-center overflow-hidden rounded-2xl bg-[#F5F2EB] p-2">
                        <img
                          src={m.image}
                          alt={m.name}
                          loading="lazy"
                          className="w-full h-full object-contain scale-110 sm:scale-115 group-hover:scale-120 transition-transform duration-500"
                        />
                      </div>

                      {/* Info & Title (Clean left-aligned hierarchy) */}
                      <div className="text-left">
                        <h3 className="text-display text-lg md:text-xl font-light text-bone tracking-wide group-hover:text-bone transition-colors uppercase">
                          {m.name}
                        </h3>
                        {m.subtitle && (
                          <p className="mt-1 text-xs text-bone/60 line-clamp-1 font-light">
                            {m.subtitle}
                          </p>
                        )}

                        {/* Available finish color dots */}
                        <div className="mt-3 flex items-center gap-1.5">
                          {m.finishes.slice(0, 5).map((f) => (
                            <span
                              key={f.name}
                              title={f.name}
                              className="h-3 w-3 rounded-full border border-black/15 shadow-sm"
                              style={{ backgroundColor: f.color }}
                            />
                          ))}
                          {m.finishes.length > 5 && (
                            <span className="text-[10px] text-bone/40 ml-1 font-mono">
                              +{m.finishes.length - 5}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Action Row */}
                    <div className="mt-5 pt-3 border-t border-bone/10 flex items-center justify-between">
                      <span className="px-3.5 py-1.5 rounded-full border border-bone/25 text-xs text-bone font-mono tracking-wider group-hover:border-bone/60 group-hover:bg-bone group-hover:text-obsidian transition-all flex items-center gap-1.5">
                        VIEW &rarr;
                      </span>
                      <div className="h-7 w-7 rounded-full border border-bone/25 flex items-center justify-center text-bone/80 group-hover:border-bone group-hover:bg-bone group-hover:text-obsidian transition-all">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </section>

          {/* Architectural Spec Matter & Customization Guidance */}
          <section className="border-t border-bone/10 pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8 glass rounded-[36px] p-8 md:p-12 border border-bone/15 space-y-6">
              <div className="inline-block px-3 py-1 rounded-full bg-bone/10 border border-bone/10 text-eyebrow text-xs text-bone/70">
                ARCHITECTURAL GUIDANCE
              </div>
              <h2 className="text-display text-3xl md:text-4xl font-light text-bone uppercase">
                {product.title} in Dubai from Forms &amp; Guise
              </h2>
              <div className="space-y-4 text-sm md:text-base text-bone/70 font-light leading-relaxed">
                <p>{product.seoMatter}</p>
                <p>
                  Doors are not complete without the right architectural hardware. Forms &amp; Guise hardware with precision mechanisms will assist you in seamlessly blending with your interior vision.
                </p>
                <p>
                  We offer a curated collection of modern &amp; luxury Italian hardware which can be mixed and matched with options of different rosettes, back plates, and bespoke PVD finishes.
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="glass rounded-[32px] p-8 border border-bone/15 space-y-4">
                <h3 className="text-display text-2xl font-light text-bone">
                  Bespoke Customization
                </h3>
                <p className="text-xs text-bone/60 leading-relaxed font-light">
                  We at Forms &amp; Guise believe: <em className="text-bone">&ldquo;It&rsquo;s not Luxury if it isn&rsquo;t Customizable.&rdquo;</em>
                </p>
                <p className="text-xs text-bone/60 leading-relaxed font-light">
                  All models can be customized with round rosettes, square rosettes, minimal 3mm rosettes, or architectural long backplates.
                </p>
                <Link
                  to="/contact"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-bone text-obsidian px-6 py-3 text-xs font-medium hover:bg-bone/90 transition-colors"
                >
                  Consult with Hardware Specialist <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="flex flex-col gap-3">
                <Link
                  to="/products"
                  className="w-full py-3.5 rounded-full border border-bone/20 text-center text-xs text-bone/80 hover:bg-bone/10 transition-colors"
                >
                  &larr; BACK TO FULL CATALOGUE
                </Link>
              </div>
            </div>
          </section>
        </main>

        <Footer />
        <StickyMobileBar />
      </div>
    </LenisProvider>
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

  // If Door Hardware or Glass Hardware, render the dedicated 01/02/04 Spotlight experience
  if (product.slug === "door-hardware" || product.slug === "glass-hardware") {
    return <HardwareSpotlightView product={product} />;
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
