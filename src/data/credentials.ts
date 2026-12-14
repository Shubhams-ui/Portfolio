export interface Credential {
  title: string;
  issuer: string;
  date: string;
  note?: string;
  href?: string;
}

export const credentials: Credential[] = [
  {
    title: "Generative AI Foundations",
    issuer: "AWS Academy",
    date: "Sep 2026",
    note: "Training badge · 12 hours",
    href: "https://www.credly.com/badges/8a0d56fc-f6d9-4101-abec-ca457167951f",
  },
  {
    title: "GenAI Powered Data Analytics",
    issuer: "Forage",
    date: "Feb 2026",
    note: "Job simulation",
  },
  {
    title: "Prompt Engineering for Everyone",
    issuer: "IBM Skills Network",
    date: "Nov 2026",
    note: "Cognitive Class",
  },
  {
    title: "Exploratory Data Analysis",
    issuer: "NASSCOM · SFJ",
    date: "Oct 2026",
    note: "Gold",
  },
  {
    title: "Generative AI",
    issuer: "NASSCOM · SFJ",
    date: "Oct 2026",
  },
  {
    title: "AI for Students: Build Your Own Generative AI Model",
    issuer: "NxtWave",
    date: "Nov 2025",
    note: "Workshop",
  },
];
