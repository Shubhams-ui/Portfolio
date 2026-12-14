import { cn } from "@/lib/utils";

const STAGES = [
  {
    step: "01",
    name: "Retrieve",
    detail: "Collect source material for the research task.",
  },
  {
    step: "02",
    name: "Process",
    detail: "Extract, filter and condense what was retrieved.",
  },
  {
    step: "03",
    name: "Organise",
    detail: "Group findings into a structure that supports a brief.",
  },
  {
    step: "04",
    name: "Output",
    detail: "Assemble the organised material into a readable result.",
  },
];

const BRIEF = [
  { label: "Summary", detail: "The task answered in short form." },
  { label: "Findings", detail: "Grouped results from processed material." },
  { label: "Sources", detail: "The retrieval trail kept with the brief." },
  { label: "Trace", detail: "Stage history remains inspectable." },
];

export function AgentWorkflowVisual({ className }: { className?: string }) {
  return (
    <figure className={cn("border border-line bg-surface", className)}>
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="size-1.5 bg-signal" aria-hidden="true" />
          <span className="font-mono text-[9px] tracking-[0.16em] text-paper uppercase">
            Workflow trace
          </span>
        </div>
        <span className="font-mono text-[8.5px] tracking-[0.14em] text-muted uppercase">
          ARA-03 / RUN-01
        </span>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 border-b border-line bg-[#0a0c0f] p-4 sm:p-5 lg:border-r lg:border-b-0">
          <div className="flex items-start justify-between gap-4 border border-line bg-surface/60 px-3 py-2.5">
            <div className="min-w-0">
              <p className="font-mono text-[7.5px] tracking-[0.14em] text-muted uppercase">
                Task / input
              </p>
              <p className="mt-1 truncate font-mono text-[9.5px] text-paper">
                Research request → structured brief
              </p>
            </div>
            <span className="mt-0.5 shrink-0 border border-signal/25 px-1.5 py-0.5 font-mono text-[7px] tracking-[0.1em] text-signal uppercase">
              queued
            </span>
          </div>

          <ol className="relative mt-5 pl-0">
            <span
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-[7px] w-px bg-line"
            />
            {STAGES.map((stage, index) => (
              <li
                key={stage.step}
                className={cn(
                  "relative flex gap-3.5 pb-5 last:pb-0",
                )}
              >
                <span
                  className={cn(
                    "relative z-10 mt-0.5 grid size-[15px] shrink-0 place-items-center border bg-[#0a0c0f]",
                    index === 0 ? "border-signal/60" : "border-line-strong",
                  )}
                  aria-hidden="true"
                >
                  <span
                    className={cn(
                      "size-1",
                      index === 0 ? "bg-signal" : "bg-muted/50",
                    )}
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="font-mono text-[10px] tracking-[0.08em] text-paper uppercase">
                      {stage.name}
                    </p>
                    <span className="font-mono text-[7.5px] tabular-nums tracking-[0.1em] text-muted/70 uppercase">
                      Stage {stage.step}
                    </span>
                  </div>
                  <p className="mt-1 max-w-[46ch] text-[11.5px] leading-5 text-muted">
                    {stage.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-line pt-3">
            <span className="font-mono text-[7.5px] tracking-[0.12em] text-muted uppercase">
              Path / retrieval → output
            </span>
            <span className="font-mono text-[7.5px] tracking-[0.12em] text-signal/80 uppercase">
              4 stages
            </span>
          </div>
        </div>

        <div className="flex min-w-0 flex-col bg-[#0c0e11] p-4">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[8px] tracking-[0.14em] text-muted uppercase">
              Output / brief
            </p>
            <span className="font-mono text-[7.5px] text-muted/60 uppercase">draft</span>
          </div>

          <div className="mt-4 space-y-px border border-line bg-line">
            {BRIEF.map((section, index) => (
              <div key={section.label} className="bg-surface px-3 py-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-mono text-[8.5px] tracking-[0.1em] text-paper uppercase">
                    {section.label}
                  </p>
                  <span className="font-mono text-[7px] tabular-nums text-muted/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-1 text-[10px] leading-4 text-muted">{section.detail}</p>
              </div>
            ))}
          </div>

          <p className="mt-auto border-t border-line pt-3 font-mono text-[7px] leading-4 tracking-[0.08em] text-muted/70 uppercase">
            Illustrative run · no production benchmark
          </p>
        </div>
      </div>

      <figcaption className="border-t border-line px-4 py-3 text-[10px] leading-5 text-muted">
        Illustrative workflow trace from the hackathon prototype. No accuracy,
        time-saving or deployment metric is claimed.
      </figcaption>
    </figure>
  );
}
