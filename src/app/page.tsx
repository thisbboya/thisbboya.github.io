import { profile, projects, experience, skills, awards } from "@/data/content";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CopyEmail } from "@/components/CopyEmail";
import { OccasionBanner } from "@/components/OccasionBanner";
import Link from "next/link";
import { Intro } from "@/components/Intro";
import { RotatingWords } from "@/components/RotatingWords";
import { Ticker } from "@/components/Ticker";

const nav = [
  { href: "#work", label: "WORK" },
  { href: "#journey", label: "JOURNEY" },
  { href: "#about", label: "STORY" },
];

const shadows = ["shadow-hard-orange", "shadow-hard-blue"];

export default function Home() {
  const featured = projects.filter((p) => p.featured);

  return (
    <div className="border-t-8 border-orange">
      <Intro name={profile.name} />
      <OccasionBanner />
      <header className="border-b-2 border-ink bg-card">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-6 py-4 md:px-8">
          <a href="#" className="font-display text-[22px] font-black no-underline">
            {profile.name.toUpperCase()}™
          </a>
          <nav aria-label="Main" className="flex flex-wrap items-center gap-5 text-[13px] font-bold tracking-[2px] md:gap-7">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="no-underline hover:text-orange">
                {n.label}
              </a>
            ))}
            <a href="#contact" className="bg-ink px-4 py-3 text-bg no-underline shadow-hard-sm">
              CONTACT
            </a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto flex max-w-[1280px] flex-wrap gap-6 px-6 py-8 md:px-8">
          <div className="rise flex flex-[1_1_260px] flex-col items-center gap-5 border-2 border-ink bg-panel p-8">
            <div className="flex h-60 w-[200px] items-center justify-center border-2 border-ink bg-card font-bold text-muted">
              [Your photo]
            </div>
            <p className="font-display text-[22px] font-black">HEY THERE!</p>
            <a href="#contact" className="rounded-full border-2 border-ink bg-card px-5 py-3 font-bold no-underline shadow-hard-orange">
              say hi :)
            </a>
          </div>
          <div
            className="rise flex min-w-0 flex-[999_1_640px] flex-col justify-center gap-7 border-2 border-ink bg-surface p-8 shadow-hard-blue md:p-20"
            style={{ animationDelay: "0.1s" }}
          >
            <h1 className="font-display text-[clamp(44px,7vw,104px)] font-black leading-[0.95] tracking-[-2px]">
              {profile.headline[0].toUpperCase()}
              <br />
              <span className="text-blue">{profile.headline[1].toUpperCase()}</span>
              <br />
              <span className="inline-block bg-orange px-4 py-1 text-on-orange">{profile.headline[2].toUpperCase()}</span>
            </h1>
            <p className="font-display text-[clamp(24px,3vw,36px)] font-black">
              I BUILD <span className="text-orange"><RotatingWords words={profile.rotating.map((w) => w.toUpperCase())} /></span>
            </p>
            <p className="max-w-[480px] text-lg leading-relaxed text-soft">{profile.intro}</p>
          </div>
        </section>

        <Ticker items={profile.ticker} />

        <section id="work" className="mx-auto max-w-[1280px] scroll-mt-6 px-6 py-12 md:px-8">
          <h2 className="mb-7 font-display text-[clamp(36px,5vw,56px)] font-black">FEATURED WORK</h2>
          <div className="grid gap-7 [grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr))]">
            {featured.map((p, i) => (
              <article key={p.slug} className={`flex flex-col gap-4 border-2 border-ink bg-card p-7 ${shadows[i % 2]}`}>
                <div className="flex h-[220px] items-center justify-center border-2 border-ink bg-panel font-bold text-muted">
                  [{p.title} image]
                </div>
                <span className="text-xs font-bold tracking-[2px] text-muted">{p.category.toUpperCase()} · {p.dates}</span>
                <h3 className="font-display text-[30px] font-black">
                  <Link href={`/projects/${p.slug}`} className="no-underline hover:text-orange">
                    {p.title.toUpperCase()} →
                  </Link>
                </h3>
                <p className="leading-relaxed text-soft">{p.summary}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t, ti) => (
                    <span key={`${t}-${ti}`} className="border border-ink px-2 py-0.5 text-xs font-bold">{t}</span>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap gap-3 pt-2">
                  {p.website && (
                    <a href={p.website} target="_blank" rel="noreferrer" className="border-2 border-ink px-4 py-2 font-bold no-underline">WEBSITE →</a>
                  )}
                  {p.source && (
                    <a href={p.source} target="_blank" rel="noreferrer" className="border-2 border-ink px-4 py-2 font-bold no-underline">SOURCE →</a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="journey" className="mx-auto grid max-w-[1280px] scroll-mt-6 gap-10 px-6 py-12 md:grid-cols-2 md:px-8">
          <div>
            <h2 className="mb-6 font-display text-[clamp(32px,4vw,44px)] font-black">WHAT I&apos;VE DONE</h2>
            <ol className="flex flex-col gap-6 border-l-4 border-ink pl-6">
              {experience.map((e) => (
                <li key={e.organisation + e.role}>
                  <span className="text-sm font-bold text-orange">{e.dates}</span>
                  <div className="font-display text-xl font-black">{e.organisation}</div>
                  <div className="text-sm font-bold text-muted">{e.role}</div>
                  <p className="mt-1 text-soft">{e.description}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="mb-6 font-display text-[clamp(32px,4vw,44px)] font-black">AWARDS</h2>
            <ol className="flex flex-col gap-6 border-l-4 border-blue pl-6">
              {awards.map((a) => (
                <li key={a.title}>
                  <span className="text-sm font-bold text-blue">{a.date}</span>
                  <div className="font-display text-xl font-black">{a.title}</div>
                  <p className="mt-1 text-soft">{a.result}</p>
                </li>
              ))}
            </ol>
            <h3 className="mb-4 mt-10 font-display text-2xl font-black">SKILLS</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((s, si) => (
                <span key={`${s}-${si}`} className="bg-ink px-3 py-1.5 text-sm font-bold text-bg">{s}</span>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-[1280px] scroll-mt-6 px-6 py-12 md:px-8">
          <div className="border-2 border-ink bg-surface p-8 shadow-hard-ink md:p-12">
            <h2 className="mb-4 font-display text-[clamp(32px,4vw,44px)] font-black">MY STORY</h2>
            <p className="max-w-[760px] text-lg leading-relaxed text-soft">{profile.about}</p>
            <a href={profile.resumeUrl} className="mt-6 inline-block border-2 border-ink bg-card px-5 py-3 font-bold no-underline shadow-hard-orange">
              MY LIFE IN PDF →
            </a>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-[1280px] scroll-mt-6 px-6 pb-24 pt-6 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-6 border-2 border-ink bg-orange px-8 py-14 text-on-orange shadow-hard-ink md:px-10">
            <h2 className="font-display text-[clamp(36px,5vw,60px)] font-black leading-none">
              IF YOU&apos;RE BUILDING
              <br />
              SOMETHING, LET&apos;S TALK
            </h2>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="border-2 border-ink bg-ink px-7 py-4 font-bold text-bg no-underline">
                EMAIL ME
              </a>
              <CopyEmail email={profile.email} />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-ink bg-card">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-6 py-6 text-sm font-bold md:px-8">
          <span>© {new Date().getFullYear()} {profile.name} · Made in Ghana</span>
          <div className="flex gap-5">
            <a href={profile.socials.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={profile.socials.youtube} target="_blank" rel="noreferrer">YouTube</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
