/**
 * Centralized motion configuration for SOFIYYAH CONCEPT.
 * Matches CSS custom properties defined in `src/styles/motion.css`.
 */
export const MOTION_CONFIG = {
  duration: {
    micro: 180,
    ui: 280,
    reveal: 580,
    media: 720,
  },
  easing: {
    editorial: "cubic-bezier(0.16, 1, 0.3, 1)",
    micro: "cubic-bezier(0.25, 1, 0.5, 1)",
    exit: "cubic-bezier(0.4, 0, 1, 1)",
  },
  staggerStepMs: 70,
  maxStaggerSteps: 5,
  viewport: {
    threshold: 0.12,
    rootMargin: "0px 0px -24px 0px",
  },
} as const;

export function getStaggerDelay(
  index: number,
  stepMs: number = MOTION_CONFIG.staggerStepMs,
): number {
  const clamped = Math.max(0, Math.min(index, MOTION_CONFIG.maxStaggerSteps));
  return clamped * stepMs;
}
