import { Link } from "@tanstack/react-router";
import { MessageSquare, Phone } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function StickyMobileBar() {
  const { t } = useLanguage();

  return (
    <div className="fixed inset-x-3 bottom-3 z-40 md:hidden">
      <div className="glass-strong flex items-center gap-2 rounded-full p-1.5 shadow-2xl">
        <a href="tel:+971555961810" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-bone/15">
          <Phone className="h-4 w-4 text-bone" />
        </a>
        <Link
          to="/contact"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-bone py-3 text-eyebrow text-obsidian"
        >
          <MessageSquare className="h-4 w-4" />
          {t("letsTalk")}
        </Link>
      </div>
    </div>
  );
}
