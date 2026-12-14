/**
 * Central site configuration.
 *
 * Canonical URL: set NEXT_PUBLIC_SITE_URL in the deployment environment.
 * A domain is deliberately not hard-coded here.
 *
 * Resume: the PDF lives at `public/resume.pdf` and is generated from
 * `design/resume.html` (see README). `resume.available` gates the control so it
 * never links to a missing file.
 */
export const site = {
  name: "Shubham",
  role: "Applied AI Engineer | Computer Vision & Agentic AI Developer",
  description:
    "Applied AI engineer working across the stack — computer vision, agentic AI and the full-stack services that make model output usable.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  location: {
    city: "Ghaziabad",
    country: "India",
    coordinates: "28.67°N / 77.43°E",
  },
  email: "shubhams22036@gmail.com",
  github: "https://github.com/Shubhams-ui",
  linkedin: "https://linkedin.com/in/shubhamssinghs",
  education: {
    degree: "B.Tech Computer Science and Engineering",
    institution: "ABES Engineering College, Ghaziabad",
    graduation: "2028",
    cgpa: "7.46",
  },
  resume: {
    href: "/resume.pdf",
    available: true,
    location: "public/resume.pdf",
  },
  build: "ENGINEERED WITH NEXT.JS · TYPESCRIPT · MOTION",
  year: 2026,
} as const;

export const navigation = [
  { href: "/#work", label: "Work" },
  { href: "/#stack", label: "Stack" },
  { href: "/#credentials", label: "Credentials" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
] as const;
