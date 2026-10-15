import type { Certificate, Moment } from "@/data/content";

// Education and Courses & certificates, styled for each design.
export type Look = "loud" | "quiet" | "akwaaba";
type Education = {
  school: string;
  logo?: string;
  website?: string;
  start: string;
  end: string;
  place: string;
  details: string[];
  programme: string;
  classOf: string;
  photo?: string;
  photoAlt: string;
  highlights: string[];
  gapYear: string;
} | null;

export const styles: Record<Look, { section: string; h2: string; label: string; card: string; text: string; muted: string; chip: string; link: string; photo: string }> = {
  loud: {
    section: "mx-auto max-w-[1280px] scroll-mt-6 px-6 py-12 md:px-8",
    h2: "font-display text-[clamp(32px,4vw,44px)] font-black",
    label: "text-xs font-bold tracking-[2px] text-muted",
    card: "border-2 border-ink bg-card p-6 shadow-hard-blue",
    text: "leading-relaxed text-soft",
    muted: "text-muted",
    chip: "border border-ink px-2 py-0.5 text-xs font-bold",
    link: "font-bold text-orange underline-offset-4 hover:underline",
    photo: "aspect-[4/5] w-full max-w-[280px] border-2 border-ink object-cover object-top shadow-hard-orange",
  },
  quiet: {
    section: "mx-auto max-w-[1040px] scroll-mt-8 px-6 py-14 md:px-8",
    h2: "serif text-[clamp(28px,3.5vw,40px)] font-semibold",
    label: "text-[13px] font-medium uppercase tracking-[2px] text-[var(--q-muted)]",
    card: "rounded-[20px] border border-[var(--q-line)] bg-[var(--q-panel)] p-6",
    text: "leading-[1.7] text-[var(--q-soft)]",
    muted: "text-[var(--q-muted)]",
    chip: "rounded-full border border-[var(--q-line)] px-2.5 py-0.5 text-xs",
    link: "q-link font-medium text-[var(--q-accent)]",
    photo: "aspect-[4/5] w-full max-w-[280px] rounded-[24px] object-cover object-top",
  },
  akwaaba: {
    section: "mx-auto max-w-[1240px] scroll-mt-6 px-6 py-14 md:px-8",
    h2: "font-display text-[clamp(36px,5vw,48px)] font-black uppercase leading-none tracking-[-1px]",
    label: "text-xs font-bold uppercase tracking-[2px] text-[var(--a-muted)]",
    card: "a-shadow rounded-[20px] border-2 border-[var(--a-ink)] bg-[var(--a-card)] p-6",
    text: "leading-relaxed text-[var(--a-soft)]",
    muted: "text-[var(--a-muted)]",
    chip: "rounded-full border-2 border-[var(--a-ink)] px-2.5 py-0.5 text-xs font-bold",
    link: "font-bold text-[var(--a-green)] underline-offset-4 hover:underline",
    photo: "a-shadow-gold aspect-[4/5] w-full max-w-[280px] rounded-[20px] border-2 border-[var(--a-ink)] object-cover object-top",
  },
};

export function EducationSection({ education, look }: { education: Education; look: Look }) {
  if (!education) return null;
  const s = styles[look];
  const years = [education.start, education.end].filter(Boolean).join(" – ") || (education.classOf ? `Class of ${education.classOf}` : "");
  return (
    <section id="education" className={s.section}>
      <h2 className={`${s.h2} mb-6`}>Education</h2>
      <div className="grid items-start gap-10 md:grid-cols-[1fr_280px]">
        <div className={`flex flex-col gap-4 ${s.card}`}>
          <div className="flex items-start gap-4">
            {education.logo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={education.logo} alt="" className="h-14 w-14 shrink-0 rounded-full border bg-white object-contain p-1" />
            )}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-xl font-bold leading-snug">
                  {education.website ? (
                    <a href={education.website} target="_blank" rel="noreferrer" className="hover:underline">{education.school}</a>
                  ) : (
                    education.school
                  )}
                </h3>
                {years && <span className={`text-sm tabular-nums ${s.muted}`}>{years}</span>}
              </div>
              <p className={`mt-1 ${s.text}`}>{[education.programme, education.place].filter(Boolean).join(" · ")}</p>
            </div>
          </div>
          {education.details.length > 0 && (
            <ul className={`flex list-disc flex-col gap-1.5 pl-5 ${s.text}`}>
              {education.details.map((d, i) => (
                <li key={`${d}-${i}`}>{d}</li>
              ))}
            </ul>
          )}
          {education.highlights.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {education.highlights.map((h, i) => (
                <li key={`${h}-${i}`} className={s.chip}>{h}</li>
              ))}
            </ul>
          )}
          {education.gapYear && (
            <div className="mt-2 border-t pt-4">
              <p className={s.label}>Gap year</p>
              <p className={`mt-1 ${s.text}`}>{education.gapYear}</p>
            </div>
          )}
        </div>
        {education.photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={education.photo} alt={education.photoAlt || "School photo"} loading="lazy" className={s.photo} />
        )}
      </div>
    </section>
  );
}

export function CertificatesSection({ certificates, look }: { certificates: Certificate[]; look: Look }) {
  if (certificates.length === 0) return null;
  const s = styles[look];
  return (
    <section id="certificates" className={s.section}>
      <h2 className={`${s.h2} mb-6`}>Courses &amp; certificates</h2>
      <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr))]">
        {certificates.map((c, i) => (
          <article key={`${c.title}-${i}`} className={`flex flex-col gap-2 ${s.card}`}>
            <p className={s.label}>{[c.provider, c.date].filter(Boolean).join(" · ")}</p>
            <h3 className="text-lg font-bold leading-snug">{c.title}</h3>
            {c.hours && <p className={`text-sm ${s.muted}`}>{c.hours}</p>}
            {c.skills.length > 0 && (
              <ul className="flex flex-wrap gap-1.5">
                {c.skills.map((k, j) => (
                  <li key={`${k}-${j}`} className={s.chip}>{k}</li>
                ))}
              </ul>
            )}
            {c.proofUrl && (
              <a href={c.proofUrl} target="_blank" rel="noreferrer" className={`mt-auto pt-2 text-sm ${s.link}`}>
                View certificate ↗
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

const levelNames: Record<string, string> = {
  international: "International",
  continental: "Continental",
  national: "National",
  regional: "Regional",
  school: "School",
};
export const levelName = (l: string) => levelNames[l] ?? "";

// Kojo-style gallery: photo (or short video) cards with a one-line story and a Details link.
export function GallerySection({ moments, look }: { moments: Moment[]; look: Look }) {
  if (moments.length === 0) return null;
  const s = styles[look];
  return (
    <section id="gallery" className={s.section}>
      <h2 className={s.h2}>Gallery</h2>
      <p className={`mb-6 mt-2 ${s.muted}`}>Some memorable moments.</p>
      <div className="grid gap-6 [grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr))]">
        {moments.map((m, i) => (
          <figure key={`${m.title}-${i}`} className={`flex flex-col overflow-hidden !p-0 ${s.card}`}>
            {m.video ? (
              <video src={m.video} poster={m.image} autoPlay muted loop playsInline preload="metadata" className="aspect-[4/3] w-full object-cover" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={m.image} alt={m.title} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            )}
            <figcaption className="flex flex-1 flex-col gap-1.5 p-5">
              {m.date && <span className={s.label}>{m.date}</span>}
              <span className="text-lg font-bold leading-snug">{m.title}</span>
              {m.story && <span className={`text-sm ${s.text}`}>{m.story}</span>}
              {m.link && (
                <a href={m.link} target="_blank" rel="noreferrer" className={`mt-auto pt-2 text-sm ${s.link}`}>
                  Details ↗
                </a>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
