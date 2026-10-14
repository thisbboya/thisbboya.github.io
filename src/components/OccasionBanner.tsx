"use client";

import { useEffect, useState } from "react";
import { getOccasion, type Occasion } from "@/lib/occasions";
// Shows nothing on normal days. On a special day it appears by itself.
export function OccasionBanner({ birthday }: { birthday: { month: number; day: number } | null }) {
  const [occasion, setOccasion] = useState<Occasion | null>(null);

  useEffect(() => {
    setOccasion(getOccasion(birthday));
  }, [birthday]);

  if (!occasion) return null;

  return (
    <section aria-label={occasion.name} className="border-b-2 border-ink bg-ink text-bg">
      <div className="kente h-3" aria-hidden="true" />
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-6 py-5 md:px-8">
        <div>
          <p className="font-display text-2xl font-black md:text-3xl">{occasion.headline}</p>
          <p className="mt-1 text-sm opacity-90">{occasion.note}</p>
        </div>
        {occasion.verse && (
          <blockquote className="max-w-[520px] text-sm italic opacity-90">
            “{occasion.verse.text}” <span className="not-italic font-bold">{occasion.verse.ref}</span>
          </blockquote>
        )}
      </div>
    </section>
  );
}
