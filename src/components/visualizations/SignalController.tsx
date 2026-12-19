"use client";

import { useEffect, useReducer, useRef } from "react";
import { Pause, Play, Siren } from "lucide-react";
import {
  AnimatePresence,
  LazyMotion,
  domAnimation,
  m,
  useReducedMotion,
} from "motion/react";
import { cn } from "@/lib/utils";

const APPROACHES = [
  { id: "N", name: "North", movement: "Southbound" },
  { id: "E", name: "East", movement: "Westbound" },
  { id: "S", name: "South", movement: "Northbound" },
  { id: "W", name: "West", movement: "Eastbound" },
] as const;

type ApproachId = (typeof APPROACHES)[number]["id"];

const VEHICLE_GEOMETRY: Record<
  ApproachId,
  { x: number; y: number; dx: number; dy: number; w: number; h: number }
> = {
  N: { x: 191, y: 98, dx: 0, dy: -16, w: 16, h: 13 },
  E: { x: 264, y: 124, dx: 18, dy: 0, w: 18, h: 12 },
  S: { x: 233, y: 189, dx: 0, dy: 16, w: 16, h: 13 },
  W: { x: 158, y: 164, dx: -18, dy: 0, w: 18, h: 12 },
};

const EMERGENCY_APPROACH = 1;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function greenFor(density: number) {
  return clamp(Math.round(5 + density / 11), 6, 12);
}

function vehicleCount(density: number) {
  return Math.min(7, Math.max(1, Math.round(density / 13)));
}

interface SimState {
  densities: number[];
  phase: number;
  remaining: number;
  emergency: number;
  paused: boolean;
  transitions: number;
  elapsed: number;
}

type SimAction =
  | { type: "tick"; jitter: number }
  | { type: "preempt" }
  | { type: "toggle-pause" };

const initialState: SimState = {
  densities: [58, 34, 73, 42],
  phase: 0,
  remaining: greenFor(58),
  emergency: 0,
  paused: false,
  transitions: 0,
  elapsed: 0,
};

function reducer(state: SimState, action: SimAction): SimState {
  if (action.type === "toggle-pause") {
    return { ...state, paused: !state.paused };
  }
  if (action.type === "preempt") {
    return state.emergency > 0 ? state : { ...state, emergency: 6 };
  }
  if (state.paused) return state;

  const elapsed = state.elapsed + 1;
  let densities = state.densities;
  if (elapsed % 4 === 0) {
    densities = densities.map((density) =>
      clamp(density + action.jitter, 12, 92),
    );
  }

  if (state.emergency > 0) {
    if (state.emergency > 1) {
      return { ...state, elapsed, densities, emergency: state.emergency - 1 };
    }
    return {
      ...state,
      elapsed,
      densities,
      emergency: 0,
      remaining: greenFor(densities[state.phase]),
    };
  }

  if (state.remaining > 1) {
    return { ...state, elapsed, densities, remaining: state.remaining - 1 };
  }

  const phase = (state.phase + 1) % APPROACHES.length;
  const transitions = state.transitions + 1;
  return {
    ...state,
    elapsed,
    densities,
    phase,
    transitions,
    emergency: transitions % 3 === 0 ? 6 : 0,
    remaining: greenFor(densities[phase]),
  };
}

function statusLabel(preempting: boolean, paused: boolean, reduce: boolean) {
  if (preempting) return "Preemption";
  if (paused) return "Paused";
  if (reduce) return "Static";
  return "Adaptive";
}

function statusColor(preempting: boolean, paused: boolean, reduce: boolean) {
  if (preempting) return "bg-alert";
  if (paused || reduce) return "bg-muted";
  return "bg-signal";
}

export function SignalController() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const reduce = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const visibleRef = useRef(true);
  const preempting = state.emergency > 0;
  const active = APPROACHES[state.phase];
  const status = statusLabel(preempting, state.paused, Boolean(reduce));

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visibleRef.current = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (document.hidden || !visibleRef.current || reduce) return;
      dispatch({ type: "tick", jitter: Math.round((Math.random() - 0.5) * 18) });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [reduce]);

  const announcement = preempting
    ? "Emergency preemption active. All approaches are held at red."
    : state.paused
      ? `Simulation paused. ${active.name} approach holds green.`
      : `Green signal for the ${active.name} approach, ${active.movement.toLowerCase()}.`;

  return (
    <LazyMotion features={domAnimation} strict>
      <aside
        ref={containerRef}
        aria-label="Simulated four-way traffic signal controller"
        className="plate border border-line bg-surface"
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="size-1.5 bg-signal" aria-hidden="true" />
            <span className="font-mono text-[11px] tracking-[0.14em] text-paper uppercase">
              Signal controller
            </span>
          </div>
          <span className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
            SIQ-01 / Sim
          </span>
        </div>

        <div className="p-3 sm:p-4">
          <div className="flex items-center justify-between pb-3">
            <span className="eyebrow">Intersection / 4-way</span>
            <span className="flex items-center gap-1.5">
              <span
                className={cn(
                  "size-1.5",
                  statusColor(preempting, state.paused, Boolean(reduce)),
                )}
                aria-hidden="true"
              />
              <AnimatePresence mode="wait" initial={false}>
                <m.span
                  key={status}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className={cn(
                    "font-mono text-[11px] tracking-[0.12em] uppercase",
                    preempting ? "text-alert" : state.paused ? "text-warn" : "text-muted",
                  )}
                >
                  {status}
                </m.span>
              </AnimatePresence>
            </span>
          </div>

          <div className="relative border border-line bg-[#0a0c0f]">
            <svg
              viewBox="0 0 440 300"
              className="block h-auto w-full"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <pattern id="signal-grid" width="22" height="22" patternUnits="userSpaceOnUse">
                  <path
                    d="M22 0H0V22"
                    fill="none"
                    stroke="rgba(231,233,236,0.04)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>

              <rect width="440" height="300" fill="#0a0c0f" />
              <rect width="440" height="300" fill="url(#signal-grid)" />

              {/* road surface */}
              <rect x="184" y="0" width="72" height="300" fill="#11151a" stroke="#1e242b" />
              <rect x="0" y="114" width="440" height="72" fill="#11151a" stroke="#1e242b" />
              <rect x="184" y="114" width="72" height="72" fill="#12171c" stroke="#232a31" />

              {/* lane markings */}
              <line x1="220" y1="0" x2="220" y2="106" stroke="#2a3138" strokeDasharray="4 9" />
              <line x1="220" y1="194" x2="220" y2="300" stroke="#2a3138" strokeDasharray="4 9" />
              <line x1="0" y1="150" x2="176" y2="150" stroke="#2a3138" strokeDasharray="4 9" />
              <line x1="264" y1="150" x2="440" y2="150" stroke="#2a3138" strokeDasharray="4 9" />

              {/* stop lines */}
              <line x1="206" y1="109" x2="256" y2="109" stroke="#3a424a" strokeWidth="2" />
              <line x1="184" y1="191" x2="234" y2="191" stroke="#3a424a" strokeWidth="2" />
              <line x1="179" y1="114" x2="179" y2="164" stroke="#3a424a" strokeWidth="2" />
              <line x1="261" y1="136" x2="261" y2="186" stroke="#3a424a" strokeWidth="2" />

              {/* directional chevrons */}
              <path d="M216 24l4 5 4-5" fill="none" stroke="#3a424a" strokeWidth="1.2" />
              <path d="M416 146l-5 4 5 4" fill="none" stroke="#3a424a" strokeWidth="1.2" />
              <path d="M224 276l-4-5-4 5" fill="none" stroke="#3a424a" strokeWidth="1.2" />
              <path d="M24 154l5-4-5-4" fill="none" stroke="#3a424a" strokeWidth="1.2" />

              {/* vehicles */}
              {APPROACHES.map((approach, approachIndex) => {
                const geo = VEHICLE_GEOMETRY[approach.id];
                const isActive = !preempting && state.phase === approachIndex;
                const isEmergencyLane = preempting && approachIndex === EMERGENCY_APPROACH;
                return Array.from({ length: vehicleCount(state.densities[approachIndex]) }).map(
                  (_, vehicleIndex) => {
                    const isEmergencyVehicle =
                      isEmergencyLane && approach.id === "E" && vehicleIndex === 0;
                    return (
                      <rect
                        key={`${approach.id}-${vehicleIndex}`}
                        x={geo.x + geo.dx * vehicleIndex}
                        y={geo.y + geo.dy * vehicleIndex}
                        width={geo.w}
                        height={geo.h}
                        rx={1}
                        fill={
                          isEmergencyVehicle
                            ? "rgba(255,92,92,0.22)"
                            : isActive
                              ? "rgba(94,230,168,0.16)"
                              : "rgba(231,233,236,0.07)"
                        }
                        stroke={
                          isEmergencyVehicle
                            ? "#ff5c5c"
                            : isActive
                              ? "#5ee6a8"
                              : "#4a525b"
                        }
                        strokeWidth="0.8"
                      />
                    );
                  },
                );
              })}

              {/* controller schematic */}
              <g>
                <line x1="220" y1="132" x2="220" y2="119" stroke="#2a3138" />
                <line x1="238" y1="150" x2="253" y2="150" stroke="#2a3138" />
                <line x1="220" y1="168" x2="220" y2="181" stroke="#2a3138" />
                <line x1="202" y1="150" x2="187" y2="150" stroke="#2a3138" />

                <rect
                  x="202"
                  y="132"
                  width="36"
                  height="36"
                  fill="#0a0c0f"
                  stroke={preempting ? "rgba(255,92,92,0.55)" : "#2f363e"}
                />
                <text
                  x="220"
                  y="153.5"
                  textAnchor="middle"
                  fontSize="13"
                  className="font-mono tabular-nums"
                  fill={preempting ? "#ffb454" : "#5ee6a8"}
                >
                  {preempting ? "!" : String(state.remaining).padStart(2, "0")}
                </text>

                {APPROACHES.map((approach, approachIndex) => {
                  const positions: Record<ApproachId, { x: number; y: number }> = {
                    N: { x: 220, y: 116 },
                    E: { x: 256, y: 150 },
                    S: { x: 220, y: 184 },
                    W: { x: 184, y: 150 },
                  };
                  const position = positions[approach.id];
                  const isActive = !preempting && state.phase === approachIndex;
                  const isEmergency = preempting && approachIndex === EMERGENCY_APPROACH;
                  return (
                    <g key={`node-${approach.id}`}>
                      {isActive ? (
                        <circle
                          cx={position.x}
                          cy={position.y}
                          r="5"
                          fill="none"
                          stroke="#5ee6a8"
                          strokeOpacity="0.45"
                        />
                      ) : null}
                      <circle
                        cx={position.x}
                        cy={position.y}
                        r="2.4"
                        fill={isEmergency ? "#ffb454" : isActive ? "#5ee6a8" : "#ff5c5c"}
                        fillOpacity={isActive || isEmergency ? 1 : 0.55}
                      />
                    </g>
                  );
                })}

                <text x="231" y="112" fontSize="6.5" className="font-mono" fill={!preempting && state.phase === 0 ? "#5ee6a8" : "#6b7280"}>N</text>
                <text x="263" y="148" fontSize="6.5" className="font-mono" fill={!preempting && state.phase === 1 ? "#5ee6a8" : "#6b7280"}>E</text>
                <text x="209" y="199" fontSize="6.5" className="font-mono" fill={!preempting && state.phase === 2 ? "#5ee6a8" : "#6b7280"}>S</text>
                <text x="171" y="148" fontSize="6.5" className="font-mono" fill={!preempting && state.phase === 3 ? "#5ee6a8" : "#6b7280"}>W</text>
              </g>

              {/* viewport frame */}
              <path
                d="M14 27V14h13M413 14h13v13M426 273v13h-13M27 286H14v-13"
                fill="none"
                stroke="rgba(231,233,236,0.16)"
                strokeWidth="1"
              />
            </svg>

            <AnimatePresence>
              {preempting ? (
                <m.div
                  initial={reduce ? false : { opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="absolute inset-x-0 top-0 flex items-center justify-center gap-2 border-b border-alert/30 bg-[#0a0c0f]/95 px-3 py-1.5"
                >
                  <span
                    className="preempt-pulse size-1.5 bg-alert"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11px] tracking-[0.12em] text-alert uppercase">
                    Emergency vehicle · E-bound
                  </span>
                </m.div>
              ) : null}
            </AnimatePresence>
          </div>

          {/* per-approach density */}
          <div className="mt-3 grid grid-cols-2 gap-px border border-line bg-line">
            {APPROACHES.map((approach, index) => {
              const isActive = !preempting && state.phase === index;
              const isEmergencyLane = preempting && index === EMERGENCY_APPROACH;
              const density = state.densities[index];
              return (
                <div
                  key={approach.id}
                  className={cn(
                    "bg-surface px-2.5 py-2",
                    isActive && "bg-signal/[0.04]",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "flex items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] uppercase",
                        isEmergencyLane
                          ? "text-alert"
                          : isActive
                            ? "text-signal"
                            : "text-muted",
                      )}
                    >
                      <span
                        className={cn(
                          "size-1 rounded-full",
                          isEmergencyLane
                            ? "bg-alert"
                            : isActive
                              ? "bg-signal"
                              : "bg-white/20",
                        )}
                        aria-hidden="true"
                      />
                      {approach.id} · {approach.name}
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-muted">
                      {density}%
                    </span>
                  </div>
                  <div
                    className="mt-1.5 h-[3px] w-full bg-white/[0.06]"
                    aria-hidden="true"
                  >
                    <div
                      className={cn(
                        "h-full transition-[width] duration-700 ease-out",
                        isEmergencyLane
                          ? "bg-alert/80"
                          : isActive
                            ? "bg-signal"
                            : "bg-white/25",
                      )}
                      style={{ width: `${density}%` }}
                    />
                  </div>
                  <span className="sr-only">
                    {approach.name} approach, {approach.movement.toLowerCase()}, density{" "}
                    {density} percent{isActive ? ", active green" : ""}.
                  </span>
                </div>
              );
            })}
          </div>

          {/* readout + controls */}
          <div className="mt-3 border-t border-line pt-3">
            <dl className="grid grid-cols-3 gap-2">
              <div>
                <dt className="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
                  Active
                </dt>
                <dd
                  className={cn(
                    "mt-1 font-mono text-[12px] whitespace-nowrap",
                    preempting ? "text-alert" : "text-signal",
                  )}
                >
                  {preempting ? "ALL RED" : `GREEN / ${active.id}`}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
                  Hold
                </dt>
                <dd
                  className={cn(
                    "mt-1 font-mono text-[12px] tabular-nums",
                    preempting ? "text-warn" : "text-paper",
                  )}
                >
                  {preempting ? state.emergency : state.remaining}s
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
                  Phase
                </dt>
                <dd className="mt-1 font-mono text-[12px] tabular-nums text-paper">
                  {String(state.phase + 1).padStart(2, "0")} / 04
                </dd>
              </div>
            </dl>

            <div className="mt-3 grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => dispatch({ type: "toggle-pause" })}
                aria-label={state.paused ? "Resume signal simulation" : "Pause signal simulation"}
                className="inline-flex h-9 items-center justify-center gap-2 border border-line font-mono text-[11px] tracking-[0.1em] text-muted uppercase transition-colors duration-150 hover:border-line-strong hover:text-paper"
              >
                {state.paused ? (
                  <Play size={11} strokeWidth={1.8} aria-hidden="true" />
                ) : (
                  <Pause size={11} strokeWidth={1.8} aria-hidden="true" />
                )}
                {state.paused ? "Resume" : "Pause"}
              </button>
              <button
                type="button"
                onClick={() => dispatch({ type: "preempt" })}
                disabled={preempting}
                aria-label="Simulate emergency vehicle preemption"
                className="inline-flex h-9 items-center justify-center gap-2 border border-line font-mono text-[11px] tracking-[0.1em] text-muted uppercase transition-colors duration-150 hover:border-alert/40 hover:text-alert disabled:opacity-40"
              >
                <Siren size={11} strokeWidth={1.8} aria-hidden="true" />
                Preempt
              </button>
            </div>
          </div>

          <p className="sr-only" aria-live="polite" aria-atomic="true">
            {announcement}
          </p>
        </div>
      </aside>
    </LazyMotion>
  );
}
