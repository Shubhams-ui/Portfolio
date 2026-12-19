import { ArrowUpRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { TechChip } from "@/components/ui/TechChip";
import { HoverLift } from "@/components/motion/HoverLift";
import { credentials } from "@/data/credentials";
import { site } from "@/lib/site";

export function Credentials() {
  return (
    <Section id="credentials" className="py-16 lg:py-24">
      <SectionHeader
        index="03"
        label="Education & certificates"
        title="Education"
        description="Certified foundations, applied in projects — six completed programmes across generative AI, data analysis and prompt engineering."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <Reveal className="h-full lg:col-span-5">
          <HoverLift
            rotate={-0.6}
            className="relative flex h-full flex-col rounded-xl border border-line bg-card p-6 shadow-lift"
          >
            <span
              className="tape absolute -top-3 left-8 h-[22px] w-20 -rotate-3"
              aria-hidden="true"
            />
            <p className="eyebrow">Degree</p>
            <h3 className="handwritten mt-2 text-[34px] leading-[0.95] text-ink">
              {site.education.degree}
            </h3>
            <p className="mt-2 font-serif text-[16px] leading-6 text-ink-soft">
              {site.education.institution}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <div className="rotate-1 rounded-lg border border-[#e8d68a] bg-sticky-yellow px-4 py-2.5 shadow-sticky">
                <p className="font-mono text-[11px] tracking-[0.12em] text-ink-soft uppercase">
                  Graduation
                </p>
                <p className="handwritten text-[30px] leading-none text-ink">
                  {site.education.graduation}
                </p>
              </div>
              <div className="-rotate-1 rounded-lg border border-[#bcd6c0] bg-sticky-mint px-4 py-2.5 shadow-sticky">
                <p className="font-mono text-[11px] tracking-[0.12em] text-ink-soft uppercase">
                  CGPA
                </p>
                <p className="handwritten text-[30px] leading-none text-ink">
                  {site.education.cgpa}
                </p>
              </div>
            </div>

            <p className="mt-5 font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
              {site.location.city}, {site.location.country}
            </p>

            <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
              <TechChip>Applied AI</TechChip>
              <TechChip>Computer vision</TechChip>
              <TechChip>Agentic AI</TechChip>
            </div>
          </HoverLift>
        </Reveal>

        <Reveal className="h-full lg:col-span-7" delay={100}>
          <HoverLift
            rotate={0.4}
            className="relative h-full rounded-xl border border-line bg-card p-5 shadow-lift sm:p-6"
          >
            <span
              className="tape absolute -top-3 right-10 h-[22px] w-20 rotate-3"
              aria-hidden="true"
            />
            <div className="flex items-baseline justify-between gap-3 border-b border-dashed border-line-strong/70 pb-3">
              <h3 className="font-mono text-[11px] tracking-[0.18em] text-ink uppercase">
                Certifications
              </h3>
              <span className="font-mono text-[11px] text-muted tabular-nums">
                {String(credentials.length).padStart(2, "0")} / 06
              </span>
            </div>

            <ol className="divide-y divide-dashed divide-line">
              {credentials.map((credential, index) => (
                <li key={`${credential.title}-${credential.issuer}`} className="flex items-start gap-3 py-3.5">
                  <span className="mt-0.5 w-5 shrink-0 font-mono text-[11px] text-muted tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      {credential.href ? (
                        <a
                          href={credential.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Verify ${credential.title} on Credly`}
                          className="group -my-1 inline-flex items-center gap-1 py-1 text-[14px] leading-5 font-medium text-ink transition-colors hover:text-sage-deep"
                        >
                          {credential.title}
                          <ArrowUpRight
                            size={12}
                            strokeWidth={1.7}
                            aria-hidden="true"
                            className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </a>
                      ) : (
                        <span className="text-[14px] leading-5 font-medium text-ink">
                          {credential.title}
                        </span>
                      )}
                      {credential.note ? (
                        <span className="rounded-full border border-line bg-paper px-2 py-0.5 font-mono text-[11px] tracking-[0.02em] text-ink-soft uppercase">
                          {credential.note}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 font-mono text-[11px] tracking-[0.06em] text-muted uppercase">
                      {credential.issuer}
                    </p>
                  </div>
                  <span className="mt-0.5 shrink-0 font-mono text-[11px] text-muted tabular-nums uppercase">
                    {credential.date}
                  </span>
                </li>
              ))}
            </ol>
          </HoverLift>
        </Reveal>
      </div>
    </Section>
  );
}
