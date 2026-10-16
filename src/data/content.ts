// Loads the site's content from the files in /content (edited through /keystatic).
import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "../../keystatic.config";

const reader = createReader(process.cwd(), keystaticConfig);

// ---- Site settings and the "hide unfinished [bracket] text" safety net ----

export async function getSettings() {
  const s = await reader.singletons.settings.read();
  return {
    seoTitle: s?.seoTitle || "",
    seoDescription: s?.seoDescription || "",
    hidePlaceholders: s?.hidePlaceholders ?? true,
    showEducation: s?.showEducation ?? true,
    showHonors: s?.showHonors ?? true,
    showCertificates: s?.showCertificates ?? true,
    showMoments: s?.showMoments ?? true,
    showStrengths: s?.showStrengths ?? true,
    showGuestbook: s?.showGuestbook ?? true,
    showIntro: s?.showIntro ?? true,
    respectReducedMotion: s?.respectReducedMotion ?? false,
    introLine1: s?.introLine1 || "BUILDING FOR FARMERS...",
    introLine2: s?.introLine2 || "AKWAABA",
    showManifesto: s?.showManifesto ?? true,
    manifestoWord: s?.manifestoWord || "PROCESS",
    manifestoLines: [...(s?.manifestoLines ?? [])].filter(Boolean),
    manifestoNote: s?.manifestoNote || "",
    showSocialIcons: s?.showSocialIcons ?? true,
    linkPreviews: s?.linkPreviews ?? true,
    supportEnabled: s?.supportEnabled ?? false,
    supportLink: s?.supportLink || "",
    supportText: s?.supportText || "",
  };
}

const BRACKET = /\[[^\]]*\]/;
// Removes [placeholder] text. A link with a placeholder in it becomes empty.
function scrubText(v: string) {
  if (!BRACKET.test(v)) return v;
  if (/^https?:\/\//.test(v.trim())) return "";
  const out = v
    .replace(/\s*\[[^\]]*\]\s*/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^[–—\-·,:;.\s]+|[–—\-·,:;\s]+$/g, "");
  return /[A-Za-z0-9]/.test(out) ? out : "";
}
function scrub<T>(value: T, key = ""): T {
  if (typeof value === "string") return (key === "slug" ? value : scrubText(value)) as T;
  if (Array.isArray(value)) {
    return value.map((v) => scrub(v)).filter((v) => v !== "" && v !== undefined) as T;
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, scrub(v, k)])) as T;
  }
  return value;
}
async function clean<T>(value: T): Promise<T> {
  return (await getSettings()).hidePlaceholders ? scrub(value) : value;
}

export type Project = {
  slug: string;
  title: string;
  category: string;
  dates: string;
  summary: string;
  tags: string[];
  featured: boolean;
  website?: string;
  source?: string;
  story?: { problem: string; whatIDid: string; result: string; learned: string };
  flagship: boolean;
  failedFirst?: string;
  tech?: string;
  metric?: string;
  quote?: string;
  quoteBy?: string;
  cover?: string;
  autoPreview: boolean;
  coverAlt: string;
  video?: string;
  gallery: { image: string; caption: string }[];
  process: { date: string; title: string; note: string; image?: string }[];
  screenshots: { image: string; caption: string }[];
  youtube?: string;
  showSiteLive: boolean;
  siteShot?: string;
};

export type LogEntry = { slug: string; title: string; date: string; project?: string; tried: string; happened: string; next: string; image?: string };

export type Experience = { organisation: string; role: string; dates: string; description: string; kind: string; hours: string; years: string; proofUrl?: string };
export type Award = { date: string; title: string; result: string; organisation: string; level: string; proofUrl?: string };
export type Certificate = { title: string; provider: string; date: string; hours: string; skills: string[]; proofUrl?: string };
export type Slide = { title: [string, string, string]; text: string; image?: string; credit?: string };
export type Moment = { title: string; image: string; story: string; video?: string; link?: string; date: string };

// Age in Ghana time (GMT), so it ticks over on the birthday itself.
function ageFrom(year: number | null, month: number | null, day: number | null) {
  if (!year) return undefined;
  const now = new Date();
  const m = now.getUTCMonth() + 1, d = now.getUTCDate();
  const hadBirthday = !month || m > month || (m === month && d >= (day ?? 0));
  return now.getUTCFullYear() - year - (hadBirthday ? 0 : 1);
}

export async function getProfile() {
  const p = await reader.singletons.profile.readOrThrow();
  const birthday = p.birthdayMonth && p.birthdayDay ? { month: p.birthdayMonth, day: p.birthdayDay } : null;
  const profile = await clean({
    name: p.name,
    fullName: p.fullName,
    intro: p.intro,
    school: p.school || "PRESEC Legon",
    programme: p.programme,
    studyNext: p.studyNext,
    studyWhy: p.studyWhy,
    proof: p.proof,
    proofDetail: p.proofDetail,
    lastUpdated: p.lastUpdated,
    location: p.location || "Accra, Ghana",
    akwaabaHeadline: p.akwaabaHeadline,
    quietHeadline: p.quietHeadline || "Student builder from Ghana.",
    statusBadge: p.statusBadge,
    about: p.about,
    origin: p.origin,
    strengths: p.strengths.filter((s) => s.label),
    email: p.email,
    photo: p.photo ?? undefined,
    introVideo: p.introVideo ?? undefined,
    birthYear: p.birthYear ?? undefined,
    age: ageFrom(p.birthYear, p.birthdayMonth, p.birthdayDay),
    footerNote: p.footerNote,
    resumeUrl: p.resume ?? "/resume.pdf",
    socials: { github: p.github ?? "", linkedin: p.linkedin ?? "", instagram: p.instagram ?? "", x: p.x ?? "" },
    skills: p.skills,
    skillGroups: p.skillGroups.map((g) => ({ group: g.group, items: [...g.items] })),
    now: [...p.now],
    nowUpdated: p.nowUpdated,
    birthday,
  });
  const settings = await getSettings();
  return { ...profile, strengths: settings.showStrengths ? profile.strengths.filter((x) => x.label) : [] };
}

export async function getHeroSlides(): Promise<Slide[]> {
  const h = await reader.singletons.hero.read();
  return clean((h?.slides ?? []).map((s) => ({
    title: [s.line1, s.line2, s.line3],
    text: s.text,
    image: s.image ?? undefined,
    credit: s.credit || undefined,
  })));
}

export async function getMoments(): Promise<Moment[]> {
  if (!(await getSettings()).showMoments) return [];
  const all = await reader.collections.moments.all();
  return all
    .sort(byOrder)
    .filter(({ entry: e }) => e.image && e.published)
    .map(({ entry: e }) => ({ title: e.title, image: e.image as string, story: e.story, video: e.video ?? undefined, link: e.link || undefined, date: e.date }));
}

const byOrder = <T extends { entry: { order: number | null } }>(a: T, b: T) => (a.entry.order ?? 99) - (b.entry.order ?? 99);

// A live screenshot of a project's website, so no screenshot has to be taken by hand.
// Uses the free Microlink service; refreshed at most once a day.
async function sitePreview(url?: string) {
  if (!url || !/^https?:\/\//.test(url)) return undefined;
  try {
    const api = `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false`;
    const res = await fetch(api, { next: { revalidate: 86400 } });
    if (!res.ok) return undefined;
    const json = await res.json();
    return (json?.data?.screenshot?.url as string | undefined) ?? undefined;
  } catch {
    return undefined;
  }
}

export async function getProjects(): Promise<Project[]> {
  const all = await reader.collections.projects.all();
  const list = all.sort(byOrder).filter(({ entry: e }) => e.published).map(({ slug, entry: e }) => {
    const hasStory = e.problem || e.whatIDid || e.result || e.learned;
    return {
      slug,
      title: e.title,
      category: e.category,
      dates: e.dates,
      summary: e.summary,
      tags: [...e.tags],
      featured: e.featured,
      flagship: e.flagship,
      failedFirst: e.failedFirst || undefined,
      tech: e.tech || undefined,
      metric: e.metric || undefined,
      quote: e.quote || undefined,
      quoteBy: e.quoteBy || undefined,
      website: e.website ?? undefined,
      source: e.source ?? undefined,
      story: hasStory ? { problem: e.problem, whatIDid: e.whatIDid, result: e.result, learned: e.learned } : undefined,
      cover: e.cover ?? undefined,
      coverAlt: e.coverAlt || e.title,
      autoPreview: false,
      video: e.video ?? undefined,
      gallery: e.gallery.filter((g) => g.image).map((g) => ({ image: g.image as string, caption: g.caption })),
      screenshots: e.screenshots.filter((x) => x.image).map((x) => ({ image: x.image as string, caption: x.caption })),
      showSiteLive: e.showSiteLive,
      youtube: e.youtube || undefined,
      siteShot: undefined as string | undefined,
      process: e.process.map((x) => ({ date: x.date, title: x.title, note: x.note, image: x.image ?? undefined })).filter((x) => x.title || x.note || x.image),
    };
  });
  // No cover uploaded but there's a website link: use a live screenshot of the site.
  const cleaned = (await clean(list)).filter((p) => p.title);
  return Promise.all(
    cleaned.map(async (p) => {
      if (!p.website) return p;
      const shot = await sitePreview(p.website);
      if (!shot) return p;
      return p.cover ? { ...p, siteShot: shot } : { ...p, cover: shot, autoPreview: true, siteShot: shot };
    })
  );
}

export async function getExperience(): Promise<Experience[]> {
  const all = await reader.collections.experience.all();
  const list = all
    .sort(byOrder)
    .filter(({ entry: e }) => e.published)
    .map(({ entry: e }) => ({
      organisation: e.organisation,
      role: e.role,
      dates: e.dates,
      description: e.description,
      kind: e.kind,
      hours: e.hours,
      years: e.years,
      proofUrl: e.proofUrl || undefined,
    }));
  return (await clean(list)).filter((x) => x.organisation);
}

export async function getAwards(): Promise<Award[]> {
  const all = await reader.collections.awards.all();
  const settings = await getSettings();
  if (!settings.showHonors) return [];
  // Only honours marked as verified (with proof) are ever shown.
  const list = all
    .sort(byOrder)
    .filter(({ entry: e }) => e.published && e.verified)
    .map(({ entry: e }) => ({ date: e.date, title: e.title, result: e.result, organisation: e.organisation, level: e.level, proofUrl: e.proofUrl || undefined }));
  return (await clean(list)).filter((x) => x.title);
}

export async function getCertificates(): Promise<Certificate[]> {
  if (!(await getSettings()).showCertificates) return [];
  const all = await reader.collections.certificates.all();
  const list = all
    .sort(byOrder)
    .filter(({ entry: e }) => e.published)
    .map(({ entry: e }) => ({ title: e.title, provider: e.provider, date: e.date, hours: e.hours, skills: [...e.skills], proofUrl: e.proofUrl || undefined }));
  return (await clean(list)).filter((x) => x.title);
}

export async function getEducation() {
  if (!(await getSettings()).showEducation) return null;
  const e = await reader.singletons.education.read();
  if (!e) return null;
  const ed = await clean({
    school: e.school,
    logo: e.logo ?? undefined,
    website: e.website || undefined,
    start: e.start,
    end: e.end,
    place: e.place,
    details: [...e.details],
    programme: e.programme,
    classOf: e.classOf,
    photo: e.photo ?? undefined,
    photoAlt: e.photoAlt,
    highlights: [...e.highlights],
    gapYear: e.gapYear,
  });
  return ed.school ? ed : null;
}

// Build log: the dated "live record" of what was tried, what went wrong and what's next.
export async function getLog(limit?: number): Promise<LogEntry[]> {
  const all = await reader.collections.log.all();
  const list = all
    .filter(({ entry: e }) => e.published && e.date)
    .sort((a, b) => String(b.entry.date).localeCompare(String(a.entry.date)))
    .map(({ slug, entry: e }) => ({
      slug,
      title: e.title,
      date: String(e.date),
      project: e.project ?? undefined,
      tried: e.tried,
      happened: e.happened,
      next: e.next,
      image: e.image ?? undefined,
    }));
  const cleaned = (await clean(list)).filter((x) => x.title);
  return limit ? cleaned.slice(0, limit) : cleaned;
}

export type GuestNote = { name: string; from: string; note: string; date: string };
export async function getGuestbook(): Promise<GuestNote[] | null> {
  if (!(await getSettings()).showGuestbook) return null;
  const all = await reader.collections.guestbook.all();
  const list = all
    .filter(({ entry: e }) => e.published && e.note)
    .sort((a, b) => String(b.entry.date ?? "").localeCompare(String(a.entry.date ?? "")))
    .map(({ entry: e }) => ({ name: e.name, from: e.from, note: e.note, date: e.date ? String(e.date) : "" }));
  return (await clean(list)).filter((x) => x.name && x.note);
}
