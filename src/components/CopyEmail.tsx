"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="border-2 border-ink bg-card px-7 py-4 font-bold text-ink"
      aria-live="polite"
    >
      {copied ? "COPIED!" : "COPY EMAIL"}
    </button>
  );
}
