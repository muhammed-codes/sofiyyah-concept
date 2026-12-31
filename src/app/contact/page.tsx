import { Suspense } from "react";
import type { Metadata } from "next";
import { ArrowUpRight, Mail, MessageSquare } from "lucide-react";
import {
  getActiveSocialLinks,
  getMailtoUrl,
  getWhatsAppUrl,
  SITE_CONFIG,
} from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { LinkButton } from "@/components/ui/Button";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Contact SOFIYYAH CONCEPT via our project enquiry form, WhatsApp (+234 812 796 7363), or email (sofiyyahfashola@gmail.com).",
  path: "/contact",
});

export default function ContactPage() {
  const activeSocialLinks = getActiveSocialLinks();

  return (
    <section className="pt-14 pb-20 md:pt-20 md:pb-28">
      <Container>
        <div className="hero-enter">
          <SectionHeading
            as="h1"
            eyebrow="Contact Us"
            title="Let us discuss your brand and creative goals."
            description="Use the enquiry form to outline your project, or connect with SOFIYYAH CONCEPT directly on WhatsApp or via email."
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Direct Channels Column */}
          <aside className="hero-enter hero-enter-delay-1 space-y-8 lg:col-span-5">
            <div className="border border-border-subtle bg-canvas p-7">
              <div className="flex items-center gap-3 text-accent-strong">
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
                <p className="eyebrow">Direct WhatsApp</p>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Prefer a faster conversation? Send us a direct message on
                WhatsApp with a brief summary of what you need.
              </p>
              <p className="mt-4 font-editorial text-2xl text-ink">
                {SITE_CONFIG.contact.whatsappDisplay}
              </p>
              <div className="mt-5">
                <LinkButton
                  href={getWhatsAppUrl(
                    "Hello SOFIYYAH CONCEPT, I would like to make an enquiry about your creative services.",
                  )}
                  variant="primary"
                  size="sm"
                  external
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
              </div>
            </div>

            <div className="border border-border-subtle bg-canvas p-7">
              <div className="flex items-center gap-3 text-accent-strong">
                <Mail className="h-5 w-5" aria-hidden="true" />
                <p className="eyebrow">Business Email</p>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Ideal for sharing detailed briefs, existing brand assets, or
                partnership enquiries.
              </p>
              <a
                href={getMailtoUrl("Project Enquiry — SOFIYYAH CONCEPT")}
                className="mt-4 inline-flex items-center gap-1.5 break-all font-editorial text-2xl text-ink transition-colors hover:text-accent-strong"
              >
                <span>{SITE_CONFIG.contact.email}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="border-t border-border-subtle pt-6">
              <p className="eyebrow text-ink-subtle">Social Channels</p>
              {activeSocialLinks.length > 0 ? (
                <ul className="mt-4 flex flex-wrap gap-4">
                  {activeSocialLinks.map((social) => (
                    <li key={social.platform}>
                      <a
                        href={social.url ?? "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-ink transition-colors hover:text-accent-strong"
                      >
                        <span>{social.platform}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2.5 text-xs leading-relaxed text-ink-subtle">
                  Official social media profile links will be linked here once
                  finalised.
                </p>
              )}
            </div>

            <div className="border-l-2 border-accent bg-surface/65 p-5 text-xs leading-relaxed text-ink-muted">
              <strong className="text-ink">Looking for a live discussion?</strong>{" "}
              You can also{" "}
              <a
                href="/consultation"
                className="font-medium text-accent-strong underline underline-offset-4"
              >
                request a dedicated consultation
              </a>{" "}
              to talk through creative direction before starting a full project.
            </div>
          </aside>

          {/* Enquiry Form Column */}
          <div className="hero-enter hero-enter-delay-2 lg:col-span-7">
            <Suspense
              fallback={
                <div className="border border-border-subtle bg-surface/50 p-10 text-sm text-ink-subtle">
                  Loading enquiry form…
                </div>
              }
            >
              <EnquiryForm />
            </Suspense>
          </div>
        </div>
      </Container>
    </section>
  );
}
