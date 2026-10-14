"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

export type Slide = {
  kicker: string;
  title: string[];
  text: string;
  cta: { label: string; href: string };
  theme: "cream" | "orange" | "blue" | "ink";
  image: string;
};

const themes = {
  cream: { bg: "bg-surface", ink: "text-ink", accent: "bg-orange text-on-orange", shadow: "shadow-hard-blue", btn: "bg-ink text-bg" },
  orange: { bg: "bg-orange", ink: "text-on-orange", accent: "bg-ink text-bg", shadow: "shadow-hard-ink", btn: "bg-ink text-bg" },
  blue: { bg: "bg-blue", ink: "text-white", accent: "bg-orange text-on-orange", shadow: "shadow-hard-ink", btn: "bg-white text-ink" },
  ink: { bg: "bg-[#141210]", ink: "text-[#f4ede0]", accent: "bg-orange text-on-orange", shadow: "shadow-hard-orange", btn: "bg-[#f4ede0] text-[#141210]" },
};

const AUTO_MS = 5000;

export function HeroSlider({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduce, setReduce] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = slides.length;

  const go = useCallback((n: number) => setIndex(((n % count) + count) % count), [count]);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => go(index + 1), AUTO_MS);
    return () => clearTimeout(t);
  }, [index, paused, reduce, go]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Introduction"
      className="relative mx-auto max-w-[1280px] px-6 py-8 md:px-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      <div className="overflow-hidden border-2 border-ink">
        <div
          className="flex"
          style={{ transform: `translateX(-${index * 100}%)`, transition: reduce ? "none" : "transform 0.8s cubic-bezier(.7,0,.2,1)" }}
        >
          {slides.map((s, i) => {
            const t = themes[s.theme];
            const active = i === index;
            return (
              <div
                key={i}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                aria-hidden={!active}
                className={`flex w-full shrink-0 flex-wrap items-center gap-8 px-7 py-12 md:min-h-[560px] md:px-16 ${t.bg} ${t.ink}`}
              >
                <div className={`flex min-w-0 flex-[999_1_480px] flex-col gap-6 ${active ? "slide-in" : ""}`}>
                  <p className="text-sm font-bold tracking-[4px] opacity-80">{s.kicker}</p>
                  <h1 className="font-display text-[clamp(40px,6.5vw,96px)] font-black leading-[0.92] tracking-[-2px]">
                    {s.title.map((line, li) =>
                      li === s.title.length - 1 ? (
                        <span key={li} className={`inline-block px-3 ${t.accent}`}>{line}</span>
                      ) : (
                        <span key={li} className="block">{line}</span>
                      )
                    )}
                  </h1>
                  <p className="max-w-[520px] text-lg leading-relaxed opacity-90">{s.text}</p>
                  <Link href={s.cta.href} tabIndex={active ? 0 : -1} className={`self-start border-2 border-current px-6 py-3 font-bold no-underline ${t.btn}`}>
                    {s.cta.label}
                  </Link>
                </div>
                <div className={`flex flex-[1_1_260px] justify-center ${active ? "slide-in-late" : ""}`}>
                  <div className={`flex h-[300px] w-[260px] items-center justify-center border-2 border-current bg-white/10 text-center font-bold ${t.shadow}`}>
                    [{s.image}]
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              className={`h-3 border-2 border-ink transition-all ${i === index ? "w-10 bg-orange" : "w-3 bg-card"}`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(index - 1)} aria-label="Previous slide" className="h-11 w-11 border-2 border-ink bg-card font-bold">←</button>
          <button type="button" onClick={() => go(index + 1)} aria-label="Next slide" className="h-11 w-11 border-2 border-ink bg-ink font-bold text-bg">→</button>
        </div>
      </div>
    </section>
  );
}
