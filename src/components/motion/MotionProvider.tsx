"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { IntroLoader } from "./IntroLoader";

const IntroContext = createContext(false);

/** True once the intro overlay has started leaving (or was skipped). */
export function useIntroDone() {
  return useContext(IntroContext);
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const [introDone, setIntroDone] = useState(false);
  const handleReveal = useCallback(() => setIntroDone(true), []);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <IntroContext.Provider value={introDone}>
          <IntroLoader onReveal={handleReveal} />
          {children}
        </IntroContext.Provider>
      </MotionConfig>
    </LazyMotion>
  );
}
