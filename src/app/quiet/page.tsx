import type { Metadata } from "next";
import Link from "next/link";
import { getProfile, getProjects, getExperience, getAwards, getMoments } from "@/data/content";
import { Reveal } from "@/components/Reveal";

export const revalidate = 86400;

export const metadata: Metadata = { title: "Sadick · Quiet" };

const cards = [
  { href: "#work", title: "Projects", text: "Things I've built, and who they're for." },
  { href: "#journey", title: "Journey", text: "School, awards and milestones." },
  { href: "#about", title: "About", text: "Who I am beyond code." },
];

function Label({ children }: { children: string }) {
  return <p className="mb-2 text-[13px] font-medium uppercase tracking-[2px] text-[var(--q-muted)]">{children}</p>;
}

export default async function QuietHome() {
  const [profile, projects, experience, awards, moments] = await Promise.all([getProfile(), getProjects(), getExperience(), getAwards(), getMoments()]);
  const firstName = profile.name.split(" ")[0];

  return (
    <main>
      {/* Hero */}
      <section className="mx-auto flex max-w-[880px] flex-col gap-6 px-6 pb-16 pt-24 md:px-8 md:pt-32">
        {profile.photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={profile.photo} alt={`Photo of ${profile.name}`} className="h-20 w-20 rounded-full object-cover" />
        )}
        <h1 className="serif rise text-[clamp(36px,5vw,56px)] font-semibold leading-[1.1]">{profile.quietHeadline}</h1>
        <p className="text-[19px] leading-[1.7] text-[var(--q-soft)]">
          Hey, I&apos;m <span className="serif italic">{firstName}</span>
          {profile.age ? `, ${profile.age}` : ""}. {profile.intro}{" "}
          {profile.statusBadge && (
            <span className="whitespace-nowrap rounded-full border border-[var(--q-line)] px-2.5 py-0.5 text-sm">{profile.statusBadge}</span>
          )}
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#contact" className="rounded-full !bg-[var(--q-ink)] px-6 py-3.5 font-bold !text-[var(--q-bg)] transition-opacity hover:opacity-85">
            Let&apos;s talk
          </a>
          <Link href="/resume" className="rounded-full border border-[var(--q-line)] px-6 py-3.5 font-bold transition-colors hover:border-[var(--q-accent)]">
            Résumé
          </Link>
        </div>
      </section>

      {/* Three doors */}
      <section className="mx-auto grid max-w-[1040px] gap-5 px-6 md:px-8 [grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr))]">
        {cards.map((c) => (
          <a
            key={c.title}
            href={c.href}
            className="group flex min-h-[200px] flex-col justify-end gap-2.5 rounded-[20px] border border-[var(--q-line)] bg-[var(--q-panel)] p-7 transition-transform hover:-translate-y-1"
          >
            <span className="serif text-[26px] font-semibold group-hover:text-[var(--q-accent)]">{c.title} →</span>
            <span className="text-[var(--q-muted)]">{c.text}</span>
          </a>
        ))}
      </section>

      {/* Selected work */}
      <section id="work" className="mx-auto max-w-[1040px] scroll-mt-8 px-6 py-16 md:px-8">
        <Reveal>
          <Label>Selected work</Label>
          <div className="flex flex-col">
            {projects.map((p) => (
              <Link
                key={p.slug}
                href={`/quiet/projects/${p.slug}`}
                className="q-row flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--q-line)] py-6"
              >
                <span className="flex flex-col gap-1">
                  <span className="serif text-[28px] transition-colors">{p.title}</span>
                  <span className="max-w-[560px] text-[var(--q-muted)]">{p.summary}</span>
                </span>
                <span className="text-[var(--q-muted)]">
                  {p.category} · {p.dates}
                </span>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Moments */}
      {moments.length > 0 && (
        <section className="mx-auto max-w-[1040px] px-6 py-8 md:px-8">
          <Reveal>
            <Label>Moments</Label>
            <div className="grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr))]">
              {moments.map((m, i) => (
                <figure key={m.image + i} className="overflow-hidden rounded-[20px] border border-[var(--q-line)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.image} alt={m.title} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  <figcaption className="p-4 text-sm text-[var(--q-muted)]">{m.title}</figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        </section>
      )}

      {/* Journey */}
      <section id="journey" className="mx-auto grid max-w-[1040px] scroll-mt-8 gap-12 px-6 py-16 md:grid-cols-2 md:px-8">
        <Reveal>
          <Label>Journey</Label>
          <ol className="flex flex-col">
            {experience.map((e) => (
              <li key={e.organisation + e.role} className="border-b border-[var(--q-line)] py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="serif text-xl font-semibold">{e.organisation}</span>
                  <span className="text-sm text-[var(--q-muted)]">{e.dates}</span>
                </div>
                <div className="text-sm font-medium text-[var(--q-accent)]">{e.role}</div>
                <p className="mt-2 leading-relaxed text-[var(--q-soft)]">{e.description}</p>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal>
          <Label>Awards</Label>
          <ol className="flex flex-col">
            {awards.map((a) => (
              <li key={a.title} className="border-b border-[var(--q-line)] py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="serif text-xl font-semibold">{a.title}</span>
                  <span className="text-sm text-[var(--q-muted)]">{a.date}</span>
                </div>
                <p className="mt-2 leading-relaxed text-[var(--q-soft)]">{a.result}</p>
              </li>
            ))}
          </ol>
          {profile.skills.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {profile.skills.map((s, i) => (
                <span key={`${s}-${i}`} className="rounded-full border border-[var(--q-line)] px-3 py-1 text-sm">{s}</span>
              ))}
            </div>
          )}
        </Reveal>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-[1040px] scroll-mt-8 px-6 py-16 md:px-8">
        <Reveal>
          <div className="grid gap-10 rounded-[24px] bg-[var(--q-panel)] p-8 md:grid-cols-[3fr_2fr] md:p-12">
            <div>
              <Label>About</Label>
              <p className="serif text-[clamp(22px,2.6vw,30px)] leading-snug">{profile.about}</p>
            </div>
            <div className="flex flex-col gap-6">
              {profile.origin && (
                <div>
                  <Label>Where it began</Label>
                  <p className="leading-relaxed text-[var(--q-soft)]">{profile.origin}</p>
                </div>
              )}
              {profile.strengths.length > 0 && (
                <ul className="flex flex-col gap-3">
                  {profile.strengths.map((s, i) => (
                    <li key={`${s.label}-${i}`}>
                      <span className="font-bold">{s.label}</span>
                      <span className="text-[var(--q-muted)]"> · {s.desc}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-[880px] scroll-mt-8 px-6 py-16 text-center md:px-8">
        <Reveal>
          <h2 className="serif text-[clamp(32px,4.5vw,48px)] font-semibold leading-tight">If you&apos;re building something, let&apos;s talk.</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/quiet/contact" className="rounded-full !bg-[var(--q-ink)] px-6 py-3.5 font-bold !text-[var(--q-bg)] transition-opacity hover:opacity-85">
              Send a message
            </Link>
            <a href={`mailto:${profile.email}`} className="rounded-full border border-[var(--q-line)] px-6 py-3.5 font-bold transition-colors hover:border-[var(--q-accent)]">
              {profile.email}
            </a>
          </div>
          <div className="mt-12 flex justify-center gap-6 text-sm text-[var(--q-muted)]">
            {profile.socials.github && <a className="q-link" href={profile.socials.github} target="_blank" rel="noreferrer">GitHub</a>}
            {profile.socials.linkedin && <a className="q-link" href={profile.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          </div>
          <p className="mt-6 text-sm text-[var(--q-muted)]">
            © {new Date().getFullYear()} {profile.name} · Made in Ghana
            {profile.footerNote && <span className="block">{profile.footerNote}</span>}
          </p>
        </Reveal>
      </section>
    </main>
  );
}
