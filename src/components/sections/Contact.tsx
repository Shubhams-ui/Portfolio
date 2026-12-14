import { ArrowUpRight, Mail } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { site } from "@/lib/site";

const channels = [
  { label: "GitHub", value: "Shubhams-ui", href: site.github, Icon: GitHubIcon },
  {
    label: "LinkedIn",
    value: "shubhamssinghs",
    href: site.linkedin,
    Icon: LinkedInIcon,
  },
];

export function Contact() {
  return (
    <Section id="contact" className="py-16 lg:py-24">
      <div className="grid grid-cols-12 gap-y-10 md:gap-x-8">
        <div className="col-span-12 min-w-0 md:col-span-7">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.16em] text-signal tabular-nums">
              05
            </span>
            <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
            <span className="eyebrow">Contact</span>
          </div>

          <h2 className="mt-6 max-w-[18ch] text-3xl leading-[1.05] font-medium tracking-[-0.04em] text-paper sm:text-4xl lg:text-5xl">
            Open to applied AI, computer vision and full-stack roles.
          </h2>

          <p className="mt-5 max-w-[48ch] text-[14px] leading-7 text-muted">
            If you are hiring for applied AI, computer vision or full-stack
            engineering, email is the fastest path. I am based in Ghaziabad and
            open to remote or on-site work.
          </p>

          <div className="mt-9 border-t border-line pt-6">
            <p className="eyebrow">Email</p>
            <a
              href={`mailto:${site.email}`}
              className="group mt-2 inline-flex max-w-full items-center gap-2.5 text-[clamp(1.25rem,4vw,2.75rem)] leading-tight font-medium tracking-[-0.035em] text-paper transition-colors hover:text-signal"
            >
              <span className="break-all">{site.email}</span>
              <ArrowUpRight
                size={22}
                strokeWidth={1.5}
                aria-hidden="true"
                className="shrink-0 transition-transform duration-150 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="font-mono text-[8.5px] tracking-[0.12em] text-muted uppercase">
              {site.location.city}, {site.location.country}
            </span>
            <span className="font-mono text-[8.5px] tracking-[0.12em] text-muted uppercase">
              {site.location.coordinates}
            </span>
            <span className="flex items-center gap-2 font-mono text-[8.5px] tracking-[0.12em] text-signal uppercase">
              <span className="size-1.5 bg-signal" aria-hidden="true" />
              Available for internships
            </span>
          </div>
        </div>

        <div className="col-span-12 min-w-0 md:col-span-5">
          <div className="border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <span className="font-mono text-[9px] tracking-[0.14em] text-paper uppercase">
                Direct
              </span>
              <span className="font-mono text-[7.5px] tracking-[0.1em] text-muted uppercase">
                Channels
              </span>
            </div>

            <div className="divide-y divide-line">
              <a
                href={`mailto:${site.email}`}
                className="group flex items-center justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-white/[0.03]"
              >
                <span className="flex items-center gap-2.5 text-[12px] text-paper">
                  <Mail size={14} strokeWidth={1.6} aria-hidden="true" className="text-muted" />
                  Email
                </span>
                <span className="font-mono text-[8px] tracking-[0.08em] text-muted uppercase">
                  primary
                </span>
              </a>

              {channels.map(({ label, value, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-white/[0.03]"
                >
                  <span className="flex items-center gap-2.5 text-[12px] text-paper">
                    <Icon className="size-[14px] text-muted" strokeWidth={1.6} />
                    {label}
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-[8px] tracking-[0.08em] text-muted uppercase">
                    {value}
                    <ArrowUpRight
                      size={10}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className="text-muted/60 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </a>
              ))}
            </div>

            <div className="border-t border-line p-4">
              <ResumeButton className="w-full" />
              <p className="mt-3 text-[10px] leading-4 text-muted">
                Opens the PDF in a new tab, where you can download or print it.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
