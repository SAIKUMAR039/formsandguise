const ITEMS = [
  "Concealed Doors",
  "Sliding Systems",
  "Shower Partitions",
  "Glass Doors",
  "Modular Systems",
  "Armadio",
  "Door Hardware",
  "Glass Hardware",
  "Special Applications",
  "Finishes",
];

export function Marquee() {
  const loop = [...ITEMS, ...ITEMS];
  return (
    <div className="relative border-y border-bone/10 bg-obsidian py-6 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {loop.map((t, i) => (
          <span key={i} className="mx-8 inline-flex items-center gap-8 text-display text-2xl italic md:text-4xl">
            {t}
            <span className="text-brass">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
