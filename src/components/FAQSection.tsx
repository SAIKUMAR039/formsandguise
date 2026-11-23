import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

interface FAQItem {
  q: string;
  a: string;
}

const FAQS: FAQItem[] = [
  {
    q: "How does a project start?",
    a: "Every project starts with an architectural consultation exploring floor plans, opening schedules, and finish intents. A single room takes about three months. A full home usually takes eight to fourteen months, depending on size and building work.",
  },
  {
    q: "How do you charge for your work?",
    a: "Our quotation framework is clear and schedule-based: we provide comprehensive bill-of-quantities specifications transparently based on system category, custom dimensions, and authentic Italian finish selections.",
  },
  {
    q: "Do you work outside London and Lisbon?",
    a: "Yes. While our artisanal heritage originates in Italy with project history across the UK and Portugal, our dedicated showroom atelier is located in Dubai, serving prestigious residential and commercial commissions across the UAE, GCC, and internationally.",
  },
  {
    q: "Can you provide custom engineering and bespoke finishes?",
    a: "Yes, bespoke customization is our core identity. We offer specialized flush detailing, custom millwork interfaces, bespoke PVD metals, fluted glass configurations, and zero-tolerance sub-frame engineering.",
  },
];

export function FAQSection() {
  const { t } = useLanguage();
  const [openIdx, setOpenIdx] = useState<number | null>(0); // First item open by default matching PDF

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="relative bg-[#ede8df] text-[#141416] py-24 px-4 md:px-8 md:py-36 lg:px-12 border-t border-[#141416]/10">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-12 lg:gap-20 items-start">
          {/* Left: Title & Eyebrow */}
          <div>
            <span className="text-eyebrow text-[#141416]/50 tracking-[0.25em] uppercase text-xs">
              FAQ
            </span>
            <h2 className="text-display text-4xl sm:text-5xl md:text-6xl font-serif font-light text-[#141416] tracking-tight mt-4">
              {t("faqTitle")}
            </h2>
            <p className="mt-6 text-sm md:text-base text-[#141416]/70 font-light leading-relaxed max-w-md">
              Essential details regarding project timelines, engineering consultation, pricing structure, and international execution.
            </p>
          </div>

          {/* Right: Accordion Items */}
          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className="rounded-[20px] bg-[#e4ded3] border border-[#141416]/10 overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="w-full flex items-center justify-between p-6 sm:p-7 text-left text-base sm:text-lg font-medium text-[#141416] hover:text-[#141416]/80 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <span className="ml-4 h-8 w-8 rounded-full bg-[#141416]/5 flex items-center justify-center shrink-0">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-7 sm:px-7 text-xs sm:text-sm text-[#141416]/75 font-light leading-relaxed border-t border-[#141416]/5 pt-4">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
