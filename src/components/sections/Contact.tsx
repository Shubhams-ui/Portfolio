import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { HoverLift } from "@/components/motion/HoverLift";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const channels = [
  {
    label: "GitHub",
    value: "Shubhams-ui",
    href: site.github,
    Icon: GitHubIcon,
    tile: "bg-sticky-mint",
    external: true,
  },
  {
    label: "LinkedIn",
    value: "shubhamssinghs",
    href: site.linkedin,
    Icon: LinkedInIcon,
    tile: "bg-sticky-yellow",
    external: true,
  },
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    Icon: Mail,
    tile: "bg-sticky-pink",
    external: false,
  },
  {
    label: "Resume",
    value: "PDF · opens in a new tab",
    href: site.resume.href,
    Icon: FileText,
    tile: "bg-sticky-beige",
    external: true,
  },
];

export function Contact() {
  return (
    <Section id="contact" className="py-16 lg:py-24">
      <SectionHeader
        index="05"
        label="Say hello"
        title="Contact"
        description="Reach out any time — if you are hiring for applied AI, computer vision or full-stack engineering, email is the fastest path. I am based in Ghaziabad and open to remote or on-site work."
      />

      <div className="mt-10 grid grid-cols-12 gap-6 lg:gap-x-10">
        <div className="col-span-12 min-w-0 lg:col-span-7">
          <Reveal className="h-full">
            <HoverLift
              rotate={-0.8}
              className="relative max-w-[500px] rounded-xl border border-line bg-card p-6 shadow-lift"
            >
              <span
                className="tape absolute -top-3 left-8 h-[22px] w-20 -rotate-3"
                aria-hidden="true"
              />
              <p className="eyebrow">Email</p>
              <a
                href={`mailto:${site.email}`}
                className="group mt-2 inline-flex items-start gap-2 font-display text-[clamp(1.6rem,3.2vw,2.35rem)] leading-none font-semibold text-ink transition-colors hover:text-sage-deep"
              >
                <span className="[overflow-wrap:anywhere]">{site.email}</span>
                <ArrowUpRight
                  size={20}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="mt-1 shrink-0 transition-transform duration-150 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
              <p className="mt-4 font-serif text-[15px] leading-6 text-ink-soft">
                Mail opens in your default client — mention the role or just say hi.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] tracking-[0.08em] text-muted uppercase">
                <span>
                  {site.location.city}, {site.location.country}
                </span>
                <span>{site.location.coordinates}</span>
                <span className="flex items-center gap-1.5 text-sage-deep">
                  <span className="size-1.5 rounded-full bg-sage-deep" aria-hidden="true" />
                  Available for internships
                </span>
              </div>
            </HoverLift>
          </Reveal>
        </div>

        <div className="col-span-12 min-w-0 lg:col-span-5">
          <div className="grid h-full gap-3 sm:grid-cols-2">
            {channels.map(({ label, value, href, Icon, tile, external }, index) => (
              <Reveal key={label} className="h-full" delay={index * 70}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="group flex h-full items-center gap-3 rounded-xl border border-line bg-card px-4 py-3.5 shadow-paper transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <span
                    className={cn(
                      "grid size-10 shrink-0 place-items-center rounded-lg border border-ink/10 text-ink",
                      tile,
                    )}
                  >
                    <Icon className="size-[16px]" strokeWidth={1.6} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-[15px] leading-5 font-medium text-ink">
                      {label}
                    </span>
                    <span
                      className="block truncate font-mono text-[11px] leading-4 text-muted"
                      title={value}
                    >
                      {value}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
