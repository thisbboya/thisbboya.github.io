// Everything on the site comes from this file.
// To update the site, change the text here. Items in [brackets] are placeholders.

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
};

export type Experience = {
  organisation: string;
  role: string;
  dates: string;
  description: string;
};

export type Award = {
  date: string;
  title: string;
  result: string;
};

export const profile = {
  name: "Sadick",
  fullName: "[Your full name]",
  age: 19,
  location: "Ghana",
  headline: ["19, Ghanaian", "& building", "in public"],
  intro: "[A short line: a live record of what you build, break and learn.]",
  // The scrolling band under the hero.
  ticker: ["BUILDING", "LEARNING", "SHIPPING", "MADE IN GHANA", "MORESUMBO", "19 Y/O"],
  about:
    "[3–4 honest, specific sentences: what you love building, why farmers, one small funny truth about yourself, and your 10-year dream.]",
  email: "sadickabbeyquaye@gmail.com",
  resumeUrl: "/resume.pdf",
  socials: {
    github: "https://github.com/[username]",
    linkedin: "https://www.linkedin.com/in/[username]",
    youtube: "https://www.youtube.com/@[channel]",
  },
};

// Your birthday (month 1–12, day). Set it to turn on the birthday theme; null = off.
export const birthday: { month: number; day: number } | null = null;

// The opening slider on the homepage. Order = order shown. theme: cream | orange | blue | ink
export const heroSlides = [
  {
    kicker: "AKWAABA · 19 · GHANA",
    title: ["19, GHANAIAN", "& BUILDING", "IN PUBLIC"],
    text: "[A short line: a live record of what you build, break and learn.]",
    cta: { label: "SEE MY WORK →", href: "#work" },
    theme: "cream" as const,
    image: "Your photo",
  },
  {
    kicker: "FLAGSHIP PROJECT",
    title: ["MORESUMBO:", "A FARM APP", "NO READING NEEDED"],
    text: "Pictures, a Ghanaian voice and short videos so any farmer can use it, even offline.",
    cta: { label: "READ THE STORY →", href: "/projects/moresumbo" },
    theme: "orange" as const,
    image: "Moresumbo screenshot",
  },
  {
    kicker: "WHAT DRIVES ME",
    title: ["I BUILD FOR", "PEOPLE WHO", "GET LEFT OUT"],
    text: "[One or two sentences about why you build, and for whom.]",
    cta: { label: "MY STORY →", href: "#about" },
    theme: "blue" as const,
    image: "Photo with farmers / community",
  },
  {
    kicker: "LET'S TALK",
    title: ["HAVE AN IDEA?", "OPPORTUNITY?", "SAY HI."],
    text: "I read every message and reply.",
    cta: { label: "SEND A MESSAGE →", href: "/contact" },
    theme: "ink" as const,
    image: "Photo of you building",
  },
];

export const projects: Project[] = [
  {
    slug: "moresumbo",
    title: "Moresumbo",
    category: "App · Agriculture",
    dates: "[Year] – now",
    summary:
      "An offline, picture-first farm app for farmers who can't read, with a Ghanaian voice and short video tutorials.",
    tags: ["Expo", "React Native", "Offline"],
    featured: true,
    story: {
      problem: "Most farming advice in Ghana is written down. Many farmers can't read it, and many have no mobile data.",
      whatIDid: "[What you built: pictures instead of words, a Ghanaian voice, short videos, works offline. How you tested it.]",
      result: "[What changed: how many farmers tried it, what they said, one real story.]",
      learned: "[One honest lesson.]",
    },
  },
  {
    slug: "project-two",
    title: "[Project two]",
    category: "[Category]",
    dates: "[Dates]",
    summary: "[One line: the problem and what you made.]",
    tags: ["[Tool]", "[Tool]"],
    featured: true,
  },
];

export const experience: Experience[] = [
  {
    organisation: "Moresumbo",
    role: "Founder & developer",
    dates: "[Year] – now",
    description: "Designing and building an offline farm app with and for farmers.",
  },
  {
    organisation: "[Club / volunteering / job]",
    role: "[Your role]",
    dates: "[Dates]",
    description: "[One honest, specific line of what you did.]",
  },
];

export const skills: string[] = ["React", "Expo", "TypeScript", "Design", "[Skill]", "[Language you speak]"];

export const awards: Award[] = [
  { date: "[Date]", title: "[Competition or award]", result: "[What you built and the result]" },
];
