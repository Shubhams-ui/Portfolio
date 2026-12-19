"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { navigation, site } from "@/lib/site";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const node = panelRef.current;
    const focusable = node
      ? Array.from(node.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"))
      : [];
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    focusable[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <LazyMotion features={domAnimation} strict>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="grid size-10 place-items-center rounded-full border border-line-strong bg-card text-ink shadow-paper transition-all hover:-translate-y-0.5 hover:shadow-lift lg:hidden"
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
            ref={panelRef}
            id="mobile-navigation"
            initial={reduce ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.2, 0.65, 0.25, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-line bg-paper lg:hidden"
          >
            <nav
              aria-label="Mobile"
              className="mx-auto flex min-h-full max-w-[1180px] flex-col px-5 py-7 sm:px-8"
            >
              <ul className="border-t border-dashed border-line-strong/70">
                {navigation.map((item, index) => (
                  <li key={item.href} className="border-b border-dashed border-line-strong/70">
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-3.5 py-3.5 transition-colors hover:text-sage-deep"
                    >
                      <span className="font-mono text-[11px] tracking-[0.14em] text-muted tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="handwritten text-[38px] leading-none text-current">
                        {item.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <SocialLinks />
                <ResumeButton variant="compact" />
              </div>
              <p className="mt-5 font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
                {site.location.city}, {site.location.country} · Open to internships
              </p>
            </nav>
          </m.div>
        ) : null}
      </AnimatePresence>
    </LazyMotion>
  );
}
