import type { Project } from "@/data/content";

// Shared by all three designs: the "me in 60 seconds" facts and the
// step-by-step case study. Anything not filled in yet in Keystatic is left out.

type ProfileFacts = {
  school: string;
  programme?: string;
  studyNext?: string;
  studyWhy?: string;
  proof?: string;
  proofDetail?: string;
};

export type Fact = { label: string; value: string; detail?: string };
export type Step = { key: string; label: string; text: string; tech?: string; metric?: string; quote?: string; quoteBy?: string };

export function pickFlagship(projects: Project[]) {
  return projects.find((p) => p.flagship) ?? projects.find((p) => p.featured) ?? projects[0];
}

export function glance(profile: ProfileFacts, flagship?: Project): Fact[] {
  const facts: Fact[] = [{ label: "School", value: profile.school, detail: profile.programme || undefined }];
  if (flagship) facts.push({ label: "Building", value: flagship.title, detail: flagship.category || undefined });
  const proof = profile.proof || flagship?.metric;
  if (proof) facts.push({ label: "Proof", value: proof, detail: profile.proofDetail || undefined });
  if (profile.studyNext) facts.push({ label: "Next", value: profile.studyNext, detail: profile.studyWhy || undefined });
  return facts;
}

export function caseSteps(p: Project): Step[] {
  const s = p.story;
  const steps: Step[] = [
    { key: "problem", label: "The problem", text: s?.problem ?? "" },
    { key: "failed", label: "What failed first", text: p.failedFirst ?? "" },
    { key: "built", label: "What I built", text: s?.whatIDid ?? "", tech: p.tech },
    { key: "result", label: "The result", text: s?.result ?? "", metric: p.metric, quote: p.quote, quoteBy: p.quoteBy },
    { key: "learned", label: "What I learned", text: s?.learned ?? "" },
  ];
  return steps.filter((st) => st.text || st.metric || st.quote);
}
