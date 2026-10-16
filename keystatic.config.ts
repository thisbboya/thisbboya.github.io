import { createElement } from "react";
import { config, fields, collection, singleton } from "@keystatic/core";

// Small round "S" logo shown at the top of the editor.
const mark = ({ colorScheme }: { colorScheme: "light" | "dark" }) =>
  createElement(
    "svg",
    { width: 26, height: 26, viewBox: "0 0 26 26", "aria-hidden": true },
    createElement("rect", { width: 26, height: 26, rx: 7, fill: "#ea580c" }),
    createElement("text", { x: 13, y: 18.5, textAnchor: "middle", fontSize: 15, fontWeight: 900, fontFamily: "Arial, sans-serif", fill: colorScheme === "dark" ? "#141210" : "#ffffff" }, "S")
  );

const published = fields.checkbox({ label: "Published", description: "Untick to keep this as a draft that visitors can't see.", defaultValue: true });
const proof = (what: string) =>
  fields.url({ label: "Proof link", description: `A link that backs this up (${what}). Admissions readers check, and anything they can verify counts for more.` });

// On your computer edits save straight into the files.
// On the live site (once the GitHub repo is connected) edits save as commits to GitHub.
const repo = process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO;

export default config({
  storage: repo ? { kind: "github", repo: repo as `${string}/${string}` } : { kind: "local" },
  ui: {
    brand: { name: "Sadick's site", mark },
    navigation: {
      "About me": ["profile", "education", "hero"],
      Evidence: ["projects", "log", "experience", "awards", "certificates", "moments"],
      Visitors: ["guestbook"],
      "Site settings": ["settings"],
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
        instagram: fields.url({ label: "Instagram link (optional)" }),
        x: fields.url({ label: "X (Twitter) link (optional)" }),
        skills: fields.array(fields.text({ label: "Skill" }), { label: "Skills (simple list, used if no groups below)", itemLabel: (p) => p.value || "Skill" }),
        skillGroups: fields.array(
          fields.object({
            group: fields.text({ label: "Group", description: "e.g. Technical, Research, Leadership, Languages" }),
            items: fields.array(fields.text({ label: "Skill" }), { label: "Skills", itemLabel: (p) => p.value || "Skill" }),
          }),
          { label: "Skills in groups (like Kojo's site)", itemLabel: (p) => p.fields.group.value || "Group" }
        ),
        now: fields.array(fields.text({ label: "Item" }), {
          label: "Right now (what you're working on and learning this month)",
          description: "Short lines, e.g. Testing Meraaba offline sync with 12 farmers in Kpongu. Update it monthly: it shows readers the work is ongoing.",
          itemLabel: (p) => p.value || "Item",
        }),
        nowUpdated: fields.text({ label: "Right now: last updated", description: "e.g. October 2026" }),
        birthdayMonth: fields.integer({ label: "Birthday month (1–12, 0 = off)", defaultValue: 0 }),
        birthdayDay: fields.integer({ label: "Birthday day (1–31)", defaultValue: 0 }),
        birthYear: fields.integer({ label: "Birth year (used to work out your age; write {age} in a slide to show it)" }),
        footerNote: fields.text({ label: "Line at the very bottom (e.g. Everything here is under construction… including me.)" }),
      },
    }),
    settings: singleton({
      label: "Site settings",
      path: "content/settings",
      format: { data: "yaml" },
      schema: {
        seoTitle: fields.text({ label: "Title in Google and browser tabs", description: "Keep it under 60 characters. e.g. Sadick Abbey Quaye · Agricultural engineering student, Ghana", validation: { length: { max: 70 } } }),
        seoDescription: fields.text({ label: "Description in Google and link previews", description: "One sentence, under 160 characters.", multiline: true, validation: { length: { max: 170 } } }),
        hidePlaceholders: fields.checkbox({ label: "Hide unfinished [bracket] text automatically", description: "Recommended. Any text still written like [this] stays hidden, so admissions readers never see a half-finished page.", defaultValue: true }),
        showEducation: fields.checkbox({ label: "Show the Education section", defaultValue: true }),
        showHonors: fields.checkbox({ label: "Show Honours (only verified ones appear)", defaultValue: true }),
        showCertificates: fields.checkbox({ label: "Show Courses & certificates", defaultValue: true }),
        showMoments: fields.checkbox({ label: "Show Moments photos", defaultValue: true }),
        showStrengths: fields.checkbox({ label: "Show What I bring", defaultValue: true }),
        showIntro: fields.checkbox({ label: "Play the opening animation (like Joshua's)", description: "About 2 seconds, once per visit. Visitors can click to skip; people who turn off animations never see it.", defaultValue: true }),
        respectReducedMotion: fields.checkbox({ label: "Respect the 'reduce motion' setting on visitors' devices", description: "Off (like Joshua's site): everyone sees the full animations. On: people who turned animations off in their phone or computer settings get a calmer site.", defaultValue: false }),
        introLine1: fields.text({ label: "Opening animation: first words", defaultValue: "BUILDING FOR FARMERS..." }),
        introLine2: fields.text({ label: "Opening animation: big word revealed", defaultValue: "AKWAABA" }),
        showManifesto: fields.checkbox({ label: "Show the Story manifesto (like Joshua's)", defaultValue: true }),
        manifestoWord: fields.text({ label: "Manifesto: giant faded background word", defaultValue: "PROCESS" }),
        manifestoLines: fields.array(fields.text({ label: "Line" }), { label: "Manifesto: big statement lines", itemLabel: (p) => p.value || "Line" }),
        manifestoNote: fields.text({ label: "Manifesto: short paragraph under it", multiline: true }),
        showSocialIcons: fields.checkbox({ label: "Show social icons under the headline", defaultValue: true }),
        linkPreviews: fields.checkbox({ label: "Show a website preview when hovering over project links", defaultValue: true }),
        supportEnabled: fields.checkbox({ label: "Show the Support page", description: "Off by default. Admissions readers don't need it; turn it on if you want people to support your work.", defaultValue: false }),
        supportLink: fields.url({ label: "Paystack payment page link", description: "Make a free payment page on paystack.com (Payment Pages), then paste its link here. No keys needed." }),
        supportText: fields.text({ label: "Support page message", multiline: true, defaultValue: "If my work helps you or someone you know, you can support it here. Every cedi goes into building tools for smallholder farmers." }),
        showGuestbook: fields.checkbox({ label: "Show the Guestbook (like Joshua's)", description: "Visitors' notes come to your email; only notes you add under Visitors > Guestbook appear.", defaultValue: true }),
      },
    }),
    education: singleton({
      label: "Education",
      path: "content/education",
      format: { data: "yaml" },
      schema: {
        school: fields.text({ label: "School", defaultValue: "Presbyterian Boys' Secondary School (PRESEC), Legon" }),
        logo: fields.image({ label: "School crest / logo", description: "Small square image shown beside the school name.", directory: "public/images/education", publicPath: "/images/education/" }),
        website: fields.url({ label: "School website" }),
        start: fields.text({ label: "Started", description: "e.g. 2022" }),
        end: fields.text({ label: "Finished", description: "e.g. 2025" }),
        place: fields.text({ label: "Location", description: "e.g. Legon, Accra" }),
        details: fields.array(fields.text({ label: "Detail", multiline: true }), {
          label: "Details (one line each)",
          description: "Like Khoi Lam's site: results, roles, clubs, school awards, competition placings. Each line must match your application.",
          itemLabel: (p) => p.value || "Detail",
        }),
        programme: fields.text({ label: "Programme", description: "e.g. General Science" }),
        classOf: fields.text({ label: "Class of", description: "e.g. 2025" }),
        photo: fields.image({ label: "School photo", description: "A photo of you at school or in your school uniform.", directory: "public/images/profile", publicPath: "/images/profile/" }),
        photoAlt: fields.text({ label: "Describe the photo (for screen readers)", defaultValue: "Sadick in his PRESEC blazer" }),
        highlights: fields.array(fields.text({ label: "Highlight" }), {
          label: "Highlights",
          description: "Short, checkable facts from school, e.g. Best Biology Student, Year 1. Leave grades out: they are already in your application.",
          itemLabel: (p) => p.value || "Highlight",
        }),
        gapYear: fields.text({ label: "Gap year, in 2 to 3 sentences", description: "A short summary only. Never paste application essays here: plagiarism checkers can match them to the web.", multiline: true, validation: { length: { max: 500 } } }),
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
      previewUrl: "/projects/{slug}",
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        published,
        order: fields.integer({ label: "Order (1 = first)", defaultValue: 1 }),
        featured: fields.checkbox({ label: "Show on the homepage", defaultValue: true }),
        flagship: fields.checkbox({ label: "Main project (shown as the big step-by-step case study)", defaultValue: false }),
        category: fields.text({ label: "Category", description: "e.g. App · Agriculture" }),
        dates: fields.text({ label: "Dates", description: "e.g. 2025 – now" }),
        summary: fields.text({ label: "One-line summary", description: "What it is and who it helps, in one sentence (under 200 characters).", multiline: true, validation: { length: { max: 220 } } }),
        coverAlt: fields.text({ label: "Describe the cover image (for screen readers)" }),
        cover: fields.image({ label: "Cover image", description: "Leave empty and add a Website link: a live screenshot of the site is used automatically.", directory: "public/images/projects", publicPath: "/images/projects/" }),
        youtube: fields.url({ label: "YouTube video link (optional)", description: "A demo or explainer video. Shown as a player on the project page, like on Joshua's site." }),
        video: fields.file({ label: "Demo video (optional, .mp4, plays instead of the cover)", directory: "public/videos", publicPath: "/videos/" }),
        gallery: fields.array(
          fields.object({
            image: fields.image({ label: "Photo", directory: "public/images/projects", publicPath: "/images/projects/" }),
            caption: fields.text({ label: "Caption" }),
          }),
          { label: "Photo gallery", itemLabel: (p) => p.fields.caption.value || "Photo" }
        ),
        process: fields.array(
          fields.object({
            date: fields.text({ label: "When", description: "e.g. Jan 2025" }),
            title: fields.text({ label: "Stage", description: "e.g. First paper sketch, Version 1, Field test" }),
            note: fields.text({ label: "What changed and why", multiline: true }),
            image: fields.image({ label: "Photo (sketch, early version, test)", directory: "public/images/projects", publicPath: "/images/projects/" }),
          }),
          {
            label: "How it evolved (process timeline)",
            description: "Reviewers value process over polish: add sketches, early versions and tests in date order.",
            itemLabel: (p) => [p.fields.date.value, p.fields.title.value].filter(Boolean).join(" · ") || "Stage",
          }
        ),
        tags: fields.array(fields.text({ label: "Tag" }), { label: "Tags", itemLabel: (p) => p.value || "Tag" }),
        website: fields.url({ label: "Website link (optional)", description: "e.g. the MERAABA website. With no cover image, a live screenshot of it is used automatically." }),
        showSiteLive: fields.checkbox({
          label: "Show the website live on the project page",
          description: "Visitors can scroll the real website inside a browser frame. If the site blocks this, a screenshot is shown instead.",
          defaultValue: true,
        }),
        screenshots: fields.array(
          fields.object({
            image: fields.image({ label: "App screenshot", description: "A phone screenshot (tall image).", directory: "public/images/projects", publicPath: "/images/projects/" }),
            caption: fields.text({ label: "What this screen does", description: "e.g. Picture-only crop menu: no reading needed" }),
          }),
          {
            label: "App screenshots (shown in phone frames)",
            description: "For apps you can't publish: 3 to 6 key screens, in the order a user sees them.",
            itemLabel: (p) => p.fields.caption.value || "Screenshot",
          }
        ),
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
        story: fields.text({ label: "One-line story", description: "What was happening, e.g. Presenting soil data at the Ghana Youth Research Conference.", multiline: true, validation: { length: { max: 200 } } }),
        video: fields.file({ label: "Short video (optional, plays instead of the photo)", directory: "public/videos", publicPath: "/videos/" }),
        link: fields.url({ label: "Details link (optional)", description: "A news story, post or page about this moment." }),
        date: fields.text({ label: "When", description: "e.g. March 2025" }),
        published,
      },
    }),
    experience: collection({
      label: "Activities & experience",
      slugField: "organisation",
      path: "content/experience/*",
      format: { data: "yaml" },
      schema: {
        organisation: fields.slug({ name: { label: "Organisation" } }),
        order: fields.integer({ label: "Order (1 = first)", defaultValue: 1 }),
        role: fields.text({ label: "Role" }),
        dates: fields.text({ label: "Dates" }),
        description: fields.text({ label: "What I did", description: "Start with an action word and include a number you can back up. Must match your Common App activity.", multiline: true, validation: { length: { max: 400 } } }),
        kind: fields.select({
          label: "Type",
          options: [
            { label: "Research", value: "research" },
            { label: "Leadership", value: "leadership" },
            { label: "Community service", value: "service" },
            { label: "Work / internship", value: "work" },
            { label: "Founder / project", value: "founder" },
            { label: "Athletics", value: "athletics" },
            { label: "Other", value: "other" },
          ],
          defaultValue: "other",
        }),
        hours: fields.text({ label: "Time commitment", description: "e.g. 8 hrs/week, 40 weeks" }),
        years: fields.text({ label: "Years / grades", description: "e.g. SHS 2 and 3" }),
        proofUrl: proof("a news story, the organisation's page, photos"),
        published,
      },
    }),
    log: collection({
      label: "Build log (live record)",
      slugField: "title",
      path: "content/log/*",
      format: { data: "yaml" },
      columns: ["title", "date"],
      schema: {
        title: fields.slug({ name: { label: "Headline", description: "e.g. Sensor v2 failed: termites ate the cable" } }),
        date: fields.date({ label: "Date", validation: { isRequired: true } }),
        project: fields.relationship({ label: "Project (optional)", collection: "projects" }),
        tried: fields.text({ label: "What I tried", multiline: true }),
        happened: fields.text({ label: "What happened (including what went wrong)", multiline: true }),
        next: fields.text({ label: "What I'll do next", multiline: true }),
        image: fields.image({ label: "Photo (optional)", directory: "public/images/log", publicPath: "/images/log/" }),
        published,
      },
    }),
    guestbook: collection({
      label: "Guestbook (approved notes)",
      slugField: "name",
      path: "content/guestbook/*",
      format: { data: "yaml" },
      columns: ["name", "date"],
      schema: {
        name: fields.slug({ name: { label: "Their name" } }),
        from: fields.text({ label: "Who they are / where from", description: "e.g. Farmer, Kpongu or Classmate at PRESEC" }),
        note: fields.text({ label: "Their note", description: "Copy it from the email. You can shorten it, but don't change its meaning.", multiline: true, validation: { length: { max: 400 } } }),
        date: fields.date({ label: "Date" }),
        published,
      },
    }),
    certificates: collection({
      label: "Courses & certificates",
      slugField: "title",
      path: "content/certificates/*",
      format: { data: "yaml" },
      columns: ["title", "provider"],
      schema: {
        title: fields.slug({ name: { label: "Course name", description: "Exactly as on the certificate." } }),
        order: fields.integer({ label: "Order (1 = first)", defaultValue: 1 }),
        provider: fields.text({ label: "Provider", description: "e.g. FAO e-Learning Academy, Esri" }),
        date: fields.text({ label: "Completed", description: "e.g. March 2026" }),
        hours: fields.text({ label: "Hours", description: "e.g. 8 hours" }),
        skills: fields.array(fields.text({ label: "Skill" }), { label: "What it taught", itemLabel: (p) => p.value || "Skill" }),
        proofUrl: proof("the certificate link or verification page"),
        published,
      },
    }),
    awards: collection({
      label: "Honours & awards",
      slugField: "title",
      path: "content/awards/*",
      format: { data: "yaml" },
      schema: {
        title: fields.slug({ name: { label: "Award or competition" } }),
        order: fields.integer({ label: "Order (1 = first)", defaultValue: 1 }),
        date: fields.text({ label: "Date" }),
        result: fields.text({ label: "What I built and the result", multiline: true }),
        organisation: fields.text({ label: "Who gave it", description: "Exact organisation name, as on the certificate." }),
        level: fields.select({
          label: "Level",
          options: [
            { label: "International", value: "international" },
            { label: "Continental", value: "continental" },
            { label: "National", value: "national" },
            { label: "Regional", value: "regional" },
            { label: "School", value: "school" },
          ],
          defaultValue: "school",
        }),
        proofUrl: proof("the official results page, a certificate photo or a news story"),
        verified: fields.checkbox({
          label: "I have proof and the details match my application",
          description: "Only ticked honours appear on the site. An award readers can't find hurts more than it helps.",
          defaultValue: false,
        }),
        published,
      },
    }),
  },
});
