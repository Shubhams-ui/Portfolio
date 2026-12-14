import { cn } from "@/lib/utils";

const PIPELINE = [
  { step: "01", label: "Capture", tag: "Input" },
  { step: "02", label: "Preprocess", tag: "Image" },
  { step: "03", label: "Classifier", tag: "PyTorch" },
  { step: "04", label: "Prediction", tag: "FastAPI" },
  { step: "05", label: "Guidance", tag: "Product" },
];

export function CropDiagnosisVisual({ className }: { className?: string }) {
  return (
    <figure className={cn("border border-line bg-surface", className)}>
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="size-1.5 bg-signal" aria-hidden="true" />
          <span className="font-mono text-[9px] tracking-[0.16em] text-paper uppercase">
            Crop analysis
          </span>
        </div>
        <span className="font-mono text-[8.5px] tracking-[0.14em] text-muted uppercase">
          KS-02 / LEAF-01
        </span>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_220px]">
        <div className="min-w-0 border-b border-line bg-[#0a0c0f] lg:border-r lg:border-b-0">
          <svg
            viewBox="0 0 760 450"
            className="block h-auto w-full"
            role="img"
            aria-label="Illustrative single-leaf field capture. A green bounding box marks the leaf sample; three lesions are highlighted. This is a drawn example, not a model output."
          >
            <defs>
              <pattern id="crop-grid" width="28" height="28" patternUnits="userSpaceOnUse">
                <path
                  d="M28 0H0V28"
                  fill="none"
                  stroke="rgba(231,233,236,0.035)"
                  strokeWidth="1"
                />
              </pattern>
              <clipPath id="crop-leaf-clip">
                <path d="M436 58C316 140 286 300 402 420C518 300 566 140 436 58Z" />
              </clipPath>
            </defs>

            <rect width="760" height="450" fill="#0a0c0f" />
            <rect width="760" height="450" fill="url(#crop-grid)" />

            {/* leaf body */}
            <path
              d="M436 58C316 140 286 300 402 420C518 300 566 140 436 58Z"
              fill="#121a16"
              stroke="#2b3a31"
              strokeWidth="1.2"
            />
            <path
              d="M436 70C392 170 380 296 402 404"
              fill="none"
              stroke="#3a4a40"
              strokeWidth="1.4"
            />

            {/* leaf veins */}
            <g fill="none" stroke="#314139" strokeWidth="0.9" clipPath="url(#crop-leaf-clip)">
              <path d="M426 142C392 150 360 168 338 194" />
              <path d="M448 142C482 150 514 168 536 194" />
              <path d="M418 214C380 224 348 242 326 268" />
              <path d="M452 214C490 224 522 242 544 268" />
              <path d="M410 286C382 294 358 308 342 328" />
              <path d="M446 286C476 294 502 308 520 330" />
              <path d="M405 350C386 356 370 366 360 378" />
              <path d="M432 352C452 358 468 368 478 380" />
            </g>

            {/* lesions */}
            <g fill="rgba(255,180,84,0.16)" stroke="rgba(255,180,84,0.55)" strokeWidth="0.9">
              <ellipse cx="382" cy="200" rx="19" ry="14" transform="rotate(-18 382 200)" />
              <ellipse cx="466" cy="252" rx="12" ry="9" transform="rotate(22 466 252)" />
              <ellipse cx="398" cy="306" rx="23" ry="16" transform="rotate(-8 398 306)" />
            </g>

            {/* detection box */}
            <g stroke="#5ee6a8" fill="none">
              <rect
                x="284"
                y="48"
                width="274"
                height="384"
                strokeWidth="1"
                strokeOpacity="0.8"
              />
              <path d="M284 68V48h20M538 48h20v20M558 412v20h-20M304 432h-20v-20" strokeWidth="1.6" />
            </g>

            {/* sample tag */}
            <g className="font-mono">
              <rect
                x="284"
                y="28"
                width="86"
                height="14"
                fill="#0a0c0f"
                stroke="rgba(94,230,168,0.4)"
                strokeWidth="0.7"
              />
              <text x="290" y="38.2" fontSize="7" fill="#5ee6a8">
                SAMPLE / 01
              </text>
              <rect
                x="396"
                y="396"
                width="72"
                height="13"
                fill="#0a0c0f"
                stroke="rgba(255,180,84,0.35)"
                strokeWidth="0.7"
              />
              <text x="402" y="405.4" fontSize="6.5" fill="#ffb454">
                LESION / 03
              </text>
            </g>

            {/* HUD */}
            <g className="font-mono" fill="#69717b" fontSize="7">
              <text x="18" y="24">MODE / FIELD CAPTURE</text>
              <text x="18" y="35">SCOPE / SINGLE LEAF</text>
              <text x="636" y="24">CROP / LEAF</text>
              <text x="636" y="35">STAGE / ANALYSIS</text>
              <text x="18" y="440">FRAME / 001</text>
              <text x="616" y="440">SOURCE / UPLOAD</text>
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
            <p className="font-mono text-[8px] tracking-[0.14em] text-muted uppercase">
              Field pipeline
            </p>
            <span className="font-mono text-[8px] text-muted/60 uppercase">05</span>
          </div>

          <ol className="mt-4 space-y-2.5">
            {PIPELINE.map((item) => (
              <li key={item.step} className="flex items-center gap-2.5">
                <span className="font-mono text-[8px] tabular-nums text-signal/80">
                  {item.step}
                </span>
                <span className="min-w-0 flex-1 truncate font-mono text-[9px] text-paper">
                  {item.label}
                </span>
                <span className="font-mono text-[7px] tracking-[0.08em] text-muted/70 uppercase">
                  {item.tag}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-auto border-t border-line pt-3">
            <dl className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <dt className="font-mono text-[7.5px] tracking-[0.12em] text-muted uppercase">
                  Model
                </dt>
                <dd className="font-mono text-[8.5px] text-paper">EfficientNet-B0</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="font-mono text-[7.5px] tracking-[0.12em] text-muted uppercase">
                  Explored on
                </dt>
                <dd className="font-mono text-[8px] text-muted">02 datasets</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="font-mono text-[7.5px] tracking-[0.12em] text-muted uppercase">
                  Output
                </dt>
                <dd className="font-mono text-[8.5px] text-paper">class + guidance</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="font-mono text-[7.5px] tracking-[0.12em] text-muted uppercase">
                  Store
                </dt>
                <dd className="font-mono text-[8.5px] text-paper">MongoDB</dd>
              </div>
            </dl>
            <p className="mt-3 border-t border-line pt-3 font-mono text-[7px] leading-4 tracking-[0.08em] text-muted/70 uppercase">
              Drawn sample · no accuracy figure claimed
            </p>
          </div>
        </div>
      </div>

      <figcaption className="border-t border-line px-4 py-3 text-[10px] leading-5 text-muted">
        Illustrative capture and analysis path. The leaf is a drawing, not a
        photographed or classified sample.
      </figcaption>
    </figure>
  );
}
