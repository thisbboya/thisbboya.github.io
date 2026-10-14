// Numbered section title: "01 — FEATURED WORK" with a short line under it.
export function SectionHeading({ number, title, subtitle }: { number: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-8">
      <span className="font-display text-sm font-black tracking-[3px] text-orange">{number} —</span>
      <h2 className="font-display text-[clamp(36px,5vw,56px)] font-black leading-none">{title}</h2>
      {subtitle && <p className="mt-3 max-w-[560px] text-lg font-bold text-muted">{subtitle}</p>}
    </div>
  );
}
