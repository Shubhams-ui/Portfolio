"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import { PaperPlane } from "@/components/ui/Doodles";
import { EASE_FLY, EASE_REVEAL, INTRO_MIN_MS, INTRO_STEP_MS } from "./easing";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

/**
 * Home-page intro overlay, matching the reference loader:
 * rotating uppercase greeting every 533 ms, floating paper pieces, a
 * progress rule and a blinking caret. Runs for 2.4 s (max 4.8 s), then exits
 * with opacity 0 / scale 1.03 over 0.7 s while the hero animates in.
 */
const GREETINGS = [
  "hello",
  "ciao",
  "hola",
  "bonjour",
  "नमस्ते",
  "こんにちは",
  "01001000 01001001",
  "你好",
  "Olá",
];

export function IntroLoader({ onReveal }: { onReveal: () => void }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const reduced = usePrefersReducedMotion();
  const [show, setShow] = useState(isHome);
  const [greet, setGreet] = useState(0);
  const revealed = useRef(false);
  const finishRef = useRef<() => void>(() => {});
  const visible = show && isHome && !reduced;

  // Skip the intro for reduced-motion users and non-home routes.
  useEffect(() => {
    if (!isHome || reduced) {
      if (!revealed.current) {
        revealed.current = true;
        onReveal();
      }
    }
  }, [isHome, reduced, onReveal]);

  // Lock the page while the overlay is visible.
  useEffect(() => {
    if (!visible) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [visible]);

  // Greeting rotation: 4800 / 9 ≈ 533 ms per word, stops at the last one.
  useEffect(() => {
    if (!visible) return;
    let index = 0;
    const id = window.setInterval(() => {
      index += 1;
      if (index >= GREETINGS.length) {
        window.clearInterval(id);
        return;
      }
      setGreet(index);
    }, INTRO_STEP_MS);
    return () => window.clearInterval(id);
  }, [visible]);

  // Finish timers: minimum 2.4 s, hard maximum 4.8 s.
  useEffect(() => {
    if (!visible) return;
    finishRef.current = () => {
      if (revealed.current) return;
      revealed.current = true;
      onReveal();
      setShow(false);
    };
    const minTimer = window.setTimeout(() => finishRef.current(), INTRO_MIN_MS);
    const maxTimer = window.setTimeout(() => finishRef.current(), 4800);
    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
    };
  }, [visible, onReveal]);

  if (!isHome || reduced) return null;

  return (
    <AnimatePresence>
      {visible ? (
        <m.div
          key="intro-loader"
          id="intro-loader"
          aria-label="Loading portfolio"
          className="pointer-events-none fixed inset-0 z-[999] flex items-center justify-center overflow-hidden bg-paper will-change-[opacity,transform]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.7, ease: EASE_REVEAL }}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 28% 18%, rgba(255,239,177,0.65), transparent 24%), radial-gradient(circle at 72% 76%, rgba(211,237,215,0.55), transparent 26%)",
            }}
          />

          <m.div
            className="absolute top-[18%] left-[13%] h-16 w-16 rounded-[2px] bg-sticky-yellow shadow-sticky"
            initial={{ y: 18, opacity: 0, rotate: -16 }}
            animate={{ y: [0, -8, 0], opacity: 0.85, rotate: [-9, -13, -9] }}
            transition={{
              y: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
              opacity: { duration: 0.9 },
            }}
          />
          <m.div
            className="absolute right-[14%] bottom-[18%] h-12 w-24 rounded-[2px] bg-sticky-mint shadow-sticky"
            initial={{ y: -12, opacity: 0, rotate: 15 }}
            animate={{ y: [0, 7, 0], opacity: 0.72, rotate: [7, 11, 7] }}
            transition={{
              y: { duration: 2.6, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 2.6, repeat: Infinity, ease: "easeInOut" },
              opacity: { duration: 0.9, delay: 0.2 },
            }}
          />
          <m.div
            className="absolute bottom-[24%] left-[18%] h-2 w-20 rounded-full bg-sage-deep/55"
            initial={{ x: -34, opacity: 0 }}
            animate={{ x: [0, 34, 0], opacity: [0.2, 0.55, 0.2] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
          />
          <m.div
            className="absolute top-[27%] right-[22%] h-3 w-3 rounded-full bg-ink/70"
            animate={{ y: [0, -18, 0], x: [0, 10, 0], opacity: [0.35, 0.8, 0.35] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative z-10 flex flex-col items-center px-4 text-center">
            <m.div
              className="w-[clamp(140px,18vw,220px)]"
              style={{ filter: "drop-shadow(0 14px 18px rgba(60,52,40,0.18))" }}
              initial={{ opacity: 0, scale: 0.85, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ x: "-38vw", y: "45vh", rotate: -16, scale: 0.55, opacity: 0 }}
              transition={{ duration: 0.9, ease: EASE_FLY }}
            >
              <PaperPlane className="plane-bob h-auto w-full text-sage-deep" />
            </m.div>

            <m.p
              className="mt-6 font-mono text-[11px] tracking-[0.42em] text-muted uppercase"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            >
              Shubham · Applied AI
            </m.p>

            <div className="relative flex min-h-[1.05em] items-center justify-center">
              <AnimatePresence mode="popLayout" initial={false}>
                <m.h1
                  key={greet}
                  className="mt-4 max-w-full px-2 font-mono text-[clamp(2.65rem,11vw,7.8rem)] leading-[0.9] font-black tracking-normal text-ink uppercase"
                  initial={{ opacity: 0, y: 18, rotate: -1.5 }}
                  animate={{ opacity: 1, y: [0, -4, 0], rotate: [0, -0.7, 0] }}
                  exit={{ opacity: 0, y: -14, transition: { duration: 0.14, ease: "easeOut" } }}
                  transition={{
                    opacity: { duration: 0.16, ease: "easeOut" },
                    y: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.7 },
                    rotate: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.7 },
                  }}
                >
                  {GREETINGS[greet]}
                </m.h1>
              </AnimatePresence>
            </div>

            <div className="mt-3 flex items-center gap-2" aria-hidden="true">
              <span className="h-px w-8 bg-line-strong" />
              <span className="h-px w-8 bg-line-strong" />
            </div>

            <m.div
              className="mt-7 h-[2px] w-full max-w-80 overflow-hidden rounded-full bg-line"
              initial={{ opacity: 0, scaleX: 0.82 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.55, ease: "easeOut", delay: 0.35 }}
            >
              <m.div
                className="h-full origin-left bg-sage-deep"
                initial={{ scaleX: 0.18 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2.1, ease: "easeInOut", delay: 0.2 }}
              />
            </m.div>

            <m.p
              className="mt-4 font-mono text-xs text-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.5 }}
            >
              <span className="caret text-sage-deep">|</span>
            </m.p>
          </div>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
