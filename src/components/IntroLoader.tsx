"use client";

import { useEffect, useState } from "react";

// Opening animation modelled on Joshua's: first words fade in on a dark screen,
// then three coloured panels sweep across and reveal the big word.
// Once per visit, click to skip, never shown to people who turn off animations.
export function IntroLoader({ line1, line2 }: { line1: string; line2: string }) {
  const [phase, setPhase] = useState<"off" | "words" | "sweep">("off");

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("introSeen") === "1";
      sessionStorage.setItem("introSeen", "1");
    } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPhase("words");
    const t1 = setTimeout(() => setPhase("sweep"), 1200);
    const t2 = setTimeout(() => setPhase("off"), 2500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === "off") return null;
  return (
    <button type="button" onClick={() => setPhase("off")} aria-label="Skip intro" className="fixed inset-0 z-[100] cursor-pointer overflow-hidden">
      {phase === "words" && (
        <span className="intro-words absolute inset-0 flex items-center justify-center bg-[#141210] font-display text-[clamp(18px,3vw,32px)] font-black tracking-[4px] text-[#f4ede0]">
          {line1}
        </span>
      )}
      {phase === "sweep" && (
        <>
          <span className="intro-sweep absolute inset-0 bg-[#ea580c]" style={{ animationDelay: "0s" }} />
          <span className="intro-sweep absolute inset-0 bg-[#2563eb]" style={{ animationDelay: "0.2s" }} />
          <span className="intro-sweep absolute inset-0 flex items-center justify-center bg-[#141210]" style={{ animationDelay: "0.4s" }}>
            <span className="intro-word font-display text-[clamp(48px,10vw,140px)] font-black tracking-[-2px] text-[#f4ede0]">{line2}</span>
          </span>
        </>
      )}
    </button>
  );
}
