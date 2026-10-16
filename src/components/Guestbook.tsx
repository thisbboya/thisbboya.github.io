"use client";

import { useEffect, useRef, useState } from "react";
import type { GuestNote } from "@/data/content";

// Guestbook modelled on Joshua's: notes scroll past in an endless strip
// (pauses on hover), cards tilt on hover, "Add Yours" opens a pop-up with a
// 75-character note. Notes are emailed to Sadick through Web3Forms and appear
// once he adds them in the editor (Visitors > Guestbook).
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
// With Supabase connected, notes save and appear instantly, like Joshua's.
// Hide any note by unticking "approved" in the Supabase table portfolio_guestbook.
const SB_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SB_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const LIVE = Boolean(SB_URL && SB_KEY);
const sbHeaders = { apikey: SB_KEY ?? "", Authorization: `Bearer ${SB_KEY ?? ""}`, "Content-Type": "application/json" };
const MAX = 75;
type Look = "loud" | "quiet" | "akwaaba";

const ui: Record<Look, { section: string; h2: string; card: string; field: string; button: string; muted: string; panel: string }> = {
  loud: {
    section: "mx-auto max-w-[1280px] scroll-mt-6 px-6 py-12 md:px-8",
    h2: "font-display text-[clamp(32px,4vw,44px)] font-black",
    card: "border-2 border-ink bg-card",
    field: "w-full border-2 border-ink bg-card px-3 py-2.5 outline-none focus:shadow-hard-sm",
    button: "border-2 border-ink bg-ink px-5 py-3 font-bold text-bg",
    muted: "text-muted",
    panel: "border-2 border-ink bg-bg shadow-hard-orange",
  },
  quiet: {
    section: "mx-auto max-w-[1040px] scroll-mt-8 px-6 py-14 md:px-8",
    h2: "serif text-[clamp(28px,3.5vw,40px)] font-semibold",
    card: "rounded-[20px] border border-[var(--q-line)] bg-[var(--q-panel)]",
    field: "w-full rounded-xl border border-[var(--q-line)] bg-[var(--q-bg)] px-3 py-2.5 outline-none focus:border-[var(--q-accent)]",
    button: "rounded-full bg-[var(--q-ink)] px-5 py-3 font-bold text-[var(--q-bg)]",
    muted: "text-[var(--q-muted)]",
    panel: "rounded-[24px] border border-[var(--q-line)] bg-[var(--q-bg)] shadow-2xl",
  },
  akwaaba: {
    section: "mx-auto max-w-[1240px] scroll-mt-6 px-6 py-14 md:px-8",
    h2: "font-display text-[clamp(36px,5vw,48px)] font-black uppercase leading-none tracking-[-1px]",
    card: "rounded-[20px] border-2 border-[var(--a-ink)] bg-[var(--a-card)]",
    field: "w-full rounded-xl border-2 border-[var(--a-ink)] bg-[var(--a-bg)] px-3 py-2.5 outline-none focus:shadow-[3px_3px_0_var(--a-green)]",
    button: "rounded-full bg-[var(--a-green)] px-5 py-3 font-bold text-[var(--a-on-green)]",
    muted: "text-[var(--a-muted)]",
    panel: "a-shadow-gold rounded-[24px] border-2 border-[var(--a-ink)] bg-[var(--a-bg)]",
  },
};

export function Guestbook({ notes: approvedNotes, look, site, number }: { notes: GuestNote[] | null; look: Look; site: string; number?: string }) {
  const [open, setOpen] = useState(false);
  const [liveNotes, setLiveNotes] = useState<GuestNote[]>([]);
  const notes = approvedNotes === null ? null : [...liveNotes, ...approvedNotes];
  const siteKey = site.toLowerCase().replace(/[^a-z]+/g, "-").slice(0, 40);

  useEffect(() => {
    if (!LIVE || approvedNotes === null) return;
    fetch(`${SB_URL}/rest/v1/portfolio_guestbook?select=name,message,created_at&site=eq.${encodeURIComponent(siteKey)}&order=created_at.desc&limit=60`, { headers: sbHeaders })
      .then((r) => (r.ok ? r.json() : []))
      .then((rows: { name: string; message: string; created_at: string }[]) =>
        setLiveNotes(rows.map((r) => ({ name: r.name, from: "", note: r.message, date: r.created_at })))
      )
      .catch(() => {});
  }, [approvedNotes, siteKey]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [note, setNote] = useState("");
  const [paused, setPaused] = useState(false);
  const strip = useRef<HTMLDivElement>(null);

  // Endless sideways scroll, ~40px a second, like Joshua's strip.
  useEffect(() => {
    const el = strip.current;
    if (!el || !notes || notes.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      if (!paused) {
        el.scrollLeft += (40 * (now - last)) / 1000;
        const half = el.scrollWidth / 2;
        if (el.scrollLeft >= half) el.scrollLeft -= half;
      }
      last = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [notes, paused]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (notes === null) return null;
  const s = ui[look];
  const cards = notes.length > 0 ? [...notes, ...notes] : [];

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    if (!name || !note.trim() || data.get("botcheck")) return setStatus("error");
    setStatus("sending");
    if (LIVE) {
      try {
        const res = await fetch(`${SB_URL}/rest/v1/portfolio_guestbook`, {
          method: "POST",
          headers: { ...sbHeaders, Prefer: "return=minimal" },
          body: JSON.stringify({ site: siteKey, name: name.slice(0, 40), message: note.trim().slice(0, MAX) }),
        });
        if (!res.ok) throw new Error(String(res.status));
        setLiveNotes((prev) => [{ name, from: "", note: note.trim(), date: new Date().toISOString() }, ...prev]);
        setStatus("sent");
        setNote("");
        form.reset();
        setTimeout(() => setOpen(false), 1200);
      } catch {
        setStatus("error");
      }
      return;
    }
    if (!ACCESS_KEY) return setStatus("error");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: ACCESS_KEY, subject: `Guestbook note from ${name} (${site})`, name, message: note.trim(), botcheck: data.get("botcheck") ? true : "" }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("sent");
        setNote("");
        form.reset();
      } else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="guestbook" className={s.section}>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          {number && <span className="font-display text-sm font-black tracking-[3px] text-orange">{number} —</span>}
          <h2 className={s.h2}>Guestbook</h2>
          <p className={`mt-2 ${s.muted}`}>A small corner for your thoughts, kind words, or just a hello.</p>
        </div>
        <button type="button" onClick={() => { setOpen(true); setStatus("idle"); }} className={`${s.button} transition-transform hover:-rotate-1 hover:scale-105`}>
          ✎ Add yours
        </button>
      </div>

      <div
        ref={strip}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        className="-mx-2 flex gap-6 overflow-x-auto px-2 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {cards.length > 0
          ? cards.map((n, i) => (
              <figure
                key={`${n.name}-${i}`}
                aria-hidden={i >= notes.length}
                className={`flex w-[280px] shrink-0 flex-col justify-between gap-6 p-6 transition-transform duration-200 hover:-translate-y-2 hover:shadow-[8px_8px_0_#ea580c] ${i % 2 ? "hover:-rotate-1" : "hover:rotate-1"} ${s.card}`}
              >
                <span aria-hidden className="text-3xl leading-none opacity-30">&ldquo;</span>
                <blockquote className="text-lg font-bold leading-snug">&ldquo;{n.note}&rdquo;</blockquote>
                <figcaption className={`text-sm font-bold uppercase tracking-[1px] ${s.muted}`}>— {n.name}</figcaption>
              </figure>
            ))
          : Array.from({ length: 6 }, (_, i) => (
              <div key={i} className={`flex h-[180px] w-[280px] shrink-0 items-center justify-center border-dashed opacity-50 ${s.card}`}>
                <p className={`text-sm font-bold ${s.muted}`}>Waiting for first note...</p>
              </div>
            ))}
      </div>

      {open && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="gb-title">
          <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div className={`relative w-full max-w-[460px] p-7 ${s.panel}`}>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="absolute right-4 top-4 text-2xl leading-none">×</button>
            {status === "sent" ? (
              <div role="status" className="py-6 text-center">
                <p className="text-2xl font-black">Thank you!</p>
                <p className={`mt-2 ${s.muted}`}>{LIVE ? "Your note is on the wall." : "Your note will appear on the wall once Sadick has read it."}</p>
              </div>
            ) : (
              <>
                <h3 id="gb-title" className="text-2xl font-black">Leave a note</h3>
                <p className={`mt-1 text-sm ${s.muted}`}>A quick note, a kind word, or even a poem.</p>
                <form onSubmit={submit} className="mt-5 flex flex-col gap-4">
                  <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                  <label className="flex flex-col gap-1 text-xs font-black uppercase tracking-[2px]">
                    Your name
                    <input name="name" required maxLength={40} placeholder="Whoooooo are yoouuu" className={`text-base font-normal normal-case tracking-normal ${s.field}`} />
                  </label>
                  <label className="flex flex-col gap-1 text-xs font-black uppercase tracking-[2px]">
                    <span className="flex justify-between">
                      The note
                      <span className={note.length > MAX - 10 ? "text-[#B42318]" : "opacity-40"}>{note.length}/{MAX}</span>
                    </span>
                    <textarea required maxLength={MAX} rows={4} value={note} onChange={(e) => setNote(e.target.value)} placeholder="The floor is yours" className={`text-base font-normal normal-case tracking-normal ${s.field}`} />
                  </label>
                  <button type="submit" disabled={status === "sending"} className={`${s.button} w-full py-4 disabled:opacity-60`}>
                    {status === "sending" ? "Sending..." : "Sign guestbook"}
                  </button>
                  {status === "error" && <p className="text-sm font-bold text-[#B42318]">Please add your name and a note, then try again.</p>}
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
