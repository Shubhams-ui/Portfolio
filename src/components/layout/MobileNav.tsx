"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { navigation, site } from "@/lib/site";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <LazyMotion features={domAnimation} strict>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="grid size-10 place-items-center border border-line text-paper transition-colors hover:border-line-strong lg:hidden"
      >
        {open ? (
          <X size={16} strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <Menu size={16} strokeWidth={1.75} aria-hidden="true" />
        )}
      </button>

      <AnimatePresence>
        {open ? (
          <m.div
            id="mobile-navigation"
            initial={reduce ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.2, 0.65, 0.25, 1] }}
            className="absolute inset-x-0 top-full border-b border-line bg-ink lg:hidden"
          >
            <nav aria-label="Mobile" className="mx-auto max-w-[1200px] px-5 py-6 sm:px-8">
              <ul className="divide-y divide-line border-y border-line">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between py-3.5 text-sm text-muted transition-colors hover:text-paper"
                    >
                      {item.label}
                      <span className="font-mono text-[10px] text-muted/60">↗</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <SocialLinks />
                <ResumeButton variant="compact" />
              </div>
              <p className="mt-5 font-mono text-[9px] tracking-[0.14em] text-muted uppercase">
                {site.location.city}, {site.location.country} · Open to internships
              </p>
            </nav>
          </m.div>
        ) : null}
      </AnimatePresence>
    </LazyMotion>
  );
}
