import { Section, SectionHeader } from "@/components/layout/Section";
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

export function About() {
  return (
    <Section id="about" className="py-16 lg:py-24">
      <SectionHeader
        index="04"
        label="About"
        title="I build the part after the model works."
        description="A product is a chain of handoffs — data, model, service, interface. Most of the engineering lives between them."
      />

      <div className="mt-10 grid grid-cols-12 gap-y-10 md:gap-x-8">
        <div className="col-span-12 min-w-0 md:col-span-7">
          <div className="max-w-[62ch] space-y-5 text-[14.5px] leading-7 text-paper/80">
            <p>
              I&rsquo;m Shubham, a computer science undergraduate at{" "}
              {site.education.institution}, graduating in {site.education.graduation}.
              I work across the stack: training computer-vision models, exposing
              them through Python services, and building the React interfaces that
              put them in front of a user.
            </p>
            <p>
              Signal-IQ turns vehicle detections into signal timing. Kisan Saathi puts
              crop-disease prediction behind a phone upload. The AI Research Agent
              moves a research task from retrieval to an organised brief. Different
              domains, same concern: the model is one component, and the handoffs
              around it decide whether the system works.
            </p>
            <p>
              I care about systems that can be inspected &mdash; explicit phases, typed
              contracts, state you can see &mdash; and about interfaces that explain what
              the model did instead of asking for trust. I&apos;m currently looking for
              internships across applied AI, computer vision and full-stack
              engineering.
            </p>
          </div>
        </div>

        <div className="col-span-12 min-w-0 md:col-span-5">
          <div className="border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <span className="font-mono text-[9px] tracking-[0.14em] text-paper uppercase">
                Current
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-1.5 bg-signal" aria-hidden="true" />
                <span className="font-mono text-[7.5px] tracking-[0.1em] text-muted uppercase">
                  Available
                </span>
              </span>
            </div>

            <dl className="divide-y divide-line">
              {[
                { label: "Based", value: `${site.location.city}, ${site.location.country}` },
                { label: "Studying", value: `B.Tech CSE · ${site.education.graduation}` },
                { label: "CGPA", value: site.education.cgpa },
                { label: "Focus", value: "Applied AI · Computer vision" },
                { label: "Status", value: "Open to internships" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-4 px-4 py-2.5"
                >
                  <dt className="font-mono text-[7.5px] tracking-[0.12em] text-muted uppercase">
                    {row.label}
                  </dt>
                  <dd className="text-right font-mono text-[9.5px] text-paper">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-6">
            <p className="eyebrow">Principles</p>
            <ol className="mt-3 border-t border-line">
              {principles.map((principle) => (
                <li
                  key={principle.title}
                  className="border-b border-line py-3"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[8px] tracking-[0.1em] text-signal tabular-nums">
                      {principle.index}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[12.5px] leading-5 font-medium text-paper">
                        {principle.title}
                      </h3>
                      <p className="mt-1 text-[11px] leading-5 text-muted">
                        {principle.body}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </Section>
  );
}
