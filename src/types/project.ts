export type ProjectVisualKind = "traffic" | "disease" | "agent";

export interface ArchitectureNode {
  label: string;
  detail: string;
  tag: string;
}

export interface TechnicalDecision {
  title: string;
  body: string;
  tradeoff: string;
}

export interface CaseStudy {
  context: string[];
  problem: string[];
  constraints: string[];
  architecture: {
    caption: string;
    nodes: ArchitectureNode[];
  };
  decisions: TechnicalDecision[];
  tradeoffs: { label: string; body: string }[];
  implementation: { label: string; body: string }[];
  results: string[];
  resultMetric?: { value: string; label: string };
  resultsLabel?: string;
  figureLabel?: string;
  caveat?: string;
  improvements: string[];
  meta: {
    role: string;
    status: string;
    scope: string;
    platform: string;
  };
}

export interface Project {
  slug: "signal-iq" | "kisan-saathi" | "ai-research-agent";
  index: string;
  name: string;
  subtitle: string;
  discipline: string;
  problem: string;
  summary: string;
  stack: string[];
  highlights: string[];
  metric: { value: string; label: string };
  visual: ProjectVisualKind;
  caseStudy?: CaseStudy;
}
