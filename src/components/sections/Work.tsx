import { Section, SectionHeader } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { WorkWindow, type WorkWindowProject } from "./WorkWindow";
import { ArrowCurve, PaperPlane } from "@/components/ui/Doodles";
import { projects } from "@/data/projects";

export function Work() {
  const slim: WorkWindowProject[] = projects.map((project) => ({
    slug: project.slug,
    index: project.index,
    name: project.name,
    subtitle: project.subtitle,
    discipline: project.discipline,
    problem: project.problem,
    stack: project.stack,
    metric: project.metric,
    visual: project.visual,
  }));

  return (
    <Section id="work" className="py-16 lg:py-24">
      <div className="relative">
        <SectionHeader
          index="01"
          label="Selected work"
          title="Work"
          description="Three systems, built end to end — applied AI work where the model is one component: detection, control, service and interface."
        />
        <PaperPlane className="absolute top-3 right-6 hidden size-10 rotate-[14deg] text-sage-deep/80 lg:block" />
      </div>

      <Reveal className="mt-10">
        <WorkWindow projects={slim} />
      </Reveal>

      <Reveal delay={120}>
        <div className="mt-4 flex items-center justify-end gap-2">
          <ArrowCurve className="size-8 -scale-x-100 text-muted" />
          <p className="handwritten text-[22px] leading-none text-muted">
            click a card for the full engineering write-up
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
