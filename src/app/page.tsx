import { Guestbook } from "@/components/Guestbook";
import { getGuestbook } from "@/data/content";
import { getProfile, getProjects, getExperience, getAwards, getHeroSlides, getMoments, getEducation, getCertificates } from "@/data/content";
import { EducationSection, CertificatesSection, levelName } from "@/components/Evidence";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { MomentsSlider } from "@/components/MomentsSlider";
import { BackToTop } from "@/components/BackToTop";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CopyEmail } from "@/components/CopyEmail";
import { OccasionBanner } from "@/components/OccasionBanner";
import Link from "next/link";
import { HeroSlider } from "@/components/HeroSlider";
import { pickFlagship, glance, caseSteps } from "@/lib/admissions";
import { NowSection, LogSection, SkillGroups, ProcessTimeline, ManifestoSection } from "@/components/Live";
import { getSettings as getSiteSettings } from "@/data/content";
import { getLog } from "@/data/content";

const nav = [
  { href: "#glance", label: "AT A GLANCE" },
  { href: "#work", label: "WORK" },
  { href: "#journey", label: "JOURNEY" },
  { href: "#about", label: "STORY" },
];

// Rebuild once a day so the age and dates stay current.
export const revalidate = 86400;

const shadows = ["shadow-hard-orange", "shadow-hard-blue"];

export default async function Home() {
  const [profile, projects, experience, awards, heroSlides, moments, education, certificates] = await Promise.all([
    getProfile(),
    getProjects(),
    getExperience(),
    getAwards(),
    getHeroSlides(),
    getMoments(),
    getEducation(),
    getCertificates(),
  ]);
  const skills = profile.skills;
  const fill = (t: string) => t.replaceAll("{age}", profile.age ? String(profile.age) : "");
  const slides = heroSlides.map((s) => ({ ...s, title: s.title.map(fill) as [string, string, string], text: fill(s.text) }));
  const log = await getLog(4);
  const guestNotes = await getGuestbook();
  const site = await getSiteSettings();
  const flagship = pickFlagship(projects);
  const facts = glance(profile, flagship);
  const steps = flagship ? caseSteps(flagship) : [];
  const showCase = steps.length > 0;
  const featured = projects.filter((p) => p.featured && !(showCase && p.slug === flagship?.slug));

  return (
    <div className="border-t-8 border-orange">
      <OccasionBanner birthday={profile.birthday} />
      <header className="border-b-2 border-ink bg-card">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 md:px-6">
          <a href="#" className="font-display text-[22px] font-black no-underline">
            {profile.name.toUpperCase()}™
          </a>
          <nav aria-label="Main" className="flex flex-wrap items-center gap-5 text-[13px] font-bold tracking-[2px] md:gap-7">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="no-underline hover:text-orange">
                {n.label}
              </a>
            ))}
            <a href={profile.resumeUrl} className="border-2 border-ink px-3 py-2.5 no-underline shadow-hard-orange">
              RÉSUMÉ
            </a>
            <a href="#contact" className="bg-ink px-4 py-3 text-bg no-underline shadow-hard-sm">
              CONTACT
            </a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main>
        <HeroSlider
          slides={slides}
          photo={profile.photo}
          video={profile.introVideo}
          name={profile.name}
          est={profile.birthYear}
          socials={site.showSocialIcons ? ([["LinkedIn", profile.socials.linkedin], ["GitHub", profile.socials.github], ["Instagram", profile.socials.instagram], ["X", profile.socials.x]] as const).filter(([, h]) => h).map(([label, href]) => ({ label, href })) : []}
        />

        <section id="glance" className="mx-auto max-w-[1280px] scroll-mt-6 px-6 py-12 md:px-8">
          <Reveal>
            <SectionHeading number="01" title="ME IN 60 SECONDS" />
            <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr))]">
              {facts.map((f, i) => (
                <div key={f.label} className={`border-2 border-ink bg-card p-6 ${shadows[i % 2]}`}>
                  <p className="text-xs font-bold tracking-[2px] text-muted">{f.label.toUpperCase()}</p>
                  <p className="mt-2 font-display text-2xl font-black">{f.value}</p>
                  {f.detail && <p className="mt-1.5 text-soft">{f.detail}</p>}
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <NowSection items={profile.now} updated={profile.nowUpdated} look="loud" />

        {showCase && flagship && (
          <section id="case" className="mx-auto max-w-[1280px] scroll-mt-6 px-6 py-12 md:px-8">
            <Reveal>
              <SectionHeading number="02" title={`${flagship.title.toUpperCase()}: HOW I BUILT IT`} subtitle="Plain words first. Technical details under each step." />
              <div className="grid items-start gap-8 [grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr))]">
                {flagship.video ? (
                  <video src={flagship.video} poster={flagship.cover} controls muted playsInline preload="metadata" className="w-full border-2 border-ink bg-ink shadow-hard-orange" />
                ) : flagship.cover ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={flagship.cover} alt={flagship.title} className="w-full border-2 border-ink object-cover shadow-hard-orange" />
                ) : (
                  <div className="flex aspect-video items-center justify-center border-2 border-ink bg-ink font-display text-[clamp(36px,5vw,64px)] font-black text-bg shadow-hard-orange">{flagship.title.toUpperCase()}</div>
                )}
                <ol className="flex flex-col gap-5 border-l-4 border-ink pl-6">
                  {steps.map((st, i) => (
                    <li key={st.key}>
                      <span className={`font-bold ${i % 2 ? "text-blue" : "text-orange"}`}>{st.label.toUpperCase()}</span>
                      {st.metric && <p className="mt-1 font-display text-2xl font-black">{st.metric}</p>}
                      {st.text && <p className="mt-1 leading-relaxed text-soft">{st.text}</p>}
                      {st.tech && <p className="mt-1 text-sm text-muted">Tech: {st.tech}</p>}
                      {st.quote && (
                        <blockquote className="mt-3 border-2 border-ink bg-card p-4 font-bold">
                          “{st.quote}”{st.quoteBy && <span className="mt-1 block text-sm font-medium text-muted">— {st.quoteBy}</span>}
                        </blockquote>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
              <Link href={`/projects/${flagship.slug}`} className="mt-6 inline-block font-bold underline-offset-4 hover:text-orange hover:underline">
                Full project page →
              </Link>
            </Reveal>
          </section>
        )}

        <section id="work" className="mx-auto max-w-[1280px] scroll-mt-6 px-6 py-12 md:px-8">
          <Reveal>
          <SectionHeading number="03" title={showCase ? "OTHER WORK" : "FEATURED WORK"} subtitle="Things I've built, and who they're for." />
          <div className="grid gap-7 [grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr))]">
            {featured.map((p, i) => (
              <article key={p.slug} className={`flex flex-col gap-4 border-2 border-ink bg-card p-7 ${shadows[i % 2]}`}>
                {p.video ? (
                  <video src={p.video} poster={p.cover} autoPlay muted loop playsInline preload="metadata" className="h-[220px] w-full border-2 border-ink object-cover" />
                ) : p.cover ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.cover} alt={p.title} loading="lazy" className="h-[220px] w-full border-2 border-ink object-cover" />
                ) : (
                  <div className="flex h-[220px] items-center justify-center border-2 border-ink bg-panel font-display text-4xl font-black text-ink">{p.title.toUpperCase()}</div>
                )}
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
          </Reveal>
        </section>

        {moments.length > 0 && (
          <section id="moments" className="mx-auto max-w-[1280px] scroll-mt-6 px-6 py-12 md:px-8">
            <Reveal>
              <SectionHeading number="04" title="MOMENTS" subtitle="Speeches, wins, people and places along the way." />
              <MomentsSlider moments={moments} />
            </Reveal>
          </section>
        )}

        <LogSection entries={log} look="loud" projectHref={(s) => `/projects/${s}`} />

        <section id="journey" className="mx-auto max-w-[1280px] scroll-mt-6 px-6 py-12 md:px-8">
          <Reveal>
          <SectionHeading number="05" title="THE JOURNEY" subtitle="Where I've worked, competed and learned." />
          <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="mb-6 font-display text-[clamp(28px,3.5vw,40px)] font-black">WHAT I&apos;VE DONE</h3>
            <ol className="flex flex-col gap-6 border-l-4 border-ink pl-6">
              {experience.map((e) => (
                <li key={e.organisation + e.role}>
                  <span className="text-sm font-bold text-orange">{e.dates}</span>
                  <div className="font-display text-xl font-black">{e.organisation}</div>
                  <div className="text-sm font-bold text-muted">{e.role}</div>
                  <p className="mt-1 text-soft">{e.description}</p>
                  {e.hours && <p className="mt-1 text-xs font-bold text-muted">{e.hours}</p>}
                  {e.proofUrl && <a href={e.proofUrl} target="_blank" rel="noreferrer" className="mt-1 inline-block text-sm font-bold text-orange">Proof ↗</a>}
                </li>
              ))}
            </ol>
          </div>
          <div>
            {awards.length > 0 && (<>
            <h3 className="mb-6 font-display text-[clamp(28px,3.5vw,40px)] font-black">AWARDS</h3>
            <ol className="mb-10 flex flex-col gap-6 border-l-4 border-blue pl-6">
              {awards.map((a) => (
                <li key={a.title}>
                  <span className="text-sm font-bold text-blue">{a.date}</span>
                  <div className="font-display text-xl font-black">{a.title}</div>
                  <p className="mt-1 text-soft">{a.result}</p>
                  {(a.organisation || a.level) && <p className="mt-1 text-xs font-bold tracking-[1px] text-muted">{[levelName(a.level).toUpperCase(), a.organisation].filter(Boolean).join(" · ")}</p>}
                  {a.proofUrl && <a href={a.proofUrl} target="_blank" rel="noreferrer" className="mt-1 inline-block text-sm font-bold text-blue">Proof ↗</a>}
                </li>
              ))}
            </ol>
            </>)}
            <h3 className="mb-4 font-display text-2xl font-black">SKILLS</h3>
            {profile.skillGroups.some((g) => g.items.length) ? (
              <SkillGroups groups={profile.skillGroups} look="loud" />
            ) : (
              <div className="flex flex-wrap gap-2">
                {skills.map((s, si) => (
                  <span key={`${s}-${si}`} className="bg-ink px-3 py-1.5 text-sm font-bold text-bg">{s}</span>
                ))}
              </div>
            )}
          </div>
          </div>
          </Reveal>
        </section>

        {profile.strengths.length > 0 && (
          <section id="bring" className="mx-auto max-w-[1280px] scroll-mt-6 px-6 py-12 md:px-8">
            <Reveal>
              <SectionHeading number="06" title="WHAT I BRING" subtitle="A mix of building, design and stubbornness." />
              <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr))]">
                {profile.strengths.map((s, i) => (
                  <div key={`${s.label}-${i}`} className={`group border-2 border-ink bg-card p-7 transition-transform hover:-translate-y-1 ${shadows[i % 2]}`}>
                    <span className="font-display text-4xl font-black text-orange">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-3 font-display text-xl font-black uppercase group-hover:text-blue">{s.label}</h3>
                    <p className="mt-2 font-semibold text-soft">{s.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </section>
        )}

        {site.showManifesto && <ManifestoSection word={site.manifestoWord} lines={site.manifestoLines} note={site.manifestoNote} look="loud" />}
        <EducationSection education={education} look="loud" />
        <CertificatesSection certificates={certificates} look="loud" />

        <section id="about" className="mx-auto max-w-[1280px] scroll-mt-6 px-6 py-12 md:px-8">
          <Reveal>
          <div className="grid gap-10 border-2 border-ink bg-surface p-8 shadow-hard-ink md:grid-cols-[3fr_2fr] md:p-12">
            <div>
            <span className="font-display text-sm font-black tracking-[3px] text-orange">07 —</span>
            <h2 className="mb-4 font-display text-[clamp(32px,4vw,44px)] font-black">MY STORY</h2>
            <p className="max-w-[760px] text-lg leading-relaxed text-soft">{profile.about}</p>
            <a href={profile.resumeUrl} className="mt-6 inline-block border-2 border-ink bg-card px-5 py-3 font-bold no-underline shadow-hard-orange">
              MY LIFE IN PDF →
            </a>
            </div>
            {profile.origin && (
              <div>
                <h3 className="mb-4 text-xs font-black uppercase tracking-[3px] text-muted">Where it began</h3>
                <p className="text-xl font-medium leading-snug">{profile.origin}</p>
              </div>
            )}
          </div>
          </Reveal>
        </section>

        <Guestbook notes={guestNotes} look="loud" site="main site" />

        <section id="contact" className="mx-auto max-w-[1280px] scroll-mt-6 px-6 pb-24 pt-6 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-6 border-2 border-ink bg-orange px-8 py-14 text-on-orange shadow-hard-ink md:px-10">
            <h2 className="font-display text-[clamp(36px,5vw,60px)] font-black leading-none">
              IF YOU&apos;RE BUILDING
              <br />
              SOMETHING, LET&apos;S TALK
            </h2>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="border-2 border-ink bg-ink px-7 py-4 font-bold text-bg no-underline">
                SEND A MESSAGE
              </Link>
              <CopyEmail email={profile.email} />
            </div>
          </div>
          <div className="mt-12 flex justify-center">
            <BackToTop />
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-ink bg-card">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-6 py-6 text-sm font-bold md:px-8">
          <span>
            © {new Date().getFullYear()} {profile.name} · Made in Ghana{profile.lastUpdated ? ` · Last updated ${profile.lastUpdated}` : ""}
            {profile.footerNote && <span className="block font-medium text-muted">{profile.footerNote}</span>}
          </span>
          <div className="flex gap-5">
            <a href={profile.socials.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
