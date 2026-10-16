"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { prefersCalm } from "@/lib/motion";

// Opening animation modelled on Joshua's: first words fade in on a dark screen,
// then three coloured panels sweep across and reveal the big word.
// Click anywhere to skip.
export function IntroLoader({ line1, line2 }: { line1: string; line2: string }) {
  const path = usePathname();
  const home = path === "/" || path === "/quiet" || path === "/akwaaba";
  // Drawn straight away on the homepage so the page never flashes before it.
  const [phase, setPhase] = useState<"off" | "words" | "sweep">(home ? "words" : "off");

  useEffect(() => {
    // Like Joshua's: plays on every visit to the homepage (not on inner pages or the editor).
    if (!home || prefersCalm()) {
      setPhase("off");
      return;
    }
    setPhase("words");
    const t1 = setTimeout(() => setPhase("sweep"), 1200);
    const t2 = setTimeout(() => setPhase("off"), 2500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [home]);

  if (phase === "off") return null;
  return (
    <button type="button" onClick={() => setPhase("off")} aria-label="Skip intro" className={`fixed inset-0 z-[100] cursor-pointer overflow-hidden ${phase === "words" ? "bg-[#141210]" : ""}`}>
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
