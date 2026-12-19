import { ArrowUp } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SignalDoodle } from "@/components/ui/SignalDoodle";
import { PaperPlane, Sparkle } from "@/components/ui/Doodles";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative mt-8 overflow-hidden">
      <Container>
        <div className="relative py-14 lg:py-20">
          <Reveal className="mx-auto max-w-[760px] text-center">
            <p className="eyebrow">Fig. 03 — a little signal</p>
            <h2 className="handwritten mt-2 text-[clamp(2.75rem,6vw,4.25rem)] leading-[0.95] text-ink">
              Green time goes where the queue is.
            </h2>
            <p className="mx-auto mt-4 max-w-[56ch] font-serif text-[16px] leading-[1.7] text-ink-soft">
              The whole idea behind Signal-IQ in one doodle: watch the approach with
              the longest queue, give it green, then move on. Click the lamps to
              cycle the phase — this one is a toy, not traffic infrastructure.
            </p>
            <SignalDoodle />
          </Reveal>

          <PaperPlane className="absolute top-14 left-[6%] hidden size-9 -rotate-12 text-sage-deep/70 md:block" />
          <PaperPlane className="absolute top-28 right-[8%] hidden size-7 rotate-12 text-sage-deep/60 md:block" />
          <Sparkle className="absolute top-10 right-[16%] hidden size-5 text-sage-deep/70 md:block" />
        </div>
      </Container>

      <div className="relative h-40 select-none sm:h-52" aria-hidden="true">
        <div className="absolute top-1 right-[14%] size-20 rounded-full bg-[#f4c6a5] opacity-80 sm:size-24" />
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-full w-full"
        >
          <path
            d="M0 186C180 108 330 128 520 168C700 206 830 88 1020 120C1190 148 1310 176 1440 140V240H0Z"
            fill="#ebe5d8"
          />
          <path
            d="M0 212C240 166 420 196 640 208C900 222 1080 156 1280 178C1360 186 1410 196 1440 192V240H0Z"
            fill="#dbe4d3"
          />
          <path
            d="M0 230C300 214 620 226 880 230C1120 234 1300 220 1440 224V240H0Z"
            fill="#c7d5be"
          />
        </svg>
      </div>

      <div className="border-t border-line/80 bg-paper">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5 font-mono text-[11px] tracking-[0.06em] text-muted uppercase">
            <p className="flex items-center gap-2">
              <span className="handwritten text-[22px] leading-none tracking-normal text-ink normal-case">
                {site.name}
              </span>
              <span className="text-muted" aria-hidden="true">
                /
              </span>
              © {site.year}
            </p>
            <p className="hidden font-serif text-[13px] tracking-normal text-ink-soft normal-case md:block">
              {site.build}
            </p>
            <a
              href="#main"
              className="group -my-2 inline-flex items-center gap-1.5 py-2 transition-colors hover:text-ink"
            >
              back to top
              <ArrowUp
                size={11}
                strokeWidth={1.7}
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </Container>
      </div>
    </footer>
  );
}
