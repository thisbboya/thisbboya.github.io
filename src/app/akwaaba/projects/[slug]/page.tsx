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
  { key: "problem", label: "The problem", color: "text-[var(--a-green)]" },
  { key: "whatIDid", label: "What I did", color: "text-[var(--a-gold)]" },
  { key: "result", label: "The result", color: "text-[var(--a-green)]" },
  { key: "learned", label: "What I learned", color: "text-[var(--a-gold)]" },
] as const;

export default async function AkwaabaProject({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const projects = await getProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const previews = (await getSettings()).linkPreviews;
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="mx-auto max-w-[960px] px-6 pt-10 md:px-8">
      <Link href="/akwaaba#work" className="font-bold hover:text-[var(--a-green)]">← All projects</Link>
      <p className="mt-10 text-xs font-bold uppercase tracking-[2px] text-[var(--a-green)]">
        {project.category} · {project.dates}
      </p>
      <h1 className="mt-2 font-display text-[clamp(44px,7vw,88px)] font-black uppercase leading-[0.95] tracking-[-2px]">{project.title}</h1>
      <p className="mt-5 max-w-[680px] text-xl leading-relaxed text-[var(--a-soft)]">{project.summary}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((t, i) => (
          <span key={`${t}-${i}`} className="rounded-full border-2 border-[var(--a-ink)] px-3 py-0.5 text-xs font-bold">{t}</span>
        ))}
      </div>

      {project.video ? (
        <video src={project.video} poster={project.cover} controls muted playsInline preload="metadata" className="a-shadow-gold mt-10 w-full rounded-[20px] border-2 border-[var(--a-ink)] bg-black" />
      ) : project.cover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={project.cover} alt={project.title} className="a-shadow-gold mt-10 max-h-[480px] w-full rounded-[20px] border-2 border-[var(--a-ink)] object-cover" />
      ) : null}

      {project.story && (
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {sections.map((s) => (
            <section key={s.key} className="rounded-[20px] border-2 border-[var(--a-ink)] bg-[var(--a-card)] p-7">
              <h2 className={`font-display text-xl font-black uppercase ${s.color}`}>{s.label}</h2>
              <p className="mt-3 leading-relaxed text-[var(--a-soft)]">{project.story![s.key]}</p>
            </section>
          ))}
        </div>
      )}

      {project.website && project.showSiteLive && <SiteFrame url={project.website} shot={project.siteShot} title={project.title} look="akwaaba" />}
      {project.youtube && <YouTubeEmbed url={project.youtube} title={project.title} />}
      <PhoneScreens screens={project.screenshots} title={project.title} look="akwaaba" />
      <ProcessTimeline steps={project.process} look="akwaaba" />

      {project.gallery.length > 0 && (
        <div className="mt-12 grid gap-6 [grid-template-columns:repeat(auto-fill,minmax(min(280px,100%),1fr))]">
          {project.gallery.map((g, i) => (
            <figure key={i} className="overflow-hidden rounded-[20px] border-2 border-[var(--a-ink)] bg-[var(--a-card)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.image} alt={g.caption || `${project.title} photo ${i + 1}`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              {g.caption && <figcaption className="border-t-2 border-[var(--a-ink)] p-3 text-sm font-bold">{g.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}

      <div className="mt-12 flex flex-wrap gap-3">
        {project.website && (
          (previews ? <LinkPreview href={project.website} className="rounded-full !bg-[var(--a-ink)] px-6 py-3.5 font-bold !text-[var(--a-bg)]">Visit website ↗</LinkPreview> : <a href={project.website} target="_blank" rel="noreferrer" className="rounded-full !bg-[var(--a-ink)] px-6 py-3.5 font-bold !text-[var(--a-bg)]">Visit website ↗</a>)
        )}
        {project.source && (
          <a href={project.source} target="_blank" rel="noreferrer" className="rounded-full border-2 border-[var(--a-ink)] px-6 py-3.5 font-bold">View source ↗</a>
        )}
      </div>

      {next.slug !== project.slug && (
        <Link href={`/akwaaba/projects/${next.slug}`} className="a-shadow a-lift mt-16 block rounded-[24px] border-2 border-[var(--a-ink)] !bg-[var(--a-green)] p-8 !text-[var(--a-on-green)]">
          <span className="text-sm font-bold uppercase tracking-[2px]">Next project</span>
          <span className="mt-1 block font-display text-4xl font-black uppercase">{next.title} →</span>
        </Link>
      )}
    </main>
  );
}
