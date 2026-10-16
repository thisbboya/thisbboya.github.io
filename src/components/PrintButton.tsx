"use client";

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="rounded border border-neutral-400 px-3 py-1.5 text-sm font-bold print:hidden">
      Print / save as PDF
    </button>
  );
}
