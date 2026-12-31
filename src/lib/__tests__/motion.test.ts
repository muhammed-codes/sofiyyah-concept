import { describe, expect, it } from "vitest";
import { getStaggerDelay, MOTION_CONFIG } from "@/lib/motion/motion-config";

describe("Editorial motion configuration", () => {
  it("uses restrained, non-sluggish editorial duration ranges", () => {
    expect(MOTION_CONFIG.duration.micro).toBeLessThanOrEqual(220);
    expect(MOTION_CONFIG.duration.ui).toBeLessThanOrEqual(350);
    expect(MOTION_CONFIG.duration.reveal).toBeLessThanOrEqual(700);
    expect(MOTION_CONFIG.duration.media).toBeLessThanOrEqual(850);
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
