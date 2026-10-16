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
  const project = (await getProjects()).find((p) => p.slug === slug);
  return project ? { title: `${project.title} · Sadick`, description: project.summary } : {};
}

const sections = [
  { key: "problem", label: "The problem" },
  { key: "whatIDid", label: "What I did" },
  { key: "result", label: "The result" },
  { key: "learned", label: "What I learned" },
] as const;

export default async function QuietProject({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const projects = await getProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const previews = (await getSettings()).linkPreviews;
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="mx-auto max-w-[880px] px-6 pt-12 md:px-8">
      <Link href="/quiet#work" className="q-link text-sm font-medium text-[var(--q-muted)]">← All projects</Link>
      <p className="mt-12 text-[13px] font-medium uppercase tracking-[2px] text-[var(--q-muted)]">
        {project.category} · {project.dates}
      </p>
      <h1 className="serif mt-2 text-[clamp(40px,6vw,64px)] font-semibold leading-[1.05]">{project.title}</h1>
      <p className="mt-5 text-xl leading-relaxed text-[var(--q-soft)]">{project.summary}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((t, i) => (
          <span key={`${t}-${i}`} className="rounded-full border border-[var(--q-line)] px-3 py-1 text-sm">{t}</span>
        ))}
      </div>

      {project.video ? (
        <video src={project.video} poster={project.cover} controls muted playsInline preload="metadata" className="mt-10 w-full rounded-[20px] bg-black" />
      ) : project.cover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={project.cover} alt={project.title} className="mt-10 max-h-[480px] w-full rounded-[20px] object-cover" />
      ) : null}

      {project.story && (
        <div className="mt-14 flex flex-col">
          {sections.map((s) => (
            <section key={s.key} className="grid gap-2 border-t border-[var(--q-line)] py-8 md:grid-cols-[200px_1fr]">
              <h2 className="text-[13px] font-medium uppercase tracking-[2px] text-[var(--q-accent)]">{s.label}</h2>
              <p className="text-lg leading-relaxed text-[var(--q-soft)]">{project.story![s.key]}</p>
            </section>
          ))}
        </div>
      )}

      {project.website && project.showSiteLive && <SiteFrame url={project.website} shot={project.siteShot} title={project.title} look="quiet" />}
      {project.youtube && <YouTubeEmbed url={project.youtube} title={project.title} />}
      <PhoneScreens screens={project.screenshots} title={project.title} look="quiet" />
      <ProcessTimeline steps={project.process} look="quiet" />

      {project.gallery.length > 0 && (
        <div className="mt-10 grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr))]">
          {project.gallery.map((g, i) => (
            <figure key={i} className="overflow-hidden rounded-[20px] border border-[var(--q-line)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.image} alt={g.caption || `${project.title} photo ${i + 1}`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              {g.caption && <figcaption className="p-4 text-sm text-[var(--q-muted)]">{g.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}

      <div className="mt-10 flex flex-wrap gap-3">
        {project.website && (
          (previews ? <LinkPreview href={project.website} className="rounded-full !bg-[var(--q-ink)] px-6 py-3.5 font-bold !text-[var(--q-bg)]">Visit website ↗</LinkPreview> : <a href={project.website} target="_blank" rel="noreferrer" className="rounded-full !bg-[var(--q-ink)] px-6 py-3.5 font-bold !text-[var(--q-bg)]">Visit website ↗</a>)
        )}
        {project.source && (
          <a href={project.source} target="_blank" rel="noreferrer" className="rounded-full border border-[var(--q-line)] px-6 py-3.5 font-bold">View source ↗</a>
        )}
      </div>

      {next.slug !== project.slug && (
        <Link href={`/quiet/projects/${next.slug}`} className="q-row mt-16 block border-t border-[var(--q-line)] pt-8">
          <span className="text-[13px] font-medium uppercase tracking-[2px] text-[var(--q-muted)]">Next project</span>
          <span className="serif mt-1 block text-4xl transition-colors">{next.title} →</span>
        </Link>
      )}
    </main>
  );
}
