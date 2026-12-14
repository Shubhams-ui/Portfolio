export interface CapabilityGroup {
  index: string;
  title: string;
  note: string;
  appliedIn: string;
  items: { name: string; role: string }[];
}

export const capabilityGroups: CapabilityGroup[] = [
  {
    index: "01",
    title: "Frontend",
    note: "Interfaces that explain state",
    appliedIn: "Kisan Saathi · this portfolio",
    items: [
      { name: "React", role: "Interface composition" },
      { name: "Next.js", role: "Application shell" },
      { name: "TypeScript", role: "Typed data and UI" },
      { name: "Tailwind CSS", role: "Design system" },
    ],
  },
  {
    index: "02",
    title: "Backend",
    note: "Services and state",
    appliedIn: "Signal-IQ · Kisan Saathi",
    items: [
      { name: "Python", role: "Application logic" },
      { name: "FastAPI", role: "API boundary" },
      { name: "REST", role: "Endpoint contracts" },
      { name: "MongoDB", role: "Persistence" },
    ],
  },
  {
    index: "03",
    title: "Computer vision",
    note: "Frames into signals",
    appliedIn: "Signal-IQ · Kisan Saathi",
    items: [
      { name: "YOLOv8", role: "Object detection" },
      { name: "PyTorch", role: "Model training" },
      { name: "Image processing", role: "Input preparation" },
    ],
  },
  {
    index: "04",
    title: "Applied AI",
    note: "Models and agentic workflows",
    appliedIn: "AI Research Agent",
    items: [
      { name: "Generative AI", role: "Research workflows" },
      { name: "Agentic workflows", role: "Staged automation" },
      { name: "Research automation", role: "Retrieval to brief" },
    ],
  },
];
