"use client";

import { useEffect, useState } from "react";

// Cycles through phrases with a slide-up effect. Holds still if the visitor prefers less motion.
export function RotatingWords({ words, interval = 2200 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);

  return (
    <span className="relative inline-block overflow-hidden align-bottom" aria-live="polite">
      <span key={i} className="word-in inline-block">
        {words[i]}
      </span>
    </span>
  );
}
