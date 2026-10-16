"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Hero from design Option A: photo panel on the left (fixed),
// headline card on the right whose message slides from one to the next.
export type Slide = { title: [string, string, string]; text: string; image?: string; credit?: string };

const AUTO_MS = 5000;

export function HeroSlider({ slides, photo, video, name, est, socials = [] }: { slides: Slide[]; photo?: string; video?: string; name?: string; est?: number; socials?: { label: string; href: string }[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduce, setReduce] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = slides.length;
  const hasPhotos = slides.some((s) => s.image);
  const go = useCallback((n: number) => setIndex(((n % count) + count) % count), [count]);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (paused || reduce || count < 2) return;
    const t = setTimeout(() => go(index + 1), AUTO_MS);
    return () => clearTimeout(t);
  }, [index, paused, reduce, count, go]);

  return (
    <section className="flex flex-col gap-6 px-4 py-6 md:flex-row md:px-6 lg:min-h-[calc(100vh-90px)]">
      <div className="hero-in-left flex flex-col items-center justify-center gap-5 border-2 border-ink bg-panel p-6 md:w-[300px] md:shrink-0">
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} alt={name ? `Photo of ${name}` : "My photo"} className="aspect-[4/5] w-full max-w-[240px] border-2 border-ink object-cover object-top" />
        ) : (
          <div className="flex aspect-[4/5] w-full max-w-[240px] items-center justify-center border-2 border-ink bg-card font-display text-5xl font-black text-muted">{(name ?? "").split(" ").map((w) => w[0]).join("")}</div>
        )}
        <p className="font-display text-[22px] font-black">HEY THERE!</p>
        {video && (
          <video src={video} autoPlay muted loop playsInline aria-hidden className="h-24 w-24 -scale-x-100 object-contain" />
        )}
        <a href="#guestbook" className="rounded-full border-2 border-ink bg-card px-5 py-3 font-bold no-underline shadow-hard-orange">
          say hi :)
        </a>
      </div>

      <div
        aria-roledescription="carousel"
        aria-label="Introduction"
        className="hero-in-right relative flex min-h-[520px] min-w-0 flex-1 flex-col justify-center overflow-hidden border-2 border-ink bg-surface shadow-hard-blue"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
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
        {hasPhotos && (
          <div aria-hidden className="absolute inset-0 overflow-hidden">
            {slides.map((s, i) =>
              s.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={i}
                  src={s.image}
                  alt=""
                  loading={i === 0 ? "eager" : "lazy"}
                  className={`hero-photo absolute inset-0 h-full w-full object-cover ${i === index ? "is-active" : ""}`}
                />
              ) : null
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
          </div>
        )}

        <div
          className="relative flex"
          style={{ transform: `translateX(-${index * 100}%)`, transition: reduce ? "none" : "transform 0.8s cubic-bezier(.7,0,.2,1)" }}
        >
          {slides.map((s, i) => (
            <div
              key={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={i !== index}
              className="flex w-full shrink-0 flex-col justify-center gap-7 p-8 md:p-20"
            >
              {i === 0 ? (
                <h1 className={`${titleClass} ${s.image ? "text-white" : ""}`}>{renderTitle(s.title, !!s.image)}</h1>
              ) : (
                <p className={`${titleClass} ${s.image ? "text-white" : ""}`}>{renderTitle(s.title, !!s.image)}</p>
              )}
              <p className={`max-w-[480px] text-lg leading-relaxed ${s.image ? "text-white/85" : "text-soft"}`}>{s.text}</p>
            </div>
          ))}
        </div>

        {est && (
          <span aria-hidden className={`pointer-events-none absolute bottom-20 right-8 select-none font-display text-base font-black tracking-tighter opacity-25 md:bottom-24 ${slides[index]?.image ? "text-white" : ""}`}>
            EST. {est}
          </span>
        )}
        {slides[index]?.credit && (
          <p className="absolute right-3 top-2 z-10 text-[10px] text-white/60">{slides[index].credit}</p>
        )}

        {socials.length > 0 && (
          <div className="relative flex gap-2 px-8 pb-4 md:px-20">
            {socials.map((sc) => (
              <a
                key={sc.label}
                href={sc.href}
                target="_blank"
                rel="noreferrer"
                aria-label={sc.label}
                title={sc.label}
                className="flex h-11 w-11 items-center justify-center border-2 border-ink bg-card text-xs font-black text-ink transition-transform hover:-translate-y-0.5"
              >
                {sc.label === "LinkedIn" ? "in" : sc.label === "GitHub" ? "GH" : sc.label === "Instagram" ? "IG" : "X"}
              </a>
            ))}
          </div>
        )}

        {count > 1 && (
          <div className="relative flex items-center justify-between gap-4 px-8 pb-6 md:px-20">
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
              <button type="button" onClick={() => go(index - 1)} aria-label="Previous slide" className="h-10 w-10 border-2 border-ink bg-card font-bold">←</button>
              <button type="button" onClick={() => go(index + 1)} aria-label="Next slide" className="h-10 w-10 border-2 border-ink bg-ink font-bold text-bg">→</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

const titleClass = "font-display text-[clamp(44px,7vw,104px)] font-black leading-[0.95] tracking-[-2px]";

function renderTitle([a, b, c]: [string, string, string], onPhoto: boolean) {
  return (
    <>
      {a}
      <br />
      <span className={onPhoto ? "text-sky-400" : "text-blue"}>{b}</span>
      <br />
      <span className="inline-block bg-orange px-4 py-1 text-on-orange">{c}</span>
    </>
  );
}
