"use client";

import { useEffect, useState } from "react";
import { DELETE_MS, HOLD_MS, TYPE_MS } from "@/components/motion/easing";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

/**
 * Reference typewriter: types at 70 ms/char, holds 1600 ms, deletes at
 * 35 ms/char, cycles. The caret is an inline span right after the text so it
 * tracks the last character naturally, including on line wraps.
 */
const PHRASES = [
  "Applied AI engineer.",
  "Computer vision pipelines.",
  "Agentic AI workflows.",
  "Full-stack systems.",
] as const;

export function HeroTypewriter({ className }: { className?: string }) {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const full = PHRASES[index];
    let holdTimer: number | undefined;

    const timer = window.setTimeout(
      () => {
        if (deleting) {
          const next = full.slice(0, text.length - 1);
          setText(next);
          if (next === "") {
            setDeleting(false);
            setIndex((i) => (i + 1) % PHRASES.length);
          }
        } else {
          const next = full.slice(0, text.length + 1);
          setText(next);
          if (next === full) {
            holdTimer = window.setTimeout(() => setDeleting(true), HOLD_MS);
          }
        }
      },
      deleting ? DELETE_MS : TYPE_MS,
    );

    return () => {
      window.clearTimeout(timer);
      if (holdTimer) window.clearTimeout(holdTimer);
    };
  }, [text, deleting, index, reduced]);

  const display = reduced ? PHRASES[0] : text;

  return (
    <>
      <p className={className} aria-hidden="true">
        <span className="text-sage-deep">›</span> <span>{display}</span>
        <span className="caret text-muted">▍</span>
      </p>
      <p className="sr-only">Applied AI Engineer · Computer Vision &amp; Agentic AI</p>
    </>
  );
}
