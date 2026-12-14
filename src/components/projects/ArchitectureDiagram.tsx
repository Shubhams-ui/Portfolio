import { ChevronDown, ChevronRight } from "lucide-react";
import type { ArchitectureNode } from "@/types/project";

export function ArchitectureDiagram({
  nodes,
  caption,
}: {
  nodes: ArchitectureNode[];
  caption: string;
}) {
  return (
    <figure className="border border-line bg-surface">
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
        <span className="font-mono text-[9px] tracking-[0.16em] text-paper uppercase">
          Data flow / architecture
        </span>
        <span className="font-mono text-[8.5px] tracking-[0.14em] text-muted uppercase">
          {String(nodes.length).padStart(2, "0")} stages
        </span>
      </div>

      <ol className="flex flex-col md:flex-row">
        {nodes.map((node, index) => (
          <li
            key={node.label}
            className="relative min-w-0 flex-1 border-b border-line last:border-b-0 md:border-r md:border-b-0 md:last:border-r-0"
          >
            <div className="p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[9px] tracking-[0.12em] text-signal tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-[7.5px] tracking-[0.12em] text-muted uppercase">
                  {node.tag}
                </span>
              </div>
              <h3 className="mt-8 text-[12.5px] leading-4 font-medium tracking-[-0.01em] text-paper md:min-h-8">
                {node.label}
              </h3>
              <p className="mt-2 text-[10.5px] leading-[1.55] text-muted">
                {node.detail}
              </p>
            </div>

            {index < nodes.length - 1 ? (
              <span
                aria-hidden="true"
                className="absolute -bottom-[9px] left-1/2 z-10 grid size-[18px] -translate-x-1/2 place-items-center border border-line bg-surface md:top-1/2 md:right-[-9px] md:bottom-auto md:left-auto md:translate-x-0 md:-translate-y-1/2"
              >
                <ChevronDown size={10} strokeWidth={1.5} className="text-muted md:hidden" />
                <ChevronRight
                  size={10}
                  strokeWidth={1.5}
                  className="hidden text-muted md:block"
                />
              </span>
            ) : null}
          </li>
        ))}
      </ol>

      <figcaption className="border-t border-line px-4 py-3 text-[10.5px] leading-5 text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
