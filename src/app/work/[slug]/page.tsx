import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { caseStudySchema } from "@/lib/schema";
import { CaseStudyTemplate } from "@/components/projects/CaseStudyTemplate";
import { TrafficDetectionVisual } from "@/components/visualizations/TrafficDetectionVisual";
import { CropDiagnosisVisual } from "@/components/visualizations/CropDiagnosisVisual";
import { AgentWorkflowVisual } from "@/components/visualizations/AgentWorkflowVisual";
import { getProject, projects } from "@/data/projects";
import { site } from "@/lib/site";
import type { ProjectVisualKind } from "@/types/project";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects
    .filter((project) => Boolean(project.caseStudy))
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project?.caseStudy) {
    return {};
  }

  return {
    title: `${project.name} — ${project.subtitle}`,
    description: project.summary,
    alternates: {
      canonical: `${site.basePath}/work/${project.slug}/`,
    },
    openGraph: {
      type: "article",
      title: `${project.name} — ${project.subtitle}`,
      description: project.summary,
      url: `${site.basePath}/work/${project.slug}/`,
      images: [
        {
          url: `${site.basePath}/og.png`,
          width: 1200,
          height: 630,
          alt: `${project.name} — ${project.subtitle}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} — ${project.subtitle}`,
      description: project.summary,
    },
  };
}

function ProjectVisual({ kind }: { kind: ProjectVisualKind }) {
  if (kind === "traffic") return <TrafficDetectionVisual />;
  if (kind === "disease") return <CropDiagnosisVisual />;
  if (kind === "agent") return <AgentWorkflowVisual />;
  return null;
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project?.caseStudy) {
    notFound();
  }

  return (
    <>
      <JsonLd data={caseStudySchema(project)} />
      <Navbar />
      <main id="main" className="flex-1">
        <CaseStudyTemplate
          project={project}
          visual={<ProjectVisual kind={project.visual} />}
        />
      </main>
      <Footer />
    </>
  );
}
