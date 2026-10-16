import { Guestbook } from "@/components/Guestbook";
import { getGuestbook } from "@/data/content";
import type { Metadata } from "next";
import Link from "next/link";
import { getProfile, getProjects, getExperience, getAwards, getMoments, getEducation, getCertificates } from "@/data/content";
import { EducationSection, CertificatesSection, GallerySection, levelName } from "@/components/Evidence";
import { Reveal } from "@/components/Reveal";
import { pickFlagship, glance, caseSteps } from "@/lib/admissions";
import { NowSection, LogSection, SkillGroups, ProcessTimeline, ManifestoSection } from "@/components/Live";
import { getSettings as getSiteSettings } from "@/data/content";
import { getLog } from "@/data/content";

export const revalidate = 86400;

export const metadata: Metadata = { title: "Sadick · Quiet" };

function Label({ children }: { children: string }) {
  return <p className="mb-2 text-[13px] font-medium uppercase tracking-[2px] text-[var(--q-muted)]">{children}</p>;
}

export default async function QuietHome() {
  const [profile, projects, experience, awards, moments, education, certificates] = await Promise.all([getProfile(), getProjects(), getExperience(), getAwards(), getMoments(), getEducation(), getCertificates()]);
  const firstName = profile.name.split(" ")[0];
  const log = await getLog(4);
  const guestNotes = await getGuestbook();
  const site = await getSiteSettings();
  const flagship = pickFlagship(projects);
  const facts = glance(profile, flagship);
  const steps = flagship ? caseSteps(flagship) : [];
  const others = steps.length ? projects.filter((p) => p.slug !== flagship?.slug) : projects;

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
          {profile.age ? `, ${profile.age}` : ""}, at {profile.school}. {profile.intro}{" "}
          {profile.statusBadge && (
            <span className="whitespace-nowrap rounded-full border border-[var(--q-line)] px-2.5 py-0.5 text-sm">{profile.statusBadge}</span>
          )}
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#contact" className="rounded-full !bg-[var(--q-ink)] px-6 py-3.5 font-bold !text-[var(--q-bg)] transition-opacity hover:opacity-85">
            Let&apos;s talk
          </a>
          <Link href={profile.resumeUrl} className="rounded-full border border-[var(--q-line)] px-6 py-3.5 font-bold transition-colors hover:border-[var(--q-accent)]">
            Résumé
          </Link>
        </div>
      </section>

      {/* Me in 60 seconds */}
      <section className="mx-auto max-w-[1040px] px-6 md:px-8">
        <div className="grid overflow-hidden rounded-[20px] border border-[var(--q-line)] [grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr))]">
          {facts.map((f) => (
            <div key={f.label} className="border-b border-r border-[var(--q-line)] bg-[var(--q-panel)] p-6">
              <p className="text-[13px] font-medium uppercase tracking-[2px] text-[var(--q-muted)]">{f.label}</p>
              <p className="serif mt-2 text-[22px]">{f.value}</p>
              {f.detail && <p className="mt-1 text-[var(--q-muted)]">{f.detail}</p>}
            </div>
          ))}
        </div>
      </section>

      <NowSection items={profile.now} updated={profile.nowUpdated} look="quiet" />

      {/* Case study */}
      {flagship && steps.length > 0 && (
        <section id="case" className="mx-auto max-w-[880px] scroll-mt-8 px-6 pt-20 md:px-8">
          <Reveal>
            <Label>Case study</Label>
            <h2 className="serif mb-3 text-[44px] font-semibold">{flagship.title}</h2>
            <p className="mb-8 text-[19px] leading-[1.7] text-[var(--q-soft)]">{flagship.summary}</p>
            {flagship.video ? (
              <video src={flagship.video} poster={flagship.cover} controls muted playsInline preload="metadata" className="w-full rounded-[20px] bg-black" />
            ) : flagship.cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={flagship.cover} alt={flagship.title} className="w-full rounded-[20px] object-cover" />
            ) : null}
            <div className="mt-8 flex flex-col border-b border-[var(--q-line)]">
              {steps.map((st) => (
                <div key={st.key} className="grid gap-2 border-t border-[var(--q-line)] py-6 md:grid-cols-[180px_1fr]">
                  <span className="text-[13px] font-medium uppercase tracking-[2px] text-[var(--q-accent)]">{st.label}</span>
                  <div className="text-[17px] leading-[1.7] text-[var(--q-soft)]">
                    {st.metric && <p className="serif text-2xl text-[var(--q-ink)]">{st.metric}</p>}
                    {st.text && <p>{st.text}</p>}
                    {st.tech && <p className="mt-1 text-[15px] text-[var(--q-muted)]">Technical: {st.tech}</p>}
                    {st.quote && (
                      <p className="serif mt-2 text-xl italic text-[var(--q-ink)]">
                        “{st.quote}”{st.quoteBy && <span className="mt-1 block font-[family-name:var(--font-manrope)] text-sm not-italic text-[var(--q-muted)]">— {st.quoteBy}</span>}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>
      )}

      {/* Selected work */}
      <section id="work" className="mx-auto max-w-[1040px] scroll-mt-8 px-6 py-16 md:px-8">
        <Reveal>
          <Label>{steps.length ? "Other work" : "Selected work"}</Label>
          <div className="flex flex-col">
            {others.map((p) => (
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

      <GallerySection moments={moments} look="quiet" />

      <LogSection entries={log} look="quiet" projectHref={(s) => `/quiet/projects/${s}`} />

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
                {e.proofUrl && <a href={e.proofUrl} target="_blank" rel="noreferrer" className="q-link mt-1 inline-block text-sm text-[var(--q-accent)]">Proof ↗</a>}
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal>
          {awards.length > 0 && <Label>Awards</Label>}
          <ol className="flex flex-col">
            {awards.map((a) => (
              <li key={a.title} className="border-b border-[var(--q-line)] py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="serif text-xl font-semibold">{a.title}</span>
                  <span className="text-sm text-[var(--q-muted)]">{a.date}</span>
                </div>
                <p className="mt-2 leading-relaxed text-[var(--q-soft)]">{a.result}</p>
                {(a.organisation || a.level) && <p className="mt-1 text-sm text-[var(--q-muted)]">{[levelName(a.level), a.organisation].filter(Boolean).join(" · ")}</p>}
                {a.proofUrl && <a href={a.proofUrl} target="_blank" rel="noreferrer" className="q-link mt-1 inline-block text-sm text-[var(--q-accent)]">Proof ↗</a>}
              </li>
            ))}
          </ol>
          {profile.skillGroups.some((g) => g.items.length) ? (
            <div className="mt-8"><SkillGroups groups={profile.skillGroups} look="quiet" /></div>
          ) : profile.skills.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {profile.skills.map((s, i) => (
                <span key={`${s}-${i}`} className="rounded-full border border-[var(--q-line)] px-3 py-1 text-sm">{s}</span>
              ))}
            </div>
          )}
        </Reveal>
      </section>

      {site.showManifesto && <ManifestoSection word={site.manifestoWord} lines={site.manifestoLines} note={site.manifestoNote} look="quiet" />}
      <EducationSection education={education} look="quiet" />
      <CertificatesSection certificates={certificates} look="quiet" />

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

      <Guestbook notes={guestNotes} look="quiet" site="Quiet site" />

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
            © {new Date().getFullYear()} {profile.name} · Made in Ghana{profile.lastUpdated ? ` · Last updated ${profile.lastUpdated}` : ""}
            {profile.footerNote && <span className="block">{profile.footerNote}</span>}
          </p>
        </Reveal>
      </section>
    </main>
  );
}
