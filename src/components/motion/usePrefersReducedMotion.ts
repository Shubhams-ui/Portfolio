"use client";

import { useEffect, useState } from "react";

/**
 * SSR-safe reduced-motion check. Starts as `false` so the first client render
 * matches the server HTML, then updates from matchMedia after mount.
 */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}
