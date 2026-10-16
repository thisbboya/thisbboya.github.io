import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProjects, getSettings } from "@/data/content";
import { LinkPreview } from "@/components/LinkPreview";
import { ProcessTimeline, YouTubeEmbed } from "@/components/Live";
import { SiteFrame, PhoneScreens } from "@/components/Showcase";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const projects = await getProjects();
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: `${project.title} · Sadick`, description: project.summary } : {};
}

const sections = [
  { key: "problem", label: "THE PROBLEM", color: "text-orange" },
  { key: "whatIDid", label: "WHAT I DID", color: "text-blue" },
  { key: "result", label: "THE RESULT", color: "text-orange" },
  { key: "learned", label: "WHAT I LEARNED", color: "text-blue" },
] as const;

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const projects = await getProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const previews = (await getSettings()).linkPreviews;
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="min-h-screen border-t-8 border-orange pb-20">
      <div className="mx-auto max-w-[960px] px-6 pt-10 md:px-8">
        <Link href="/#work" className="font-bold no-underline">
          ← ALL PROJECTS
        </Link>
        <p className="mt-10 text-xs font-bold tracking-[2px] text-muted">
          {project.category.toUpperCase()} · {project.dates}
        </p>
        <h1 className="mt-2 font-display text-[clamp(48px,8vw,96px)] font-black leading-[0.95]">{project.title.toUpperCase()}</h1>
        <p className="mt-5 max-w-[680px] text-xl leading-relaxed text-soft">{project.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((t, ti) => (
            <span key={`${t}-${ti}`} className="border border-ink px-2 py-0.5 text-xs font-bold">{t}</span>
          ))}
        </div>

        {project.video ? (
          <video src={project.video} poster={project.cover} controls muted playsInline preload="metadata" className="mt-10 max-h-[480px] w-full border-2 border-ink bg-ink shadow-hard-orange" />
        ) : project.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={project.cover} alt={project.title} className="mt-10 max-h-[480px] w-full border-2 border-ink object-cover shadow-hard-orange" />
        ) : (
          null
        )}

        {project.story && (
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {sections.map((s) => (
              <section key={s.key} className="border-2 border-ink bg-card p-7">
                <h2 className={`font-display text-xl font-black ${s.color}`}>{s.label}</h2>
                <p className="mt-3 leading-relaxed text-soft">{project.story![s.key]}</p>
              </section>
            ))}
          </div>
        )}

      {project.website && project.showSiteLive && <SiteFrame url={project.website} shot={project.siteShot} title={project.title} look="loud" />}
      {project.youtube && <YouTubeEmbed url={project.youtube} title={project.title} />}
      <PhoneScreens screens={project.screenshots} title={project.title} look="loud" />
      <ProcessTimeline steps={project.process} look="loud" />

        {project.gallery.length > 0 && (
          <section className="mt-14">
            <h2 className="font-display text-3xl font-black">GALLERY</h2>
            <div className="mt-6 grid gap-6 [grid-template-columns:repeat(auto-fill,minmax(min(280px,100%),1fr))]">
              {project.gallery.map((g, gi) => (
                <figure key={gi} className="border-2 border-ink bg-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.image} alt={g.caption || `${project.title} photo ${gi + 1}`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  {g.caption && <figcaption className="border-t-2 border-ink p-3 text-sm font-bold">{g.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </section>
        )}

        <div className="mt-12 flex flex-wrap gap-3">
          {project.website && (
            (previews ? <LinkPreview href={project.website} className="border-2 border-ink bg-ink px-6 py-3 font-bold text-bg no-underline">VISIT WEBSITE →</LinkPreview> : <a href={project.website} target="_blank" rel="noreferrer" className="border-2 border-ink bg-ink px-6 py-3 font-bold text-bg no-underline">VISIT WEBSITE →</a>)
          )}
          {project.source && (
            <a href={project.source} target="_blank" rel="noreferrer" className="border-2 border-ink px-6 py-3 font-bold no-underline">VIEW SOURCE →</a>
          )}
        </div>

        {next.slug !== project.slug && (
          <Link href={`/projects/${next.slug}`} className="mt-16 block border-2 border-ink bg-orange p-8 text-on-orange no-underline shadow-hard-ink">
            <span className="text-sm font-bold tracking-[2px]">NEXT PROJECT</span>
            <span className="mt-1 block font-display text-4xl font-black">{next.title.toUpperCase()} →</span>
          </Link>
        )}
      </div>
    </main>
  );
}
