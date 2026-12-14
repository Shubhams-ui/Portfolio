import { ArrowUpRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/layout/Section";
import { TechChip } from "@/components/ui/TechChip";
import { credentials } from "@/data/credentials";
import { site } from "@/lib/site";

export function Credentials() {
  return (
    <Section id="credentials" className="py-16 lg:py-24">
      <SectionHeader
        index="03"
        label="Credentials"
        title="Certified foundations, applied in projects."
        description="Six completed programmes across generative AI, data analysis and prompt engineering."
      />

      <div className="mt-10 grid gap-px border border-line bg-line lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)]">
        <div className="flex flex-col bg-surface p-5 sm:p-6">
          <div className="flex items-baseline justify-between gap-3">
            <span className="font-mono text-[9px] tracking-[0.12em] text-signal">
              Education
            </span>
            <span className="font-mono text-[7.5px] tracking-[0.1em] text-muted/70 uppercase">
              Degree
            </span>
          </div>

          <h3 className="mt-7 max-w-[22ch] text-lg leading-6 font-medium tracking-[-0.02em] text-paper">
            {site.education.degree}
          </h3>
          <p className="mt-2 text-[12.5px] leading-5 text-muted">
            {site.education.institution}
          </p>

          <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
            <TechChip>Applied AI</TechChip>
            <TechChip>Computer vision</TechChip>
            <TechChip>Agentic AI</TechChip>
          </div>

          <dl className="mt-auto grid grid-cols-2 gap-px border border-line bg-line pt-0">
            <div className="bg-surface px-3 py-3">
              <dt className="font-mono text-[7.5px] tracking-[0.12em] text-muted uppercase">
                Graduation
              </dt>
              <dd className="mt-1 font-mono text-[12px] text-paper">
                {site.education.graduation}
              </dd>
            </div>
            <div className="bg-surface px-3 py-3">
              <dt className="font-mono text-[7.5px] tracking-[0.12em] text-muted uppercase">
                CGPA
              </dt>
              <dd className="mt-1 font-mono text-[12px] text-paper">
                {site.education.cgpa}
              </dd>
            </div>
          </dl>

          <p className="mt-4 font-mono text-[7.5px] tracking-[0.1em] text-muted/70 uppercase">
            {site.location.city}, {site.location.country}
          </p>
        </div>

        <div className="bg-surface">
          <div className="flex items-baseline justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
            <span className="font-mono text-[9px] tracking-[0.12em] text-paper uppercase">
              Certifications
            </span>
            <span className="font-mono text-[8px] tracking-[0.1em] text-muted uppercase tabular-nums">
              {String(credentials.length).padStart(2, "0")} / 06
            </span>
          </div>

          <ol>
            {credentials.map((credential, index) => (
              <li
                key={`${credential.title}-${credential.issuer}`}
                className="border-b border-line last:border-b-0"
              >
                <div className="flex items-start gap-3 px-4 py-3 sm:px-5">
                  <span className="mt-0.5 w-5 shrink-0 font-mono text-[8px] tracking-[0.1em] text-muted/70 tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      {credential.href ? (
                        <a
                          href={credential.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Verify ${credential.title} on Credly`}
                          className="group inline-flex items-center gap-1 py-0.5 text-[12.5px] leading-5 text-paper transition-colors hover:text-signal"
                        >
                          {credential.title}
                          <ArrowUpRight
                            size={11}
                            strokeWidth={1.6}
                            aria-hidden="true"
                            className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </a>
                      ) : (
                        <span className="text-[12.5px] leading-5 text-paper">
                          {credential.title}
                        </span>
                      )}
                      {credential.note ? (
                        <span className="border border-line px-1.5 py-0.5 font-mono text-[7px] tracking-[0.08em] text-muted uppercase">
                          {credential.note}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-0.5 font-mono text-[8px] tracking-[0.1em] text-muted uppercase">
                      {credential.issuer}
                    </p>
                  </div>
                  <span className="mt-0.5 shrink-0 font-mono text-[8px] tracking-[0.08em] text-muted/70 tabular-nums uppercase">
                    {credential.date}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
