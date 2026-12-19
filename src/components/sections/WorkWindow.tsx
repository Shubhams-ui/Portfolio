"use client";

import { useState } from "react";
import Link from "next/link";
import { m } from "motion/react";
import {
  ArrowUpRight,
  Cpu,
  Folder,
  Leaf,
  ScanEye,
  Sparkles,
  TrafficCone,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE_REVEAL } from "@/components/motion/easing";
import type { ProjectVisualKind } from "@/types/project";

export interface WorkWindowProject {
  slug: string;
  index: string;
  name: string;
  subtitle: string;
  discipline: string;
  problem: string;
  stack: string[];
  metric: { value: string; label: string };
  visual: ProjectVisualKind;
}

type FilterId = "all" | "vision" | "ml" | "agent";

const FILTERS: { id: FilterId; label: string; Icon: LucideIcon }[] = [
  { id: "all", label: "Projects", Icon: Folder },
  { id: "vision", label: "Vision", Icon: ScanEye },
  { id: "ml", label: "Applied ML", Icon: Cpu },
  { id: "agent", label: "Agentic AI", Icon: Sparkles },
];

const MATCH: Record<FilterId, (visual: ProjectVisualKind) => boolean> = {
  all: () => true,
  vision: (visual) => visual === "traffic",
  ml: (visual) => visual === "disease",
  agent: (visual) => visual === "agent",
};

const TILE: Record<ProjectVisualKind, string> = {
  traffic: "bg-[#bfd8ef] border-[#9fbcd8]",
  disease: "bg-[#c4e1d0] border-[#a3c9b3]",
  agent: "bg-[#f3c8b7] border-[#dba894]",
};

const VISUAL_ICON: Record<ProjectVisualKind, LucideIcon> = {
  traffic: TrafficCone,
  disease: Leaf,
  agent: Workflow,
};

export function WorkWindow({ projects }: { projects: WorkWindowProject[] }) {
  const [filter, setFilter] = useState<FilterId>("all");
  const visible = projects.filter((project) => MATCH[filter](project.visual));

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-[#f9f8f5] shadow-[0_10px_34px_rgba(60,52,40,0.08)]">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-card px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-3 rounded-full bg-[#ec6a5e]" />
          <span className="size-3 rounded-full bg-[#f4bf4f]" />
          <span className="size-3 rounded-full bg-[#61c554]" />
        </div>
        <p className="font-mono text-[11px] text-muted">~/shubham/workspace</p>
        <p
          className="hidden font-mono text-[11px] text-muted tabular-nums sm:block"
          aria-live="polite"
        >
          {String(visible.length).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[184px_minmax(0,1fr)]">
        <aside className="border-b border-line p-3 md:border-r md:border-b-0">
          <p className="px-2.5 pb-2 font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
            Browse
          </p>
          <div
            className="flex flex-wrap gap-1 md:flex-col"
            role="group"
            aria-label="Filter projects by focus"
          >
            {FILTERS.map(({ id, label, Icon }) => {
              const active = filter === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(id)}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors",
                    active
                      ? "bg-sticky-yellow text-ink shadow-paper"
                      : "text-ink-soft hover:bg-card hover:text-ink",
                  )}
                >
                  <Icon
                    size={14}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className={active ? "text-sage-deep" : "text-muted"}
                  />
                  {label}
                </button>
              );
            })}
          </div>
          <p className="mt-4 hidden border-t border-dashed border-line px-2.5 pt-3 font-mono text-[11px] leading-4 text-muted md:block">
            Filter by the part of the stack each project exercises.
          </p>
        </aside>

        <div className="min-h-[320px] p-4 sm:p-5 md:p-6">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((project, index) => {
              const Icon = VISUAL_ICON[project.visual];
              return (
                <li key={project.slug} className="h-full">
                  <m.div
                    className="h-full"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, ease: EASE_REVEAL, delay: index * 0.07 }}
                  >
                    <Link
                      href={`/work/${project.slug}/`}
                      prefetch={false}
                      className="group flex h-full flex-col rounded-xl border border-line bg-card p-3 shadow-paper transition-all duration-200 hover:-translate-y-1 hover:shadow-lift"
                    >
                    <div
                      className={cn(
                        "relative grid h-[112px] place-items-center rounded-lg border",
                        TILE[project.visual],
                      )}
                    >
                      <Icon size={38} strokeWidth={1.35} aria-hidden="true" className="text-ink-soft" />
                      <span className="absolute top-2.5 left-3 font-mono text-[11px] text-ink-soft tabular-nums">
                        {project.index}
                      </span>
                      <span className="absolute right-3 bottom-2 font-mono text-[11px] text-ink-soft tabular-nums">
                        {project.metric.value}
                      </span>
                    </div>

                    <div className="mt-3 flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="handwritten text-[26px] leading-none text-ink">
                          {project.name}
                        </h3>
                        <p className="mt-1 text-[12.5px] leading-4 text-muted">
                          {project.subtitle}
                        </p>
                      </div>
                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.7}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </div>

                    <p className="mt-2.5 text-[13.5px] leading-[1.55] text-ink-soft">
                      {project.problem}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.stack.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-full border border-line bg-paper px-2 py-0.5 font-mono text-[11px] text-ink-soft"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    <p className="mt-auto pt-3 font-mono text-[11px] leading-4 tracking-[0.03em] text-muted uppercase">
                      {project.metric.label}
                    </p>
                  </Link>
                  </m.div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
