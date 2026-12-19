import Link from "next/link";
import { ArrowUpRight, Layers, ScanEye, Server, Sparkles } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { SignalController } from "@/components/visualizations/SignalController";
import {
  PaperPlane,
  Scissors,
  Sparkle,
  Squiggle,
} from "@/components/ui/Doodles";
import { HeroIntro } from "@/components/motion/HeroIntro";
import { HoverLift } from "@/components/motion/HoverLift";
import { HeroTypewriter } from "./HeroTypewriter";
import { site } from "@/lib/site";

const capabilities = [
  { label: "Computer vision", detail: "YOLOv8 · PyTorch · detection", Icon: ScanEye },
  { label: "Agentic AI", detail: "Research automation · workflows", Icon: Sparkles },
  { label: "Full-stack", detail: "React · Next.js · TypeScript", Icon: Layers },
  { label: "Backend", detail: "Python · FastAPI · MongoDB", Icon: Server },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <Container>
        <HeroIntro className="grid grid-cols-12 items-center gap-y-14 pt-8 pb-2 lg:gap-x-10 lg:pt-12">
          <div className="col-span-12 min-w-0 lg:col-span-6">
            <p className="flex items-center gap-2 handwritten text-[32px] leading-none text-ink-soft">
              <Sparkle className="size-5 text-sage-deep" />
              Hello, I&rsquo;m
            </p>
            <h1
              id="hero-title"
              className="handwritten mt-1 text-[clamp(4.5rem,12vw,8.75rem)] leading-[0.85] text-ink"
            >
              Shubham
            </h1>

            <div className="mt-5">
              <HeroTypewriter className="min-h-[1.5em] font-mono text-[12.5px] leading-5 text-ink-soft sm:text-[13px]" />
              <Squiggle className="mt-2 h-2.5 w-40 text-sage-deep/70" />
            </div>

            <p className="mt-5 max-w-[46ch] font-serif text-[18px] leading-[1.65] text-ink-soft">
              Applied AI engineer working across the stack —{" "}
              <span className="text-ink">computer-vision pipelines</span>, Python
              services, agentic workflows and the interfaces that make model
              output usable.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/work/signal-iq/"
                prefetch={false}
                className="group inline-flex h-11 items-center gap-2 rounded-full border border-ink bg-ink px-5 text-[13px] font-medium text-paper shadow-lift transition-all duration-150 hover:-translate-y-0.5 hover:bg-ink-soft"
              >
                Read the Signal-IQ case study
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.9}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
              <ResumeButton variant="outline" />
              <SocialLinks className="sm:ml-1" />
            </div>

            <HoverLift
              rotate={-1}
              className="relative mt-8 inline-block rounded-md border border-[#e8d68a] bg-sticky-yellow px-4 py-2.5 shadow-sticky"
            >
              <span
                className="tape absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-2"
                aria-hidden="true"
              />
              <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] font-medium tracking-[0.1em] text-ink uppercase">
                <span className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-sage-deep" aria-hidden="true" />
                  Available for internships
                </span>
                <span className="text-ink-soft">
                  · {site.location.city}, {site.location.country}
                </span>
              </p>
            </HoverLift>
          </div>

          <div className="col-span-12 min-w-0 lg:col-span-6">
            <div className="relative mx-auto w-full max-w-[560px] lg:mr-0 lg:ml-auto">
              <PaperPlane className="absolute -top-8 -left-2 hidden size-9 -rotate-12 text-sage-deep/80 lg:block" />
              <Sparkle className="absolute top-12 -right-5 hidden size-6 text-sage-deep lg:block" />

              <figure className="relative rotate-[1.1deg] rounded-2xl border border-line bg-card p-3 shadow-lift sm:p-3.5">
                <span
                  className="tape absolute -top-3 left-7 h-[22px] w-[74px] -rotate-6"
                  aria-hidden="true"
                />
                <span
                  className="tape absolute -top-3 right-7 h-[22px] w-[74px] rotate-3"
                  aria-hidden="true"
                />
                <SignalController />
                <figcaption className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1 px-1.5 pt-3 font-mono text-[11px] leading-4 tracking-[0.04em] text-muted uppercase">
                  <span>Fig. 01 — Adaptive signal control · live simulation</span>
                  <span>Not connected to live traffic infrastructure</span>
                </figcaption>
              </figure>

              <HoverLift
                rotate={-4}
                className="absolute -bottom-14 -left-3 hidden w-[156px] rounded-md border border-[#bcd6c0] bg-sticky-mint p-3.5 shadow-sticky sm:block"
              >
                <span
                  className="tape absolute -top-2.5 left-1/2 h-5 w-14 -translate-x-1/2 -rotate-2"
                  aria-hidden="true"
                />
                <p className="handwritten text-[26px] leading-none text-ink">3 systems</p>
                <p className="mt-1 font-mono text-[11px] leading-4 text-ink-soft uppercase">
                  built end to end
                </p>
              </HoverLift>
            </div>
          </div>
        </HeroIntro>

        <div className="relative mt-20 border-t border-dashed border-line-strong">
          <span className="absolute -top-3 left-5 grid size-6 place-items-center rounded-full bg-paper text-ink-soft">
            <Scissors className="size-4 -rotate-6" />
          </span>
          <p className="pt-5 text-center font-mono text-[11px] tracking-[0.32em] text-ink-soft uppercase">
            Keep building · keep learning
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-8 py-9 sm:grid-cols-4">
          {capabilities.map(({ label, detail, Icon }) => (
            <div key={label} className="flex flex-col items-center text-center">
              <span className="grid size-11 place-items-center rounded-full border border-line bg-card text-sage-deep shadow-paper">
                <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <dt className="mt-2.5 font-mono text-[11px] tracking-[0.14em] text-ink uppercase">
                {label}
              </dt>
              <dd className="mt-1 text-[12px] leading-4 text-muted">{detail}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
