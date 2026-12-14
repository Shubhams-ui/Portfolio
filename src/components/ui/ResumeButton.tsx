import { Download } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type ResumeVariant = "solid" | "outline" | "compact";

const styles: Record<ResumeVariant, string> = {
  solid:
    "h-10 border border-signal bg-signal px-4 text-ink hover:bg-[#74efb8] hover:border-[#74efb8]",
  outline:
    "h-10 border border-line-strong px-4 text-paper hover:border-white/25 hover:bg-white/[0.03]",
  compact:
    "h-8 border border-line px-3 text-[11px] text-paper hover:border-line-strong hover:bg-white/[0.03]",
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
        <span className="font-mono text-[9px] tracking-[0.1em] text-current/60">
          PDF
        </span>
      ) : null}
    </>
  );

  const shared = cn(
    "inline-flex items-center justify-center gap-2 font-medium transition-colors duration-150",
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
