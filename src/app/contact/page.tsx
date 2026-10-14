import Link from "next/link";
import type { Metadata } from "next";
import { getProfile } from "@/data/content";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmail } from "@/components/CopyEmail";

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  return { title: `Contact · ${profile.name}`, description: `Send ${profile.name} a message.` };
}

export default async function ContactPage() {
  const profile = await getProfile();
  return (
    <main className="min-h-screen border-t-8 border-orange pb-20">
      <div className="mx-auto grid max-w-[1100px] gap-12 px-6 pt-10 md:grid-cols-[1fr_1.3fr] md:px-8">
        <div className="flex flex-col gap-6">
          <Link href="/" className="font-bold no-underline">← HOME</Link>
          <h1 className="font-display text-[clamp(48px,7vw,88px)] font-black leading-[0.95]">
            LET&apos;S
            <br />
            <span className="inline-block bg-orange px-3 text-on-orange">TALK.</span>
          </h1>
          <p className="text-lg leading-relaxed text-soft">
            Questions about my projects, an opportunity, or just want to say hi? Send a message and it comes straight to my inbox.
          </p>
          <div className="flex flex-col gap-3">
            <span className="text-sm font-bold tracking-[2px] text-muted">OR EMAIL ME</span>
            <a href={`mailto:${profile.email}`} className="text-xl font-bold">{profile.email}</a>
            <CopyEmail email={profile.email} />
          </div>
        </div>
        <ContactForm look="loud" site="main site" />
      </div>
    </main>
  );
}
