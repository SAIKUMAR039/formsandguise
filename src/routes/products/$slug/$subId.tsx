import { useState, useMemo } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { LenisProvider } from "@/components/LenisProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import {
  getStoredProducts,
  addInquiry,
  ProductSubCategory,
  ProductCategory,
  HardwareModel,
  HardwareFinishOption,
  isHardwareCategory,
  getHardwareDivisionModels,
} from "@/lib/data-store";
import { useLanguage } from "@/lib/i18n";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ArrowUpRight,
  ShieldCheck,
  Layers,
  Sliders,
  FileCode2,
  ChevronLeft,
  ChevronRight,
  Download,
  X,
  Send,
  Building2,
  Sparkles,
  Search,
  Eye,
  FileText,
  HelpCircle,
  Package,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Route = createFileRoute("/products/$slug/$subId")({
  validateSearch: (search: Record<string, unknown>) => ({
    model: typeof search?.model === "string" ? search.model : undefined,
  }),
  head: ({ params, search }) => {
    const products = getStoredProducts();
    const cat = products.find((p) => p.slug === params.slug);
    const sub = cat?.subCategories.find(
      (s) =>
        s.id === params.subId ||
        s.code.toLowerCase() === params.subId.toLowerCase()
    );
    const model = sub?.models?.find(
      (m) => m.id.toLowerCase() === (search.model as string)?.toLowerCase()
    );

    if (model) {
      return {
        meta: [
          { title: `${model.name} — ${sub?.name || "Hardware"} | Forms & Guise` },
          { name: "description", content: model.description },
        ],
      };
    }

    return {
      meta: [
        { title: `${sub?.name || "Sub-system"} | ${cat?.title || "Products"} | Forms & Guise` },
        { name: "description", content: sub?.description || "" },
      ],
    };
  },
  component: SubSystemDetail,
});

// Image component with graceful fallback
function ImageWithFallback({
  src,
  alt,
  className,
  fallbackText,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackText?: string;
}) {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden flex items-center justify-center ${className || ""}`}>
      {!loaded && !error && (
        <div className="absolute inset-0 animate-pulse bg-bone/10" />
      )}
      {!error ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={`w-full h-full object-contain transition-all duration-700 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      ) : (
        <div className="flex flex-col items-center justify-center p-6 text-center text-bone/60 space-y-2">
          <div className="h-10 w-10 rounded-full border border-bone/20 flex items-center justify-center text-bone/40">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="text-xs font-mono uppercase tracking-wider">{fallbackText || alt}</span>
          <span className="text-[10px] text-bone/40">100% Made in Italy</span>
        </div>
      )}
    </div>
  );
}

// Tech specs mapping for architectural sub-systems (Concealed Doors, Sliding, etc.)
function getSubTechnicalSpecs(slug: string, subId: string) {
  return [
    { label: "Frame Alloy Grade", value: "T6063-T5 Extruded Aluminium" },
    { label: "Max Height / Dimensions", value: "Up to 3400 mm" },
    { label: "Load Bearing Capacity", value: "Up to 250 kg - 350 kg" },
    { label: "Acoustic Insulation", value: "Rw 38 dB - 44 dB" },
    { label: "Fire Resistance Rating", value: "EI 30 / EI 60 Certified" },
    { label: "Hardware Mechanism", value: "3D Concealed Hydraulic / Magnetic Latch" },
    { label: "Wall Integration", value: "Drywall, Brick Masonry & Glass Partition" },
  ];
}

const HARDWARE_FINISHES = [
  { name: "PVD Satin Brass", color: "#D4AF37", code: "PVD-01" },
  { name: "Matt Obsidian Black", color: "#1A1A1D", code: "PVD-02" },
  { name: "Brushed Stainless Steel", color: "#A8A8A8", code: "PVD-03" },
  { name: "Antique Bronze PVD", color: "#614E3C", code: "PVD-04" },
  { name: "Satin Chrome", color: "#E0E0E0", code: "PVD-05" },
];

/* =========================================================================
   VIEW 1: Division Models Catalog Page
   (Matches https://formsandguise.com/guise_products/door-handles/)
   ========================================================================= */
function HardwareDivisionCatalog({
  cat,
  sub,
  models,
  onSelectModel,
}: {
  cat: ProductCategory;
  sub: ProductSubCategory;
  models: HardwareModel[];
  onSelectModel: (modelId: string) => void;
}) {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFinishFilter, setSelectedFinishFilter] = useState<string>("ALL");

  // Extract unique finish names across models
  const finishFilterOptions = useMemo(() => {
    const set = new Set<string>();
    models.forEach((m) => m.finishes.forEach((f) => set.add(f.name.toUpperCase())));
    return ["ALL", ...Array.from(set)];
  }, [models]);

  const filteredModels = useMemo(() => {
    return models.filter((m) => {
      const matchSearch =
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (m.subtitle && m.subtitle.toLowerCase().includes(searchTerm.toLowerCase())) ||
        m.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchFinish =
        selectedFinishFilter === "ALL" ||
        m.finishes.some((f) => f.name.toUpperCase().includes(selectedFinishFilter));

      return matchSearch && matchFinish;
    });
  }, [models, searchTerm, selectedFinishFilter]);

  return (
    <div className="space-y-16">
      {/* Breadcrumb Navigation */}
      <div className="flex flex-wrap items-center gap-3 text-eyebrow text-xs text-bone/50 border-b border-bone/10 pb-6">
        <Link to="/" className="hover:text-bone transition-colors">
          Home
        </Link>
        <span>&gt;</span>
        <Link to="/products" className="hover:text-bone transition-colors">
          {t("catalogue")}
        </Link>
        <span>&gt;</span>
        <Link
          to={`/products/$slug/` as any}
          params={{ slug: cat.slug }}
          className="hover:text-bone transition-colors"
        >
          {cat.title}
        </Link>
        <span>&gt;</span>
        <span className="text-bone font-medium">{sub.name}</span>
      </div>

      {/* Header Banner */}
      <div className="border-b border-bone/10 pb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border border-bone/20 text-eyebrow text-xs text-bone/80 mb-4">
          <Sparkles className="h-3.5 w-3.5 text-bone/60" />
          <span>100% MADE IN ITALY &middot; CURATED IRONMONGERY</span>
        </div>
        <h1 className="text-display text-4xl sm:text-6xl md:text-7xl font-light tracking-tight text-bone">
          {sub.name}
        </h1>
        <p className="mt-4 max-w-3xl text-lg md:text-xl text-bone/70 font-light leading-relaxed">
          {sub.description}
        </p>
        <p className="mt-2 max-w-3xl text-sm md:text-base text-bone/60 font-light leading-relaxed">
          We offer a curated collection of modern &amp; luxury Italian hardware which can be mixed and matched with options of different rosettes, back plates, and bespoke PVD finishes.
        </p>

        {/* Search & Filter Toolbar */}
        <div className="mt-10 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          {/* Search Input */}
          <div className="relative max-w-md w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-bone/40" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search models (e.g. EXA, Vegas, Roma...)"
              className="w-full bg-bone/5 border border-bone/15 rounded-full py-3 pl-11 pr-5 text-sm text-bone placeholder:text-bone/40 focus:outline-none focus:border-bone/50 transition-colors"
            />
          </div>

          {/* Model counter */}
          <div className="text-xs text-bone/60 font-mono self-center">
            Showing <span className="text-bone font-bold">{filteredModels.length}</span> of {models.length} Models
          </div>
        </div>

        {/* Finish Filter Chips */}
        {finishFilterOptions.length > 2 && (
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="text-xs text-bone/40 mr-2 flex items-center gap-1">
              <Sliders className="h-3 w-3" /> Filter by Finish:
            </span>
            {finishFilterOptions.slice(0, 8).map((fin) => (
              <button
                key={fin}
                onClick={() => setSelectedFinishFilter(fin)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-light transition-all border ${
                  selectedFinishFilter === fin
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

      {/* Models Grid (04 Collection Grid - Modern Cards) */}
      <div>
        <div className="flex items-center justify-between text-eyebrow text-xs text-bone/60 mb-6">
          <span>04 Collection Grid (Modern Cards)</span>
          <span className="font-mono text-bone/40">{filteredModels.length} VERIFIED ITEMS</span>
        </div>

        {filteredModels.length === 0 ? (
          <div className="text-center py-24 glass rounded-3xl border border-bone/10">
            <p className="text-bone/60 text-lg">No models found matching your search.</p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedFinishFilter("ALL");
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
                onClick={() => onSelectModel(m.id)}
                className="group cursor-pointer rounded-[26px] md:rounded-[32px] bg-[#141416] border border-bone/15 p-4 md:p-5 flex flex-col justify-between transition-all duration-500 hover:border-bone/60 hover:shadow-[0_20px_45px_rgba(255,255,255,0.08)]"
              >
                <div>
                  {/* Product Image in Warm Luxury Cream Canvas (Full Size as ticked) */}
                  <div className="relative aspect-[4/3] w-full mb-4 flex items-center justify-center overflow-hidden rounded-2xl bg-[#F5F2EB] p-2">
                    <ImageWithFallback
                      src={m.image}
                      alt={m.name}
                      fallbackText={m.name}
                      className="w-full h-full object-contain scale-110 group-hover:scale-115 transition-transform duration-500"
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
      </div>

      {/* Editorial Matter & Spec Note */}
      <div className="border-t border-bone/10 pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-8 glass rounded-[36px] p-8 md:p-12 border border-bone/15 space-y-6">
          <div className="inline-block px-3 py-1 rounded-full bg-bone/10 border border-bone/10 text-eyebrow text-xs text-bone/70">
            ARCHITECTURAL GUIDANCE
          </div>
          <h2 className="text-display text-3xl md:text-4xl font-light text-bone uppercase">
            CHOOSE THE BEST DOOR HARDWARE IN DUBAI FROM FORMS &amp; GUISE
          </h2>
          <div className="space-y-4 text-sm md:text-base text-bone/70 font-light leading-relaxed">
            <p>
              Doors are not complete without the right Door hardware, and your choice of hardware can add a subtle yet essential touch. Forms &amp; Guise Door handles with locks will assist you in seamlessly blending your interior design.
            </p>
            <p>
              For traditional styles that take influence from classic, vintage interiors or period homes, discover our heritage collection of traditional Italian hardware in various finishes. Pairing them with warmer aged metal finishes adds extra charm and flair.
            </p>
            <p>
              Choosing from our seamless modern front door handles for your interior: characteristically striking with prominent clean lines, contemporary curves &amp; perfect for d&eacute;cor inspired by simplicity. Browse our collection of modern Door handles adding eye-catching features to your doorways.
            </p>
            <p>
              Whether opting for Lever Door handles or Knob Door handles, there are many styles available ranging from classic Door hardware to modern exterior and interior designs.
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
              to={`/products/$slug/` as any}
              params={{ slug: cat.slug }}
              className="w-full py-3.5 rounded-full border border-bone/20 text-center text-xs text-bone/80 hover:bg-bone/10 transition-colors"
            >
              &larr; BACK TO {cat.title.toUpperCase()}
            </Link>
            <Link
              to="/products"
              className="w-full py-3.5 rounded-full border border-bone/10 text-center text-xs text-bone/50 hover:text-bone hover:border-bone/30 transition-colors"
            >
              BACK TO CATALOGUE
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   VIEW 2: Dedicated Model Page
   (Matches https://formsandguise.com/guise_products/door-handles-exa/)
   ========================================================================= */
function HardwareModelDetail({
  cat,
  sub,
  model,
  allModels,
  onBackToDivision,
  onSelectModel,
}: {
  cat: ProductCategory;
  sub: ProductSubCategory;
  model: HardwareModel;
  allModels: HardwareModel[];
  onBackToDivision: () => void;
  onSelectModel: (modelId: string) => void;
}) {
  const { t } = useLanguage();
  const [selectedFinish, setSelectedFinish] = useState<HardwareFinishOption>(
    model.finishes[0] || { name: "POLISHED BRASS", color: "#D4AF37" }
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"cad" | "inquire">("inquire");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const activeImage = selectedFinish.image || model.image;

  // Related models from the same division (excluding the current model)
  const relatedModels = useMemo(() => {
    return allModels.filter((m) => m.id !== model.id).slice(0, 5);
  }, [allModels, model.id]);

  const handleModalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      type: (modalType === "cad" ? "samples" : "project") as "samples" | "project",
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      company: formData.company,
      message: `[${modalType.toUpperCase()} INQUIRY FOR ${model.name} (${sub.name})] Finish: ${selectedFinish.name}. ${formData.message}`,
    };

    try {
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.warn("[Modal] Failed to dispatch to /api/inquiries:", err);
    }

    addInquiry(payload);
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setModalOpen(false);
      setFormData({ name: "", email: "", phone: "", company: "", message: "" });
    }, 2500);
  };

  return (
    <div className="space-y-16">
      {/* Breadcrumb Navigation */}
      <div className="flex flex-wrap items-center justify-between border-b border-bone/10 pb-6 gap-4">
        <div className="flex flex-wrap items-center gap-3 text-eyebrow text-xs text-bone/50">
          <Link to="/" className="hover:text-bone transition-colors">
            Home
          </Link>
          <span>&gt;</span>
          <Link to="/products" className="hover:text-bone transition-colors">
            {t("catalogue")}
          </Link>
          <span>&gt;</span>
          <Link
            to={`/products/$slug/` as any}
            params={{ slug: cat.slug }}
            className="hover:text-bone transition-colors"
          >
            {cat.title}
          </Link>
          <span>&gt;</span>
          <button
            onClick={onBackToDivision}
            className="hover:text-bone text-bone/60 transition-colors"
          >
            {sub.name}
          </button>
          <span>&gt;</span>
          <span className="text-bone font-medium uppercase">{model.name}</span>
        </div>

        <button
          onClick={onBackToDivision}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-bone/20 text-xs text-bone hover:bg-bone hover:text-obsidian transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to {sub.name}
        </button>
      </div>

      {/* Hero Header */}
      <div className="border-b border-bone/10 pb-12">
        <div className="flex flex-wrap items-center gap-3">
          <span className="px-3.5 py-1 rounded-full glass border border-bone/20 text-eyebrow text-xs text-bone font-mono">
            {model.brand} &middot; 100% MADE IN ITALY
          </span>
          <span className="px-3.5 py-1 rounded-full bg-bone/10 border border-bone/10 text-eyebrow text-xs text-bone/70 flex items-center gap-1.5">
            <Sparkles className="h-3 w-3" /> Dedicated Model Page
          </span>
          <span className="px-3.5 py-1 rounded-full border border-bone/15 text-eyebrow text-xs text-bone/60">
            {model.warranty} Warranty
          </span>
        </div>

        <h1 className="text-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl mt-6 font-light tracking-tight text-bone uppercase">
          {model.name}
        </h1>
        {model.subtitle && (
          <p className="mt-3 text-lg md:text-2xl text-bone/60 font-light">
            {model.subtitle}
          </p>
        )}
        <p className="mt-4 max-w-4xl text-base md:text-lg text-bone/80 font-light leading-relaxed">
          {model.description}
        </p>

        {/* Action CTAs */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            onClick={() => {
              setModalType("inquire");
              setModalOpen(true);
            }}
            className="rounded-full bg-bone px-8 py-4 text-eyebrow text-obsidian font-medium inline-flex items-center gap-2 hover:bg-bone/90 transition-all hover:scale-105"
          >
            Inquire For Project
            <ArrowUpRight className="h-4 w-4" />
          </button>

          <button
            onClick={() => {
              setModalType("cad");
              setModalOpen(true);
            }}
            className="rounded-full border border-bone/30 glass px-7 py-4 text-eyebrow text-bone hover:bg-bone/10 transition-colors flex items-center gap-2"
          >
            <FileCode2 className="h-4 w-4 text-bone/70" /> Request CAD / 3D Spec
          </button>

          <a
            href="/docs/EXA-SPEC.pdf"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-bone/20 px-6 py-4 text-eyebrow text-bone/70 hover:text-bone hover:border-bone/50 transition-colors flex items-center gap-2"
          >
            <Download className="h-4 w-4" /> Technical Spec PDF
          </a>
        </div>
      </div>

      {/* Main Showcase & Interactive Finish Selector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Product Image & Finish Selector */}
        <div className="lg:col-span-7 space-y-8">
          {/* Main Product Image Container */}
          <div className="relative aspect-[4/3] rounded-[36px] md:rounded-[44px] overflow-hidden glass border border-bone/15 p-8 flex items-center justify-center bg-obsidian/60 group">
            <ImageWithFallback
              src={activeImage}
              alt={`${model.name} in ${selectedFinish.name}`}
              fallbackText={model.name}
              className="w-full h-full"
            />
            <div className="absolute bottom-6 left-6 glass px-4 py-2 rounded-full text-eyebrow text-xs text-bone border border-bone/20">
              Active Finish: <span className="font-semibold text-bone">{selectedFinish.name}</span>
            </div>
          </div>

          {/* Available Finishes Selector (Interactive) */}
          <div className="glass rounded-[32px] p-6 md:p-8 border border-bone/15 space-y-5">
            <div className="flex items-center justify-between border-b border-bone/10 pb-4">
              <span className="text-eyebrow text-bone/60 text-xs flex items-center gap-2">
                <Sliders className="h-4 w-4" /> AVAILABLE FINISHES ({model.finishes.length})
              </span>
              <span className="text-xs text-bone font-mono font-medium">{selectedFinish.name}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              {model.finishes.map((fin) => {
                const isActive = selectedFinish.name === fin.name;
                return (
                  <button
                    key={fin.name}
                    onClick={() => setSelectedFinish(fin)}
                    className={`group/fin p-3.5 rounded-2xl border text-center transition-all flex flex-col items-center gap-2.5 ${
                      isActive
                        ? "bg-bone/15 border-bone text-bone shadow-lg scale-102"
                        : "bg-bone/5 border-bone/10 text-bone/70 hover:border-bone/40 hover:text-bone"
                    }`}
                  >
                    <span
                      className={`h-7 w-7 rounded-full border transition-transform group-hover/fin:scale-110 ${
                        isActive ? "border-bone ring-2 ring-bone/30 scale-105" : "border-bone/20"
                      }`}
                      style={{ backgroundColor: fin.color }}
                    />
                    <span className="text-[11px] font-mono leading-tight tracking-tight uppercase">
                      {fin.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Available Versions (Round Rose, On Plate, Window) */}
          {model.versions && model.versions.length > 0 && (
            <div className="glass rounded-[32px] p-6 md:p-8 border border-bone/15 space-y-5">
              <div className="border-b border-bone/10 pb-4">
                <span className="text-eyebrow text-bone/60 text-xs flex items-center gap-2">
                  <Layers className="h-4 w-4" /> AVAILABLE VERSIONS
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {model.versions.map((ver) => (
                  <div
                    key={ver.name}
                    className="rounded-2xl border border-bone/15 bg-bone/5 p-4 text-center flex flex-col items-center justify-between"
                  >
                    {ver.image && (
                      <div className="aspect-[4/3] w-full flex items-center justify-center p-2 mb-2">
                        <ImageWithFallback
                          src={ver.image}
                          alt={ver.name}
                          fallbackText={ver.name}
                          className="w-full h-full"
                        />
                      </div>
                    )}
                    <h4 className="text-xs font-mono font-medium text-bone uppercase tracking-wider">
                      {ver.name}
                    </h4>
                    {ver.caption && (
                      <p className="text-[11px] text-bone/50 mt-1 font-light">{ver.caption}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Specifications Table & Downloads */}
        <div className="lg:col-span-5 space-y-8">
          {/* Specifications Table */}
          <div className="glass rounded-[32px] p-8 border border-bone/15 space-y-6">
            <h2 className="text-display text-2xl md:text-3xl font-light text-bone uppercase">
              Product Detail
            </h2>

            <div className="divide-y divide-bone/10 border-y border-bone/10">
              {model.specs.map((s) => (
                <div key={s.label} className="py-3.5 flex items-center justify-between text-sm">
                  <span className="text-bone/50 font-light">{s.label}</span>
                  <span className="text-bone font-mono font-medium text-right">{s.value}</span>
                </div>
              ))}
            </div>

            {/* Download Content Hub */}
            <div className="pt-4 space-y-3">
              <h3 className="text-eyebrow text-xs text-bone/60 tracking-wider uppercase">
                Download Content &amp; Manuals
              </h3>
              <div className="space-y-2">
                <a
                  href="/docs/EXA-SPEC.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 px-5 rounded-full border border-bone/20 glass text-xs text-bone hover:bg-bone hover:text-obsidian transition-colors flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-bone/60" /> Technical Specification
                  </span>
                  <Download className="h-3.5 w-3.5" />
                </a>

                <a
                  href="/docs/Instruction-Manual.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 px-5 rounded-full border border-bone/20 glass text-xs text-bone hover:bg-bone hover:text-obsidian transition-colors flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Package className="h-4 w-4 text-bone/60" /> Instruction Manual
                  </span>
                  <Download className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Useful Information Card */}
          <div className="glass rounded-[32px] p-8 border border-bone/15 space-y-4">
            <div className="flex items-center gap-2 text-eyebrow text-xs text-bone/70 uppercase">
              <HelpCircle className="h-4 w-4" /> Useful Information
            </div>

            <ul className="space-y-3 text-xs md:text-sm text-bone/70 font-light leading-relaxed list-disc list-inside">
              <li>
                The above hardware model can be used for new doors or as a replacement for existing hardware.
              </li>
              <li>
                For existing doors, provide the dimensions of the lock currently being used to assist with matching lock cases and cylinders.
              </li>
              <li>
                Package contains fixing screws, spindle, fasteners along with the hardware pair. Includes detailed maintenance guidance.
              </li>
              <li>
                Warranty of finish is dependable on the environment of its use and atmospheric humidity.
              </li>
              <li>
                Engineered for European standard EN 1906 Grade 4 durability (200,000 continuous operation cycles).
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Related Models Carousel / Grid */}
      {relatedModels.length > 0 && (
        <div className="border-t border-bone/10 pt-16 space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-eyebrow text-xs text-bone/50 uppercase">MORE FROM THIS COLLECTION</div>
              <h2 className="text-display text-3xl font-light text-bone mt-1">Related Models</h2>
            </div>
            <button
              onClick={onBackToDivision}
              className="text-xs text-bone/60 hover:text-bone underline font-mono"
            >
              View All ({allModels.length}) &rarr;
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
            {relatedModels.map((rm) => (
              <motion.div
                key={rm.id}
                whileHover={{ y: -4 }}
                onClick={() => onSelectModel(rm.id)}
                className="group cursor-pointer rounded-2xl bg-bone/5 border border-bone/15 p-4 text-center hover:border-bone/50 transition-all flex flex-col justify-between"
              >
                <div className="aspect-[4/3] w-full flex items-center justify-center p-2 mb-2 bg-obsidian/30 rounded-xl">
                  <ImageWithFallback
                    src={rm.image}
                    alt={rm.name}
                    fallbackText={rm.name}
                    className="w-full h-full"
                  />
                </div>
                <h4 className="text-xs font-mono font-medium text-bone uppercase group-hover:text-bone">
                  {rm.name}
                </h4>
                <p className="text-[10px] text-bone/50 mt-1 line-clamp-1">{rm.brand} &middot; Italy</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Back Actions */}
      <div className="border-t border-bone/10 pt-12 flex flex-wrap gap-4 justify-center">
        <button
          onClick={onBackToDivision}
          className="px-8 py-4 rounded-full border border-bone/30 text-xs text-bone hover:bg-bone hover:text-obsidian transition-colors font-mono"
        >
          &larr; BACK TO ALL {sub.name.toUpperCase()}
        </button>
        <Link
          to={`/products/$slug/` as any}
          params={{ slug: cat.slug }}
          className="px-8 py-4 rounded-full border border-bone/20 text-xs text-bone/70 hover:bg-bone/10 transition-colors font-mono"
        >
          BACK TO {cat.title.toUpperCase()}
        </Link>
        <Link
          to="/products"
          className="px-8 py-4 rounded-full border border-bone/10 text-xs text-bone/50 hover:text-bone transition-colors font-mono"
        >
          BACK TO CATALOGUE
        </Link>
      </div>

      {/* Inquiry Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="absolute inset-0 bg-obsidian/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg glass rounded-3xl p-8 border border-bone/20 shadow-2xl z-10"
            >
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-6 right-6 text-bone/60 hover:text-bone transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              {formSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="h-16 w-16 mx-auto rounded-full bg-bone text-obsidian flex items-center justify-center">
                    <Check className="h-8 w-8" />
                  </div>
                  <h3 className="text-display text-2xl font-light text-bone">
                    Request Received
                  </h3>
                  <p className="text-sm text-bone/70 max-w-xs mx-auto">
                    Our architectural hardware consultant will connect with you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleModalSubmit} className="space-y-4">
                  <div>
                    <div className="text-eyebrow text-xs text-bone/50">
                      {modalType === "cad" ? "CAD SPECIFICATION REQUEST" : "PROJECT INQUIRY"}
                    </div>
                    <h3 className="text-display text-2xl font-light text-bone mt-1">
                      {model.name} &mdash; {selectedFinish.name}
                    </h3>
                  </div>

                  <div>
                    <label className="text-[11px] text-bone/60 font-mono">YOUR NAME *</label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Marco Bellini"
                      className="w-full mt-1 bg-bone/5 border border-bone/20 rounded-xl px-4 py-2.5 text-sm text-bone focus:outline-none focus:border-bone"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] text-bone/60 font-mono">EMAIL *</label>
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="marco@design.ae"
                        className="w-full mt-1 bg-bone/5 border border-bone/20 rounded-xl px-4 py-2.5 text-sm text-bone focus:outline-none focus:border-bone"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-bone/60 font-mono">PHONE *</label>
                      <input
                        required
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+971 50 ..."
                        className="w-full mt-1 bg-bone/5 border border-bone/20 rounded-xl px-4 py-2.5 text-sm text-bone focus:outline-none focus:border-bone"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] text-bone/60 font-mono">COMPANY / STUDIO</label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Studio Architecture"
                      className="w-full mt-1 bg-bone/5 border border-bone/20 rounded-xl px-4 py-2.5 text-sm text-bone focus:outline-none focus:border-bone"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-bone/60 font-mono">PROJECT DETAILS</label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Specify door quantity, project location, or specific requirements..."
                      className="w-full mt-1 bg-bone/5 border border-bone/20 rounded-xl px-4 py-2 text-sm text-bone focus:outline-none focus:border-bone"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-bone text-obsidian py-3.5 text-eyebrow font-medium hover:bg-bone/90 transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="h-4 w-4" /> Submit Request
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* =========================================================================
   VIEW 3: Architectural Subsystem Detail
   (For Concealed Doors, Sliding Systems, Shower, Glass Doors, etc.)
   Preserves original look & spec matrix intact!
   ========================================================================= */
function ArchitecturalSubsystemDetail({
  cat,
  sub,
}: {
  cat: ProductCategory;
  sub: ProductSubCategory;
}) {
  const { t } = useLanguage();
  const [selectedFinish, setSelectedFinish] = useState(HARDWARE_FINISHES[0]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"cad" | "inquire">("inquire");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const subIdx = cat.subCategories.findIndex((s) => s.id === sub.id);
  const prevSub = subIdx > 0 ? cat.subCategories[subIdx - 1] : null;
  const nextSub = subIdx < cat.subCategories.length - 1 ? cat.subCategories[subIdx + 1] : null;

  const techSpecs = getSubTechnicalSpecs(cat.slug, sub.id);

  const handleModalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      type: (modalType === "cad" ? "samples" : "project") as "samples" | "project",
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      company: formData.company,
      message: `[${modalType.toUpperCase()} REQUEST FOR ${sub.code} - ${sub.name}] ${formData.message}`,
    };

    try {
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.warn("[Modal] Failed to dispatch to /api/inquiries:", err);
    }

    addInquiry(payload);
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setModalOpen(false);
      setFormData({ name: "", email: "", phone: "", company: "", message: "" });
    }, 2500);
  };

  return (
    <>
      {/* Breadcrumb navigation */}
      <div className="flex items-center gap-3 text-eyebrow text-xs text-bone/50">
        <Link to="/products" className="hover:text-bone transition-colors">
          {t("catalogue")}
        </Link>
        <span>/</span>
        <Link
          to={`/products/$slug/` as any}
          params={{ slug: cat.slug }}
          className="hover:text-bone transition-colors"
        >
          {cat.title}
        </Link>
        <span>/</span>
        <span className="text-bone font-medium">{sub.name}</span>
      </div>

      {/* Sub-System Hero Header */}
      <div className="mt-8 border-b border-bone/10 pb-16">
        <div className="flex flex-wrap items-center gap-3">
          <span className="px-3.5 py-1 rounded-full glass border border-bone/20 text-eyebrow text-xs text-bone font-mono">
            {sub.code || `SPECIFICATION CODE: ${sub.id}`}
          </span>
          <span className="px-3.5 py-1 rounded-full bg-bone/10 border border-bone/10 text-eyebrow text-xs text-bone/70 flex items-center gap-1.5">
            <Sparkles className="h-3 w-3" /> Dedicated System Page
          </span>
        </div>

        <h1 className="text-display text-5xl md:text-7xl lg:text-8xl mt-6 font-light tracking-tight text-bone">
          {sub.name}
        </h1>
        <p className="mt-6 max-w-4xl text-lg md:text-2xl text-bone/70 font-light leading-relaxed">
          {sub.description}
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            onClick={() => {
              setModalType("inquire");
              setModalOpen(true);
            }}
            className="group rounded-full bg-bone px-8 py-4 text-eyebrow text-obsidian font-medium inline-flex items-center gap-2 hover:bg-bone/90 transition-all hover:scale-105"
          >
            {t("inquireProject")}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <button
            onClick={() => {
              setModalType("cad");
              setModalOpen(true);
            }}
            className="rounded-full border border-bone/30 glass px-7 py-4 text-eyebrow text-bone hover:bg-bone/10 transition-colors flex items-center gap-2"
          >
            <FileCode2 className="h-4 w-4 text-bone/70" /> {t("requestCad")}
          </button>

          <a
            href="#specs"
            className="rounded-full border border-bone/20 px-6 py-4 text-eyebrow text-bone/60 hover:text-bone transition-colors flex items-center gap-2"
          >
            <Download className="h-4 w-4" /> {t("viewMatrix")}
          </a>
        </div>
      </div>

      {/* Main Visual & Finish Showcase */}
      <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Cover Image & Swatches */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative aspect-[4/3] rounded-[36px] md:rounded-[44px] overflow-hidden glass border border-bone/15 group">
            <img
              src={sub.image}
              alt={sub.name}
              className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 glass px-4 py-2 rounded-full text-eyebrow text-xs text-bone border border-bone/20">
              {sub.code} &mdash; Hand-fitted in Dubai &amp; Milano
            </div>
          </div>

          {/* Hardware / Architectural Finish Swatch Selector */}
          <div className="glass rounded-[32px] p-6 border border-bone/15 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-eyebrow text-bone/50 text-xs flex items-center gap-2">
                <Sliders className="h-3.5 w-3.5" /> AVAILABLE ARCHITECTURAL PVD &amp; ANODIZED FINISHES
              </span>
              <span className="text-xs text-bone font-medium font-mono">{selectedFinish.name} ({selectedFinish.code})</span>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {HARDWARE_FINISHES.map((fin) => (
                <button
                  key={fin.name}
                  onClick={() => setSelectedFinish(fin)}
                  className={`flex items-center gap-2.5 px-4 py-2.5 rounded-full text-xs font-light transition-all border ${
                    selectedFinish.name === fin.name
                      ? "bg-bone text-obsidian border-bone font-medium shadow-lg"
                      : "glass border-bone/20 text-bone/70 hover:border-bone/50"
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-bone/30 shrink-0"
                    style={{ backgroundColor: fin.color }}
                  />
                  <span>{fin.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Features Checklist */}
        <div className="lg:col-span-5 space-y-8">
          <div className="glass rounded-[32px] p-8 border border-bone/15 space-y-6">
            <h2 className="text-display text-3xl font-light text-bone">
              Key System Characteristics
            </h2>
            <div className="space-y-4">
              {sub.features.map((feat) => (
                <div key={feat} className="flex items-start gap-4 text-sm text-bone/80 font-light">
                  <div className="h-6 w-6 rounded-full border border-bone/30 glass flex items-center justify-center text-bone shrink-0 mt-0.5">
                    <Check className="h-3.5 w-3.5" />
                  </div>
                  <span className="leading-relaxed">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-[32px] p-8 border border-bone/15 space-y-4">
            <div className="flex items-center gap-2 text-eyebrow text-bone/50 text-xs">
              <ShieldCheck className="h-4 w-4" /> WARRANTY &amp; CERTIFICATION
            </div>
            <h3 className="text-display text-2xl font-light text-bone">
              10-Year Structural Guarantee
            </h3>
            <p className="text-sm text-bone/70 leading-relaxed font-light">
              Every system is manufactured to ISO 9001 and EN European standards, featuring cycle durability tested to 200,000 movements.
            </p>
          </div>
        </div>
      </div>

      {/* Technical Spec Matrix Section */}
      <section id="specs" className="mt-24 border-t border-bone/10 pt-16">
        <div className="flex items-center gap-2 text-eyebrow text-bone/50 text-xs mb-3">
          <Layers className="h-4 w-4" /> DETAILED MATRIX
        </div>
        <h2 className="text-display text-4xl md:text-5xl font-light text-bone">
          Architectural Specification Table
        </h2>

        <div className="mt-10 overflow-hidden glass rounded-3xl border border-bone/15">
          <div className="divide-y divide-bone/10">
            {techSpecs.map((spec, i) => (
              <div
                key={spec.label}
                className={`grid grid-cols-1 md:grid-cols-2 p-6 text-sm transition-colors ${
                  i % 2 === 0 ? "bg-bone/[0.02]" : "bg-transparent"
                }`}
              >
                <span className="text-bone/50 font-mono text-xs uppercase tracking-wider">
                  {spec.label}
                </span>
                <span className="text-bone font-medium text-sm mt-1 md:mt-0">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prev / Next Sub-System Navigator */}
      <div className="mt-24 border-t border-bone/10 pt-12 flex items-center justify-between">
        {prevSub ? (
          <Link
            to={`/products/$slug/$subId` as any}
            params={{ slug: cat.slug, subId: prevSub.id }}
            className="group flex items-center gap-3 text-bone/60 hover:text-bone transition-colors"
          >
            <ChevronLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
            <div className="text-left">
              <div className="text-eyebrow text-[10px] text-bone/40">PREVIOUS</div>
              <div className="text-sm font-medium">{prevSub.name}</div>
            </div>
          </Link>
        ) : <div />}

        {nextSub && (
          <Link
            to={`/products/$slug/$subId` as any}
            params={{ slug: cat.slug, subId: nextSub.id }}
            className="group flex items-center gap-3 text-bone/60 hover:text-bone transition-colors"
          >
            <div className="text-right">
              <div className="text-eyebrow text-[10px] text-bone/40">NEXT</div>
              <div className="text-sm font-medium">{nextSub.name}</div>
            </div>
            <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </div>

      {/* Inquiry Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="absolute inset-0 bg-obsidian/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg glass rounded-3xl p-8 border border-bone/20 shadow-2xl z-10"
            >
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-6 right-6 text-bone/60 hover:text-bone transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              {formSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="h-16 w-16 mx-auto rounded-full bg-bone text-obsidian flex items-center justify-center">
                    <Check className="h-8 w-8" />
                  </div>
                  <h3 className="text-display text-2xl font-light text-bone">
                    Request Received
                  </h3>
                  <p className="text-sm text-bone/70 max-w-xs mx-auto">
                    Our technical lead will respond with the tailored CAD files and specifications within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleModalSubmit} className="space-y-4">
                  <div>
                    <div className="text-eyebrow text-xs text-bone/50">
                      {modalType === "cad" ? "CAD SPECIFICATION REQUEST" : "PROJECT INQUIRY"}
                    </div>
                    <h3 className="text-display text-2xl font-light text-bone mt-1">
                      {sub.code} &mdash; {sub.name}
                    </h3>
                  </div>

                  <div>
                    <label className="text-[11px] text-bone/60 font-mono">YOUR NAME *</label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Elena Rossi"
                      className="w-full mt-1 bg-bone/5 border border-bone/20 rounded-xl px-4 py-2.5 text-sm text-bone focus:outline-none focus:border-bone"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] text-bone/60 font-mono">EMAIL *</label>
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="elena@studio.ae"
                        className="w-full mt-1 bg-bone/5 border border-bone/20 rounded-xl px-4 py-2.5 text-sm text-bone focus:outline-none focus:border-bone"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-bone/60 font-mono">PHONE *</label>
                      <input
                        required
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+971 50 ..."
                        className="w-full mt-1 bg-bone/5 border border-bone/20 rounded-xl px-4 py-2.5 text-sm text-bone focus:outline-none focus:border-bone"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] text-bone/60 font-mono">COMPANY / STUDIO</label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Atelier Architecture"
                      className="w-full mt-1 bg-bone/5 border border-bone/20 rounded-xl px-4 py-2.5 text-sm text-bone focus:outline-none focus:border-bone"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-bone/60 font-mono">PROJECT DETAILS</label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Project location, approximate wall openings, door schedule..."
                      className="w-full mt-1 bg-bone/5 border border-bone/20 rounded-xl px-4 py-2 text-sm text-bone focus:outline-none focus:border-bone"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-bone text-obsidian py-3.5 text-eyebrow font-medium hover:bg-bone/90 transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="h-4 w-4" /> Submit Request
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

/* =========================================================================
   MAIN ROUTE COMPONENT
   ========================================================================= */
function SubSystemDetail() {
  const { slug, subId } = Route.useParams();
  const search = Route.useSearch();
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const products = getStoredProducts(lang);
  const cat = products.find((p) => p.slug === slug);

  // Match subcategory by ID or code or alias
  const sub = cat?.subCategories.find(
    (s) =>
      s.id === subId ||
      s.code.toLowerCase() === subId.toLowerCase() ||
      (subId === "handles" && s.id === "7.1") ||
      (subId === "heritage" && s.id === "7.2") ||
      (subId === "pull-handles" && s.id === "7.3") ||
      (subId === "sliding" && s.id === "7.4") ||
      (subId === "flushed" && s.id === "7.5") ||
      (subId === "hinges" && s.id === "7.6") ||
      (subId === "locks" && s.id === "7.7")
  );

  const isHardware = isHardwareCategory(slug);
  const divisionModels = useMemo(() => {
    if (!isHardware || !sub) return [];
    return sub.models && sub.models.length > 0 ? sub.models : getHardwareDivisionModels(sub.id);
  }, [isHardware, sub]);

  const activeModel = useMemo(() => {
    if (!isHardware || !search.model) return null;
    return divisionModels.find(
      (m) => m.id.toLowerCase() === search.model!.toLowerCase()
    ) || null;
  }, [isHardware, search.model, divisionModels]);

  const handleSelectModel = (modelId: string) => {
    navigate({
      search: (prev: any) => ({ ...prev, model: modelId }),
    });
  };

  const handleBackToDivision = () => {
    navigate({
      search: (prev: any) => ({ ...prev, model: undefined }),
    });
  };

  if (!cat || !sub) {
    return (
      <div className="min-h-screen bg-obsidian text-bone flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-display text-4xl">Specification Not Found</h1>
        <p className="mt-2 text-bone/60 font-light">The requested architectural system could not be retrieved.</p>
        <Link to="/products" className="mt-6 text-eyebrow text-bone underline">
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
          {isHardware ? (
            activeModel ? (
              <HardwareModelDetail
                cat={cat}
                sub={sub}
                model={activeModel}
                allModels={divisionModels}
                onBackToDivision={handleBackToDivision}
                onSelectModel={handleSelectModel}
              />
            ) : (
              <HardwareDivisionCatalog
                cat={cat}
                sub={sub}
                models={divisionModels}
                onSelectModel={handleSelectModel}
              />
            )
          ) : (
            <ArchitecturalSubsystemDetail cat={cat} sub={sub} />
          )}
        </main>

        <Footer />
        <StickyMobileBar />
      </div>
    </LenisProvider>
  );
}
