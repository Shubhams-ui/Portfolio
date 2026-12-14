import { Section } from "@/components/layout/Section";

const metrics = [
  {
    value: "03",
    label: "AI systems built",
    note: "Signal-IQ · Kisan Saathi · Research Agent",
    size: "number",
  },
  {
    value: "78",
    label: "Backend tests",
    note: "76 passing · 0 failures",
    size: "number",
  },
  {
    value: "06",
    label: "Certifications",
    note: "Applied AI · data · prompt engineering",
    size: "number",
  },
  {
    value: "YOLOv8 + PyTorch",
    label: "Core stack",
    note: "Detection and model training",
    size: "stack",
  },
] as const;

export function Metrics() {
  return (
    <Section className="py-10 lg:py-12" ariaLabel="Portfolio metrics">
      <dl className="grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="flex min-h-[128px] flex-col justify-between bg-ink p-4 sm:p-5"
          >
            <dt className="font-mono text-[8px] tracking-[0.14em] text-muted uppercase">
              {metric.label}
            </dt>
            <dd className="mt-8">
              <p
                className={
                  metric.size === "number"
                    ? "font-mono text-[40px] leading-none tracking-[-0.04em] text-paper tabular-nums"
                    : "text-[19px] leading-tight font-medium tracking-[-0.02em] text-paper"
                }
              >
                {metric.value}
              </p>
              <p className="mt-2 text-[10px] leading-4 text-muted">{metric.note}</p>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
