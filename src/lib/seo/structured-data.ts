import { getActiveSocialLinks, SITE_CONFIG } from "@/config/site";
import { SERVICES } from "@/data/services";

/**
 * Generates accurate JSON-LD structured data for SOFIYYAH CONCEPT.
 * Strictly avoids fabricating addresses, aggregate ratings, or unoffered services.
 */
export function getOrganizationStructuredData() {
  const socialUrls = getActiveSocialLinks()
    .map((item) => item.url)
    .filter((url): url is string => Boolean(url));

  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    email: SITE_CONFIG.contact.email,
    telephone: `+${SITE_CONFIG.contact.whatsappRaw}`,
    slogan: SITE_CONFIG.tagline,
    ...(socialUrls.length > 0 ? { sameAs: socialUrls } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Creative Agency Services",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.shortDescription,
        },
      })),
    },
  };
}
