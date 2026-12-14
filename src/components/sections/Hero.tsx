import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { SignalController } from "@/components/visualizations/SignalController";
import { site } from "@/lib/site";

const capabilities = [
  { label: "Computer vision", detail: "YOLOv8 · PyTorch · detection" },
  { label: "Agentic AI", detail: "Research automation · workflows" },
  { label: "Full-stack", detail: "React · Next.js · TypeScript" },
  { label: "Backend", detail: "Python · FastAPI · MongoDB" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line py-3.5">
          <span className="flex items-center gap-2">
            <span className="size-1.5 bg-signal" aria-hidden="true" />
            <span className="font-mono text-[9px] tracking-[0.16em] text-paper uppercase">
              Available for internships
            </span>
          </span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[8.5px] tracking-[0.14em] text-muted uppercase">
            <span>
              {site.location.city}, {site.location.country}
            </span>
            <span aria-hidden="true" className="hidden h-3 w-px bg-line sm:block" />
            <span>{site.location.coordinates}</span>
            <span aria-hidden="true" className="hidden h-3 w-px bg-line md:block" />
            <span className="hidden md:inline">Index / 2026</span>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-y-12 pt-10 pb-14 lg:gap-x-8 lg:pt-14 lg:pb-20">
          <div className="col-span-12 min-w-0 lg:col-span-6 xl:col-span-7">
            <div className="enter-up">
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-signal" aria-hidden="true" />
                <p className="eyebrow text-paper">
                  Applied AI Engineer
                  <span aria-hidden="true" className="hidden sm:inline">
                    {" · "}
                  </span>
                  <span className="block sm:inline">
                    Computer Vision &amp; Agentic AI
                  </span>
                </p>
              </div>

              <h1
                id="hero-title"
                className="mt-6 text-[clamp(3.15rem,9vw,7rem)] leading-[0.86] font-medium tracking-[-0.055em] text-paper"
              >
                <span className="block">Shubham</span>
              </h1>

              <p className="mt-7 max-w-[56ch] text-[17px] leading-[1.65] text-muted sm:text-[18px]">
                Applied AI engineer working across the stack —{" "}
                <span className="text-paper">computer-vision pipelines</span>,
                Python services, agentic workflows and the interfaces that make
                model output usable.
              </p>
            </div>

            <dl className="mt-9 max-w-xl border-y border-line">
              <div className="grid grid-cols-[92px_1fr] gap-4 border-b border-line py-2.5">
                <dt className="font-mono text-[8.5px] tracking-[0.14em] text-muted uppercase">
                  Focus
                </dt>
                <dd className="text-[12px] leading-5 text-paper">
                  Applied AI · Computer vision · Agentic AI
                </dd>
              </div>
              <div className="grid grid-cols-[92px_1fr] gap-4 border-b border-line py-2.5">
                <dt className="font-mono text-[8.5px] tracking-[0.14em] text-muted uppercase">
                  Education
                </dt>
                <dd className="text-[12px] leading-5 text-paper">
                  B.Tech CSE · ABES Engineering College
                </dd>
              </div>
              <div className="grid grid-cols-[92px_1fr] gap-4 py-2.5">
                <dt className="font-mono text-[8.5px] tracking-[0.14em] text-muted uppercase">
                  Graduation
                </dt>
                <dd className="text-[12px] leading-5 text-paper">
                  2028 · CGPA {site.education.cgpa}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/work/signal-iq/"
                prefetch={false}
                className="group inline-flex h-10 items-center gap-2 bg-signal px-4 text-[12px] font-medium text-ink transition-colors duration-150 hover:bg-[#74efb8]"
              >
                Read the Signal-IQ case study
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.9}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
              <ResumeButton />
              <SocialLinks className="sm:ml-1" />
            </div>
          </div>

          <div className="col-span-12 min-w-0 lg:col-span-6 xl:col-span-5">
            <div className="enter-up [animation-delay:90ms]">
              <div className="max-w-[560px]">
                <SignalController />
              </div>
              <div className="mt-2.5 flex max-w-[560px] flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <p className="font-mono text-[8px] tracking-[0.12em] text-muted/70 uppercase">
                  Simulation only · Not connected to live traffic infrastructure
                </p>
                <span
                  className="font-mono text-[8px] tracking-[0.12em] text-muted/50"
                  aria-hidden="true"
                >
                  4-WAY / 001
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>

      <div className="border-t border-line">
        <Container>
          <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
            {capabilities.map((capability) => (
              <div key={capability.label} className="bg-ink py-4 pr-4">
                <p className="font-mono text-[8.5px] tracking-[0.14em] text-signal uppercase">
                  {capability.label}
                </p>
                <p className="mt-1.5 text-[11.5px] leading-5 text-muted">
                  {capability.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
