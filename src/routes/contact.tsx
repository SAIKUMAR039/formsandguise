import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { LenisProvider } from "@/components/LenisProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { addInquiry } from "@/lib/data-store";
import { useLanguage } from "@/lib/i18n";
import { MapPin, Phone, Mail, Upload, CheckCircle2, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us & Showroom | Forms & Guise" },
      {
        name: "description",
        content:
          "Book a private showroom appointment at Ibn Battuta Gate, Dubai, request sample fittings, or submit project blueprints.",
      },
    ],
  }),
  component: ContactPage,
});

type InquiryType = "showroom" | "consultation" | "samples" | "project";

function ContactPage() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<InquiryType>("showroom");
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;

    setSubmitting(true);

    try {
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: tab,
          name: form.name,
          email: form.email,
          phone: form.phone,
          company: form.company,
          message: form.message,
          attachmentName: fileName || undefined,
        }),
      });
    } catch (err) {
      console.warn("[Contact] Server API error, backing up locally:", err);
    }

    addInquiry({
      type: tab,
      name: form.name,
      email: form.email,
      phone: form.phone,
      company: form.company,
      message: form.message,
      attachmentName: fileName || undefined,
    });

    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <LenisProvider>
      <div className="relative min-h-screen bg-obsidian text-bone">
        <Header />

        <main className="pt-32 pb-24 px-4 md:px-8 lg:px-12 max-w-[1600px] mx-auto">
          <div className="border-b border-bone/10 pb-12">
            <div className="text-eyebrow text-bone/50">{t("contact").toUpperCase()}</div>
            <h1 className="text-display text-5xl md:text-7xl lg:text-8xl mt-4 font-light tracking-tight">
              {t("beginInquiry")}
            </h1>
            <p className="mt-6 max-w-2xl text-base md:text-lg text-bone/70 font-light leading-relaxed">
              {t("contactSubtitle")}
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left side info */}
            <div className="lg:col-span-5 space-y-8">
              <div className="glass rounded-[32px] p-8 border border-bone/15 space-y-6">
                <h2 className="text-display text-3xl font-light">Direct Contact</h2>

                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full border border-bone/20 flex items-center justify-center text-bone shrink-0">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-eyebrow text-bone/40">SHOWROOM & OFFICE</div>
                    <p className="mt-1 text-sm text-bone/80 font-light leading-relaxed">
                      Ibn Battuta Gate Offices, Suite 904E<br />
                      9th Floor, Jebel Ali Village, Dubai, UAE
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full border border-bone/20 flex items-center justify-center text-bone shrink-0">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-eyebrow text-bone/40">PHONE CONSULTATION</div>
                    <a href="tel:+971555961810" className="mt-1 text-sm text-bone/80 font-light block hover:text-bone">
                      +971 55 596 1810
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full border border-bone/20 flex items-center justify-center text-bone shrink-0">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-eyebrow text-bone/40">EMAIL ENQUIRIES</div>
                    <a href="mailto:info@formsandguise.com" className="mt-1 text-sm text-bone/80 font-light block hover:text-bone">
                      info@formsandguise.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Map block */}
              <div className="glass rounded-[32px] overflow-hidden aspect-video border border-bone/15 relative">
                <iframe
                  title="Forms & Guise Dubai Office"
                  src="https://maps.google.com/maps?q=Ibn%20Battuta%20Gate%20Offices%20Dubai&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full grayscale invert opacity-80"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Right side interactive form */}
            <div className="lg:col-span-7">
              <div className="glass rounded-[36px] p-8 md:p-12 border border-bone/15">
                {/* Tab selectors */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 border-b border-bone/10 pb-6">
                  {[
                    { id: "showroom", label: "Showroom Visit" },
                    { id: "consultation", label: "Site Visit" },
                    { id: "samples", label: "Sample Request" },
                    { id: "project", label: "Project Inquiry" },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTab(t.id as InquiryType)}
                      className={`px-3 py-2.5 rounded-full text-[11px] tracking-[0.15em] font-medium transition-all text-center ${
                        tab === t.id
                          ? "bg-bone text-obsidian"
                          : "text-bone/60 hover:text-bone hover:bg-bone/10"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {submitted ? (
                  <div className="py-16 text-center space-y-4">
                    <CheckCircle2 className="h-16 w-16 mx-auto text-bone" />
                    <h3 className="text-display text-3xl font-light">Inquiry Submitted</h3>
                    <p className="text-sm text-bone/70 max-w-md mx-auto font-light">
                      Thank you for contacting Forms &amp; Guise. Our product leaders will review your submission and contact you within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 text-eyebrow text-bone underline"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                    <p className="text-sm text-bone/60 font-light">
                      Fill up the details below with drawing attachments if any. Our product team will get back to you shortly.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-eyebrow text-bone/50 text-[10px] block mb-2">FULL NAME *</label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Architect / Designer Name"
                          className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-3 text-sm text-bone focus:outline-none focus:border-bone/40"
                        />
                      </div>
                      <div>
                        <label className="text-eyebrow text-bone/50 text-[10px] block mb-2">EMAIL ADDRESS *</label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="name@studio.com"
                          className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-3 text-sm text-bone focus:outline-none focus:border-bone/40"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-eyebrow text-bone/50 text-[10px] block mb-2">PHONE NUMBER</label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+971 50 000 0000"
                          className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-3 text-sm text-bone focus:outline-none focus:border-bone/40"
                        />
                      </div>
                      <div>
                        <label className="text-eyebrow text-bone/50 text-[10px] block mb-2">COMPANY / PRACTICE</label>
                        <input
                          type="text"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          placeholder="Design Studio Name"
                          className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-3 text-sm text-bone focus:outline-none focus:border-bone/40"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-eyebrow text-bone/50 text-[10px] block mb-2">SPECIFICATION DETAILS</label>
                      <textarea
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Tell us about door leaf heights, quantity, concealed frame requirements, or finishes needed..."
                        className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-3 text-sm text-bone focus:outline-none focus:border-bone/40"
                      />
                    </div>

                    {/* File Attachment Dropzone */}
                    <div>
                      <label className="text-eyebrow text-bone/50 text-[10px] block mb-2">ATTACH BLUEPRINTS / SPECS (PDF, DWG, CAD, PNG)</label>
                      <label className="flex items-center justify-center gap-3 border border-dashed border-bone/25 rounded-2xl p-4 bg-bone/5 hover:bg-bone/10 cursor-pointer transition-colors">
                        <Upload className="h-4 w-4 text-bone/60" />
                        <span className="text-xs text-bone/70">
                          {fileName ? fileName : "Click to select blueprint files or sample schedules"}
                        </span>
                        <input
                          type="file"
                          className="hidden"
                          onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
                        />
                      </label>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="group w-full rounded-full bg-bone py-4 text-eyebrow text-obsidian font-medium flex items-center justify-center gap-2 hover:bg-bone/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {submitting ? "Transmitting Specification..." : "Submit Inquiry"}
                      {!submitting && (
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </main>

        <Footer />
        <StickyMobileBar />
      </div>
    </LenisProvider>
  );
}
