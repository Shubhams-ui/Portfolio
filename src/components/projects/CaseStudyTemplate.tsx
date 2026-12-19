import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { TechChip } from "@/components/ui/TechChip";
import { Reveal } from "@/components/ui/Reveal";
import { PageIntro } from "@/components/motion/PageIntro";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { CaseStudyToc } from "./CaseStudyToc";
import { ReadingProgress } from "./ReadingProgress";
import { getOtherProjects, projects } from "@/data/projects";
import type { Project } from "@/types/project";

const sections = [
  { id: "context", label: "Context" },
  { id: "problem", label: "Problem" },
  { id: "constraints", label: "Constraints" },
  { id: "architecture", label: "Architecture" },
  { id: "decisions", label: "Decisions" },
  { id: "tradeoffs", label: "Cross-cutting trade-offs" },
  { id: "implementation", label: "Implementation" },
  { id: "results", label: "Results" },
  { id: "improvements", label: "Improve next" },
  { id: "stack", label: "Stack" },
  { id: "more-work", label: "More work" },
];

const NOTE_STYLES = [
  "border-[#e8d68a] bg-sticky-yellow -rotate-1",
  "border-[#bcd6c0] bg-sticky-mint rotate-[0.7deg]",
  "border-[#efc6c4] bg-sticky-pink -rotate-[0.5deg]",
  "border-[#d8c4a6] bg-sticky-beige rotate-[0.6deg]",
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
      className="scroll-mt-24 border-t border-dashed border-line-strong/70 py-10 first:border-t-0 first:pt-0 lg:py-12"
    >
      <Reveal>
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-[11px] tracking-[0.1em] text-sage-deep tabular-nums">
            {index}
          </span>
          <h2 className="handwritten text-[34px] leading-none text-ink sm:text-[42px]">
            {title}
          </h2>
        </div>
        <div className="mt-5">{children}</div>
      </Reveal>
    </section>
  );
}

function MetaCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line bg-card px-4 py-3.5 shadow-paper">
      <dt className="eyebrow">{label}</dt>
      <dd className="mt-2 font-mono text-[11.5px] leading-4 text-ink">{value}</dd>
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
  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(currentIndex + 1) % projects.length] ?? others[0];

  return (
    <article className="flex-1">
      <ReadingProgress />
      <header>
        <Container>
          <div className="flex items-center justify-between gap-4 py-4">
            <Link
              href="/"
              className="group -my-1.5 inline-flex items-center gap-2 py-1.5 font-mono text-[11px] tracking-[0.1em] text-muted uppercase transition-colors hover:text-ink"
            >
              <ArrowLeft
                size={12}
                strokeWidth={1.5}
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:-translate-x-0.5"
              />
              Index
            </Link>
            <span className="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
              Case study / {project.index}
            </span>
          </div>

          <PageIntro className="pt-8 lg:pt-12">
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-sage-deep" aria-hidden="true" />
              <p className="eyebrow text-ink-soft">{project.discipline}</p>
            </div>

            <h1 className="handwritten mt-4 text-[clamp(3.75rem,9vw,7rem)] leading-[0.9] text-ink">
              {project.name}
            </h1>
            <p className="mt-2 font-serif text-[18px] text-muted">{project.subtitle}</p>

            <div className="mt-7 grid gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start">
              <p className="max-w-[64ch] font-serif text-[17.5px] leading-[1.7] text-ink-soft">
                {project.summary}
              </p>
              <div className="flex flex-wrap gap-1.5 lg:justify-end">
                {project.stack.map((technology) => (
                  <TechChip key={technology}>{technology}</TechChip>
                ))}
              </div>
            </div>
          </PageIntro>

          <dl className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <MetaCell label="Role" value={study.meta.role} />
            <MetaCell label="Status" value={study.meta.status} />
            <MetaCell label="Scope" value={study.meta.scope} />
            <MetaCell label="Platform" value={study.meta.platform} />
          </dl>

          {study.caveat ? (
            <div className="relative mt-6 max-w-[700px] -rotate-[0.4deg] rounded-lg border border-[#e8d68a] bg-sticky-yellow p-4 shadow-sticky">
              <span
                className="tape absolute -top-2.5 left-8 h-5 w-16 -rotate-3"
                aria-hidden="true"
              />
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-ink uppercase">
                <Info size={13} strokeWidth={1.8} aria-hidden="true" className="text-ink-soft" />
                Scope note
              </p>
              <p className="mt-1.5 max-w-[68ch] font-serif text-[14.5px] leading-6 text-ink-soft">
                {study.caveat}
              </p>
            </div>
          ) : null}
          <div className="pb-10 lg:pb-12" />
        </Container>
      </header>

      <div className="pb-8 lg:pb-10">
        <Container>
          <div className="relative rotate-[0.4deg] rounded-2xl border border-line bg-card p-3 shadow-lift sm:p-4">
            <span
              className="tape absolute -top-3 left-10 h-[22px] w-20 -rotate-3"
              aria-hidden="true"
            />
            <span
              className="tape absolute -top-3 right-10 h-[22px] w-20 rotate-3"
              aria-hidden="true"
            />
            {visual}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-1.5 font-mono text-[11px] tracking-[0.08em] text-muted uppercase">
              <span>Fig. 01 — {study.figureLabel ?? "System view"}</span>
              <span>Scale / illustrative</span>
            </div>
          </div>
        </Container>
      </div>

      <Container>
        <div className="grid grid-cols-12">
          <aside className="col-span-3 hidden lg:block">
            <div className="sticky top-24 py-10">
              <p className="eyebrow">Contents</p>
              <CaseStudyToc sections={sections} />

              <div className="mt-8 border-t border-dashed border-line pt-4">
                <p className="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
                  Document
                </p>
                <p className="mt-2 font-mono text-[11px] text-ink uppercase">
                  CS-{project.index} / {project.name}
                </p>
                <p className="mt-1 font-mono text-[11px] tracking-[0.08em] text-muted uppercase">
                  {study.meta.status}
                </p>
              </div>
            </div>
          </aside>

          <div className="col-span-12 min-w-0 lg:col-span-9 lg:border-l lg:border-dashed lg:border-line-strong/60 lg:pl-10">
            <div className="py-10 lg:py-12">
              <CaseSection id="context" index="02" title="Context">
                <div className="max-w-[68ch] space-y-5 font-serif text-[16.5px] leading-[1.75] text-ink-soft">
                  {study.context.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </CaseSection>

              <CaseSection id="problem" index="03" title="Problem">
                <div className="max-w-[68ch] space-y-5 font-serif text-[16.5px] leading-[1.75] text-ink-soft">
                  {study.problem.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </CaseSection>

              <CaseSection id="constraints" index="04" title="Technical constraints">
                <ul className="border-y border-dashed border-line-strong/60">
                  {study.constraints.map((constraint, index) => (
                    <li
                      key={constraint}
                      className="grid grid-cols-[44px_minmax(0,1fr)] gap-3 border-b border-dashed border-line py-3.5 last:border-b-0"
                    >
                      <span className="font-mono text-[11px] tracking-[0.08em] text-sage-deep tabular-nums">
                        C.{String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-serif text-[15.5px] leading-7 text-ink-soft">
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
                <div className="space-y-6">
                  {study.decisions.map((decision, index) => (
                    <article
                      key={decision.title}
                      className="rounded-xl border border-line bg-card p-5 shadow-paper"
                    >
                      <div className="grid gap-3 sm:grid-cols-[44px_minmax(0,1fr)]">
                        <span className="font-mono text-[11px] tracking-[0.08em] text-sage-deep">
                          D.{String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-serif text-[18px] leading-6 font-medium tracking-[-0.01em] text-ink">
                            {decision.title}
                          </h3>
                          <p className="mt-2.5 max-w-[68ch] font-serif text-[15.5px] leading-[1.7] text-ink-soft">
                            {decision.body}
                          </p>
                          <div className="mt-4 rounded-lg border border-[#e8d68a] bg-[#fff6cf] p-3.5">
                            <p className="font-mono text-[11px] tracking-[0.12em] text-ink-soft uppercase">
                              Trade-off
                            </p>
                            <p className="mt-1 max-w-[66ch] font-serif text-[14px] leading-6 text-ink-soft">
                              {decision.tradeoff}
                            </p>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </CaseSection>

              <CaseSection id="tradeoffs" index="07" title="Cross-cutting trade-offs">
                <div className="grid gap-5 sm:grid-cols-2">
                  {study.tradeoffs.map((tradeoff, index) => (
                    <div
                      key={tradeoff.label}
                      className={`rounded-lg border p-5 shadow-sticky ${NOTE_STYLES[index % NOTE_STYLES.length]}`}
                    >
                      <h3 className="font-mono text-[11px] tracking-[0.1em] text-ink uppercase">
                        {tradeoff.label}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-6 text-ink-soft">
                        {tradeoff.body}
                      </p>
                    </div>
                  ))}
                </div>
              </CaseSection>

              <CaseSection id="implementation" index="08" title="Implementation">
                <dl className="grid gap-4 sm:grid-cols-2">
                  {study.implementation.map((item, index) => (
                    <div
                      key={item.label}
                      className={
                        "rounded-xl border border-line bg-card p-4 shadow-paper" +
                        (index === study.implementation.length - 1 &&
                        study.implementation.length % 2 === 1
                          ? " sm:col-span-2"
                          : "")
                      }
                    >
                      <div className="flex items-center justify-between gap-3">
                        <dt className="font-mono text-[11px] tracking-[0.1em] text-sage-deep uppercase">
                          {item.label}
                        </dt>
                        <span className="font-mono text-[11px] text-muted tabular-nums">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <dd className="mt-2 text-[13.5px] leading-6 text-ink-soft">
                        {item.body}
                      </dd>
                    </div>
                  ))}
                </dl>
              </CaseSection>

              <CaseSection id="results" index="09" title="Results">
                <div className="grid gap-4 lg:grid-cols-[230px_minmax(0,1fr)]">
                  <div className="flex flex-col justify-between rounded-xl border border-line bg-card p-5 shadow-lift">
                    <p className="eyebrow">{study.resultsLabel ?? "Recorded result"}</p>
                    <div className="mt-8">
                      <p className="handwritten text-[78px] leading-[0.85] text-sage-deep">
                        {study.resultMetric?.value ?? "—"}
                      </p>
                      <p className="mt-2 font-mono text-[11px] tracking-[0.08em] text-muted uppercase">
                        {study.resultMetric?.label ?? "No quantitative claim"}
                      </p>
                    </div>
                  </div>
                  <div className="rounded-xl border border-line bg-card p-5 shadow-paper">
                    <ul className="divide-y divide-dashed divide-line">
                      {study.results.map((result) => (
                        <li
                          key={result}
                          className="flex gap-3 py-3 first:pt-0 last:pb-0"
                        >
                          <span
                            className="mt-[10px] size-1.5 shrink-0 rounded-full bg-sage-deep"
                            aria-hidden="true"
                          />
                          <span className="font-serif text-[15px] leading-6 text-ink-soft">
                            {result}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CaseSection>

              <CaseSection id="improvements" index="10" title="What I would improve next">
                <ol className="border-y border-dashed border-line-strong/60">
                  {study.improvements.map((improvement, index) => (
                    <li
                      key={improvement}
                      className="grid grid-cols-[44px_minmax(0,1fr)] gap-3 border-b border-dashed border-line py-3.5 last:border-b-0"
                    >
                      <span className="font-mono text-[11px] tracking-[0.08em] text-sage-deep tabular-nums">
                        N.{String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-serif text-[15.5px] leading-7 text-ink-soft">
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
                <p className="mt-3 max-w-[60ch] font-serif text-[14px] leading-6 text-muted">
                  Tools used to build the system. Completed features are listed in
                  the implementation section; nothing here implies production
                  deployment.
                </p>
              </CaseSection>

              <CaseSection id="more-work" index="12" title="More work">
                <div className="grid gap-4 sm:grid-cols-2">
                  {others.map((other) => (
                    <div
                      key={other.slug}
                      className="flex flex-col rounded-xl border border-line bg-card p-5 shadow-paper transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lift"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[11px] text-sage-deep tabular-nums">
                          {other.index}
                        </span>
                        <span className="font-mono text-[11px] tracking-[0.06em] text-muted uppercase">
                          {other.discipline}
                        </span>
                      </div>
                      <h3 className="mt-4 handwritten text-[28px] leading-none text-ink">
                        {other.name}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-5 text-muted">
                        {other.subtitle}
                      </p>
                      <div className="mt-4">
                        {other.caseStudy ? (
                          <Link
                            href={`/work/${other.slug}/`}
                            prefetch={false}
                            className="group -my-1.5 inline-flex items-center gap-1.5 py-1.5 text-[13px] font-medium text-ink uppercase transition-colors hover:text-sage-deep"
                          >
                            Read case study
                            <ArrowUpRight
                              size={12}
                              aria-hidden="true"
                              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </Link>
                        ) : (
                          <span className="font-mono text-[11px] tracking-[0.08em] text-muted uppercase">
                            Case study forthcoming
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-line-strong/60 pt-5">
                  <Link
                    href="/"
                    className="group -my-1.5 inline-flex items-center gap-2 py-1.5 text-[14px] text-ink transition-colors hover:text-sage-deep"
                  >
                    <ArrowLeft
                      size={14}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className="transition-transform group-hover:-translate-x-0.5"
                    />
                    Return to index
                  </Link>
                  {next && next.slug !== project.slug ? (
                    <Link
                      href={`/work/${next.slug}/`}
                      prefetch={false}
                      className="group -my-1.5 inline-flex items-center gap-2 py-1.5 text-[13px] font-medium text-ink transition-colors hover:text-sage-deep"
                    >
                      <span className="font-mono text-[11px] tracking-[0.08em] text-muted uppercase">
                        Next case
                      </span>
                      {next.name}
                      <ArrowUpRight
                        size={13}
                        strokeWidth={1.7}
                        aria-hidden="true"
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  ) : null}
                </div>
              </CaseSection>
            </div>
          </div>
        </div>
      </Container>
    </article>
  );
}
