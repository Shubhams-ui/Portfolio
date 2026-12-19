import type { SVGProps } from "react";

type DoodleProps = SVGProps<SVGSVGElement>;

const baseProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function Sparkle(props: DoodleProps) {
  return (
    <svg viewBox="0 0 24 24" {...baseProps} {...props}>
      <path d="M12 2.5c.6 3.6 2 5.6 5.4 6.9-3.4 1.2-4.8 3.2-5.4 6.8-.6-3.6-2-5.6-5.4-6.8C10 8.1 11.4 6.1 12 2.5Z" />
      <path d="M18.5 15.5c.2 1.4.8 2.2 2.1 2.7-1.3.5-1.9 1.3-2.1 2.7-.2-1.4-.8-2.2-2.1-2.7 1.3-.5 1.9-1.3 2.1-2.7Z" />
    </svg>
  );
}

export function Squiggle(props: DoodleProps) {
  return (
    <svg viewBox="0 0 140 12" {...baseProps} {...props}>
      <path d="M2 8c6-5 12-5 18 0s12 5 18 0 12-5 18 0 12 5 18 0 12-5 18 0 12 5 18 0 12-5 18 0 12 5 18 0" />
    </svg>
  );
}

export function ArrowCurve(props: DoodleProps) {
  return (
    <svg viewBox="0 0 64 48" {...baseProps} {...props}>
      <path d="M4 6c14 2 28 10 34 26" />
      <path d="m38 32-2-9" />
      <path d="m38 32 8-4" />
    </svg>
  );
}

export function PaperPlane(props: DoodleProps) {
  return (
    <svg viewBox="0 0 40 32" {...baseProps} {...props}>
      <path d="M2 15 37 3 24 29l-6-10L2 15Z" />
      <path d="m18 19 19-16" />
    </svg>
  );
}

export function Scissors(props: DoodleProps) {
  return (
    <svg viewBox="0 0 24 24" {...baseProps} {...props}>
      <circle cx="6" cy="6.5" r="2.5" />
      <circle cx="6" cy="17.5" r="2.5" />
      <path d="M8 8 20 17M8 16 20 7" />
    </svg>
  );
}

export function CloudDoodle(props: DoodleProps) {
  return (
    <svg viewBox="0 0 48 28" {...baseProps} {...props}>
      <path d="M12 22h24a6 6 0 0 0 .6-12 9 9 0 0 0-17-1.6A6.5 6.5 0 0 0 12 22Z" />
    </svg>
  );
}

export function LeafDoodle(props: DoodleProps) {
  return (
    <svg viewBox="0 0 32 32" {...baseProps} {...props}>
      <path d="M27 5c-9 .6-16 5-18 13-1 4 1 7 4 8 8-1 13-8 14-21Z" />
      <path d="M8 26c4-6 9-11 15-16" />
    </svg>
  );
}

export function TrafficLightDoodle(props: DoodleProps) {
  return (
    <svg viewBox="0 0 32 64" {...baseProps} {...props}>
      <rect x="7" y="3" width="18" height="36" rx="6" />
      <circle cx="16" cy="12" r="3.4" />
      <circle cx="16" cy="21" r="3.4" />
      <circle cx="16" cy="30" r="3.4" />
      <path d="M16 39v18M10 60h12" />
    </svg>
  );
}
