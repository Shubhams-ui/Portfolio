import { Section, SectionHeader } from "@/components/layout/Section";
import { capabilityGroups } from "@/data/capabilities";

export function Stack() {
  return (
    <Section id="stack" className="py-16 lg:py-24">
      <SectionHeader
        index="02"
        label="Stack"
        title="Grouped by what it does."
        description="Tools I reach for when a model has to become a service, and a service has to become an interface."
      />

      <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {capabilityGroups.map((group) => (
          <div key={group.title} className="flex flex-col bg-surface p-5">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-mono text-[9px] tracking-[0.12em] text-signal tabular-nums">
                {group.index}
              </span>
              <span className="font-mono text-[7.5px] tracking-[0.1em] text-muted/70 uppercase">
                {group.note}
              </span>
            </div>

            <h3 className="mt-6 text-[15px] font-medium tracking-[-0.01em] text-paper">
              {group.title}
            </h3>

            <dl className="mt-4 divide-y divide-line border-t border-line">
              {group.items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-baseline justify-between gap-3 py-2.5"
                >
                  <dt className="font-mono text-[10px] text-paper">{item.name}</dt>
                  <dd className="text-right font-mono text-[7.5px] tracking-[0.08em] text-muted uppercase">
                    {item.role}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-auto flex items-baseline justify-between gap-2 border-t border-line pt-3">
              <span className="shrink-0 font-mono text-[7px] tracking-[0.1em] text-muted/60 uppercase">
                Applied in
              </span>
              <span className="text-right font-mono text-[7.5px] tracking-[0.04em] text-muted">
                {group.appliedIn}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
