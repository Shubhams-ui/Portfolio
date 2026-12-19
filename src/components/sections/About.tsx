import { Section, SectionHeader } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { AboutPortrait } from "@/components/ui/AboutPortrait";
import { RevealTilt } from "@/components/motion/RevealTilt";
import { HoverLift } from "@/components/motion/HoverLift";
import { site } from "@/lib/site";

const principles = [
  {
    index: "01",
    title: "Make state inspectable",
    body: "Explicit phases, typed contracts, visible signal state. If the system cannot show what it is doing, it cannot be debugged or trusted.",
  },
  {
    index: "02",
    title: "Keep the model behind a boundary",
    body: "A service contract makes the model replaceable and the product testable, instead of welding the two together.",
  },
  {
    index: "03",
    title: "Treat the interface as part of the system",
    body: "The demo is how the work is judged. It should explain what the model did, not decorate it.",
  },
];

const currentRows = [
  { label: "Based", value: `${site.location.city}, ${site.location.country}` },
  { label: "Studying", value: `B.Tech CSE · ${site.education.graduation}` },
  { label: "Focus", value: "Applied AI · Computer vision" },
  { label: "Status", value: "Open to internships" },
];

export function About() {
  return (
    <Section id="about" className="py-16 lg:py-24">
      <div className="grid grid-cols-12 gap-y-12 lg:gap-x-12">
        <div className="col-span-12 min-w-0 lg:col-span-7">
          <SectionHeader
            index="04"
            label="A little about me"
            title="About"
            description="I build the part after the model works — a product is a chain of handoffs: data, model, service, interface. Most of the engineering lives between them."
          />

          <Reveal className="mt-6" delay={100}>
            <div className="max-w-[58ch] space-y-5 font-serif text-[18px] leading-[1.7] text-ink-soft">
              <p>
                I&rsquo;m Shubham, a computer science undergraduate at{" "}
                {site.education.institution}, graduating in {site.education.graduation}.
                I work across the stack: training computer-vision models, exposing
                them through Python services, and building the React interfaces that
                put them in front of a user.
              </p>
              <p>
                Signal-IQ turns vehicle detections into signal timing. Kisan Saathi
                puts crop-disease prediction behind a phone upload. The AI Research
                Agent moves a research task from retrieval to an organised brief.
                Different domains, same concern: the model is one component, and the
                handoffs around it decide whether the system works.
              </p>
              <p>
                I care about systems that can be inspected &mdash; explicit phases,
                typed contracts, state you can see &mdash; and about interfaces that
                explain what the model did instead of asking for trust. I&rsquo;m
                currently looking for internships across applied AI, computer vision
                and full-stack engineering.
              </p>
            </div>
          </Reveal>

          <div className="mt-9">
            <Reveal>
              <p className="eyebrow">Working notes</p>
            </Reveal>
            <ul className="mt-3 grid gap-3 sm:grid-cols-3">
              {principles.map((principle, index) => (
                <li key={principle.title} className="h-full">
                  <Reveal className="h-full" delay={index * 80}>
                    <HoverLift
                      rotate={0}
                      className="h-full rounded-xl border border-line bg-card p-4 shadow-paper"
                    >
                      <span className="handwritten text-[24px] leading-none text-sage-deep">
                        {principle.index}
                      </span>
                      <h3 className="mt-1.5 font-serif text-[16px] leading-snug font-medium text-ink">
                        {principle.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-5 text-muted">{principle.body}</p>
                    </HoverLift>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="col-span-12 min-w-0 lg:col-span-5">
          <RevealTilt rotate={2} className="relative mx-auto max-w-[340px]">
            <figure className="rounded-md border border-line bg-card p-3 pb-4 shadow-lift">
              <span
                className="tape absolute -top-3 left-1/2 h-[22px] w-20 -translate-x-1/2 -rotate-2"
                aria-hidden="true"
              />
              <div className="overflow-hidden rounded-sm border border-line/70">
                <AboutPortrait className="block h-auto w-full" />
              </div>
              <figcaption className="mt-3 text-center">
                <p className="handwritten text-[24px] leading-none text-ink">
                  still sketching, still building
                </p>
                <p className="mt-1.5 font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
                  Fig. 02 — field notes
                </p>
              </figcaption>
            </figure>
          </RevealTilt>

          <Reveal delay={120}>
            <HoverLift
              rotate={-1}
              className="relative mx-auto mt-7 max-w-[340px] rounded-lg border border-[#e8d68a] bg-sticky-yellow p-4 shadow-sticky"
            >
              <span
                className="tape absolute -top-2.5 right-7 h-5 w-16 rotate-3"
                aria-hidden="true"
              />
              <p className="handwritten text-[26px] leading-none text-ink">Now</p>
              <dl className="mt-2 space-y-1.5 text-[13px]">
                {currentRows.map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-4">
                    <dt className="font-mono text-[11px] tracking-[0.08em] text-ink-soft uppercase">
                      {row.label}
                    </dt>
                    <dd className="text-right text-ink">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </HoverLift>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
