import { beforeEach, describe, expect, it } from "vitest";
import {
  consultationSchema,
  enquirySchema,
  extractFieldErrors,
} from "@/lib/validation/forms";
import { checkRateLimit, resetRateLimits } from "@/lib/server/rate-limit";

describe("Form validation schemas", () => {
  it("accepts a valid enquiry payload with optional fields omitted", () => {
    const parsed = enquirySchema.safeParse({
      name: "Amina Yusuf",
      email: "amina@example.com",
      service: "Brand Identity Support",
      projectDescription:
        "We need cohesive presentation decks, brand guidelines, and digital collateral around our existing mark.",
    });

    expect(parsed.success).toBe(true);
  });

  it("rejects invalid enquiry fields and produces readable field errors", () => {
    const parsed = enquirySchema.safeParse({
      name: "A",
      email: "not-an-email",
      service: "Logo Design",
      projectDescription: "Too short",
    });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      const errors = extractFieldErrors(parsed.error);
      expect(errors.name).toBeDefined();
      expect(errors.email).toBeDefined();
      expect(errors.service).toBeDefined();
      expect(errors.projectDescription).toBeDefined();
    }
  });

  it("accepts a valid consultation request payload", () => {
    const parsed = consultationSchema.safeParse({
      name: "Tunde Adeyemi",
      email: "tunde@example.com",
      whatsappNumber: "+2348000000000",
      businessName: "Kora Ventures",
      serviceFocus: "Creative Consultation",
      preferredChannel: "WhatsApp",
      preferredTimeframe: "Tuesday or Thursday afternoon WAT",
      goals:
        "Looking to audit our current marketing and social visuals ahead of a Q3 product launch.",
    });

    expect(parsed.success).toBe(true);
  });
});

describe("Rate limiter", () => {
  beforeEach(() => {
    resetRateLimits();
  });

  it("allows requests up to the limit and blocks excess attempts", () => {
    for (let i = 0; i < 3; i += 1) {
      expect(checkRateLimit("ip-1", { maxRequests: 3 }).allowed).toBe(true);
    }
    const blocked = checkRateLimit("ip-1", { maxRequests: 3 });
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });
});
