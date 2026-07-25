import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LenisProvider } from "@/components/LenisProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { getStoredProducts, ProductSubCategory } from "@/lib/data-store";
import { ArrowLeft, Check, ArrowUpRight, X, Info } from "lucide-react";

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

function ProductDetail() {
  const { slug } = Route.useParams();
  const products = getStoredProducts();
  const product = products.find((p) => p.slug === slug);
  const [selectedSub, setSelectedSub] = useState<ProductSubCategory | null>(null);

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

            {/* SEO & AEO Matter Block (As specified in Typical Main pages.pdf) */}
            <div className="mt-10 glass rounded-3xl p-6 md:p-8 max-w-4xl border border-bone/15">
              <div className="flex items-center gap-2 text-eyebrow text-bone/60 mb-3">
                <Info className="h-4 w-4" /> Architectural Specification Notes (SEO / GEO Matter)
              </div>
              <p className="text-sm md:text-base text-bone/80 leading-relaxed font-light">
                {product.seoMatter}
              </p>
            </div>
          </div>

          {/* Sub-categories Alternating Layouts (Typical Main Pages PDF) */}
          <div className="mt-20 space-y-24">
            {product.subCategories.map((sub, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={sub.id}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    isEven ? "" : "lg:grid-flow-dense"
                  }`}
                >
                  {/* Image side */}
                  <div
                    className={`relative aspect-[4/3] rounded-[32px] overflow-hidden glass border border-bone/10 group ${
                      isEven ? "" : "lg:col-start-2"
                    }`}
                  >
                    <img
                      src={sub.image}
                      alt={sub.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 glass px-3.5 py-1.5 rounded-full text-eyebrow text-xs text-bone">
                      {sub.code}
                    </div>
                  </div>

                  {/* Content side */}
                  <div className={isEven ? "" : "lg:col-start-1"}>
                    <div className="text-eyebrow text-bone/40">SYSTEM {sub.id}</div>
                    <h2 className="text-display text-4xl md:text-5xl font-light mt-2 text-bone">
                      {sub.name}
                    </h2>
                    <p className="mt-4 text-base text-bone/70 leading-relaxed font-light">
                      {sub.description}
                    </p>

                    {/* Features list */}
                    <div className="mt-8 space-y-2.5">
                      {sub.features.map((feat) => (
                        <div key={feat} className="flex items-center gap-3 text-sm text-bone/80">
                          <div className="h-5 w-5 rounded-full border border-bone/20 flex items-center justify-center text-bone">
                            <Check className="h-3 w-3" />
                          </div>
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-10 flex flex-wrap items-center gap-4">
                      <button
                        onClick={() => setSelectedSub(sub)}
                        className="group inline-flex items-center gap-2 rounded-full border border-bone/30 bg-bone/10 px-6 py-3 text-eyebrow text-bone transition-all hover:bg-bone hover:text-obsidian"
                      >
                        Discover More
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                      <a
                        href="/contact"
                        className="inline-flex items-center gap-2 text-eyebrow text-bone/60 hover:text-bone transition-colors"
                      >
                        Request Sample Spec →
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </main>

        {/* Discover More Detail Modal */}
        {selectedSub && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-obsidian/85 backdrop-blur-2xl">
            <div className="glass max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-[36px] p-6 md:p-10 border border-bone/20 relative text-bone">
              <button
                onClick={() => setSelectedSub(null)}
                className="absolute top-6 right-6 h-10 w-10 rounded-full border border-bone/20 flex items-center justify-center hover:bg-bone/10 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="text-eyebrow text-bone/40">{selectedSub.code}</div>
              <h2 className="text-display text-3xl md:text-4xl mt-2">{selectedSub.name}</h2>
              <p className="mt-4 text-sm text-bone/70 leading-relaxed font-light">
                {selectedSub.description}
              </p>

              {/* Gallery */}
              <div className="mt-8">
                <div className="text-eyebrow text-bone/50 mb-3">GALLERY & SPECIFICATION</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedSub.gallery.map((imgUrl, i) => (
                    <div key={i} className="aspect-[4/3] rounded-2xl overflow-hidden glass border border-bone/15">
                      <img src={imgUrl} alt={selectedSub.name} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-bone/10 flex items-center justify-between">
                <a
                  href="/contact"
                  className="rounded-full bg-bone px-6 py-3 text-eyebrow text-obsidian font-medium hover:bg-bone/90 transition-colors"
                >
                  Inquire For Project
                </a>
                <button
                  onClick={() => setSelectedSub(null)}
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
