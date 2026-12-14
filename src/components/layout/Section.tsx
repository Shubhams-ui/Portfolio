import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

export function Section({
  id,
  children,
  className,
  bordered = true,
  ariaLabel,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  bordered?: boolean;
  ariaLabel?: string;
}) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn(
        "scroll-mt-16",
        bordered && "border-t border-line",
        className,
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  id,
}: {
  index: string;
  label: string;
  title: string;
  description?: string;
  id?: string;
}) {
  return (
    <div className="grid grid-cols-12 gap-y-6 md:gap-x-6">
      <div className="col-span-12 flex min-w-0 items-center gap-3 md:col-span-4">
        <span className="font-mono text-[10px] tracking-[0.16em] text-signal tabular-nums">
          {index}
        </span>
        <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
        <span className="eyebrow">{label}</span>
      </div>
      <div className="col-span-12 min-w-0 md:col-span-8">
        <h2
          id={id}
          className="text-2xl font-medium tracking-[-0.03em] text-paper sm:text-3xl"
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted">{description}</p>
        ) : null}
      </div>
    </div>
  );
}
