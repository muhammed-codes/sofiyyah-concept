/**
 * Centralized motion configuration for SOFIYYAH CONCEPT.
 * Matches CSS custom properties defined in `src/styles/motion.css`.
 */
export const MOTION_CONFIG = {
  duration: {
    micro: 240,
    ui: 380,
    reveal: 900,
    media: 1050,
  },
  easing: {
    editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
    micro: "cubic-bezier(0.25, 1, 0.5, 1)",
    exit: "cubic-bezier(0.4, 0, 1, 1)",
  },
  staggerStepMs: 150,
  maxStaggerSteps: 5,
  viewport: {
    threshold: 0.1,
    rootMargin: "0px 0px -72px 0px",
  },
} as const;

export function getStaggerDelay(
  index: number,
  stepMs: number = MOTION_CONFIG.staggerStepMs,
): number {
  const clamped = Math.max(0, Math.min(index, MOTION_CONFIG.maxStaggerSteps));
  return clamped * stepMs;
}
