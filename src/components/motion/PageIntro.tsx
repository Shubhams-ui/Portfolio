"use client";

import type { ReactNode } from "react";
import { m } from "motion/react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

/** Page header entrance used on case studies (0.7 s easeOut, y 12 → 0). */
export function PageIntro({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();

  return (
    <m.div
      data-reveal="motion"
      className={className}
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduced ? { duration: 0 } : { duration: 0.7, ease: "easeOut", delay: 0.05 }}
    >
      {children}
    </m.div>
  );
}
