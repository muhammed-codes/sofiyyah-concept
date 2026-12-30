import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image,
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const ogImages = image
    ? [{ url: image, alt: `${title} | ${SITE_CONFIG.name}` }]
    : [SITE_CONFIG.ogImage];

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
      url: canonicalPath,
      siteName: SITE_CONFIG.name,
      type: "website",
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
      images: ogImages.map((img) => img.url),
    },
    robots: noIndex ? { index: false, follow: false } : undefined,
  };
}
