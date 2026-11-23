import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, X, Check, Building2, HardHat, PackageOpen, FolderKanban } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const TABS = [
  {
    id: "showroom",
    labelKey: "showroomVisit",
    icon: Building2,
    hint: "Book a curated walk-through of our Dubai atelier.",
    matter: [
      { label: "Reply time", val: "< 24h" },
      { label: "Coverage", val: "UAE · GCC · EU" },
      { label: "Atelier", val: "Al Quoz, Dubai" },
      { label: "Address", val: "Ibn Battuta Gate Offices" },
    ],
  },
  {
    id: "consult",
    labelKey: "siteConsultation",
    icon: HardHat,
    hint: "We meet you on-site to survey openings and detail requirements.",
    matter: [
      { label: "Reply time", val: "< 12h" },
      { label: "Service", val: "On-Site Measurement" },
      { label: "Engineers", val: "Hardware Specialists" },
      { label: "Coverage", val: "UAE Nationwide" },
    ],
  },
  {
    id: "samples",
    labelKey: "sampleRequests",
    icon: PackageOpen,
    hint: "Physical finish, hardware and glass samples couriered to you.",
    matter: [
      { label: "Dispatch", val: "48 - 72 Hours" },
      { label: "Included", val: "Finishes, Glass & Hardware" },
      { label: "Shipment", val: "Global Courier" },
      { label: "Atelier", val: "Al Quoz, Dubai" },
    ],
  },
  {
    id: "projects",
    labelKey: "projectsInquiry",
    icon: FolderKanban,
    hint: "Share drawings — we return a specification package.",
    matter: [
      { label: "Response", val: "Key Account Exec" },
      { label: "Support", val: "CAD / DWG Schedules" },
      { label: "Coverage", val: "Global Projects" },
      { label: "Office", val: "Dubai & Milano" },
    ],
  },
] as const;

export function ContactHub() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("showroom");
  const [files, setFiles] = useState<File[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [sent, setSent] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const active = TABS.find((t) => t.id === tab)!;

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    setFiles((f) => [...f, ...Array.from(e.dataTransfer.files)].slice(0, 6));
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name")?.toString() || "";
    const email = formData.get("email")?.toString() || "";
    const company = formData.get("company")?.toString() || "";
    const phone = formData.get("phone")?.toString() || "";
    const message = (e.currentTarget.querySelector("textarea") as HTMLTextAreaElement)?.value || "";
    const attachmentName = files.length > 0 ? files.map((f) => f.name).join(", ") : undefined;

    try {
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: tab,
          name,
          email,
          phone,
          company,
          message,
          attachmentName,
        }),
      });
    } catch (err) {
      console.warn("[ContactHub] Server API error:", err);
    }

    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <section id="contact" className="relative bg-obsidian px-4 py-10 md:px-8 md:py-16 lg:px-12">
      <div className="mx-auto max-w-[1600px]">
        {/* Reduced vertical padding by 50%+ and updated paragraph copy per PDF Page 3 */}
        <div className="mb-10 grid grid-cols-1 items-end gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <h2 className="text-display text-5xl md:text-7xl lg:text-8xl">
              {t("beginInquiry")}
            </h2>
          </div>
          <p className="text-sm text-bone/70 md:text-base md:pb-2 font-light leading-relaxed">
            {t("contactSubtitle")}
          </p>
        </div>

        <div className="glass-strong overflow-hidden rounded-[32px] border border-bone/15">
          {/* Tabs */}
          <div className="grid grid-cols-2 border-b border-bone/10 md:grid-cols-4">
            {TABS.map((tabItem) => {
              const Icon = tabItem.icon;
              const isActive = tabItem.id === tab;
              return (
                <button
                  key={tabItem.id}
                  onClick={() => setTab(tabItem.id)}
                  className={`relative flex flex-col items-start gap-3 border-r border-bone/10 p-5 text-left transition-colors last:border-r-0 md:p-7 ${
                    isActive ? "bg-bone/[0.04]" : "hover:bg-bone/[0.02]"
                  }`}
                >
                  <Icon className={`h-5 w-5 ${isActive ? "text-bone" : "text-bone/50"}`} />
                  <span className={`text-eyebrow ${isActive ? "text-bone" : "text-bone/60"}`}>
                    {t(tabItem.labelKey)}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="tab-bar"
                      className="absolute inset-x-0 bottom-0 h-px bg-bone"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <form onSubmit={submit} className="grid grid-cols-1 gap-0 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            {/* Left dynamic matter panel */}
            <div className="border-b border-bone/10 p-6 md:p-10 lg:border-b-0 lg:border-r border-bone/10 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                >
                  <h3 className="text-display text-3xl md:text-4xl">
                    {active.label}
                  </h3>
                  <p className="mt-3 text-sm text-bone/60 font-light">{active.hint}</p>

                  <div className="mt-10 space-y-4 text-eyebrow text-bone/60">
                    {active.matter.map((m) => (
                      <div key={m.label} className="flex justify-between border-t border-bone/10 pt-4">
                        <span>{m.label}</span>
                        <span className="text-bone font-medium">{m.val}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Form */}
            <div className="p-6 md:p-10">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <Field label={t("fullName")} name="name" required />
                <Field label="Email" name="email" type="email" required />
                <Field label={t("companyStudio")} name="company" />
                <Field label={t("phoneField")} name="phone" type="tel" />
              </div>
              <div className="mt-5">
                <label className="text-eyebrow text-bone/60">{t("projectBrief")}</label>
                <textarea
                  required
                  rows={4}
                  maxLength={1200}
                  className="mt-2 w-full resize-none border-b border-bone/20 bg-transparent py-3 text-sm text-bone placeholder:text-bone/30 focus:border-bone focus:outline-none"
                  placeholder={t("projectBriefPlaceholder")}
                />
              </div>

              {/* Dropzone */}
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={onDrop}
                onClick={() => inputRef.current?.click()}
                className={`mt-6 cursor-pointer rounded-2xl border border-dashed p-6 text-center transition-colors ${
                  dragOver ? "border-bone bg-bone/[0.03]" : "border-bone/20 hover:border-bone/40"
                }`}
              >
                <input
                  ref={inputRef}
                  type="file"
                  multiple
                  className="hidden"
                  onChange={(e) => setFiles((f) => [...f, ...Array.from(e.target.files ?? [])].slice(0, 6))}
                />
                <Upload className="mx-auto h-5 w-5 text-bone/60" />
                <p className="mt-3 text-sm text-bone/70 font-light">
                  {t("dropzoneText")}
                </p>
                <p className="mt-1 text-eyebrow text-bone/40">{t("orClickBrowse")}</p>
              </div>

              {files.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {files.map((f, i) => (
                    <li key={i} className="flex items-center justify-between rounded-xl border border-bone/10 bg-bone/[0.02] px-3 py-2 text-xs">
                      <span className="truncate pr-2 text-bone/80">{f.name}</span>
                      <button
                        type="button"
                        aria-label="Remove"
                        onClick={() => setFiles((arr) => arr.filter((_, idx) => idx !== i))}
                        className="rounded-full p-1 text-bone/60 hover:bg-bone/10"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <button
                type="submit"
                className="group mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-bone px-8 py-4 text-eyebrow text-obsidian transition-colors hover:bg-bone/90 md:w-auto"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {sent ? (
                    <motion.span key="ok" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-2">
                      <Check className="h-4 w-4" /> {t("receivedOk")}
                    </motion.span>
                  ) : (
                    <motion.span key="send" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      {t("submitInquiry")}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="text-eyebrow text-bone/60">{label}{required && <span className="text-bone"> *</span>}</span>
      <input
        name={name}
        type={type}
        required={required}
        maxLength={200}
        className="mt-2 w-full border-b border-bone/20 bg-transparent py-3 text-sm text-bone placeholder:text-bone/30 focus:border-bone focus:outline-none"
      />
    </label>
  );
}
