"use client";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="rounded-full border-2 border-ink bg-card px-6 py-2 text-sm font-black shadow-hard-orange transition-transform hover:-rotate-1 hover:scale-105"
    >
      ↑ BACK TO TOP
    </button>
  );
}
