import type { Metadata } from "next";
import { getProfile, getProjects, getExperience, getAwards, getCertificates, getEducation } from "@/data/content";
import { pickFlagship, caseSteps } from "@/lib/admissions";
import { levelName } from "@/components/Evidence";
import { PrintButton } from "@/components/PrintButton";

export const revalidate = 86400;
export const metadata: Metadata = { title: "Admissions brief · Sadick Abbey Quaye", description: "A one-page summary for admissions readers." };

// One fast, printable page that a reader can take in within a minute.
// This is the link to put in the Common App (Additional Information).
export default async function Brief() {
  const [profile, projects, experience, awards, certificates, education] = await Promise.all([
    getProfile(),
    getProjects(),
    getExperience(),
    getAwards(),
    getCertificates(),
    getEducation(),
  ]);
  const flagship = pickFlagship(projects);
  const steps = flagship ? caseSteps(flagship) : [];
  const h2 = "mt-8 border-b border-neutral-300 pb-1 text-sm font-bold uppercase tracking-[2px] text-neutral-500";

  return (
    <main className="mx-auto max-w-[820px] bg-white px-6 py-10 text-neutral-900 print:py-0">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">{profile.name}</h1>
          <p className="mt-1 text-neutral-600">
            {[profile.age && `${profile.age}`, profile.location, education?.school].filter(Boolean).join(" · ")}
          </p>
          <p className="mt-1 text-sm text-neutral-600">
            {[profile.email, profile.socials.linkedin && "LinkedIn", profile.socials.github && "GitHub"].filter(Boolean).join(" · ")}
          </p>
        </div>
        <PrintButton />
      </div>
      {profile.intro && <p className="mt-5 text-lg leading-relaxed">{profile.intro}</p>}

      {education && (
        <>
          <h2 className={h2}>Education</h2>
          <p className="mt-3 font-bold">
            {education.school}
            <span className="font-normal text-neutral-600"> · {[education.programme, education.end || education.classOf].filter(Boolean).join(" · ")}</span>
          </p>
          {education.details.length > 0 && (
            <ul className="mt-2 list-disc pl-5 text-[15px] leading-relaxed">
              {education.details.map((d, i) => <li key={i}>{d}</li>)}
            </ul>
          )}
        </>
      )}

      {flagship && (
        <>
          <h2 className={h2}>Main project · {flagship.title}</h2>
          <p className="mt-3 text-[15px] leading-relaxed">{flagship.summary}</p>
          {steps.length > 0 && (
            <dl className="mt-3 grid gap-x-4 gap-y-2 text-[15px] md:grid-cols-[150px_1fr]">
              {steps.map((st) => (
                <div key={st.key} className="contents">
                  <dt className="font-bold">{st.label}</dt>
                  <dd className="leading-relaxed">{[st.metric, st.text].filter(Boolean).join(" — ")}</dd>
                </div>
              ))}
            </dl>
          )}
          {flagship.website && <p className="mt-2 text-sm">Website: <a className="underline" href={flagship.website}>{flagship.website}</a></p>}
        </>
      )}

      {experience.length > 0 && (
        <>
          <h2 className={h2}>Activities</h2>
          <ul className="mt-3 flex flex-col gap-3">
            {experience.map((e, i) => (
              <li key={i} className="text-[15px]">
                <div className="flex flex-wrap justify-between gap-2">
                  <strong>{[e.role, e.organisation].filter(Boolean).join(", ")}</strong>
                  <span className="text-neutral-600">{[e.dates, e.hours].filter(Boolean).join(" · ")}</span>
                </div>
                <p className="leading-relaxed">{e.description}</p>
              </li>
            ))}
          </ul>
        </>
      )}

      {awards.length > 0 && (
        <>
          <h2 className={h2}>Honours (verified)</h2>
          <ul className="mt-3 list-disc pl-5 text-[15px] leading-relaxed">
            {awards.map((a, i) => (
              <li key={i}>
                <strong>{a.title}</strong>
                {[levelName(a.level), a.organisation, a.date].filter(Boolean).length > 0 && ` — ${[levelName(a.level), a.organisation, a.date].filter(Boolean).join(", ")}`}
                {a.proofUrl && <> · <a className="underline" href={a.proofUrl}>proof</a></>}
              </li>
            ))}
          </ul>
        </>
      )}

      {certificates.length > 0 && (
        <>
          <h2 className={h2}>Courses &amp; certificates</h2>
          <ul className="mt-3 list-disc pl-5 text-[15px] leading-relaxed">
            {certificates.map((c, i) => (
              <li key={i}>{c.title} — {[c.provider, c.hours, c.date].filter(Boolean).join(", ")}</li>
            ))}
          </ul>
        </>
      )}

      {profile.skillGroups.some((g) => g.items.length) && (
        <>
          <h2 className={h2}>Skills</h2>
          <dl className="mt-3 grid gap-x-4 gap-y-1 text-[15px] md:grid-cols-[150px_1fr]">
            {profile.skillGroups.filter((g) => g.items.length).map((g) => (
              <div key={g.group} className="contents">
                <dt className="font-bold">{g.group}</dt>
                <dd>{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </>
      )}

      <p className="mt-10 text-center text-sm text-neutral-500 print:hidden">
        <a href="/" className="underline">See the full portfolio →</a>
      </p>
    </main>
  );
}
