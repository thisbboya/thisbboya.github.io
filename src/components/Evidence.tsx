import type { Certificate } from "@/data/content";

// Education and Courses & certificates, styled for each design.
type Look = "loud" | "quiet" | "akwaaba";
type Education = {
  school: string;
  programme: string;
  classOf: string;
  photo?: string;
  photoAlt: string;
  intendedMajor: string;
  highlights: string[];
  gapYear: string;
} | null;

const styles: Record<Look, { section: string; h2: string; label: string; card: string; text: string; muted: string; chip: string; link: string; photo: string }> = {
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
  return (
    <section id="education" className={s.section}>
      <div className="grid items-center gap-10 md:grid-cols-[280px_1fr]">
        {education.photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={education.photo} alt={education.photoAlt || "School photo"} loading="lazy" className={s.photo} />
        )}
        <div className="flex flex-col gap-4">
          <p className={s.label}>Education</p>
          <h2 className={s.h2}>{education.school}</h2>
          <p className={`text-lg ${s.text}`}>
            {[education.programme, education.classOf && `Class of ${education.classOf}`].filter(Boolean).join(" · ")}
          </p>
          {education.intendedMajor && (
            <p className="text-lg">
              <span className={s.muted}>Intended major: </span>
              <strong>{education.intendedMajor}</strong>
            </p>
          )}
          {education.highlights.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {education.highlights.map((h, i) => (
                <li key={`${h}-${i}`} className={s.chip}>{h}</li>
              ))}
            </ul>
          )}
          {education.gapYear && (
            <div className="mt-2">
              <p className={s.label}>Gap year</p>
              <p className={`mt-1 ${s.text}`}>{education.gapYear}</p>
            </div>
          )}
        </div>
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
