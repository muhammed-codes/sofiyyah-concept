import { describe, expect, it } from "vitest";
import { getStaggerDelay, MOTION_CONFIG } from "@/lib/motion/motion-config";

describe("Editorial motion configuration", () => {
  it("uses deliberate, graceful editorial duration ranges", () => {
    expect(MOTION_CONFIG.duration.micro).toBeLessThanOrEqual(300);
    expect(MOTION_CONFIG.duration.ui).toBeLessThanOrEqual(450);
    expect(MOTION_CONFIG.duration.reveal).toBeGreaterThanOrEqual(750);
    expect(MOTION_CONFIG.duration.reveal).toBeLessThanOrEqual(1100);
    expect(MOTION_CONFIG.duration.media).toBeGreaterThanOrEqual(900);
    expect(MOTION_CONFIG.duration.media).toBeLessThanOrEqual(1300);
  });

  it("clamps stagger delays so long lists never feel sluggish", () => {
    expect(getStaggerDelay(0)).toBe(0);
    expect(getStaggerDelay(2)).toBe(2 * MOTION_CONFIG.staggerStepMs);
    expect(getStaggerDelay(20)).toBe(
      MOTION_CONFIG.maxStaggerSteps * MOTION_CONFIG.staggerStepMs,
    );
    expect(getStaggerDelay(-3)).toBe(0);
  });
});
