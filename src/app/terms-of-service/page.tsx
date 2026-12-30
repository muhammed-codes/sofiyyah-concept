import type { Metadata } from "next";
import { TERMS_OF_SERVICE_SECTIONS } from "@/data/legal";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { LegalDocument } from "@/components/layout/LegalDocument";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service",
  description:
    "Terms governing the use of the SOFIYYAH CONCEPT website, creative service enquiries, and consultation requests.",
  path: "/terms-of-service",
});

export default function TermsOfServicePage() {
  return (
    <LegalDocument
      eyebrow="Legal"
      title="Terms of Service"
      description="Terms governing the use of this website, scope of services, consultation requests, and intellectual property."
      lastUpdated="December 2026"
      sections={TERMS_OF_SERVICE_SECTIONS}
    />
  );
}
