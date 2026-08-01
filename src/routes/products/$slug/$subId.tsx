import { createFileRoute, Link } from "@tanstack/react-router";
import { LenisProvider } from "@/components/LenisProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { getStoredProducts } from "@/lib/data-store";
import { ArrowLeft, Check, ArrowUpRight, ShieldCheck, Layers } from "lucide-react";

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

function SubSystemDetail() {
  const { slug, subId } = Route.useParams();
  const products = getStoredProducts();
  const cat = products.find((p) => p.slug === slug);
  const sub = cat?.subCategories.find((s) => s.id === subId);

  if (!cat || !sub) {
    return (
      <div className="min-h-screen bg-obsidian text-bone flex flex-col items-center justify-center p-6">
        <h1 className="text-display text-4xl">System Specification Not Found</h1>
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
          {/* Back link */}
          <Link
            to={`/products/$slug` as any}
            params={{ slug: cat.slug }}
            className="inline-flex items-center gap-2 text-eyebrow text-bone/50 hover:text-bone transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to {cat.title}
          </Link>

          {/* Hero */}
          <div className="mt-8 border-b border-bone/10 pb-16">
            <div className="flex items-center gap-3">
              <span className="text-eyebrow text-bone/40">{cat.categoryNumber}</span>
              <span className="text-eyebrow text-bone/30">·</span>
              <span className="text-eyebrow text-bone/60">{sub.code}</span>
            </div>

            <h1 className="text-display text-5xl md:text-7xl lg:text-8xl mt-4 font-light tracking-tight">
              {sub.name}
            </h1>
            <p className="mt-6 max-w-3xl text-lg md:text-xl text-bone/70 font-light leading-relaxed">
              {sub.description}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="group rounded-full bg-bone px-8 py-4 text-eyebrow text-obsidian font-medium inline-flex items-center gap-2 hover:bg-bone/90 transition-colors"
              >
                Inquire For Project
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Details & Specs Section */}
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Main Cover Image */}
            <div className="lg:col-span-7">
              <div className="aspect-[4/3] rounded-[36px] overflow-hidden glass border border-bone/15">
                <img src={sub.image} alt={sub.name} className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Right Features & Specs */}
            <div className="lg:col-span-5 space-y-8">
              <div className="glass rounded-[32px] p-8 border border-bone/15 space-y-6">
                <h2 className="text-display text-3xl font-light">System Specifications</h2>
                <div className="space-y-4">
                  {sub.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-3.5 text-sm text-bone/90 font-light">
                      <div className="h-6 w-6 rounded-full border border-bone/20 flex items-center justify-center text-bone shrink-0">
                        <Check className="h-3.5 w-3.5" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass rounded-[32px] p-8 border border-bone/15 space-y-4">
                <div className="text-eyebrow text-bone/40 flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" /> GUARANTEED QUALITY
                </div>
                <p className="text-sm text-bone/70 font-light leading-relaxed">
                  Engineered and hand-tested in Milano and Dubai. Manufactured with 100% recyclable architectural aluminium and PVD anti-bacterial surfaces.
                </p>
              </div>
            </div>
          </div>

          {/* Full Visual Gallery */}
          {sub.gallery.length > 0 && (
            <div className="mt-24 border-t border-bone/10 pt-16">
              <div className="flex items-center gap-2 text-eyebrow text-bone/50 mb-8">
                <Layers className="h-4 w-4" /> ARCHITECTURAL VISUAL GALLERY
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {sub.gallery.map((imgUrl, i) => (
                  <div key={i} className="aspect-[16/10] rounded-[32px] overflow-hidden glass border border-bone/15">
                    <img src={imgUrl} alt={`${sub.name} gallery ${i}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>

        <Footer />
        <StickyMobileBar />
      </div>
    </LenisProvider>
  );
}
