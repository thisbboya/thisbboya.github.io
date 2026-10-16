"use client";

import { useState, type ReactNode } from "react";

// Like Franck Poingt's site: hovering a website link shows a live screenshot of it.
export function LinkPreview({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const [show, setShow] = useState(false);
  const src = `https://api.microlink.io/?url=${encodeURIComponent(href)}&screenshot=true&meta=false&embed=screenshot.url`;
  return (
    <span className="relative inline-block" onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
      <a href={href} target="_blank" rel="noreferrer" className={className} onFocus={() => setShow(true)} onBlur={() => setShow(false)}>
        {children}
      </a>
      {show && (
        <span className="pointer-events-none absolute bottom-full left-0 z-50 mb-3 hidden w-[320px] overflow-hidden rounded-lg border-2 border-black bg-white shadow-2xl md:block" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" className="block aspect-[16/10] w-full object-cover object-top" />
        </span>
      )}
    </span>
  );
}
