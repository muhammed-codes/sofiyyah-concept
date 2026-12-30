import type {
  ClientFeedbackScreenshot,
  ClientLogoItem,
  VerifiedProjectResult,
  WrittenTestimonial,
} from "@/types/content";

/**
 * Genuine client testimonials and social proof.
 *
 * CONTENT INTEGRITY NOTICE:
 * Never add fabricated quotes, invented client names, or unverified results.
 * Populate the arrays below only with genuine, permissioned client materials.
 * The Testimonials page and Homepage section automatically render rich editorial layouts
 * as soon as any entry is added here.
 */
export const WRITTEN_TESTIMONIALS: WrittenTestimonial[] = [];

export const CLIENT_FEEDBACK_SCREENSHOTS: ClientFeedbackScreenshot[] = [];

export const CLIENT_LOGOS: ClientLogoItem[] = [];

export const VERIFIED_PROJECT_RESULTS: VerifiedProjectResult[] = [];

export function hasGenuineSocialProof(): boolean {
  return (
    WRITTEN_TESTIMONIALS.length > 0 ||
    CLIENT_FEEDBACK_SCREENSHOTS.length > 0 ||
    CLIENT_LOGOS.length > 0 ||
    VERIFIED_PROJECT_RESULTS.length > 0
  );
}
