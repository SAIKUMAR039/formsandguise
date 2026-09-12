import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LenisProvider } from "@/components/LenisProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { getStoredProducts, addInquiry } from "@/lib/data-store";
import { useLanguage } from "@/lib/i18n";
import {
  ArrowLeft,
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
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Route = createFileRoute("/products/$slug/$subId")({
  head: ({ params }) => {
    const products = getStoredProducts();
    const cat = products.find((p) => p.slug === params.slug);
    const sub = cat?.subCategories.find((s) => s.id === params.subId);
    return {
      meta: [
        { title: `${sub?.name || "Sub-system"} | ${cat?.title || "Products"} | Forms & Guise` },
        { name: "description", content: sub?.description || "" },
      ],
    };
  },
  component: SubSystemDetail,
});

const HARDWARE_FINISHES = [
  { name: "PVD Satin Brass", color: "#D4AF37", code: "PVD-01" },
  { name: "Matt Obsidian Black", color: "#1A1A1D", code: "PVD-02" },
  { name: "Brushed Stainless Steel", color: "#A8A8A8", code: "PVD-03" },
  { name: "Antique Bronze PVD", color: "#614E3C", code: "PVD-04" },
  { name: "Satin Chrome", color: "#E0E0E0", code: "PVD-05" },
];

// Tech specs mapping for sub-systems
function getSubTechnicalSpecs(slug: string, subId: string) {
  const baseSpecs = [
    { label: "Frame Alloy Grade", value: "T6063-T5 Extruded Aluminium" },
    { label: "Max Height / Dimensions", value: "Up to 3400 mm" },
    { label: "Load Bearing Capacity", value: "Up to 250 kg - 350 kg" },
    { label: "Acoustic Insulation", value: "Rw 38 dB - 44 dB" },
    { label: "Fire Resistance Rating", value: "EI 30 / EI 60 Certified" },
    { label: "Hardware Mechanism", value: "3D Concealed Hydraulic / Magnetic Latch" },
    { label: "Wall Integration", value: "Drywall, Brick Masonry & Glass Partition" },
  ];

  if (slug === "door-hardware" || slug === "glass-hardware") {
    return [
      { label: "Material Composition", value: "Solid Forged Brass & 316 Stainless Steel" },
      { label: "Surface Technology", value: "Molecular PVD Vacuum Deposition Coating" },
      { label: "Anti-Bacterial Protection", value: "99.9% Anti-Microbial Surface Ions" },
      { label: "Salt Spray Corrosion Resistance", value: "Grade 5 (240 Hours NSS)" },
      { label: "Cycle Durability Test", value: "200,000 Open / Close Cycles (EN 1906)" },
      { label: "Rosette & Mounting Depth", value: "Ultra-thin 3mm Flush Rosette" },
      { label: "Door Thickness Compatibility", value: "35mm - 75mm Wooden & Glass Panels" },
    ];
  }

  return baseSpecs;
}

function SubSystemDetail() {
  const { slug, subId } = Route.useParams();
  const { lang, t } = useLanguage();
  const products = getStoredProducts(lang);
  const cat = products.find((p) => p.slug === slug);
  const sub = cat?.subCategories.find((s) => s.id === subId);
  const [selectedFinish, setSelectedFinish] = useState(HARDWARE_FINISHES[0]);

  // Modal states for CAD request and Project inquiry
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

  if (!cat || !sub) {
    return (
      <div className="min-h-screen bg-obsidian text-bone flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-display text-4xl">System Specification Not Found</h1>
        <p className="mt-2 text-bone/60 font-light">The requested architectural sub-system could not be retrieved.</p>
        <Link to="/products" className="mt-6 text-eyebrow text-bone underline">
          {t("backToCatalogue")}
        </Link>
      </div>
    );
  }

  // Prev & Next sub-system calculation
  const subIdx = cat.subCategories.findIndex((s) => s.id === subId);
  const prevSub = subIdx > 0 ? cat.subCategories[subIdx - 1] : null;
  const nextSub = subIdx < cat.subCategories.length - 1 ? cat.subCategories[subIdx + 1] : null;

  const techSpecs = getSubTechnicalSpecs(slug, subId);

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addInquiry({
      type: modalType === "cad" ? "samples" : "project",
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      company: formData.company,
      message: `[${modalType.toUpperCase()} REQUEST FOR ${sub.code} - ${sub.name}] ${formData.message}`,
    });
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setModalOpen(false);
      setFormData({ name: "", email: "", phone: "", company: "", message: "" });
    }, 2500);
  };

  return (
    <LenisProvider>
      <div className="relative min-h-screen bg-obsidian text-bone">
        <Header />

        <main className="pt-32 pb-24 px-4 md:px-8 lg:px-12 max-w-[1600px] mx-auto">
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
              <div className="relative aspect-[4/3] rounded-t-[140px] sm:rounded-t-[180px] rounded-b-[32px] overflow-hidden glass border border-bone/15 group">
                <img
                  src={sub.image}
                  alt={sub.name}
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 glass px-4 py-2 rounded-full text-eyebrow text-xs text-bone border border-bone/20">
                  {sub.code} — Hand-fitted in Dubai &amp; Milano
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
                    <div key={feat} className="flex items-start gap-3.5 text-sm md:text-base text-bone/90 font-light">
                      <div className="h-6 w-6 rounded-full border border-bone/20 glass flex items-center justify-center text-bone shrink-0 mt-0.5">
                        <Check className="h-3.5 w-3.5" />
                      </div>
                      <span className="leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quality & Craft Guarantee */}
              <div className="glass rounded-[32px] p-8 border border-bone/15 space-y-4">
                <div className="text-eyebrow text-bone/40 text-xs flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" /> GUARANTEED QUALITY &amp; TESTING
                </div>
                <p className="text-sm text-bone/70 font-light leading-relaxed">
                  Every Forms &amp; Guise system is precision engineered in Italy and hand-assembled in our Dubai facility to exceed UAE civil defense, fire safety, and acoustic insulation standards.
                </p>
                <div className="pt-2 flex items-center gap-4 text-xs text-bone/50 font-mono">
                  <span>ISO 9001:2015</span>
                  <span>·</span>
                  <span>EN 1906 CLASS 4</span>
                  <span>·</span>
                  <span>CE CERTIFIED</span>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Technical Specification Matrix Table */}
          <div id="specs" className="mt-24 border-t border-bone/10 pt-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <span className="text-eyebrow text-bone/50 text-xs flex items-center gap-2">
                  <Building2 className="h-4 w-4" /> TECHNICAL MATRIX &amp; ENGINEERING SPECS
                </span>
                <h2 className="text-display text-4xl mt-2 font-light">
                  Architectural Specifications Table
                </h2>
              </div>
              <button
                onClick={() => {
                  setModalType("cad");
                  setModalOpen(true);
                }}
                className="inline-flex items-center gap-2 text-eyebrow text-xs text-bone/70 hover:text-bone underline"
              >
                Download Complete Specification Datasheet (PDF) →
              </button>
            </div>

            <div className="glass rounded-[32px] border border-bone/15 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-bone/15 bg-bone/5">
                    <th className="py-5 px-6 md:px-8 text-eyebrow text-xs text-bone/50 uppercase font-medium">
                      Specification Parameter
                    </th>
                    <th className="py-5 px-6 md:px-8 text-eyebrow text-xs text-bone/50 uppercase font-medium">
                      Technical Standard / Performance
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-bone/10 text-sm font-light">
                  {techSpecs.map((spec, i) => (
                    <tr key={i} className="hover:bg-bone/5 transition-colors">
                      <td className="py-4.5 px-6 md:px-8 text-bone/80 font-medium">
                        {spec.label}
                      </td>
                      <td className="py-4.5 px-6 md:px-8 text-bone/70 font-mono text-xs md:text-sm">
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Visual Gallery */}
          {sub.gallery.length > 0 && (
            <div className="mt-24 border-t border-bone/10 pt-16">
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-2 text-eyebrow text-bone/50">
                  <Layers className="h-4 w-4" /> ARCHITECTURAL APPLICATION GALLERY
                </div>
                <span className="text-xs text-bone/40 font-mono">{sub.gallery.length} High-Res Views</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {sub.gallery.map((imgUrl, i) => (
                  <div key={i} className="aspect-[16/10] rounded-[32px] overflow-hidden glass border border-bone/15 group">
                    <img
                      src={imgUrl}
                      alt={`${sub.name} architectural installation ${i + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sub-System Footer Pagination Controls */}
          <div className="mt-24 border-t border-bone/10 pt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
            {prevSub ? (
              <Link
                to={`/products/$slug/$subId` as any}
                params={{ slug: cat.slug, subId: prevSub.id }}
                className="group flex items-center gap-4 text-left glass p-5 rounded-2xl border border-bone/15 hover:border-bone/40 transition-all w-full sm:w-auto"
              >
                <ChevronLeft className="h-5 w-5 text-bone/60 group-hover:-translate-x-1 transition-transform" />
                <div>
                  <span className="text-eyebrow text-[10px] text-bone/40 block">PREVIOUS SUB-SYSTEM</span>
                  <span className="text-sm font-medium text-bone">{prevSub.name}</span>
                </div>
              </Link>
            ) : (
              <div />
            )}

            <Link
              to={`/products/$slug/` as any}
              params={{ slug: cat.slug }}
              className="text-eyebrow text-xs text-bone/60 hover:text-bone underline"
            >
              View All {cat.title} Sub-Systems
            </Link>

            {nextSub ? (
              <Link
                to={`/products/$slug/$subId` as any}
                params={{ slug: cat.slug, subId: nextSub.id }}
                className="group flex items-center gap-4 text-right glass p-5 rounded-2xl border border-bone/15 hover:border-bone/40 transition-all w-full sm:w-auto justify-end"
              >
                <div>
                  <span className="text-eyebrow text-[10px] text-bone/40 block">NEXT SUB-SYSTEM</span>
                  <span className="text-sm font-medium text-bone">{nextSub.name}</span>
                </div>
                <ChevronRight className="h-5 w-5 text-bone/60 group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : (
              <div />
            )}
          </div>
        </main>

        {/* CAD & Inquire Request Drawer Modal */}
        <AnimatePresence>
          {modalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/85 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="relative w-full max-w-xl glass rounded-[36px] p-8 md:p-10 border border-bone/20 text-bone shadow-2xl"
              >
                <button
                  onClick={() => setModalOpen(false)}
                  className="absolute top-6 right-6 h-9 w-9 rounded-full bg-bone/10 flex items-center justify-center text-bone/60 hover:text-bone hover:bg-bone/20 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>

                {formSubmitted ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="h-16 w-16 rounded-full bg-bone/15 text-bone flex items-center justify-center mx-auto">
                      <Check className="h-8 w-8" />
                    </div>
                    <h3 className="text-display text-3xl font-light">Request Received</h3>
                    <p className="text-sm text-bone/70 max-w-md mx-auto">
                      Thank you. Our technical engineering team in Dubai will process your request for <strong>{sub.code} ({sub.name})</strong> and transmit CAD / REVIT files shortly.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-2">
                      <span className="text-eyebrow text-xs text-bone/50">
                        {modalType === "cad" ? "CAD / DWG & BIM REQUEST" : "PROJECT INQUIRY"}
                      </span>
                      <h3 className="text-display text-3xl font-light">
                        {modalType === "cad" ? `Download CAD Drawings for ${sub.name}` : `Inquire About ${sub.name}`}
                      </h3>
                      <p className="text-xs text-bone/60 font-mono">
                        System Reference: {sub.code || sub.id}
                      </p>
                    </div>

                    <form onSubmit={handleModalSubmit} className="mt-8 space-y-4">
                      <div>
                        <label className="block text-xs text-bone/60 font-light mb-1.5">Full Name *</label>
                        <input
                          required
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Architect / Designer Name"
                          className="w-full bg-bone/5 border border-bone/15 rounded-2xl py-3 px-4 text-sm text-bone placeholder:text-bone/30 focus:outline-none focus:border-bone/40"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs text-bone/60 font-light mb-1.5">Email Address *</label>
                          <input
                            required
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="name@firm.com"
                            className="w-full bg-bone/5 border border-bone/15 rounded-2xl py-3 px-4 text-sm text-bone placeholder:text-bone/30 focus:outline-none focus:border-bone/40"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-bone/60 font-light mb-1.5">Phone Number *</label>
                          <input
                            required
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+971 50 000 0000"
                            className="w-full bg-bone/5 border border-bone/15 rounded-2xl py-3 px-4 text-sm text-bone placeholder:text-bone/30 focus:outline-none focus:border-bone/40"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs text-bone/60 font-light mb-1.5">Company / Practice Name</label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="Architecture Studio / Contractor"
                          className="w-full bg-bone/5 border border-bone/15 rounded-2xl py-3 px-4 text-sm text-bone placeholder:text-bone/30 focus:outline-none focus:border-bone/40"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-bone/60 font-light mb-1.5">Project Specifics / Quantities</label>
                        <textarea
                          rows={3}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Mention ceiling heights, opening dimensions or required CAD formats (.dwg, .rvt, .pdf)..."
                          className="w-full bg-bone/5 border border-bone/15 rounded-2xl py-3 px-4 text-sm text-bone placeholder:text-bone/30 focus:outline-none focus:border-bone/40 resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full mt-4 rounded-full bg-bone py-4 text-eyebrow text-obsidian font-medium flex items-center justify-center gap-2 hover:bg-bone/90 transition-colors"
                      >
                        <Send className="h-4 w-4" /> Submit Specification Request
                      </button>
                    </form>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <Footer />
        <StickyMobileBar />
      </div>
    </LenisProvider>
  );
}
