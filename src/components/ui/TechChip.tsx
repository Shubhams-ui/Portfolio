import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function TechChip({
  children,
  accent = false,
  className,
}: {
  children: ReactNode;
  accent?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center border border-line bg-surface px-2.5 py-1 font-mono text-[9px] tracking-[0.08em] text-muted uppercase",
        accent && "border-signal/25 text-signal",
        className,
      )}
    >
      {children}
    </span>
  );
}
