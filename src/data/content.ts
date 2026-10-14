// Loads the site's content from the files in /content (edited through /keystatic).
import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "../../keystatic.config";

const reader = createReader(process.cwd(), keystaticConfig);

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
  video?: string;
  gallery: { image: string; caption: string }[];
};

export type Experience = { organisation: string; role: string; dates: string; description: string };
export type Award = { date: string; title: string; result: string };
export type Slide = { title: [string, string, string]; text: string; image?: string; credit?: string };
export type Moment = { title: string; image: string };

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
  return {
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
    socials: { github: p.github ?? "", linkedin: p.linkedin ?? "" },
    skills: p.skills,
    birthday,
  };
}

export async function getHeroSlides(): Promise<Slide[]> {
  const h = await reader.singletons.hero.read();
  return (h?.slides ?? []).map((s) => ({
    title: [s.line1, s.line2, s.line3],
    text: s.text,
    image: s.image ?? undefined,
    credit: s.credit || undefined,
  }));
}

export async function getMoments(): Promise<Moment[]> {
  const all = await reader.collections.moments.all();
  return all
    .sort(byOrder)
    .filter(({ entry: e }) => e.image)
    .map(({ entry: e }) => ({ title: e.title, image: e.image as string }));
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
  const list = all.sort(byOrder).map(({ slug, entry: e }) => {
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
      autoPreview: false,
      video: e.video ?? undefined,
      gallery: e.gallery.filter((g) => g.image).map((g) => ({ image: g.image as string, caption: g.caption })),
    };
  });
  // No cover uploaded but there's a website link: use a live screenshot of the site.
  return Promise.all(
    list.map(async (p) => {
      if (p.cover || !p.website) return p;
      const shot = await sitePreview(p.website);
      return shot ? { ...p, cover: shot, autoPreview: true } : p;
    })
  );
}

export async function getExperience(): Promise<Experience[]> {
  const all = await reader.collections.experience.all();
  return all.sort(byOrder).map(({ entry: e }) => ({ organisation: e.organisation, role: e.role, dates: e.dates, description: e.description }));
}

export async function getAwards(): Promise<Award[]> {
  const all = await reader.collections.awards.all();
  return all.sort(byOrder).map(({ entry: e }) => ({ date: e.date, title: e.title, result: e.result }));
}
