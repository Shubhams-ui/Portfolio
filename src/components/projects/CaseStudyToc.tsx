"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface TocSection {
  id: string;
  label: string;
}

export function CaseStudyToc({ sections }: { sections: TocSection[] }) {
  const [active, setActive] = useState<string>(sections[0]?.id ?? "");

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav aria-label="Case study contents" className="mt-4">
      <ol className="border-l border-dashed border-line-strong/70">
        {sections.map((section, index) => {
          const isActive = active === section.id;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative flex items-baseline gap-3 py-1.5 pl-4 text-[13px] transition-colors",
                  isActive ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                {isActive ? (
                  <span
                    className="absolute top-0 bottom-0 -left-px w-[2px] rounded-full bg-sage-deep"
                    aria-hidden="true"
                  />
                ) : null}
                <span
                  className={cn(
                    "font-mono text-[11px] tabular-nums",
                    isActive ? "text-sage-deep" : "text-muted",
                  )}
                >
                  {String(index + 2).padStart(2, "0")}
                </span>
                {section.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
