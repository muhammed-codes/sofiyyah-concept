import type { SocialLink } from "@/types/content";

const SOCIAL_LINKS: SocialLink[] = [
  { platform: "Instagram", url: null },
  { platform: "LinkedIn", url: null },
  { platform: "Behance", url: null },
  { platform: "X", url: null },
];

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

export const SITE_CONFIG = {
  name: "SOFIYYAH CONCEPT",
  founderSignature: "By_Sofiyyah",
  tagline: "Where Creativity Meets Strategy.",
  supportingMessage:
    "We help businesses build distinctive brand identities, strengthen their visibility and communicate their value through purposeful creative solutions.",
  description:
    "SOFIYYAH CONCEPT is a strategic creative agency helping startups, growing businesses, personal brands, and non-profits strengthen their visibility and communicate their value through purposeful creative solutions.",
  url: resolveSiteUrl(),
  ogImage: {
    url: "/images/brand/og-image.png",
    width: 1200,
    height: 630,
    alt: "SOFIYYAH CONCEPT — Where Creativity Meets Strategy.",
  },
  contact: {
    email: "sofiyyahfashola@gmail.com",
    whatsappDisplay: "+234 812 796 7363",
    whatsappRaw: "2348127967363",
  },
  /**
   * Populate official social media URLs in SOCIAL_LINKS above when ready.
   * Links with `url: null` are gracefully omitted from live navigation so no broken links appear.
   */
  socialLinks: SOCIAL_LINKS,
} as const;

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${SITE_CONFIG.contact.whatsappRaw}`;
  if (!message) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function getMailtoUrl(subject?: string): string {
  const base = `mailto:${SITE_CONFIG.contact.email}`;
  if (!subject) {
    return base;
  }
  return `${base}?subject=${encodeURIComponent(subject)}`;
}

export function getActiveSocialLinks(): SocialLink[] {
  return SITE_CONFIG.socialLinks.filter(
    (item): item is SocialLink & { url: string } => Boolean(item.url),
  );
}
