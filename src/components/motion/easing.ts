/** Curve used by the reference site for its big reveals and loader exit. */
export const EASE_REVEAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Curve used by the reference loader mascot leaving the screen. */
export const EASE_FLY: [number, number, number, number] = [0.45, 0, 0.2, 1];

/** Collage hover spring used by the reference desk items. */
export const SPRING_HOVER = {
  type: "spring",
  stiffness: 340,
  damping: 18,
} as const;

/** Loader timing (ms), matching the reference: min 2400, max 4800, 9 greetings. */
export const INTRO_MIN_MS = 2400;
export const INTRO_MAX_MS = 4800;
export const INTRO_STEP_MS = INTRO_MAX_MS / 9;

/** Typewriter timing (ms), matching the reference. */
export const TYPE_MS = 70;
export const DELETE_MS = 35;
export const HOLD_MS = 1600;
