import { cn } from "@/lib/utils";

const APPROACHES = [
  { id: "N", name: "North", value: 64 },
  { id: "E", name: "East", value: 38 },
  { id: "S", name: "South", value: 71 },
  { id: "W", name: "West", value: 46 },
];

const DETECTIONS = [
  { id: "VEH-01", x: 316, y: 124, w: 26, h: 38, lx: 258, ly: 130 },
  { id: "VEH-02", x: 316, y: 76, w: 26, h: 38, lx: 258, ly: 82 },
  { id: "VEH-03", x: 420, y: 306, w: 26, h: 38, lx: 452, ly: 312 },
  { id: "VEH-04", x: 420, y: 354, w: 26, h: 38, lx: 452, ly: 360 },
  { id: "VEH-05", x: 498, y: 180, w: 42, h: 26, lx: 498, ly: 159 },
  { id: "VEH-06", x: 556, y: 180, w: 42, h: 26, lx: 556, ly: 159 },
  { id: "VEH-07", x: 246, y: 244, w: 42, h: 26, lx: 246, ly: 223 },
  { id: "VEH-08", x: 188, y: 244, w: 42, h: 26, lx: 188, ly: 223 },
  { id: "VEH-09", x: 374, y: 196, w: 26, h: 38, lx: 374, ly: 240 },
];

export function TrafficDetectionVisual({
  className,
}: {
  className?: string;
}) {
  return (
    <figure className={cn("plate border border-line bg-surface", className)}>
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="size-1.5 bg-signal" aria-hidden="true" />
          <span className="font-mono text-[11px] tracking-[0.14em] text-paper uppercase">
            Detection view
          </span>
        </div>
        <span className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
          SIQ-Vision / CAM-01
        </span>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_208px]">
        <div className="relative min-w-0 border-b border-line bg-[#0a0c0f] lg:border-r lg:border-b-0">
          <svg
            viewBox="0 0 760 450"
            className="block h-auto w-full"
            role="img"
            aria-label="Illustrative aerial view of a four-way intersection. Green bounding boxes mark vehicles on each approach; directional labels indicate north, east, south and west."
          >
            <defs>
              <pattern id="detect-grid" width="28" height="28" patternUnits="userSpaceOnUse">
                <path
                  d="M28 0H0V28"
                  fill="none"
                  stroke="rgba(231,233,236,0.035)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>

            <rect width="760" height="450" fill="#0a0c0f" />
            <rect width="760" height="450" fill="url(#detect-grid)" />

            {/* roads */}
            <rect x="300" y="0" width="160" height="450" fill="#11151a" stroke="#1e242b" />
            <rect x="0" y="165" width="760" height="120" fill="#11151a" stroke="#1e242b" />
            <rect x="300" y="165" width="160" height="120" fill="#12171c" stroke="#242b33" />

            {/* lane markings */}
            <line x1="380" y1="0" x2="380" y2="154" stroke="#2a3138" strokeDasharray="6 11" />
            <line x1="380" y1="296" x2="380" y2="450" stroke="#2a3138" strokeDasharray="6 11" />
            <line x1="0" y1="225" x2="288" y2="225" stroke="#2a3138" strokeDasharray="6 11" />
            <line x1="472" y1="225" x2="760" y2="225" stroke="#2a3138" strokeDasharray="6 11" />

            {/* crosswalks */}
            <g fill="#2c333b">
              {Array.from({ length: 10 }).map((_, index) => (
                <rect
                  key={`cw-top-${index}`}
                  x={304 + index * 16}
                  y={154}
                  width="8"
                  height="7"
                />
              ))}
              {Array.from({ length: 10 }).map((_, index) => (
                <rect
                  key={`cw-bottom-${index}`}
                  x={304 + index * 16}
                  y={289}
                  width="8"
                  height="7"
                />
              ))}
              {Array.from({ length: 8 }).map((_, index) => (
                <rect
                  key={`cw-left-${index}`}
                  x={288}
                  y={169 + index * 15}
                  width="7"
                  height="8"
                />
              ))}
              {Array.from({ length: 8 }).map((_, index) => (
                <rect
                  key={`cw-right-${index}`}
                  x={465}
                  y={169 + index * 15}
                  width="7"
                  height="8"
                />
              ))}
            </g>

            {/* stop lines */}
            <line x1="306" y1="150" x2="374" y2="150" stroke="#48515a" strokeWidth="2" />
            <line x1="386" y1="150" x2="454" y2="150" stroke="#48515a" strokeWidth="2" />
            <line x1="386" y1="300" x2="454" y2="300" stroke="#48515a" strokeWidth="2" />
            <line x1="306" y1="300" x2="374" y2="300" stroke="#48515a" strokeWidth="2" />
            <line x1="288" y1="171" x2="288" y2="218" stroke="#48515a" strokeWidth="2" />
            <line x1="288" y1="232" x2="288" y2="279" stroke="#48515a" strokeWidth="2" />
            <line x1="472" y1="171" x2="472" y2="218" stroke="#48515a" strokeWidth="2" />
            <line x1="472" y1="232" x2="472" y2="279" stroke="#48515a" strokeWidth="2" />

            {/* direction arrows */}
            <g fill="none" stroke="#3a424a" strokeWidth="1.4">
              <path d="M373 34l7 8 7-8" />
              <path d="M726 218l-8 7 8 7" />
              <path d="M387 416l-7-8-7 8" />
              <path d="M34 232l8-7-8-7" />
            </g>

            {/* vehicles + detections */}
            {DETECTIONS.map((vehicle) => (
              <g key={vehicle.id}>
                <rect
                  x={vehicle.x + 3}
                  y={vehicle.y + 3}
                  width={vehicle.w - 6}
                  height={vehicle.h - 6}
                  rx="2"
                  fill="rgba(231,233,236,0.11)"
                  stroke="#59636d"
                  strokeWidth="0.8"
                />
                <rect
                  x={vehicle.x + (vehicle.w > vehicle.h ? 8 : 6)}
                  y={vehicle.y + (vehicle.w > vehicle.h ? 5 : 8)}
                  width={vehicle.w > vehicle.h ? 9 : vehicle.w - 12}
                  height={vehicle.w > vehicle.h ? vehicle.h - 10 : 8}
                  fill="#1b2127"
                />
                <rect
                  x={vehicle.x - 5}
                  y={vehicle.y - 5}
                  width={vehicle.w + 10}
                  height={vehicle.h + 10}
                  fill="none"
                  stroke="#5ee6a8"
                  strokeWidth="1"
                  strokeOpacity="0.9"
                  vectorEffect="non-scaling-stroke"
                />
              </g>
            ))}

            {/* detection labels */}
            {DETECTIONS.map((vehicle) => (
              <g key={`${vehicle.id}-label`} className="hidden sm:block">
                <rect
                  x={vehicle.lx}
                  y={vehicle.ly}
                  width="49"
                  height="13"
                  fill="#0a0c0f"
                  stroke="rgba(94,230,168,0.4)"
                  strokeWidth="0.7"
                />
                <text
                  x={vehicle.lx + 6}
                  y={vehicle.ly + 9.3}
                  fontSize="7"
                  className="font-mono"
                  fill="#5ee6a8"
                >
                  {vehicle.id}
                </text>
              </g>
            ))}

            {/* directional labels */}
            <g className="font-mono" fill="#767e88" fontSize="8">
              <text x="390" y="18">N</text>
              <text x="740" y="228">E</text>
              <text x="386" y="444">S</text>
              <text x="14" y="228">W</text>
            </g>

            {/* HUD */}
            <g className="font-mono" fill="#69717b" fontSize="7">
              <text x="18" y="22">MODE / DETECT</text>
              <text x="18" y="33">CLASS / VEHICLE</text>
              <text x="646" y="22">APPROACHES / 04</text>
              <text x="646" y="33">BOXES / 09</text>
            </g>

            {/* frame corners */}
            <path
              d="M14 40V14h26M720 14h26v26M746 410v26h-26M40 436H14v-26"
              fill="none"
              stroke="rgba(231,233,236,0.18)"
              strokeWidth="1"
            />
          </svg>
        </div>

        <div className="flex min-w-0 flex-col bg-[#0c0e11] p-4">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
              Density / estimate
            </p>
            <span className="font-mono text-[11px] text-muted uppercase">est.</span>
          </div>

          <div className="mt-4 space-y-4" role="list" aria-label="Per-approach density estimates">
            {APPROACHES.map((approach) => (
              <div key={approach.id} role="listitem">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[11px] tracking-[0.1em] text-paper uppercase">
                    {approach.id} / {approach.name}
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-muted">
                    {approach.value}%
                  </span>
                </div>
                <div className="mt-1.5 h-[3px] w-full bg-white/[0.07]" aria-hidden="true">
                  <div
                    className="h-full bg-signal/70"
                    style={{ width: `${approach.value}%` }}
                  />
                </div>
                <span className="sr-only">
                  {approach.name} approach density estimate {approach.value} percent.
                </span>
              </div>
            ))}
          </div>

          <div className="mt-auto border-t border-line pt-3">
            <dl className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <dt className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
                  Approaches
                </dt>
                <dd className="font-mono text-[11px] text-paper">04</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
                  Priority
                </dt>
                <dd className="font-mono text-[11px] text-warn">emergency</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
                  Output
                </dt>
                <dd className="font-mono text-[11px] text-paper">density[4]</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <figcaption className="border-t border-line px-4 py-3 text-[12px] leading-5 text-muted">
        Illustrative detection view. Bounding boxes represent vehicles at each
        approach; this is not a live model output.
      </figcaption>
    </figure>
  );
}
