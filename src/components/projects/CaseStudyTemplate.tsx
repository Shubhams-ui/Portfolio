import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { TechChip } from "@/components/ui/TechChip";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { getOtherProjects } from "@/data/projects";
import type { Project } from "@/types/project";

const sections = [
  { id: "context", label: "Context" },
  { id: "problem", label: "Problem" },
  { id: "constraints", label: "Constraints" },
  { id: "architecture", label: "Architecture" },
  { id: "decisions", label: "Decisions" },
  { id: "tradeoffs", label: "Trade-offs" },
  { id: "implementation", label: "Implementation" },
  { id: "results", label: "Results" },
  { id: "improvements", label: "Improve next" },
  { id: "stack", label: "Stack" },
  { id: "more-work", label: "More work" },
];

function CaseSection({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 border-t border-line py-9 first:border-t-0 first:pt-0 lg:py-11"
    >
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-[9px] tracking-[0.12em] text-signal tabular-nums">
          {index}
        </span>
        <h2 className="text-xl font-medium tracking-[-0.025em] text-paper sm:text-2xl">
          {title}
        </h2>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function MetaCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-surface px-4 py-3">
      <dt className="font-mono text-[8px] tracking-[0.14em] text-muted uppercase">
        {label}
      </dt>
      <dd className="mt-1.5 font-mono text-[9.5px] leading-4 text-paper">{value}</dd>
    </div>
  );
}

export function CaseStudyTemplate({
  project,
  visual,
}: {
  project: Project;
  visual: ReactNode;
}) {
  const study = project.caseStudy;
  if (!study) return null;

  const others = getOtherProjects(project.slug);

  return (
    <article className="flex-1">
      <header className="border-b border-line">
        <Container>
          <div className="flex items-center justify-between gap-4 py-4">
            <Link
              href="/"
              className="group -my-1.5 inline-flex items-center gap-2 py-1.5 font-mono text-[9px] tracking-[0.14em] text-muted uppercase transition-colors hover:text-paper"
            >
              <ArrowLeft
                size={12}
                strokeWidth={1.5}
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:-translate-x-0.5"
              />
              Index
            </Link>
            <span className="font-mono text-[8.5px] tracking-[0.14em] text-muted uppercase">
              Case study / {project.index}
            </span>
          </div>

          <div className="enter-up pt-10 lg:pt-14">
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-signal" aria-hidden="true" />
              <p className="eyebrow text-paper">{project.discipline}</p>
            </div>

            <h1 className="mt-5 text-[clamp(3.25rem,8vw,6.75rem)] leading-[0.9] font-medium tracking-[-0.055em] text-paper">
              {project.name}
            </h1>
            <p className="mt-4 text-[15px] text-muted sm:text-lg">{project.subtitle}</p>

            <div className="mt-8 grid gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start">
              <p className="max-w-[64ch] text-[15.5px] leading-7 text-paper/85">
                {project.summary}
              </p>
              <div className="flex flex-wrap gap-1.5 lg:justify-end">
                {project.stack.map((technology) => (
                  <TechChip key={technology}>{technology}</TechChip>
                ))}
              </div>
            </div>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
            <MetaCell label="Role" value={study.meta.role} />
            <MetaCell label="Status" value={study.meta.status} />
            <MetaCell label="Scope" value={study.meta.scope} />
            <MetaCell label="Platform" value={study.meta.platform} />
          </dl>
          <div className="pb-10 lg:pb-12" />
        </Container>
      </header>

      <div className="border-b border-line">
        <Container className="py-8 lg:py-10">
          {visual}
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <span className="font-mono text-[8px] tracking-[0.14em] text-muted uppercase">
              Fig. 01 — {study.figureLabel ?? "System view"}
            </span>
            <span className="font-mono text-[8px] tracking-[0.14em] text-muted/60 uppercase">
              Scale / illustrative
            </span>
          </div>
        </Container>
      </div>

      <Container>
        <div className="grid grid-cols-12">
          <aside className="col-span-3 hidden lg:block">
            <div className="sticky top-24 py-12">
              <p className="eyebrow">Contents</p>
              <nav aria-label="Case study contents" className="mt-4">
                <ol className="space-y-0.5">
                  {sections.map((section, index) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="group flex items-baseline gap-3 py-1.5 text-[11.5px] text-muted transition-colors hover:text-paper"
                      >
                        <span className="font-mono text-[8.5px] tabular-nums text-muted/60 transition-colors group-hover:text-signal">
                          {String(index + 2).padStart(2, "0")}
                        </span>
                        {section.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="mt-8 border-t border-line pt-4">
                <p className="font-mono text-[8px] tracking-[0.14em] text-muted uppercase">
                  Document
                </p>
                <p className="mt-2 font-mono text-[9px] text-paper uppercase">
                  CS-{project.index} / {project.name}
                </p>
                <p className="mt-1 font-mono text-[8px] tracking-[0.1em] text-muted uppercase">
                  {study.meta.status}
                </p>
              </div>
            </div>
          </aside>

          <div className="col-span-12 min-w-0 lg:col-span-9 lg:border-l lg:border-line lg:pl-10">
            <div className="py-10 lg:py-12">
              <CaseSection id="context" index="02" title="Context">
                <div className="max-w-[68ch] space-y-4 text-[14.5px] leading-[1.8] text-paper/80">
                  {study.context.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </CaseSection>

              <CaseSection id="problem" index="03" title="Problem">
                <div className="max-w-[68ch] space-y-4 text-[14.5px] leading-[1.8] text-paper/80">
                  {study.problem.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </CaseSection>

              <CaseSection id="constraints" index="04" title="Technical constraints">
                <ul className="border-y border-line">
                  {study.constraints.map((constraint, index) => (
                    <li
                      key={constraint}
                      className="grid grid-cols-[36px_minmax(0,1fr)] gap-3 border-b border-line py-3 last:border-b-0"
                    >
                      <span className="font-mono text-[8.5px] tracking-[0.1em] text-muted tabular-nums">
                        C.{String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[13px] leading-6 text-paper/80">
                        {constraint}
                      </span>
                    </li>
                  ))}
                </ul>
              </CaseSection>

              <CaseSection id="architecture" index="05" title="Architecture">
                <ArchitectureDiagram
                  nodes={study.architecture.nodes}
                  caption={study.architecture.caption}
                />
              </CaseSection>

              <CaseSection id="decisions" index="06" title="Key technical decisions">
                <div className="space-y-7">
                  {study.decisions.map((decision, index) => (
                    <article
                      key={decision.title}
                      className="border-t border-line pt-6 first:border-t-0 first:pt-0"
                    >
                      <div className="grid gap-3 sm:grid-cols-[40px_minmax(0,1fr)]">
                        <span className="font-mono text-[9.5px] tracking-[0.1em] text-signal">
                          D.{String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-[15.5px] leading-6 font-medium tracking-[-0.01em] text-paper">
                            {decision.title}
                          </h3>
                          <p className="mt-2.5 max-w-[68ch] text-[13.5px] leading-7 text-paper/75">
                            {decision.body}
                          </p>
                          <div className="mt-4 border-l border-warn/40 pl-4">
                            <p className="font-mono text-[8px] tracking-[0.14em] text-warn uppercase">
                              Trade-off
                            </p>
                            <p className="mt-1.5 max-w-[66ch] text-[12.5px] leading-6 text-muted">
                              {decision.tradeoff}
                            </p>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </CaseSection>

              <CaseSection id="tradeoffs" index="07" title="Trade-offs and reasoning">
                <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
                  {study.tradeoffs.map((tradeoff) => (
                    <div key={tradeoff.label} className="bg-surface p-4">
                      <h3 className="font-mono text-[9px] tracking-[0.12em] text-paper uppercase">
                        {tradeoff.label}
                      </h3>
                      <p className="mt-2 text-[12px] leading-6 text-muted">
                        {tradeoff.body}
                      </p>
                    </div>
                  ))}
                </div>
              </CaseSection>

              <CaseSection id="implementation" index="08" title="Implementation">
                <dl className="grid gap-px border border-line bg-line sm:grid-cols-2">
                  {study.implementation.map((item, index) => (
                    <div
                      key={item.label}
                      className={
                        "bg-surface p-4" +
                        (index === study.implementation.length - 1 &&
                        study.implementation.length % 2 === 1
                          ? " sm:col-span-2"
                          : "")
                      }
                    >
                      <div className="flex items-center justify-between gap-3">
                        <dt className="font-mono text-[8.5px] tracking-[0.12em] text-signal uppercase">
                          {item.label}
                        </dt>
                        <span className="font-mono text-[8px] text-muted/60 tabular-nums">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <dd className="mt-2 text-[12px] leading-6 text-muted">
                        {item.body}
                      </dd>
                    </div>
                  ))}
                </dl>
              </CaseSection>

              <CaseSection id="results" index="09" title="Results">
                <div className="grid gap-px border border-line bg-line lg:grid-cols-[220px_minmax(0,1fr)]">
                  <div className="flex flex-col justify-between bg-surface p-5">
                    <p className="font-mono text-[8px] tracking-[0.14em] text-muted uppercase">
                      {study.resultsLabel ?? "Recorded result"}
                    </p>
                    <div className="mt-8">
                      <p className="font-mono text-[56px] leading-none tracking-[-0.04em] text-signal">
                        {study.resultMetric?.value ?? "—"}
                      </p>
                      <p className="mt-2 font-mono text-[8.5px] tracking-[0.1em] text-muted uppercase">
                        {study.resultMetric?.label ?? "No quantitative claim"}
                      </p>
                    </div>
                  </div>
                  <div className="bg-surface p-5">
                    <ul className="divide-y divide-line">
                      {study.results.map((result) => (
                        <li
                          key={result}
                          className="flex gap-3 py-2.5 first:pt-0 last:pb-0"
                        >
                          <span
                            className="mt-[9px] size-1 shrink-0 bg-signal"
                            aria-hidden="true"
                          />
                          <span className="text-[12.5px] leading-6 text-paper/80">
                            {result}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {study.caveat ? (
                  <div className="mt-4 flex gap-3 border border-warn/25 bg-warn/[0.03] p-4">
                    <Info
                      size={14}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-warn"
                    />
                    <div>
                      <p className="font-mono text-[8px] tracking-[0.14em] text-warn uppercase">
                        Scope note
                      </p>
                      <p className="mt-1.5 text-[11.5px] leading-5 text-muted">
                        {study.caveat}
                      </p>
                    </div>
                  </div>
                ) : null}
              </CaseSection>

              <CaseSection id="improvements" index="10" title="What I would improve next">
                <ol className="border-y border-line">
                  {study.improvements.map((improvement, index) => (
                    <li
                      key={improvement}
                      className="grid grid-cols-[40px_minmax(0,1fr)] gap-3 border-b border-line py-3 last:border-b-0"
                    >
                      <span className="font-mono text-[8.5px] tracking-[0.1em] text-muted tabular-nums">
                        N.{String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[13px] leading-6 text-paper/80">
                        {improvement}
                      </span>
                    </li>
                  ))}
                </ol>
              </CaseSection>

              <CaseSection id="stack" index="11" title="Technology stack">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((technology) => (
                    <TechChip key={technology}>{technology}</TechChip>
                  ))}
                </div>
                <p className="mt-3 max-w-[60ch] text-[11.5px] leading-5 text-muted">
                  Tools used to build the system. Completed features are listed in
                  the implementation section; nothing here implies production
                  deployment.
                </p>
              </CaseSection>

              <CaseSection id="more-work" index="12" title="More work">
                <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
                  {others.map((other) => (
                    <div key={other.slug} className="flex flex-col bg-ink p-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[9px] text-signal tabular-nums">
                          {other.index}
                        </span>
                        <span className="font-mono text-[7.5px] tracking-[0.1em] text-muted uppercase">
                          {other.discipline}
                        </span>
                      </div>
                      <h3 className="mt-5 text-[15px] font-medium text-paper">
                        {other.name}
                      </h3>
                      <p className="mt-1 text-[11px] leading-5 text-muted">
                        {other.subtitle}
                      </p>
                      <div className="mt-5">
                        {other.caseStudy ? (
                          <Link
                            href={`/work/${other.slug}/`}
                            prefetch={false}
                            className="group -my-1.5 inline-flex items-center gap-1.5 py-1.5 font-mono text-[9px] tracking-[0.1em] text-paper uppercase transition-colors hover:text-signal"
                          >
                            Read case study
                            <ArrowUpRight
                              size={11}
                              aria-hidden="true"
                              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </Link>
                        ) : (
                          <span className="font-mono text-[8.5px] tracking-[0.1em] text-muted/70 uppercase">
                            Case study forthcoming
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                  <Link
                    href="/"
                    className="group -my-1.5 inline-flex items-center gap-2 py-1.5 text-[13px] text-paper transition-colors hover:text-signal"
                  >
                    <ArrowLeft
                      size={13}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className="transition-transform group-hover:-translate-x-0.5"
                    />
                    Return to index
                  </Link>
                  <span className="font-mono text-[8.5px] tracking-[0.12em] text-muted uppercase">
                    CS-{project.index} / {project.name}
                  </span>
                </div>
              </CaseSection>
            </div>
          </div>
        </div>
      </Container>
    </article>
  );
}
