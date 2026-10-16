import { Guestbook } from "@/components/Guestbook";
import { getGuestbook } from "@/data/content";
import type { Metadata } from "next";
import Link from "next/link";
import { getProfile, getProjects, getExperience, getAwards, getMoments, getEducation, getCertificates } from "@/data/content";
import { EducationSection, CertificatesSection, GallerySection, levelName } from "@/components/Evidence";
import { Reveal } from "@/components/Reveal";
import { CopyEmail } from "@/components/CopyEmail";
import { pickFlagship, glance, caseSteps } from "@/lib/admissions";
import { NowSection, LogSection, SkillGroups, ProcessTimeline, ManifestoSection } from "@/components/Live";
import { getSettings as getSiteSettings } from "@/data/content";
import { getLog } from "@/data/content";

export const revalidate = 86400;

export const metadata: Metadata = { title: "Sadick · Akwaaba" };

const h2 = "font-display text-[clamp(36px,5vw,48px)] font-black uppercase leading-none tracking-[-1px]";
const tints = [
  { bg: "bg-[#DCEFE4]", text: "text-[var(--a-green)]" },
  { bg: "bg-[#FCEBC7]", text: "text-[#8A5A00]" },
  { bg: "bg-[var(--a-panel)]", text: "text-[var(--a-muted)]" },
];

export default async function AkwaabaHome() {
  const [profile, projects, experience, awards, moments, education, certificates] = await Promise.all([getProfile(), getProjects(), getExperience(), getAwards(), getMoments(), getEducation(), getCertificates()]);
  const log = await getLog(4);
  const guestNotes = await getGuestbook();
  const site = await getSiteSettings();
  const flagship = pickFlagship(projects);
  const facts = glance(profile, flagship);
  const steps = flagship ? caseSteps(flagship) : [];
  const showCase = steps.length > 0;
  const featured = projects.filter((p) => p.featured && !(showCase && p.slug === flagship?.slug));
  const h = profile.akwaabaHeadline;
  const eyebrow = [profile.age, profile.school, profile.location].filter(Boolean).join(" · ");
  const journey = [
    ...experience.map((e) => ({ when: e.dates, title: `${e.role} · ${e.organisation}`, text: e.description, proof: e.proofUrl })),
    ...awards.map((a) => ({ when: [a.date, levelName(a.level)].filter(Boolean).join(" · "), title: a.title, text: [a.result, a.organisation].filter(Boolean).join(" · "), proof: a.proofUrl })),
  ];

  return (
    <>
      <header className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-6 py-6 md:px-8">
        <Link href="/akwaaba" className="font-display text-[22px] font-black tracking-[-0.5px]">
          {profile.name.split(" ")[0].toUpperCase()}
          <span className="text-[var(--a-green)]">.</span>
        </Link>
        <a href={profile.resumeUrl} className="a-shadow-sm a-lift rounded-full border-2 border-[var(--a-ink)] bg-[var(--a-card)] px-5 py-3 text-sm font-bold">
          Download CV
        </a>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-12 px-6 pb-20 pt-12 md:px-8">
          <div className="rise flex min-w-0 flex-[999_1_560px] flex-col gap-7">
            <p className="text-sm font-bold uppercase tracking-[3px] text-[var(--a-muted)]">{eyebrow}</p>
            <h1 className="font-display text-[clamp(44px,7vw,96px)] font-black uppercase leading-[0.95] tracking-[-2px]">
              {h.line1}
              <br />
              {h.line2}
              <br />
              <span className="bg-[var(--a-green)] px-3 text-[var(--a-on-green)]">{h.highlight}</span>
              <br />
              {h.line4}
            </h1>
            <p className="max-w-[560px] text-xl leading-normal text-[var(--a-soft)]">{profile.intro}</p>
            <div className="flex flex-wrap gap-4">
              <a href="#work" className="rounded-full !bg-[var(--a-ink)] px-7 py-4 font-bold !text-[var(--a-bg)] transition-opacity hover:opacity-85">
                See my work
              </a>
              <a href="#contact" className="rounded-full border-2 border-[var(--a-ink)] px-7 py-4 font-bold transition-colors hover:bg-[var(--a-card)]">
                Say hi
              </a>
            </div>
          </div>
          <div className="flex flex-[1_1_320px] justify-center">
            {profile.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.photo}
                alt={`Photo of ${profile.name}`}
                className="hero-in-right a-shadow-gold aspect-[4/5] w-[320px] max-w-full rounded-[20px] border-2 border-[var(--a-ink)] object-cover object-top"
              />
            ) : (
              <div className="hero-in-right a-shadow-gold flex aspect-[4/5] w-[320px] max-w-full items-center justify-center rounded-[20px] border-2 border-[var(--a-ink)] bg-[var(--a-panel)] font-bold text-[var(--a-muted)]">
                {profile.name.split(" ").map((w) => w[0]).join("")}
              </div>
            )}
          </div>
        </section>

        {/* Me in 60 seconds */}
        <section className="mx-auto max-w-[1240px] px-6 pb-12 md:px-8">
          <div className="grid gap-6 rounded-[24px] bg-[#161412] p-7 text-[#F6F1E7] [grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr))]">
            {facts.map((f) => (
              <div key={f.label}>
                <p className="text-xs font-bold uppercase tracking-[2px] text-[#F2B33D]">{f.label}</p>
                <p className="mt-1.5 font-display text-[22px] font-extrabold">{f.value}</p>
                {f.detail && <p className="mt-1 text-[#D6CFC3]">{f.detail}</p>}
              </div>
            ))}
          </div>
        </section>

        <NowSection items={profile.now} updated={profile.nowUpdated} look="akwaaba" />

        {/* Case study */}
        {showCase && flagship && (
          <section id="case" className="mx-auto max-w-[1240px] scroll-mt-6 px-6 py-10 md:px-8">
            <Reveal>
              <h2 className={`${h2} mb-2`}>{flagship.title}, step by step</h2>
              <p className="mb-7 text-lg text-[var(--a-muted)]">In plain words, with the technical bits underneath.</p>
              <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr))]">
                {steps.map((st, i) => (
                  <div key={st.key} className="a-shadow rounded-[20px] border-2 border-[var(--a-ink)] bg-[var(--a-card)] p-6">
                    <span className={`font-display text-[32px] font-black ${i % 2 ? "text-[var(--a-gold)]" : "text-[var(--a-green)]"}`}>{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-1.5 font-display text-xl font-extrabold uppercase">{st.label}</h3>
                    {st.metric && <p className="mt-1 font-display text-lg font-extrabold text-[var(--a-green)]">{st.metric}</p>}
                    {st.text && <p className="mt-1 leading-relaxed text-[var(--a-soft)]">{st.text}</p>}
                    {st.tech && <p className="mt-2 text-sm text-[var(--a-muted)]">Tech: {st.tech}</p>}
                    {st.quote && (
                      <p className="mt-3 font-bold">
                        “{st.quote}”{st.quoteBy && <span className="block text-sm font-medium text-[var(--a-muted)]">— {st.quoteBy}</span>}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              {flagship.video ? (
                <video src={flagship.video} poster={flagship.cover} controls muted playsInline preload="metadata" className="a-shadow-gold mt-7 w-full rounded-[20px] border-2 border-[var(--a-ink)] bg-black" />
              ) : flagship.cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={flagship.cover} alt={flagship.title} className="a-shadow-gold mt-7 max-h-[520px] w-full rounded-[20px] border-2 border-[var(--a-ink)] object-cover" />
              ) : null}
              <Link href={`/akwaaba/projects/${flagship.slug}`} className="mt-6 inline-block font-bold hover:text-[var(--a-green)]">Full project page →</Link>
            </Reveal>
          </section>
        )}

        {/* Featured work */}
        <section id="work" className="mx-auto max-w-[1240px] scroll-mt-6 px-6 py-10 md:px-8">
          <Reveal>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 className={h2}>{showCase ? "More work" : "Featured work"}</h2>
              {projects.length > featured.length && (
                <a href="#all" className="font-bold underline-offset-4 hover:underline">
                  All projects →
                </a>
              )}
            </div>
            <div className="grid gap-7 [grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr))]">
              {featured.map((p, i) => {
                const tint = tints[i % tints.length];
                return (
                  <Link
                    key={p.slug}
                    href={`/akwaaba/projects/${p.slug}`}
                    className="a-shadow a-lift flex flex-col overflow-hidden rounded-[20px] border-2 border-[var(--a-ink)] bg-[var(--a-card)]"
                  >
                    {p.video ? (
                      <video src={p.video} poster={p.cover} autoPlay muted loop playsInline preload="metadata" className="h-[200px] w-full object-cover" />
                    ) : p.cover ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.cover} alt={p.title} loading="lazy" className="h-[200px] w-full object-cover" />
                    ) : (
                      <div className={`flex h-[200px] items-center justify-center font-display text-4xl font-black uppercase ${tint.bg} ${tint.text}`}>{p.title}</div>
                    )}
                    <div className="flex flex-col gap-3 border-t-2 border-[var(--a-ink)] p-6">
                      <span className={`text-xs font-bold uppercase tracking-[2px] ${i % 3 === 1 ? "text-[var(--a-gold)]" : "text-[var(--a-green)]"}`}>{p.category}</span>
                      <h3 className="font-display text-[26px] font-extrabold">{p.title}</h3>
                      <p className="leading-normal text-[var(--a-soft)]">{p.summary}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
            {projects.length > featured.length && (
              <ul id="all" className="mt-10 flex scroll-mt-6 flex-col border-t-2 border-[var(--a-ink)]">
                {projects
                  .filter((p) => !p.featured)
                  .map((p) => (
                    <li key={p.slug} className="border-b-2 border-[var(--a-line)]">
                      <Link href={`/akwaaba/projects/${p.slug}`} className="flex flex-wrap justify-between gap-2 py-4 font-bold hover:text-[var(--a-green)]">
                        <span className="font-display text-xl">{p.title} →</span>
                        <span className="text-[var(--a-muted)]">{p.category} · {p.dates}</span>
                      </Link>
                    </li>
                  ))}
              </ul>
            )}
          </Reveal>
        </section>

        <LogSection entries={log} look="akwaaba" projectHref={(s) => `/akwaaba/projects/${s}`} />

        {/* Journey */}
        <section id="journey" className="mx-auto flex max-w-[1240px] scroll-mt-6 flex-wrap gap-12 px-6 pb-10 pt-20 md:px-8">
          <h2 className={`${h2} flex-[1_1_280px]`}>My journey</h2>
          <ol className="flex flex-[999_1_560px] flex-col border-l-[3px] border-[var(--a-ink)]">
            {journey.map((j, i) => (
              <li key={`${j.title}-${i}`} className="relative pb-8 pl-7 last:pb-0">
                <span aria-hidden className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-[3px] border-[var(--a-ink)] bg-[var(--a-gold)]" />
                <span className="font-bold text-[var(--a-green)]">{j.when}</span>
                <div className="mt-1 font-display text-[22px] font-extrabold">{j.title}</div>
                <div className="mt-1 text-[var(--a-soft)]">{j.text}</div>
                {j.proof && <a href={j.proof} target="_blank" rel="noreferrer" className="mt-1 inline-block text-sm font-bold text-[var(--a-green)]">Proof ↗</a>}
              </li>
            ))}
          </ol>
        </section>

        {profile.skillGroups.some((g) => g.items.length) && (
          <section className="mx-auto max-w-[1240px] px-6 py-10 md:px-8">
            <h2 className="mb-6 font-display text-[clamp(36px,5vw,48px)] font-black uppercase leading-none tracking-[-1px]">Skills</h2>
            <SkillGroups groups={profile.skillGroups} look="akwaaba" />
          </section>
        )}

        {/* What I bring */}
        {profile.strengths.length > 0 && (
          <section className="mx-auto max-w-[1240px] px-6 py-16 md:px-8">
            <Reveal>
              <h2 className={`${h2} mb-8`}>What I bring</h2>
              <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr))]">
                {profile.strengths.map((s, i) => (
                  <div key={`${s.label}-${i}`} className="rounded-[20px] border-2 border-[var(--a-ink)] bg-[var(--a-card)] p-6">
                    <span className={`font-display text-3xl font-black ${i % 2 ? "text-[var(--a-gold)]" : "text-[var(--a-green)]"}`}>{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 font-display text-lg font-extrabold uppercase">{s.label}</h3>
                    <p className="mt-1 text-[var(--a-soft)]">{s.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </section>
        )}

        <GallerySection moments={moments} look="akwaaba" />

        {site.showManifesto && <ManifestoSection word={site.manifestoWord} lines={site.manifestoLines} note={site.manifestoNote} look="akwaaba" />}
        <EducationSection education={education} look="akwaaba" />
        <CertificatesSection certificates={certificates} look="akwaaba" />

        {/* Story */}
        <section className="mx-auto max-w-[1240px] px-6 py-16 md:px-8">
          <Reveal>
            <div className="grid gap-10 rounded-[28px] border-2 border-[var(--a-ink)] bg-[var(--a-card)] p-8 md:grid-cols-[3fr_2fr] md:p-12">
              <div>
                <h2 className={`${h2} mb-5`}>My story</h2>
                <p className="text-lg leading-relaxed text-[var(--a-soft)]">{profile.about}</p>
              </div>
              {profile.origin && (
                <div>
                  <h3 className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[var(--a-muted)]">Where it began</h3>
                  <p className="text-xl font-medium leading-snug">{profile.origin}</p>
                </div>
              )}
            </div>
          </Reveal>
        </section>

        <Guestbook notes={guestNotes} look="akwaaba" site="Akwaaba site" />

        {/* Contact */}
        <section id="contact" className="mx-auto mt-10 max-w-[1240px] scroll-mt-6 px-6 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-8 rounded-[28px] bg-[#161412] px-8 py-16 text-[#F6F1E7] md:px-12">
            <h2 className="font-display text-[clamp(36px,5vw,64px)] font-black uppercase leading-none">
              Let&apos;s build
              <br />
              something.
            </h2>
            <div className="flex flex-col gap-3">
              <a href={`mailto:${profile.email}`} className="text-[22px] font-bold !text-[#F6F1E7] underline-offset-4 hover:underline">
                {profile.email}
              </a>
              <div className="flex flex-wrap gap-3">
                <CopyEmail
                  email={profile.email}
                  labels={["Copy email", "Copied!"]}
                  className="min-h-11 rounded-full bg-[#0B6B42] px-6 py-3.5 text-[15px] font-bold text-white transition-opacity hover:opacity-90"
                />
                <Link href="/akwaaba/contact" className="min-h-11 rounded-full border-2 border-[#F6F1E7] px-6 py-3 text-[15px] font-bold !text-[#F6F1E7]">
                  Send a message
                </Link>
              </div>
            </div>
          </div>
          <footer className="flex flex-wrap justify-between gap-4 py-8 text-sm font-bold text-[var(--a-muted)]">
            <span>
              © {new Date().getFullYear()} {profile.name} · Made in Ghana{profile.lastUpdated ? ` · Last updated ${profile.lastUpdated}` : ""}
              {profile.footerNote && <span className="block font-medium">{profile.footerNote}</span>}
            </span>
            <span className="flex gap-5">
              {profile.socials.github && <a href={profile.socials.github} target="_blank" rel="noreferrer" className="hover:text-[var(--a-green)]">GitHub</a>}
              {profile.socials.linkedin && <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-[var(--a-green)]">LinkedIn</a>}
            </span>
          </footer>
        </section>
      </main>
    </>
  );
}
