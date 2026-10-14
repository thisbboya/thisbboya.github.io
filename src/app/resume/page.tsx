import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import type { Metadata } from "next";
import { getProfile } from "@/data/content";

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  return { title: `Résumé · ${profile.name}`, description: `${profile.name}'s résumé.` };
}

export default async function ResumePage() {
  const profile = await getProfile();
  const file = profile.resumeUrl.startsWith("/") ? path.join(process.cwd(), "public", profile.resumeUrl) : null;
  const hasPdf = file ? fs.existsSync(file) : true;

  return (
    <main className="min-h-screen border-t-8 border-orange pb-20">
      <div className="mx-auto max-w-[1100px] px-6 pt-10 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Link href="/" className="font-bold no-underline">← HOME</Link>
            <h1 className="mt-6 font-display text-[clamp(48px,7vw,88px)] font-black leading-[0.95]">
              MY LIFE <span className="inline-block bg-orange px-3 text-on-orange">IN PDF</span>
            </h1>
          </div>
          {hasPdf && (
            <a href={profile.resumeUrl} download className="border-2 border-ink bg-ink px-6 py-3 font-bold text-bg no-underline shadow-hard-blue">
              DOWNLOAD PDF ↓
            </a>
          )}
        </div>

        {hasPdf ? (
          <object
            data={`${profile.resumeUrl}#view=FitH`}
            type="application/pdf"
            aria-label="My résumé"
            className="mt-10 h-[80vh] w-full border-2 border-ink bg-card shadow-hard-orange"
          >
            <p className="p-8">
              Your browser can&apos;t show PDFs here. <a href={profile.resumeUrl}>Open the résumé</a> instead.
            </p>
          </object>
        ) : (
          <div className="mt-10 border-2 border-ink bg-surface p-10 shadow-hard-orange">
            <p className="font-display text-3xl font-black">COMING SOON</p>
            <p className="mt-2 text-soft">My résumé is being updated. Meanwhile, <Link href="/contact">send me a message</Link>.</p>
          </div>
        )}
      </div>
    </main>
  );
}
