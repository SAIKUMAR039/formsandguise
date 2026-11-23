import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function Newsletter() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", company: "" });
  const [ok, setOk] = useState(false);

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email.includes("@") || !form.name) return;
    try {
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "consultation",
          name: form.name,
          email: form.email,
          company: form.company,
          message: "[NEWSLETTER SUBSCRIPTION] Requested inclusion in architectural dispatch correspondence.",
        }),
      });
    } catch (err) {
      console.warn("[Newsletter] API dispatch error:", err);
    }
    setOk(true);
    setForm({ name: "", email: "", company: "" });
    setTimeout(() => setOk(false), 3000);
  };

  return (
    <section className="border-y border-bone/10 bg-obsidian px-4 py-20 md:px-8 md:py-28 lg:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-12 text-center">
          <span className="text-eyebrow text-bone/50" data-edit-id="nl-eyebrow">
            {t("correspondenceHeader")}
          </span>
          <h3
            className="text-display mt-5 text-4xl md:text-6xl"
            data-edit-id="nl-title"
          >
            {t("joinOurNewsletter")}
          </h3>
          <p
            className="mx-auto mt-4 max-w-lg text-sm text-bone/50"
            data-edit-id="nl-sub"
          >
            {t("newsletterSub")}
          </p>
        </div>

        <form
          onSubmit={submit}
          className="mx-auto grid max-w-5xl grid-cols-1 items-end gap-6 md:grid-cols-[1fr_1fr_1fr_auto]"
        >
          <Field label={t("nameLabel")} value={form.name} onChange={update("name")} type="text" required />
          <Field label={t("emailLabel")} value={form.email} onChange={update("email")} type="email" required />
          <Field label={t("companyLabel")} value={form.company} onChange={update("company")} type="text" />

          <button
            type="submit"
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-bone px-8 py-4 text-eyebrow text-bone transition-colors hover:bg-bone hover:text-obsidian"
          >
            <AnimatePresence mode="wait" initial={false}>
              {ok ? (
                <motion.span
                  key="k"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="inline-flex items-center gap-2"
                >
                  {t("subscribedBtn")} <Check className="h-4 w-4" />
                </motion.span>
              ) : (
                <motion.span
                  key="j"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="inline-flex items-center gap-2"
                >
                  {t("joinBtn")} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="group block">
      <span className="text-eyebrow text-bone/50">{label}</span>
      <input
        {...rest}
        maxLength={200}
        className="mt-2 w-full border-b border-bone/25 bg-transparent py-3 text-base text-bone placeholder:text-bone/25 transition-colors focus:border-bone focus:outline-none"
      />
    </label>
  );
}
