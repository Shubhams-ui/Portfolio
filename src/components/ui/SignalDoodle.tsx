"use client";

import { useState } from "react";

const PHASES = ["green", "amber", "red"] as const;
type Phase = (typeof PHASES)[number];

const COLORS: Record<Phase, string> = {
  green: "#3c9a57",
  amber: "#e2a52b",
  red: "#d45147",
};

const OFF = "#e9e5dc";

const LABELS: Record<Phase, string> = {
  green: "Green — northbound holds",
  amber: "Amber — clearing the junction",
  red: "Red — all approaches held",
};

export function SignalDoodle() {
  const [phase, setPhase] = useState<Phase>("green");
  const cycle = () =>
    setPhase((current) => PHASES[(PHASES.indexOf(current) + 1) % PHASES.length]);

  const lamp = (color: Phase, cy: number) => {
    const on = phase === color;
    return (
      <g key={color}>
        {on ? <circle cx="48" cy={cy} r="19" fill={COLORS[color]} opacity="0.18" /> : null}
        <circle
          cx="48"
          cy={cy}
          r="12.5"
          fill={on ? COLORS[color] : OFF}
          stroke="#1b1b1b"
          strokeWidth="2.4"
        />
      </g>
    );
  };

  return (
    <div className="mt-8 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-9">
      <button
        type="button"
        onClick={cycle}
        aria-label={`Traffic signal doodle — click to cycle the phase. Current phase: ${phase}.`}
        className="group shrink-0 rounded-2xl"
      >
        <svg
          viewBox="0 0 96 200"
          className="h-[190px] w-auto overflow-visible transition-transform duration-200 group-hover:-translate-y-1 group-active:translate-y-0"
          aria-hidden="true"
        >
          <rect
            x="25"
            y="5"
            width="46"
            height="132"
            rx="15"
            fill="#fbf9f4"
            stroke="#1b1b1b"
            strokeWidth="3"
          />
          {lamp("red", 33)}
          {lamp("amber", 71)}
          {lamp("green", 109)}
          <path
            d="M48 137v45M33 188h30"
            fill="none"
            stroke="#1b1b1b"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <div className="text-center sm:text-left" aria-live="polite">
        <p className="handwritten text-[34px] leading-[0.95] text-ink">{LABELS[phase]}</p>
        <p className="mt-2 font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
          Click the signal to cycle the phase · simulation only
        </p>
      </div>
    </div>
  );
}
