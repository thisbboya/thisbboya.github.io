import Link from "next/link";
import type { Metadata } from "next";
import { getProfile } from "@/data/content";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmail } from "@/components/CopyEmail";

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  return { title: `Contact · ${profile.name}`, description: `Send ${profile.name} a message.` };
}

export default async function QuietContact() {
  const profile = await getProfile();
  return (
    <main className="mx-auto grid max-w-[1040px] gap-12 px-6 pt-12 md:grid-cols-[1fr_1.3fr] md:px-8 md:pt-20">
      <div className="flex flex-col gap-6">
        <Link href="/quiet" className="q-link text-sm font-medium text-[var(--q-muted)]">← Home</Link>
        <h1 className="serif text-[clamp(40px,5.5vw,64px)] font-semibold leading-[1.05]">
          Let&apos;s <span className="italic text-[var(--q-accent)]">talk.</span>
        </h1>
        <p className="text-lg leading-relaxed text-[var(--q-soft)]">
          Questions about my projects, an opportunity, or just want to say hi? Your message comes straight to my inbox.
        </p>
        <div className="flex flex-col gap-3">
          <span className="text-[13px] font-medium uppercase tracking-[2px] text-[var(--q-muted)]">Or email me</span>
          <a href={`mailto:${profile.email}`} className="q-link text-xl font-bold">{profile.email}</a>
          <CopyEmail
            email={profile.email}
            labels={["Copy email", "Copied"]}
            className="self-start rounded-full border border-[var(--q-line)] px-5 py-3 font-bold transition-colors hover:border-[var(--q-accent)]"
          />
        </div>
      </div>
      <ContactForm look="quiet" site="Quiet site" />
    </main>
  );
}
