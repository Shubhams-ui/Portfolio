import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { HoverLift } from "@/components/motion/HoverLift";

const metrics = [
  {
    value: "03",
    label: "AI systems built",
    note: "Signal-IQ · Kisan Saathi · Research Agent",
    card: "border-[#e8d68a] bg-sticky-yellow",
    tape: "-rotate-3",
    rotate: -1,
  },
  {
    value: "78",
    label: "Backend tests",
    note: "76 passing · 0 failures",
    card: "border-[#bcd6c0] bg-sticky-mint",
    tape: "rotate-2",
    rotate: 0.8,
  },
  {
    value: "06",
    label: "Certifications",
    note: "Applied AI · data · prompt engineering",
    card: "border-[#efc6c4] bg-sticky-pink",
    tape: "-rotate-1",
    rotate: -0.6,
  },
];

export function Metrics() {
  return (
    <Section className="py-6 lg:py-8" ariaLabel="Portfolio metrics">
      <ul className="grid gap-5 sm:grid-cols-3">
        {metrics.map((metric, index) => (
          <li key={metric.label} className="h-full">
            <Reveal className="h-full" delay={index * 90}>
              <HoverLift
                rotate={metric.rotate}
                className={`relative h-full rounded-lg border p-5 shadow-sticky ${metric.card}`}
              >
                <span
                  className={`tape absolute -top-2.5 left-7 h-5 w-16 ${metric.tape}`}
                  aria-hidden="true"
                />
                <p className="font-mono text-[11px] tracking-[0.14em] text-ink-soft uppercase">
                  {metric.label}
                </p>
                <p className="handwritten mt-2 text-[58px] leading-none text-ink">
                  {metric.value}
                </p>
                <p className="mt-1.5 font-serif text-[15px] leading-5 text-ink-soft">
                  {metric.note}
                </p>
              </HoverLift>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
