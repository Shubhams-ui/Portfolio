"use client";

import type { ReactNode } from "react";
import { m } from "motion/react";
import { SPRING_HOVER } from "./easing";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

/**
 * Reference desk-item hover: scale 1.03, rotate +1.8°, y -3 with a
 * stiffness-340 / damping-18 spring. The item keeps its resting rotation.
 */
export function HoverLift({
  children,
  className,
  rotate = 0,
  scale = 1.03,
}: {
  children: ReactNode;
  className?: string;
  rotate?: number;
  scale?: number;
}) {
  const reduced = usePrefersReducedMotion();

  return (
    <m.div
      className={className}
      style={{ rotate }}
      whileHover={reduced ? undefined : { scale, rotate: rotate + 1.8, y: -3 }}
      transition={SPRING_HOVER}
    >
      {children}
    </m.div>
  );
}
