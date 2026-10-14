"use client";

import { useState } from "react";

// Sends messages to your email through Web3Forms.
// Put your free access key in the file `.env.local` as NEXT_PUBLIC_WEB3FORMS_KEY=...
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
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
          subject: `New message from ${name} (portfolio)`,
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
      <div className="border-2 border-ink bg-card p-8 shadow-hard-blue" role="status">
        <p className="font-display text-3xl font-black">SENT! THANK YOU.</p>
        <p className="mt-2 text-soft">I read every message and I&apos;ll reply soon.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-5 border-2 border-ink px-5 py-3 font-bold">
          SEND ANOTHER
        </button>
      </div>
    );
  }

  const field = "w-full border-2 border-ink bg-card px-4 py-3 text-ink outline-none focus:shadow-hard-sm";

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5 border-2 border-ink bg-surface p-7 shadow-hard-orange md:p-9">
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <label className="flex flex-col gap-2">
        <span className="text-sm font-bold tracking-[2px]">YOUR NAME</span>
        <input name="name" type="text" autoComplete="name" className={field} aria-invalid={!!errors.name} />
        {errors.name && <span className="text-sm font-bold text-orange">{errors.name}</span>}
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-bold tracking-[2px]">YOUR EMAIL</span>
        <input name="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} />
        {errors.email && <span className="text-sm font-bold text-orange">{errors.email}</span>}
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-bold tracking-[2px]">MESSAGE</span>
        <textarea name="message" rows={6} className={field} aria-invalid={!!errors.message} />
        {errors.message && <span className="text-sm font-bold text-orange">{errors.message}</span>}
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="self-start border-2 border-ink bg-ink px-7 py-4 font-bold text-bg disabled:opacity-60"
      >
        {status === "sending" ? "SENDING…" : "SEND MESSAGE →"}
      </button>

      {status === "error" && (
        <p className="font-bold text-orange" role="alert">
          {ACCESS_KEY ? "Something went wrong. Please try again, or email me directly." : "The form isn't connected yet. Please email me directly for now."}
        </p>
      )}
    </form>
  );
}
