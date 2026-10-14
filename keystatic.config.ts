import { config, fields, collection, singleton } from "@keystatic/core";

// On your computer edits save straight into the files.
// On the live site (once the GitHub repo is connected) edits save as commits to GitHub.
const repo = process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO;

export default config({
  storage: repo ? { kind: "github", repo: repo as `${string}/${string}` } : { kind: "local" },
  ui: {
    brand: { name: "Sadick's site" },
    navigation: {
      "About me": ["profile", "hero"],
      "My work": ["projects", "moments", "experience", "awards"],
    },
  },
  singletons: {
    profile: singleton({
      label: "Profile",
      path: "content/profile",
      format: { data: "yaml" },
      schema: {
        name: fields.text({ label: "Name shown on the site", validation: { isRequired: true } }),
        fullName: fields.text({ label: "Full name" }),
        photo: fields.image({ label: "My photo", directory: "public/images/profile", publicPath: "/images/profile/" }),
        introVideo: fields.file({ label: "Short looping video beside HEY THERE (optional, .mp4 or .webm, under 3 MB)", directory: "public/videos", publicPath: "/videos/" }),
        school: fields.text({ label: "School (e.g. PRESEC Legon)", defaultValue: "PRESEC Legon" }),
        programme: fields.text({ label: "Programme and class (e.g. General Science · Class of 2026)" }),
        studyNext: fields.text({ label: "What you want to study next (e.g. Computer Science)" }),
        studyWhy: fields.text({ label: "Why, in one line" }),
        proof: fields.text({ label: "Proof headline (e.g. 40 farmers tested Moresumbo)" }),
        proofDetail: fields.text({ label: "Proof detail (where / one result)" }),
        lastUpdated: fields.text({ label: "Last updated (e.g. October 2026)" }),
        location: fields.text({ label: "Where you're based (shown as 19 · Accra, Ghana · Builder)", defaultValue: "Accra, Ghana" }),
        akwaabaHeadline: fields.object(
          {
            line1: fields.text({ label: "Line 1", defaultValue: "I build tools" }),
            line2: fields.text({ label: "Line 2", defaultValue: "for people" }),
            highlight: fields.text({ label: "Highlighted line (green block)", defaultValue: "the internet" }),
            line4: fields.text({ label: "Last line", defaultValue: "forgot." }),
          },
          { label: "Akwaaba design: big headline" }
        ),
        quietHeadline: fields.text({ label: "Quiet design: big headline", defaultValue: "Student builder from Ghana." }),
        statusBadge: fields.text({ label: "Quiet design: small badge (e.g. Applying to college, 2027)" }),
        intro: fields.text({ label: "One-line intro", multiline: true }),
        about: fields.text({ label: "My story (About section)", multiline: true }),
        origin: fields.text({ label: "Where it began (a short paragraph beside My story)", multiline: true }),
        strengths: fields.array(
          fields.object({
            label: fields.text({ label: "Strength" }),
            desc: fields.text({ label: "One line about it" }),
          }),
          { label: "What I bring", itemLabel: (p) => p.fields.label.value || "Strength" }
        ),
        email: fields.text({ label: "Public email" }),
        resume: fields.file({ label: "My résumé (PDF)", directory: "public/files", publicPath: "/files/" }),
        github: fields.url({ label: "GitHub profile link" }),
        linkedin: fields.url({ label: "LinkedIn profile link" }),
        skills: fields.array(fields.text({ label: "Skill" }), { label: "Skills", itemLabel: (p) => p.value || "Skill" }),
        birthdayMonth: fields.integer({ label: "Birthday month (1–12, 0 = off)", defaultValue: 0 }),
        birthdayDay: fields.integer({ label: "Birthday day (1–31)", defaultValue: 0 }),
        birthYear: fields.integer({ label: "Birth year (used to work out your age; write {age} in a slide to show it)" }),
        footerNote: fields.text({ label: "Line at the very bottom (e.g. Everything here is under construction… including me.)" }),
      },
    }),
    hero: singleton({
      label: "Homepage slides",
      path: "content/hero",
      format: { data: "yaml" },
      schema: {
        slides: fields.array(
          fields.object({
            line1: fields.text({ label: "Line 1 (black)" }),
            line2: fields.text({ label: "Line 2 (blue)" }),
            line3: fields.text({ label: "Line 3 (orange block)" }),
            text: fields.text({ label: "Sentence under it", multiline: true }),
            image: fields.image({ label: "Background photo", directory: "public/images/hero", publicPath: "/images/hero/" }),
            credit: fields.text({ label: "Photo credit (only if the photo isn't yours)" }),
          }),
          { label: "Slides", itemLabel: (p) => [p.fields.line1.value, p.fields.line2.value, p.fields.line3.value].join(" ") || "Slide" }
        ),
      },
    }),
  },
  collections: {
    projects: collection({
      label: "Projects",
      slugField: "title",
      path: "content/projects/*",
      format: { data: "yaml" },
      columns: ["title", "dates"],
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        order: fields.integer({ label: "Order (1 = first)", defaultValue: 1 }),
        featured: fields.checkbox({ label: "Show on the homepage", defaultValue: true }),
        flagship: fields.checkbox({ label: "Main project (shown as the big step-by-step case study)", defaultValue: false }),
        category: fields.text({ label: "Category", description: "e.g. App · Agriculture" }),
        dates: fields.text({ label: "Dates", description: "e.g. 2025 – now" }),
        summary: fields.text({ label: "One-line summary", multiline: true }),
        cover: fields.image({ label: "Cover image", directory: "public/images/projects", publicPath: "/images/projects/" }),
        video: fields.file({ label: "Demo video (optional, .mp4, plays instead of the cover)", directory: "public/videos", publicPath: "/videos/" }),
        gallery: fields.array(
          fields.object({
            image: fields.image({ label: "Photo", directory: "public/images/projects", publicPath: "/images/projects/" }),
            caption: fields.text({ label: "Caption" }),
          }),
          { label: "Photo gallery", itemLabel: (p) => p.fields.caption.value || "Photo" }
        ),
        tags: fields.array(fields.text({ label: "Tag" }), { label: "Tags", itemLabel: (p) => p.value || "Tag" }),
        website: fields.url({ label: "Website link (optional)" }),
        source: fields.url({ label: "Source code link (optional)" }),
        problem: fields.text({ label: "The problem", multiline: true }),
        whatIDid: fields.text({ label: "What I did", multiline: true }),
        result: fields.text({ label: "The result", multiline: true }),
        learned: fields.text({ label: "What I learned", multiline: true }),
        failedFirst: fields.text({ label: "What failed first (your first try and why it didn't work)", multiline: true }),
        tech: fields.text({ label: "Technical details, one line (e.g. Expo, React Native, on-phone storage)" }),
        metric: fields.text({ label: "Headline number (e.g. 40 farmers tested it)" }),
        quote: fields.text({ label: "A short quote from someone who used it", multiline: true }),
        quoteBy: fields.text({ label: "Who said it (e.g. Maize farmer, Techiman)" }),
      },
    }),
    moments: collection({
      label: "Moments (photo slider)",
      slugField: "title",
      path: "content/moments/*",
      format: { data: "yaml" },
      schema: {
        title: fields.slug({ name: { label: "Caption", description: "e.g. Last speech as club president" } }),
        order: fields.integer({ label: "Order (1 = first)", defaultValue: 1 }),
        image: fields.image({ label: "Photo", directory: "public/images/moments", publicPath: "/images/moments/" }),
      },
    }),
    experience: collection({
      label: "Experience",
      slugField: "organisation",
      path: "content/experience/*",
      format: { data: "yaml" },
      schema: {
        organisation: fields.slug({ name: { label: "Organisation" } }),
        order: fields.integer({ label: "Order (1 = first)", defaultValue: 1 }),
        role: fields.text({ label: "Role" }),
        dates: fields.text({ label: "Dates" }),
        description: fields.text({ label: "What I did", multiline: true }),
      },
    }),
    awards: collection({
      label: "Awards & competitions",
      slugField: "title",
      path: "content/awards/*",
      format: { data: "yaml" },
      schema: {
        title: fields.slug({ name: { label: "Award or competition" } }),
        order: fields.integer({ label: "Order (1 = first)", defaultValue: 1 }),
        date: fields.text({ label: "Date" }),
        result: fields.text({ label: "What I built and the result", multiline: true }),
      },
    }),
  },
});
