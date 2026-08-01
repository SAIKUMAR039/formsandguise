import { createFileRoute, Link } from "@tanstack/react-router";
import { LenisProvider } from "@/components/LenisProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { getStoredProducts } from "@/lib/data-store";
import { ArrowLeft, Check, ArrowUpRight, Info } from "lucide-react";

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

          {/* Sub-categories Alternating Layouts */}
          <div className="mt-20 space-y-24">
            {product.subCategories.map((sub, idx) => {
              const isEven = idx % 2 === 0;
              const subPageUrl = `/products/$slug/$subId`;

              return (
                <div
                  key={sub.id}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    isEven ? "" : "lg:grid-flow-dense"
                  }`}
                >
                  {/* Image side */}
                  <Link
                    to={subPageUrl as any}
                    params={{ slug: product.slug, subId: sub.id }}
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
                  </Link>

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
                        <div key={feat} className="flex items-center gap-3 text-sm text-bone/80 font-light">
                          <div className="h-5 w-5 rounded-full border border-bone/20 flex items-center justify-center text-bone">
                            <Check className="h-3 w-3" />
                          </div>
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-10 flex flex-wrap items-center gap-4">
                      {/* Navigates to dedicated sub-page view (PDF Page 10 Request) */}
                      <Link
                        to={subPageUrl as any}
                        params={{ slug: product.slug, subId: sub.id }}
                        className="group inline-flex items-center gap-2 rounded-full border border-bone/30 bg-bone/10 px-6 py-3 text-eyebrow text-bone transition-all hover:bg-bone hover:text-obsidian"
                      >
                        Discover More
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
                </div>
              );
            })}
          </div>
        </main>

        <Footer />
        <StickyMobileBar />
      </div>
    </LenisProvider>
  );
}
