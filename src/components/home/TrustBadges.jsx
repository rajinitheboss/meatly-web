const ITEMS = [
  'Pause anytime',
  '6-9am or 5-8pm delivery',
  'WhatsApp order tracking',
  'Farm-traceable chicken',
  'Norwegian Atlantic Salmon',
  'Antibiotic-free meat',
  'No hormones ever',
  'Cold chain delivery',
  'FSSAI certified',
  'Hygienically vacuum packed',
  '100% natural cuts',
  'Cancel anytime',
]

export default function TrustBadges() {
  // Duplicate items for seamless loop
  const marqueeItems = [...ITEMS, ...ITEMS]

  return (
    <section className="border-y border-brand-border bg-brand-surface/50 overflow-hidden py-3.5">
      <div className="marquee-track">
        {marqueeItems.map((item, i) => (
          <span key={i} className="marquee-item">
            <span className="mx-4 text-brand-muted/40 text-xs select-none">&#x2022;</span>
            <span className="text-sm text-brand-cream/70 whitespace-nowrap font-medium">
              {item}
            </span>
          </span>
        ))}
      </div>
    </section>
  )
}
