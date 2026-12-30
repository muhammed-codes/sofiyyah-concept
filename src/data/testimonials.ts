import type {
  ClientFeedbackScreenshot,
  ClientLogoItem,
  VerifiedProjectResult,
  WrittenTestimonial,
} from "@/types/content";

/**
 * Genuine, client-supplied testimonials and unedited feedback screenshots
 * for SOFIYYAH CONCEPT.
 */
export const WRITTEN_TESTIMONIALS: WrittenTestimonial[] = [
  {
    id: "pharm-dr-abdulquddus",
    quote:
      "Honestly, I must commend you for this beautiful piece of work. The creativity, professionalism, and attention to detail are truly impressive. The colour combination is elegant, the typography is captivating, and the overall arrangement gives the flyer a clean, classy, and professional outlook. Beyond its visual appeal, the flyer communicates the message effectively and gives the occasion the elegance it deserves.",
    authorName: "Dr. Adigun Abdulqudus Ishola",
    roleOrBrand: "Pharm.D, MPSN — Pharmacy Induction Ceremony",
    serviceCategory: "Campaigns & Creative Projects",
  },
  {
    id: "monochromatic-design-review",
    quote:
      "These are amazing. First, I love your color usage—the monochromatic scheme for each design. Then your layout, arrangement, and hierarchy are on point. And your font, amazing! It matches the theme of the design. It's elegant, congratulatory, and still legible.",
    authorName: "Verified Client Review",
    roleOrBrand: "Event & Promotional Design Series",
    serviceCategory: "Marketing & Advertising Designs",
  },
  {
    id: "design-track-spotlight",
    quote:
      "Diligent, creative, and fast, Sofiyyah doesn't just design well—she designs well under pressure, with the kind of speed and accuracy that makes her work stand out. Leading her track while still sharpening her own craft. That's balance.",
    authorName: "Graphic Design Track Spotlight",
    roleOrBrand: "Feature on Fashola Sofiyyah, Class Representative",
    serviceCategory: "Creative Direction & Leadership",
  },
  {
    id: "jaycore-technologies",
    quote: "I love those designs. Keep it up.",
    authorName: "Jaycore Technologies",
    roleOrBrand: "Client Feedback",
    serviceCategory: "Social & Promotional Designs",
  },
];

export const CLIENT_FEEDBACK_SCREENSHOTS: ClientFeedbackScreenshot[] = [
  {
    id: "screenshot-pharm-abdulquddus",
    imageSrc: "/images/testimonials/review-pharm-abdulquddus.jpg",
    alt: "WhatsApp review from Pharm Doctor Abdulquddus praising the elegance, typography, colour combination, and clarity of his induction ceremony flyer",
    caption:
      "Direct WhatsApp review from Pharm. Dr. Abdulquddus on his Pharmacy Induction & Oath Taking Ceremony flyer.",
  },
  {
    id: "screenshot-monochromatic-layout",
    imageSrc: "/images/testimonials/review-monochromatic-layout.jpg",
    alt: "WhatsApp client feedback praising monochromatic colour usage, layout hierarchy, and legible celebratory typography",
    caption:
      "Client feedback highlighting monochromatic colour discipline, layout hierarchy, and legible typography across a 3-design delivery.",
  },
  {
    id: "screenshot-design-track-spotlight",
    imageSrc: "/images/testimonials/review-design-track-spotlight.jpg",
    alt: "Graphic design track spotlight recognizing Fashola Sofiyyah for diligence, speed, accuracy under pressure, and leadership",
    caption:
      "Track leadership spotlight recognizing Fashola Sofiyyah's speed, accuracy under pressure, and creative craft.",
  },
  {
    id: "screenshot-jaycore-technologies",
    imageSrc: "/images/testimonials/review-jaycore-technologies.jpg",
    alt: "WhatsApp appreciation message from Jaycore Technologies praising SOFIYYAH CONCEPT designs",
    caption:
      "Direct WhatsApp feedback from Jaycore Technologies on delivered creative work.",
  },
];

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
