"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Moment } from "@/data/content";

const AUTO_MS = 4500;

// Full-width photo slider of moments, each with its caption over a dark fade.
export function MomentsSlider({ moments }: { moments: Moment[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduce, setReduce] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = moments.length;
  const go = useCallback((n: number) => setIndex(((n % count) + count) % count), [count]);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (paused || reduce || count < 2) return;
    const t = setTimeout(() => go(index + 1), AUTO_MS);
    return () => clearTimeout(t);
  }, [index, paused, reduce, count, go]);

  if (count === 0) return null;

  return (
    <div
      aria-roledescription="carousel"
      aria-label="Moments"
      className="relative aspect-[4/3] w-full overflow-hidden border-2 border-ink bg-ink shadow-hard-orange sm:aspect-[16/9]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      {moments.map((m, i) =>
        m.video ? (
          <video
            key={m.video + i}
            src={m.video}
            poster={m.image}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden={i !== index}
            className={`hero-photo absolute inset-0 h-full w-full object-cover ${i === index ? "is-active" : ""}`}
          />
        ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={m.image + i}
          src={m.image}
          alt={m.title}
          loading="lazy"
          aria-hidden={i !== index}
          className={`hero-photo absolute inset-0 h-full w-full object-cover ${i === index ? "is-active" : ""}`}
        />
        )
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

      {count > 1 && (
        <>
          <button type="button" onClick={() => go(index - 1)} aria-label="Previous photo" className="absolute left-0 top-1/2 h-12 w-10 -translate-y-1/2 bg-black/50 font-bold text-white hover:bg-black/70">←</button>
          <button type="button" onClick={() => go(index + 1)} aria-label="Next photo" className="absolute right-0 top-1/2 h-12 w-10 -translate-y-1/2 bg-black/50 font-bold text-white hover:bg-black/70">→</button>
        </>
      )}

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-6 md:p-8">
        <div aria-live="polite">
          {moments[index].date && <p className="text-xs font-bold tracking-[2px] text-white/70">{moments[index].date.toUpperCase()}</p>}
          <p className="font-display text-xl font-black text-white md:text-3xl">{moments[index].title}</p>
          {moments[index].story && <p className="mt-1 max-w-[720px] text-white/85">{moments[index].story}</p>}
          {moments[index].link && (
            <a href={moments[index].link} target="_blank" rel="noreferrer" className="mt-2 inline-block font-bold !text-orange underline-offset-4 hover:underline">
              Details ↗
            </a>
          )}
        </div>
        {count > 1 && (
          <div className="flex gap-2">
            {moments.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index}
                className={`h-1.5 transition-all ${i === index ? "w-10 bg-orange" : "w-4 bg-white/40"}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
