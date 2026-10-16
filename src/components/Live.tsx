import type { LogEntry } from "@/data/content";
import { styles, type Look } from "@/components/Evidence";

// "Right now", the build log, grouped skills and the project process timeline.
// Ideas from Joshua's "live record", Khoi's "Learning" and Kojo's skill groups,
// shaped by admissions advice: show process, keep it current, make it checkable.

const fmt = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
};

export function NowSection({ items, updated, look }: { items: string[]; updated?: string; look: Look }) {
  if (items.length === 0) return null;
  const s = styles[look];
  return (
    <section id="now" className={s.section}>
      <div className={`flex flex-col gap-4 ${s.card}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className={s.h2}>Right now</h2>
          {updated && <span className={`text-sm ${s.muted}`}>Updated {updated}</span>}
        </div>
        <ul className={`flex list-disc flex-col gap-1.5 pl-5 text-lg ${s.text}`}>
          {items.map((t, i) => (
            <li key={`${t}-${i}`}>{t}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function LogSection({ entries, look, projectHref }: { entries: LogEntry[]; look: Look; projectHref: (slug: string) => string }) {
  if (entries.length === 0) return null;
  const s = styles[look];
  return (
    <section id="log" className={s.section}>
      <h2 className={s.h2}>Build log</h2>
      <p className={`mb-6 mt-2 ${s.muted}`}>A live record of what I tried, what went wrong, and what&apos;s next.</p>
      <ol className="flex flex-col gap-5">
        {entries.map((e) => (
          <li key={e.slug} className={`grid gap-4 md:grid-cols-[150px_1fr] ${s.card}`}>
            <div className="flex flex-col gap-1">
              <time dateTime={e.date} className={`text-sm font-bold ${s.muted}`}>{fmt(e.date)}</time>
              {e.project && (
                <a href={projectHref(e.project)} className={`text-sm ${s.link}`}>
                  {e.project} →
                </a>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-bold leading-snug">{e.title}</h3>
              {e.tried && <p className={s.text}><strong>Tried:</strong> {e.tried}</p>}
              {e.happened && <p className={s.text}><strong>What happened:</strong> {e.happened}</p>}
              {e.next && <p className={s.text}><strong>Next:</strong> {e.next}</p>}
              {e.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={e.image} alt={e.title} loading="lazy" className="mt-2 max-h-[320px] w-full rounded-lg object-cover" />
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function SkillGroups({ groups, look }: { groups: { group: string; items: string[] }[]; look: Look }) {
  const filled = groups.filter((g) => g.group && g.items.length);
  if (filled.length === 0) return null;
  const s = styles[look];
  return (
    <div className="flex flex-col gap-4">
      {filled.map((g) => (
        <div key={g.group}>
          <p className={s.label}>{g.group}</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {g.items.map((it, i) => (
              <li key={`${it}-${i}`} className={s.chip}>{it}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function ProcessTimeline({ steps, look }: { steps: { date: string; title: string; note: string; image?: string }[]; look: Look }) {
  if (steps.length === 0) return null;
  const s = styles[look];
  return (
    <section className="mt-14">
      <h2 className={`${s.h2} mb-6`}>How it evolved</h2>
      <ol className="flex flex-col gap-6 border-l-2 pl-6">
        {steps.map((st, i) => (
          <li key={`${st.title}-${i}`} className="relative">
            <span aria-hidden className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 bg-current" />
            {st.date && <p className={s.label}>{st.date}</p>}
            <h3 className="text-lg font-bold">{st.title}</h3>
            {st.note && <p className={`mt-1 ${s.text}`}>{st.note}</p>}
            {st.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={st.image} alt={st.title || `Stage ${i + 1}`} loading="lazy" className="mt-3 max-h-[360px] w-full max-w-[640px] rounded-lg object-cover" />
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

// Joshua's Story block: a giant faded word behind a short, bold statement.
export function ManifestoSection({ word, lines, note, look }: { word: string; lines: string[]; note: string; look: Look }) {
  if (lines.length === 0 && !note) return null;
  const s = styles[look];
  return (
    <section className={`relative overflow-hidden ${s.section}`}>
      <span aria-hidden className="pointer-events-none absolute -top-2 left-0 select-none whitespace-nowrap font-display text-[clamp(80px,16vw,220px)] font-black leading-none opacity-[0.05]">
        {word}
      </span>
      <div className="relative grid gap-8 pt-10 md:grid-cols-[1.2fr_1fr] md:items-end">
        {lines.length > 0 && (
          <h2 className={`${s.h2} !text-[clamp(36px,5vw,64px)] !leading-[1.02]`}>
            {lines.map((l, i) => (
              <span key={`${l}-${i}`} className="block">{l}</span>
            ))}
          </h2>
        )}
        {note && <p className={`whitespace-pre-line text-lg font-bold ${s.text}`}>{note}</p>}
      </div>
    </section>
  );
}

// A project's YouTube video as a player (like the embeds on Joshua's work cards).
export function YouTubeEmbed({ url, title }: { url: string; title: string }) {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  if (!m) return null;
  return (
    <section className="mt-14">
      <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${m[1]}`}
          title={`${title} video`}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
    </section>
  );
}
