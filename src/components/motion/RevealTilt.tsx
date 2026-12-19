"use client";

import type { ReactNode } from "react";
import { m } from "motion/react";
import { EASE_REVEAL, SPRING_HOVER } from "./easing";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

/**
 * Reference collage reveal: x -140, y 90, rotate -14°, scale 0.8, opacity 0 →
 * rest, over 1.6 s on [.22, 1, .36, 1] once 50 % visible. Also gets the
 * reference hover spring once revealed.
 */
export function RevealTilt({
  children,
  className,
  rotate = 0,
}: {
  children: ReactNode;
  className?: string;
  rotate?: number;
}) {
  const reduced = usePrefersReducedMotion();

  return (
    <m.div
      data-reveal="motion"
      className={className}
      initial={reduced ? false : { x: -140, y: 90, rotate: rotate - 14, scale: 0.8, opacity: 0 }}
      whileInView={{ x: 0, y: 0, rotate, scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 1.6, ease: EASE_REVEAL }}
      whileHover={
        reduced
          ? undefined
          : { scale: 1.03, rotate: rotate + 1.8, y: -3, transition: SPRING_HOVER }
      }
    >
      {children}
    </m.div>
  );
}
