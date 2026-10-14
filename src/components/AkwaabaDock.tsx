"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "/akwaaba", label: "Home" },
  { href: "/akwaaba#work", label: "Projects" },
  { href: "/akwaaba#journey", label: "Journey" },
  { href: "/akwaaba#gallery", label: "Gallery" },
  { href: "/akwaaba#contact", label: "Contact" },
];

// Floating pill menu for the Akwaaba design, with the sun/moon switch.
export function AkwaabaDock({ hasGallery }: { hasGallery: boolean }) {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.dataset.theme === "dark"), []);

  function toggle() {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setDark(!dark);
  }

  return (
    <nav
      aria-label="Main"
      className="a-shadow-sm fixed bottom-6 left-1/2 z-50 flex max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-full border-2 border-[var(--a-ink)] bg-[var(--a-card)] p-1.5"
    >
      {links
        .filter((l) => hasGallery || l.label !== "Gallery")
        .map((l, i) => (
          <a
            key={l.label}
            href={l.href}
            className={`whitespace-nowrap rounded-full px-3.5 py-3 text-sm font-bold transition-colors sm:px-[18px] ${
              i === 0 ? "!bg-[var(--a-ink)] !text-[var(--a-bg)]" : "hover:bg-[var(--a-panel)]"
            }`}
          >
            {l.label}
          </a>
        ))}
      <button
        type="button"
        onClick={toggle}
        aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
        title={dark ? "Light mode" : "Dark mode"}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-l-2 border-[var(--a-line)] transition-colors hover:bg-[var(--a-panel)]"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {dark ? (
            <>
              <circle cx="12" cy="12" r="4.5" />
              <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
            </>
          ) : (
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
          )}
        </svg>
      </button>
    </nav>
  );
}
