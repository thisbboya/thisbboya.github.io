"use client";

import { useState } from "react";

// Sends messages to your email through Web3Forms.
// Put your free access key in the file `.env.local` as NEXT_PUBLIC_WEB3FORMS_KEY=...
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Status = "idle" | "sending" | "sent" | "error";
type Look = "loud" | "quiet" | "akwaaba" | "developer" | "minimal";

// Each design gets its own look for the form.
const looks: Record<Look, { form: string; field: string; label: string; error: string; button: string; done: string; doneTitle: string; again: string; text: { name: string; email: string; message: string; send: string; sending: string; sent: string; again: string } }> = {
  loud: {
    form: "flex flex-col gap-5 border-2 border-ink bg-surface p-7 shadow-hard-orange md:p-9",
    field: "w-full border-2 border-ink bg-card px-4 py-3 text-ink outline-none focus:shadow-hard-sm",
    label: "text-sm font-bold tracking-[2px]",
    error: "text-sm font-bold text-orange",
    button: "self-start border-2 border-ink bg-ink px-7 py-4 font-bold text-bg disabled:opacity-60",
    done: "border-2 border-ink bg-card p-8 shadow-hard-blue",
    doneTitle: "font-display text-3xl font-black",
    again: "mt-5 border-2 border-ink px-5 py-3 font-bold",
    text: { name: "YOUR NAME", email: "YOUR EMAIL", message: "MESSAGE", send: "SEND MESSAGE →", sending: "SENDING…", sent: "SENT! THANK YOU.", again: "SEND ANOTHER" },
  },
  quiet: {
    form: "flex flex-col gap-5 rounded-[24px] border border-[var(--q-line)] bg-[var(--q-panel)] p-7 md:p-9",
    field: "w-full rounded-xl border border-[var(--q-line)] bg-[var(--q-bg)] px-4 py-3 text-[var(--q-ink)] outline-none transition-colors focus:border-[var(--q-accent)]",
    label: "text-sm font-medium text-[var(--q-muted)]",
    error: "text-sm font-medium text-[#B42318] [[data-theme=dark]_&]:text-[#FDA29B]",
    button: "self-start rounded-full bg-[var(--q-ink)] px-7 py-3.5 font-bold text-[var(--q-bg)] transition-opacity hover:opacity-85 disabled:opacity-60",
    done: "rounded-[24px] border border-[var(--q-line)] bg-[var(--q-panel)] p-8",
    doneTitle: "serif text-3xl font-semibold",
    again: "mt-5 rounded-full border border-[var(--q-line)] px-5 py-3 font-bold",
    text: { name: "Your name", email: "Your email", message: "Message", send: "Send message", sending: "Sending…", sent: "Sent. Thank you.", again: "Send another" },
  },
  developer: {
    form: "flex flex-col gap-5 rounded-2xl border border-[var(--d-line)] bg-[var(--d-card)] p-7 md:p-9",
    field: "w-full rounded-lg border border-[var(--d-line)] bg-[var(--d-bg)] px-4 py-3 text-[var(--d-ink)] outline-none focus:border-[var(--d-green)]",
    label: "text-sm text-[var(--d-muted)]",
    error: "text-sm text-[#FCA5A5]",
    button: "self-start rounded-full border-2 border-[var(--d-green)] px-6 py-3 font-bold text-[var(--d-green)] transition-colors hover:bg-[var(--d-green)] hover:text-[var(--d-bg)] disabled:opacity-60",
    done: "rounded-2xl border border-[var(--d-green)] bg-[var(--d-card)] p-8",
    doneTitle: "text-2xl font-extrabold text-[var(--d-green)]",
    again: "mt-5 rounded-full border border-[var(--d-line)] px-5 py-3",
    text: { name: "> name", email: "> email", message: "> message", send: "SEND >", sending: "sending…", sent: "// message sent. thank you.", again: "send another" },
  },
  minimal: {
    form: "m-card flex flex-col gap-5 bg-[var(--m-bg)] p-7 md:p-9",
    field: "w-full rounded-xl border-2 border-[var(--m-ink)] bg-[var(--m-bg)] px-4 py-3 text-[var(--m-ink)] outline-none focus:shadow-[3px_3px_0_var(--m-hit)]",
    label: "text-sm font-semibold text-[var(--m-muted)]",
    error: "text-sm font-semibold text-[#B42318] [[data-theme=dark]_&]:text-[#FDA29B]",
    button: "self-start rounded-xl bg-[var(--m-ink)] px-6 py-3.5 font-bold text-[var(--m-bg)] shadow-[4px_4px_0_var(--m-hit)] disabled:opacity-60",
    done: "m-card bg-[var(--m-bg)] p-8",
    doneTitle: "serif text-3xl font-extrabold",
    again: "mt-5 rounded-xl border-2 border-[var(--m-ink)] px-5 py-3 font-bold",
    text: { name: "Your name", email: "Your email", message: "Message", send: "Send message", sending: "Sending…", sent: "Sent. Thank you!", again: "Send another" },
  },
  akwaaba: {
    form: "a-shadow flex flex-col gap-5 rounded-[24px] border-2 border-[var(--a-ink)] bg-[var(--a-card)] p-7 md:p-9",
    field: "w-full rounded-xl border-2 border-[var(--a-ink)] bg-[var(--a-bg)] px-4 py-3 text-[var(--a-ink)] outline-none focus:shadow-[3px_3px_0_var(--a-green)]",
    label: "text-sm font-bold uppercase tracking-[2px]",
    error: "text-sm font-bold text-[#C8102E] [[data-theme=dark]_&]:text-[#FCA5A5]",
    button: "self-start rounded-full bg-[var(--a-green)] px-7 py-4 font-bold text-[var(--a-on-green)] transition-opacity hover:opacity-90 disabled:opacity-60",
    done: "a-shadow-gold rounded-[24px] border-2 border-[var(--a-ink)] bg-[var(--a-card)] p-8",
    doneTitle: "font-display text-3xl font-black uppercase",
    again: "mt-5 rounded-full border-2 border-[var(--a-ink)] px-5 py-3 font-bold",
    text: { name: "Your name", email: "Your email", message: "Message", send: "Send message →", sending: "Sending…", sent: "Sent! Medaase.", again: "Send another" },
  },
};

export function ContactForm({ look = "loud", site = "portfolio" }: { look?: Look; site?: string }) {
  const L = looks[look];
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    const next: Record<string, string> = {};
    if (!name) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Please enter a valid email.";
    if (message.length < 10) next.message = "Please write a little more (at least 10 characters).";
    setErrors(next);
    if (Object.keys(next).length) return;

    if (!ACCESS_KEY) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `New message from ${name} (${site})`,
          name,
          email,
          message,
          botcheck: data.get("botcheck") ? true : "",
        }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className={L.done} role="status">
        <p className={L.doneTitle}>{L.text.sent}</p>
        <p className="mt-2 opacity-80">I read every message and I&apos;ll reply soon.</p>
        <button type="button" onClick={() => setStatus("idle")} className={L.again}>
          {L.text.again}
        </button>
      </div>
    );
  }

  const field = L.field;

  return (
    <form onSubmit={onSubmit} noValidate className={L.form}>
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <label className="flex flex-col gap-2">
        <span className={L.label}>{L.text.name}</span>
        <input name="name" type="text" autoComplete="name" className={field} aria-invalid={!!errors.name} />
        {errors.name && <span className={L.error}>{errors.name}</span>}
      </label>

      <label className="flex flex-col gap-2">
        <span className={L.label}>{L.text.email}</span>
        <input name="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} />
        {errors.email && <span className={L.error}>{errors.email}</span>}
      </label>

      <label className="flex flex-col gap-2">
        <span className={L.label}>{L.text.message}</span>
        <textarea name="message" rows={6} className={field} aria-invalid={!!errors.message} />
        {errors.message && <span className={L.error}>{errors.message}</span>}
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className={L.button}
      >
        {status === "sending" ? L.text.sending : L.text.send}
      </button>

      {status === "error" && (
        <p className={L.error} role="alert">
          {ACCESS_KEY ? "Something went wrong. Please try again, or email me directly." : "The form isn't connected yet. Please email me directly for now."}
        </p>
      )}
    </form>
  );
}
