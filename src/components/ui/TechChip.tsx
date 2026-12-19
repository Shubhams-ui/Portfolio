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
        "inline-flex items-center rounded-full border border-line bg-card px-2.5 py-1 text-[12px] leading-4 text-ink-soft shadow-paper",
        accent && "border-sage-deep/40 bg-[#f2f8f1] text-sage-deep",
        className,
      )}
    >
      {children}
    </span>
  );
}
