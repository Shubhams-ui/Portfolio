"use client";

import type { ReactNode } from "react";
import { m } from "motion/react";
import { useIntroDone } from "./MotionProvider";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

/**
 * Hero entrance, synced with the intro loader: opacity 0 / y 12 → 1 / 0
 * over 0.7 s easeOut with a 50 ms delay (same as the reference).
 */
export function HeroIntro({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const introDone = useIntroDone();
  const reduced = usePrefersReducedMotion();
  const visible = introDone || reduced;

  return (
    <m.div
      data-reveal="motion"
      className={className}
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={reduced ? { duration: 0 } : { duration: 0.7, ease: "easeOut", delay: 0.05 }}
    >
      {children}
    </m.div>
  );
}
