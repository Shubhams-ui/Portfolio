import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/layout/Section";
import { TechChip } from "@/components/ui/TechChip";
import { projects } from "@/data/projects";

export function Work() {
  return (
    <Section id="work" className="py-16 lg:py-24" bordered={false}>
      <SectionHeader
        index="01"
        label="Selected work"
        title="Three systems, built end to end."
        description="Applied AI work where the model is one component: detection, control, service and interface."
      />

      <div className="mt-10 border-t border-line">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="group grid grid-cols-12 gap-y-6 border-b border-line py-8 transition-colors duration-200 hover:bg-surface/40 md:gap-x-6 lg:py-10"
          >
            <div className="col-span-12 md:col-span-1">
              <span className="font-mono text-[11px] tracking-[0.12em] text-signal tabular-nums">
                {project.index}
              </span>
            </div>

            <div className="col-span-12 min-w-0 md:col-span-7">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="text-2xl font-medium tracking-[-0.03em] text-paper sm:text-3xl">
                  <Link
                    href={`/work/${project.slug}/`}
                    prefetch={false}
                    className="transition-colors duration-150 hover:text-signal"
                  >
                    {project.name}
                  </Link>
                </h3>
                <span className="font-mono text-[8.5px] tracking-[0.14em] text-muted uppercase">
                  {project.discipline}
                </span>
              </div>
              <p className="mt-1 text-[13px] text-muted">{project.subtitle}</p>
              <p className="mt-4 max-w-[56ch] text-[13px] leading-6 text-paper/75">
                {project.problem}
              </p>
            </div>

            <div className="col-span-12 flex min-w-0 flex-col md:col-span-4">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((technology) => (
                  <TechChip key={technology}>{technology}</TechChip>
                ))}
              </div>

              <div className="mt-auto flex items-end justify-between gap-4 border-t border-line pt-4 md:mt-6">
                <div>
                  <p className="font-mono text-[18px] leading-none tracking-[-0.02em] text-paper tabular-nums">
                    {project.metric.value}
                  </p>
                  <p className="mt-1.5 font-mono text-[7.5px] leading-4 tracking-[0.08em] text-muted uppercase">
                    {project.metric.label}
                  </p>
                </div>
                <Link
                  href={`/work/${project.slug}/`}
                  prefetch={false}
                  className="group/link -mb-2 inline-flex shrink-0 items-center gap-1.5 py-2 font-mono text-[9px] tracking-[0.12em] text-paper uppercase transition-colors hover:text-signal"
                >
                  Case study
                  <ArrowUpRight
                    size={12}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
