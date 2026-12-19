"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { navigation } from "@/lib/site";
import { cn } from "@/lib/utils";

const ids = ["work", "stack", "credentials", "about", "contact"];

export function NavLinks({ className }: { className?: string }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const update = () => {
      const probe = window.scrollY + window.innerHeight * 0.35;
      let current: string | null = null;
      for (const el of elements) {
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= probe) current = el.id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) current = elements[elements.length - 1].id;
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav aria-label="Primary" className={cn("items-center gap-7", className)}>
      {navigation.map((item) => {
        const id = item.href.split("#")[1] ?? "";
        const isActive = active === id;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "location" : undefined}
            className={cn(
              "relative py-1.5 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-150",
              isActive ? "text-ink" : "text-ink-soft hover:text-ink",
            )}
          >
            {item.label}
            <span
              aria-hidden="true"
              className={cn(
                "absolute -bottom-0.5 left-0 h-[1.5px] w-full rounded-full bg-sage-deep transition-opacity duration-150",
                isActive ? "opacity-100" : "opacity-0",
              )}
            />
          </Link>
        );
      })}
    </nav>
  );
}
