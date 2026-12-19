"use client";

import type { ReactNode } from "react";
import { m } from "motion/react";
import { cn } from "@/lib/utils";
import { EASE_REVEAL } from "@/components/motion/easing";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

/**
 * Scroll-triggered fade-up reveal (opacity 0 / y 18 → visible, 0.8 s on the
 * reference reveal curve, once). `delay` is in milliseconds.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  duration = 0.8,
  amount = 0.2,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  amount?: number;
}) {
  const reduced = usePrefersReducedMotion();

  return (
    <m.div
      data-reveal="motion"
      className={cn(className)}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{
        duration: reduced ? 0 : duration,
        ease: EASE_REVEAL,
        delay: reduced ? 0 : delay / 1000,
      }}
    >
      {children}
    </m.div>
  );
}
