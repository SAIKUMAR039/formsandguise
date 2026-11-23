import { motion } from "framer-motion";

const METRICS = [
  {
    value: "12",
    label: "Years of practice",
    sub: "Designing homes, hotels, and workspaces since 2014.",
  },
  {
    value: "140+",
    label: "Projects completed",
    sub: "From a single room to full-building interiors.",
  },
  {
    value: "6",
    label: "Countries served",
    sub: "Delivered across the UAE, UK, Portugal, and beyond.",
  },
  {
    value: "68%",
    label: "Repeat clients",
    sub: "Most new commissions come from past clients' referrals.",
  },
];

export function StatsBar() {
  return (
    <section className="relative bg-[#eeeae2] text-[#141416] py-20 px-4 md:px-8 md:py-28 lg:px-12 select-none">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          {METRICS.map((m, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="space-y-3"
            >
              <div className="text-display text-5xl sm:text-6xl md:text-7xl font-serif font-light tracking-tight text-[#141416]">
                {m.value}
              </div>
              <h4 className="text-sm font-semibold tracking-wider uppercase text-[#141416]/90">
                {m.label}
              </h4>
              <p className="text-xs sm:text-sm text-[#141416]/70 font-light leading-relaxed">
                {m.sub}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
