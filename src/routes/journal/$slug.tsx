import { createFileRoute, Link } from "@tanstack/react-router";
import { LenisProvider } from "@/components/LenisProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { getStoredBlogs } from "@/lib/data-store";
import { useLanguage } from "@/lib/i18n";
import { ArrowLeft, Clock, Calendar, User, Share2 } from "lucide-react";

export const Route = createFileRoute("/journal/$slug")({
  head: ({ params }) => {
    const blogs = getStoredBlogs();
    const post = blogs.find((b) => b.slug === params.slug);
    return {
      meta: [
        { title: `${post?.title || "Journal Post"} | Forms & Guise` },
        { name: "description", content: post?.summary || "" },
      ],
    };
  },
  component: JournalDetail,
});

function JournalDetail() {
  const { slug } = Route.useParams();
  const { lang } = useLanguage();
  const blogs = getStoredBlogs(lang);
  const post = blogs.find((b) => b.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-obsidian text-bone flex flex-col items-center justify-center p-6">
        <h1 className="text-display text-4xl">Article Not Found</h1>
        <Link to="/journal" className="mt-6 text-eyebrow text-bone/60 underline">
          Back to Journal
        </Link>
      </div>
    );
  }

  return (
    <LenisProvider>
      <div className="relative min-h-screen bg-obsidian text-bone">
        <Header />

        <main className="pt-32 pb-24 px-4 md:px-8 lg:px-12 max-w-4xl mx-auto">
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 text-eyebrow text-bone/50 hover:text-bone transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Journal
          </Link>

          <article className="mt-8">
            <div className="text-eyebrow text-bone/50">{post.category}</div>
            <h1 className="text-display text-4xl md:text-6xl mt-3 font-light leading-tight">
              {post.title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-bone/10 py-4 text-eyebrow text-bone/50 text-xs">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5" /> {post.author}
                </span>
                <span>·</span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" /> {post.date}
                </span>
                <span>·</span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" /> {post.readTime}
                </span>
              </div>
              <button
                onClick={() => navigator.clipboard?.writeText(window.location.href)}
                className="flex items-center gap-1.5 hover:text-bone transition-colors"
              >
                <Share2 className="h-3.5 w-3.5" /> Copy Share Link
              </button>
            </div>

            <div className="mt-8 aspect-[16/9] rounded-[32px] overflow-hidden glass border border-bone/15">
              <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
            </div>

            <div className="mt-12 text-bone/80 text-base md:text-lg font-light leading-relaxed space-y-6">
              <p className="text-xl md:text-2xl text-bone/90 italic font-normal border-l-2 border-bone/30 pl-6 my-6">
                "{post.summary}"
              </p>
              <div className="whitespace-pre-line leading-loose font-light">
                {post.content}
              </div>
            </div>
          </article>

          {/* Related Articles CTA */}
          <div className="mt-20 pt-10 border-t border-bone/10 flex items-center justify-between">
            <div>
              <div className="text-eyebrow text-bone/40">NEXT READ</div>
              <div className="text-display text-2xl mt-1">Explore More Architectural Articles</div>
            </div>
            <Link
              to="/journal"
              className="rounded-full bg-bone px-6 py-3 text-eyebrow text-obsidian font-medium hover:bg-bone/90 transition-colors"
            >
              All Articles →
            </Link>
          </div>
        </main>

        <Footer />
        <StickyMobileBar />
      </div>
    </LenisProvider>
  );
}
