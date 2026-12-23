import { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";

// Bumped when the content of the listed pages actually changes. A lastmod of
// "now" on every request teaches Google to ignore the field.
const LAST_MODIFIED = new Date("2026-12-23T00:00:00+05:30");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://sumitsdeore.vercel.app";

  const projectUrls: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/resume`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...projectUrls,
  ];
}
