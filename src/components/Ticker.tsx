// A band of words scrolling sideways. Pauses on hover; stops for reduced motion.
export function Ticker({ items }: { items: string[] }) {
  const row = items.join("  •  ") + "  •  ";
  return (
    <div className="ticker border-y-2 border-ink bg-ink text-bg" aria-label={items.join(", ")}>
      <div className="ticker-track font-display text-2xl font-black md:text-3xl" aria-hidden="true">
        <span>{row.repeat(4)}</span>
        <span>{row.repeat(4)}</span>
      </div>
    </div>
  );
}
