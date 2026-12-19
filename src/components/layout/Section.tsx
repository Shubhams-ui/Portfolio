"use client";

import type { ReactNode } from "react";
import { m, type Variants } from "motion/react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

export function Section({
  id,
  children,
  className,
  ariaLabel,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn("scroll-mt-16", className)}
    >
      <Container>{children}</Container>
    </section>
  );
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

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
    <m.div
      data-reveal="motion"
      className="max-w-[720px]"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
      }}
    >
      <m.p className="eyebrow" variants={fadeUp}>
        <span className="mr-2 text-sage-deep">{index}</span>
        {label}
      </m.p>
      <m.h2
        id={id}
        className="handwritten mt-2 text-[clamp(2.9rem,5.5vw,4rem)] leading-[0.95] text-ink"
        variants={fadeUp}
      >
        {title}
      </m.h2>
      {description ? (
        <m.p
          className="mt-3 max-w-[62ch] font-serif text-[17px] leading-[1.65] text-ink-soft"
          variants={fadeUp}
        >
          {description}
        </m.p>
      ) : null}
    </m.div>
  );
}
