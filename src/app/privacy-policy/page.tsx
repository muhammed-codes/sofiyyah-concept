import type { Metadata } from "next";
import { PRIVACY_POLICY_SECTIONS } from "@/data/legal";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { LegalDocument } from "@/components/layout/LegalDocument";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How SOFIYYAH CONCEPT collects, handles, and protects information submitted via enquiry forms, consultation requests, email, and WhatsApp.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalDocument
      eyebrow="Legal"
      title="Privacy Policy"
      description="Transparent explanation of how SOFIYYAH CONCEPT handles enquiry form submissions, consultation requests, and direct communications."
      lastUpdated="December 2026"
      sections={PRIVACY_POLICY_SECTIONS}
    />
  );
}
