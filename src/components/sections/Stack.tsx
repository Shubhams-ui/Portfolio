import Link from "next/link";
import {
  ArrowUpRight,
  Atom,
  Braces,
  Database,
  Flame,
  Globe,
  Image as ImageIcon,
  Layers,
  Layout,
  ScanEye,
  Search,
  Server,
  Sparkles,
  Terminal,
  Wind,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { capabilityGroups } from "@/data/capabilities";

const GROUP_ICON: Record<string, LucideIcon> = {
  Frontend: Layout,
  Backend: Server,
  "Computer vision": ScanEye,
  "Applied AI": Sparkles,
};

const ITEM_ICON: Record<string, LucideIcon> = {
  React: Atom,
  "Next.js": Layers,
  TypeScript: Braces,
  "Tailwind CSS": Wind,
  Python: Terminal,
  FastAPI: Zap,
  REST: Globe,
  MongoDB: Database,
  YOLOv8: ScanEye,
  PyTorch: Flame,
  "Image processing": ImageIcon,
  "Generative AI": Sparkles,
  "Agentic workflows": Workflow,
  "Research automation": Search,
};

export function Stack() {
  return (
    <Section id="stack" className="py-16 lg:py-24">
      <SectionHeader
        index="02"
        label="Tech stack"
        title="Skills"
        description="Grouped by what it does. Tools I reach for when a model has to become a service, and a service has to become an interface."
      />

      <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
        {capabilityGroups.map((group, groupIndex) => {
          const GroupIcon = GROUP_ICON[group.title] ?? Sparkles;
          return (
            <Reveal key={group.title} delay={groupIndex * 90}>
              <div className="flex items-center justify-between gap-3 border-b border-dashed border-line-strong/70 pb-2">
                <h3 className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
                  <GroupIcon size={14} strokeWidth={1.7} aria-hidden="true" className="text-sage-deep" />
                  {group.title}
                </h3>
                <span className="hidden text-[12px] text-muted sm:block">{group.note}</span>
              </div>

              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const ItemIcon = ITEM_ICON[item.name] ?? Sparkles;
                  return (
                    <li key={item.name}>
                      <span
                        title={item.role}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 text-[13px] font-medium text-ink shadow-paper transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lift"
                      >
                        <ItemIcon
                          size={13}
                          strokeWidth={1.8}
                          aria-hidden="true"
                          className="text-sage-deep"
                        />
                        {item.name}
                        <span className="sr-only"> — {item.role}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>

              <Link
                href={group.href}
                prefetch={false}
                className="mt-3.5 inline-flex items-center gap-1.5 py-1 font-mono text-[11px] tracking-[0.06em] text-muted uppercase transition-colors hover:text-sage-deep"
              >
                Applied in {group.appliedIn}
                <ArrowUpRight size={11} strokeWidth={1.8} aria-hidden="true" />
              </Link>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
