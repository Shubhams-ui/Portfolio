import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const base = `${site.url.replace(/\/$/, "")}${site.basePath}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudies = projects
    .filter((project) => Boolean(project.caseStudy))
    .map((project) => ({
      url: `${base}/work/${project.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

  return [
    {
      url: `${base}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...caseStudies,
  ];
}
