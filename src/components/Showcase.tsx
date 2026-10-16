"use client";

import { useState } from "react";

type Look = "loud" | "quiet" | "akwaaba";

const frame: Record<Look, string> = {
  loud: "border-2 border-ink bg-card shadow-hard-orange",
  quiet: "rounded-[20px] border border-[var(--q-line)] bg-[var(--q-panel)]",
  akwaaba: "a-shadow-gold rounded-[20px] border-2 border-[var(--a-ink)] bg-[var(--a-card)]",
};
const heading: Record<Look, string> = {
  loud: "font-display text-3xl font-black",
  quiet: "serif text-3xl font-semibold",
  akwaaba: "font-display text-3xl font-black uppercase",
};
const button: Record<Look, string> = {
  loud: "border-2 border-ink bg-ink px-4 py-2 text-sm font-bold text-bg",
  quiet: "rounded-full bg-[var(--q-ink)] px-4 py-2 text-sm font-bold text-[var(--q-bg)]",
  akwaaba: "rounded-full bg-[var(--a-green)] px-4 py-2 text-sm font-bold text-[var(--a-on-green)]",
};

// The project's real website in a browser frame: a screenshot first (fast),
// then the live site on request, so visitors can click around it.
export function SiteFrame({ url, shot, title, look }: { url: string; shot?: string; title: string; look: Look }) {
  const [live, setLive] = useState(false);
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <section className="mt-14">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <h2 className={heading[look]}>The {title} website</h2>
        <div className="flex flex-wrap gap-2">
          {!live && (
            <button type="button" onClick={() => setLive(true)} className={button[look]}>
              ▶ Use it live here
            </button>
          )}
          <a href={url} target="_blank" rel="noreferrer" className={`${button[look]} !bg-transparent !text-current border-2 border-current`}>
            Open website ↗
          </a>
        </div>
      </div>
      <div className={`overflow-hidden ${frame[look]}`}>
        <div className="flex items-center gap-2 border-b border-current/20 px-4 py-2.5" aria-hidden>
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 truncate rounded-md bg-black/5 px-3 py-1 text-xs opacity-80">{host}</span>
        </div>
        {live ? (
          <iframe src={url} title={`${title} website`} loading="lazy" className="block h-[620px] w-full bg-white" />
        ) : shot ? (
          <button type="button" onClick={() => setLive(true)} className="block w-full" aria-label={`Load the live ${title} website`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shot} alt={`Screenshot of the ${title} website`} loading="lazy" className="block max-h-[620px] w-full object-cover object-top" />
          </button>
        ) : (
          <iframe src={url} title={`${title} website`} loading="lazy" className="block h-[620px] w-full bg-white" />
        )}
      </div>
      {live && <p className="mt-2 text-sm opacity-70">If the website stays blank here, it doesn&apos;t allow being shown inside other sites. Use &ldquo;Open website&rdquo; instead.</p>}
    </section>
  );
}

// App screenshots inside phone frames, for apps that can't be published.
export function PhoneScreens({ screens, title, look }: { screens: { image: string; caption: string }[]; title: string; look: Look }) {
  if (screens.length === 0) return null;
  return (
    <section className="mt-14">
      <h2 className={`${heading[look]} mb-2`}>Inside the {title} app</h2>
      <p className="mb-6 opacity-75">Screenshots from the app, in the order a farmer uses it.</p>
      <div className="-mx-2 flex snap-x gap-6 overflow-x-auto px-2 pb-4">
        {screens.map((sc, i) => (
          <figure key={`${sc.image}-${i}`} className="w-[220px] shrink-0 snap-start">
            <div className="rounded-[36px] border-[10px] border-[#111] bg-[#111] shadow-xl">
              <div className="mx-auto mb-1 h-4 w-20 rounded-b-xl bg-[#111]" aria-hidden />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={sc.image} alt={sc.caption || `${title} screen ${i + 1}`} loading="lazy" className="block aspect-[9/19.5] w-full rounded-[22px] bg-white object-cover object-top" />
            </div>
            {sc.caption && <figcaption className="mt-3 text-center text-sm font-medium">{sc.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </section>
  );
}
