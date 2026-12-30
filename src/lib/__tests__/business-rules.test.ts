import { describe, expect, it } from "vitest";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG, getWhatsAppUrl } from "@/config/site";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { WRITTEN_TESTIMONIALS } from "@/data/testimonials";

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
    expect(SITE_CONFIG.contact.email).toBe("sofiyyahfahola@gmail.com");
    expect(SITE_CONFIG.contact.whatsappRaw).toBe("2348127967363");
    expect(getWhatsAppUrl("Hello")).toBe(
      "https://wa.me/2348127967363?text=Hello",
    );
  });

  it("clearly marks unsupplied sample portfolio frameworks as samples", () => {
    for (const project of PORTFOLIO_PROJECTS) {
      if (!project.coverImage) {
        expect(project.isSample).toBe(true);
      }
    }
  });

  it("never fabricates client testimonials when none are supplied", () => {
    expect(Array.isArray(WRITTEN_TESTIMONIALS)).toBe(true);
    expect(WRITTEN_TESTIMONIALS).toHaveLength(0);
  });
});
