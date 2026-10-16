import Link from "next/link";
import { notFound } from "next/navigation";
import { getProfile, getSettings } from "@/data/content";

type Look = "loud" | "quiet" | "akwaaba";
const ui: Record<Look, { main: string; h1: string; text: string; button: string; back: string }> = {
  loud: {
    main: "mx-auto min-h-screen max-w-[760px] border-t-8 border-orange px-6 pt-10 pb-24",
    h1: "font-display text-[clamp(44px,7vw,80px)] font-black leading-[0.95]",
    text: "text-lg leading-relaxed text-soft",
    button: "inline-block border-2 border-ink bg-orange px-8 py-4 text-lg font-bold text-on-orange shadow-hard-ink",
    back: "font-bold",
  },
  quiet: {
    main: "mx-auto max-w-[680px] px-6 pt-16 pb-24",
    h1: "serif text-[clamp(40px,5.5vw,60px)] font-semibold leading-[1.05]",
    text: "text-lg leading-[1.7] text-[var(--q-soft)]",
    button: "inline-block rounded-full bg-[var(--q-ink)] px-8 py-4 text-lg font-bold !text-[var(--q-bg)]",
    back: "q-link text-sm font-medium text-[var(--q-muted)]",
  },
  akwaaba: {
    main: "mx-auto max-w-[760px] px-6 pt-12 pb-24",
    h1: "font-display text-[clamp(44px,7vw,80px)] font-black uppercase leading-[0.95] tracking-[-2px]",
    text: "text-lg leading-relaxed text-[var(--a-soft)]",
    button: "a-shadow a-lift inline-block rounded-full border-2 border-[var(--a-ink)] !bg-[var(--a-green)] px-8 py-4 text-lg font-bold !text-[var(--a-on-green)]",
    back: "font-bold",
  },
};

// Support page: a button to the Paystack payment page Sadick creates himself.
export async function SupportPage({ look, home }: { look: Look; home: string }) {
  const [settings, profile] = await Promise.all([getSettings(), getProfile()]);
  if (!settings.supportEnabled || !settings.supportLink) notFound();
  const s = ui[look];
  return (
    <main className={s.main}>
      <Link href={home} className={s.back}>← Home</Link>
      <h1 className={`mt-10 ${s.h1}`}>Support my work</h1>
      <p className={`mt-6 ${s.text}`}>{settings.supportText}</p>
      <div className="mt-10">
        <a href={settings.supportLink} target="_blank" rel="noreferrer" className={s.button}>
          Support with Paystack ↗
        </a>
      </div>
      <p className={`mt-6 text-sm ${s.text}`}>
        Payments are handled securely by Paystack. You can pay with mobile money or card. Thank you — {profile.name.split(" ")[0]}.
      </p>
    </main>
  );
}
