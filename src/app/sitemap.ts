import type { MetadataRoute } from "next";
import { getProjects } from "@/data/content";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const now = new Date();
  return [
    { url: `${siteUrl}/`, lastModified: now, priority: 1 },
    { url: `${siteUrl}/resume`, lastModified: now },
    { url: `${siteUrl}/contact`, lastModified: now },
    ...projects.map((p) => ({ url: `${siteUrl}/projects/${p.slug}`, lastModified: now })),
  ];
}
