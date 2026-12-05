const topics = [
  "Research design",
  "Thesis writing",
  "Fieldwork",
  "Funding applications",
  "Publishing",
  "Presenting your work",
  "Teaching",
  "Networking",
  "Early-career paths",
];

export default function Marquee() {
  const row = [...topics, ...topics];
  return (
    <div className="relative overflow-hidden border-y border-ink/10 bg-amber py-6 text-ink" aria-label="Areas I coach in">
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10" aria-hidden={i >= topics.length}>
            <span className="serif text-[clamp(26px,3.2vw,44px)] font-[350] tracking-tight">{t}</span>
            <span className="text-green text-2xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
