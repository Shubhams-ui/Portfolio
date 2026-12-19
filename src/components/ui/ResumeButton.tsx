import { Download } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type ResumeVariant = "solid" | "outline" | "compact";

const styles: Record<ResumeVariant, string> = {
  solid:
    "h-11 rounded-full border border-ink bg-ink px-5 text-[13px] text-paper hover:bg-ink-soft",
  outline:
    "h-11 rounded-full border border-line-strong bg-card px-5 text-[13px] text-ink shadow-paper hover:-translate-y-0.5 hover:shadow-lift",
  compact:
    "h-9 rounded-full border border-line-strong bg-card px-3.5 text-[12px] text-ink shadow-paper hover:-translate-y-0.5 hover:shadow-lift",
};

export function ResumeButton({
  variant = "outline",
  className,
  showMeta = true,
}: {
  variant?: ResumeVariant;
  className?: string;
  showMeta?: boolean;
}) {
  const content = (
    <>
      <Download size={13} strokeWidth={1.75} aria-hidden="true" />
      <span>Resume</span>
      {showMeta ? (
        <span className="font-mono text-[11px] tracking-[0.04em] text-current/70">
          PDF
        </span>
      ) : null}
    </>
  );

  const shared = cn(
    "inline-flex items-center justify-center gap-2 font-medium transition-all duration-150",
    styles[variant],
    className,
  );

  if (!site.resume.available) {
    return (
      <button
        type="button"
        disabled
        title={`Resume PDF not yet published. Add it at ${site.resume.location}.`}
        aria-label="Download resume. PDF not yet published."
        className={cn(shared, "cursor-not-allowed opacity-60")}
      >
        {content}
      </button>
    );
  }

  return (
    <a
      href={site.resume.href}
      target="_blank"
      rel="noopener noreferrer"
      className={shared}
      aria-label="Open resume as PDF in a new tab"
    >
      {content}
    </a>
  );
}
