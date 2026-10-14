"use client";

import { useEffect, useState } from "react";

const icon = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

const links = [
  { href: "/quiet", label: "Home", path: <path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /> },
  { href: "/quiet#work", label: "Projects", path: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /> },
  { href: "/quiet#journey", label: "Journey", path: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></> },
  { href: "/quiet/contact", label: "Contact", path: <><path d="M4 6h16v12H4z" /><path d="M4 7l8 6 8-6" /></> },
];

// Floating icon bar at the bottom of the Quiet design, with the sun/moon switch.
export function QuietDock() {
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

  const btn = "flex h-12 w-12 items-center justify-center rounded-full transition-colors hover:bg-[var(--q-panel)] hover:text-[var(--q-accent)]";

  return (
    <nav
      aria-label="Main"
      className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 gap-0.5 rounded-full border border-[var(--q-line)] bg-[var(--q-bg)]/90 p-1.5 shadow-[0_8px_24px_rgba(31,41,51,0.12)] backdrop-blur"
    >
      {links.map((l) => (
        <a key={l.label} href={l.href} aria-label={l.label} title={l.label} className={btn}>
          <svg {...icon}>{l.path}</svg>
        </a>
      ))}
      <span aria-hidden className="mx-1 my-2 w-px bg-[var(--q-line)]" />
      <button type="button" onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} title={dark ? "Light mode" : "Dark mode"} className={btn}>
        <svg {...icon}>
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
