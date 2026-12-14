import type { Project } from "@/types/project";
import { site } from "./site";

const base = `${site.url.replace(/\/$/, "")}${site.basePath}`;

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  description: site.description,
  url: `${base}/`,
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location.city,
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: site.education.institution,
  },
  knowsAbout: [
    "Applied AI",
    "Computer vision",
    "Agentic AI",
    "Full-stack development",
    "Object detection",
    "Backend engineering",
    "React",
    "Next.js",
    "TypeScript",
    "Python",
    "FastAPI",
    "PyTorch",
    "YOLOv8",
  ],
};

export function caseStudySchema(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${project.name} — ${project.subtitle}`,
    headline: project.summary,
    description: project.summary,
    url: `${base}/work/${project.slug}/`,
    author: {
      "@type": "Person",
      name: site.name,
      url: `${base}/`,
    },
    keywords: project.stack.join(", "),
    about: project.discipline,
    isPartOf: {
      "@type": "WebSite",
      name: `${site.name} — Engineering portfolio`,
      url: `${base}/`,
    },
  };
}
