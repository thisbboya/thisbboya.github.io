import Link from "next/link";
import type { Metadata } from "next";
import { getProfile } from "@/data/content";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmail } from "@/components/CopyEmail";

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  return { title: `Contact · ${profile.name}`, description: `Send ${profile.name} a message.` };
}

export default async function AkwaabaContact() {
  const profile = await getProfile();
  return (
    <main className="mx-auto grid max-w-[1140px] gap-12 px-6 pt-10 md:grid-cols-[1fr_1.3fr] md:px-8 md:pt-16">
      <div className="flex flex-col gap-6">
        <Link href="/akwaaba" className="font-bold hover:text-[var(--a-green)]">← Home</Link>
        <h1 className="font-display text-[clamp(48px,7vw,88px)] font-black uppercase leading-[0.95] tracking-[-2px]">
          Let&apos;s
          <br />
          <span className="bg-[var(--a-green)] px-3 text-[var(--a-on-green)]">talk.</span>
        </h1>
        <p className="text-lg leading-relaxed text-[var(--a-soft)]">
          Questions about my projects, an opportunity, or just want to say hi? Your message comes straight to my inbox.
        </p>
        <div className="flex flex-col gap-3">
          <span className="text-sm font-bold uppercase tracking-[2px] text-[var(--a-muted)]">Or email me</span>
          <a href={`mailto:${profile.email}`} className="text-xl font-bold hover:text-[var(--a-green)]">{profile.email}</a>
          <CopyEmail
            email={profile.email}
            labels={["Copy email", "Copied!"]}
            className="a-shadow-sm a-lift self-start rounded-full border-2 border-[var(--a-ink)] bg-[var(--a-card)] px-5 py-3 font-bold"
          />
        </div>
      </div>
      <ContactForm look="akwaaba" site="Akwaaba site" />
    </main>
  );
}
