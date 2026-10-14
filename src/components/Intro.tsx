"use client";

import { useEffect, useState } from "react";

// Opening reveal: three colour panels sweep up and uncover the site.
// Plays once per visit (per browser tab). Click or press any key to skip.
export function Intro({ name }: { name: string }) {
  const [phase, setPhase] = useState<"hidden" | "show" | "leave">("hidden");

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("intro-seen") === "1";
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) return;

    const markSeen = () => {
      try {
        sessionStorage.setItem("intro-seen", "1");
      } catch {}
    };
    setPhase("show");
    const leave = setTimeout(() => setPhase("leave"), 1300);
    const done = setTimeout(() => {
      setPhase("hidden");
      markSeen();
    }, 2300);
    const skip = () => {
      setPhase("hidden");
      markSeen();
    };
    window.addEventListener("keydown", skip, { once: true });
    return () => {
      clearTimeout(leave);
      clearTimeout(done);
      window.removeEventListener("keydown", skip);
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div
      className={`intro ${phase === "leave" ? "intro-leave" : ""}`}
      onClick={() => {
        setPhase("hidden");
        try {
          sessionStorage.setItem("intro-seen", "1");
        } catch {}
      }}
      role="presentation"
    >
      <div className="intro-panel intro-panel-1" />
      <div className="intro-panel intro-panel-2" />
      <div className="intro-panel intro-panel-3">
        <div className="intro-text">
          <span className="font-display text-[clamp(56px,12vw,180px)] font-black leading-none tracking-[-3px]">AKWAABA</span>
          <span className="mt-3 block text-sm font-bold tracking-[6px]">{name.toUpperCase()} · GHANA</span>
        </div>
      </div>
    </div>
  );
}
