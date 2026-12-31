import { describe, expect, it } from "vitest";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG, getWhatsAppUrl } from "@/config/site";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import {
  CLIENT_FEEDBACK_SCREENSHOTS,
  WRITTEN_TESTIMONIALS,
} from "@/data/testimonials";

describe("SOFIYYAH CONCEPT business requirements & integrity guards", () => {
  it("lists the exact five approved services and never offers logo design", () => {
    expect(SERVICES.map((s) => s.title)).toEqual([
      "Brand Identity Support",
      "Marketing & Advertising Designs",
      "Social Media Design",
      "Content Creation",
      "Creative Consultation",
    ]);

    for (const service of SERVICES) {
      expect(service.title.toLowerCase()).not.toContain("logo");
    }

    const brandIdentity = SERVICES.find(
      (s) => s.id === "brand-identity-support",
    );
    expect(brandIdentity?.scopeNote?.toLowerCase()).toContain(
      "does not offer logo design",
    );
  });

  it("uses the exact supplied WhatsApp and business email contact details", () => {
    expect(SITE_CONFIG.contact.email).toBe("sofiyyahfashola@gmail.com");
    expect(SITE_CONFIG.contact.whatsappRaw).toBe("2348127967363");
    expect(getWhatsAppUrl("Hello")).toBe(
      "https://wa.me/2348127967363?text=Hello",
    );
  });

  it("backs every published portfolio entry with a real cover image asset", () => {
    expect(PORTFOLIO_PROJECTS.length).toBe(10);
    for (const project of PORTFOLIO_PROJECTS) {
      expect(project.isSample).toBe(false);
      expect(project.coverImage).toMatch(/^\/images\/portfolio\/.+\.jpg$/);
    }
  });

  it("publishes genuine client testimonials backed by feedback screenshots", () => {
    expect(WRITTEN_TESTIMONIALS.length).toBeGreaterThanOrEqual(4);
    expect(CLIENT_FEEDBACK_SCREENSHOTS.length).toBeGreaterThanOrEqual(4);
    for (const shot of CLIENT_FEEDBACK_SCREENSHOTS) {
      expect(shot.imageSrc).toMatch(/^\/images\/testimonials\/.+\.jpg$/);
    }
  });
});
