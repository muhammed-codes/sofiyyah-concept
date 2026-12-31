import type { Metadata } from "next";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import { getWhatsAppUrl, SITE_CONFIG } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { LinkButton } from "@/components/ui/Button";

export const metadata: Metadata = buildPageMetadata({
  title: "Book a Consultation",
  description:
    "Request a creative consultation with SOFIYYAH CONCEPT using our consultation request form or direct WhatsApp booking.",
  path: "/consultation",
});

const NEXT_STEPS = [
  {
    step: "01",
    title: "Submit Your Request",
    detail:
      "Share your brand context, preferred communication channel, and general availability using the form—or message us directly on WhatsApp.",
  },
  {
    step: "02",
    title: "Personal Review",
    detail:
      "SOFIYYAH CONCEPT reviews your goals to ensure our creative disciplines are the right fit for what you want to achieve.",
  },
  {
    step: "03",
    title: "Schedule Confirmation",
    detail:
      "We follow up directly via your chosen channel to confirm a mutually convenient time. No request is treated as confirmed until we reply.",
  },
] as const;

export default function ConsultationPage() {
  return (
    <section className="pt-14 pb-20 md:pt-20 md:pb-28">
      <Container>
        <div className="hero-enter">
          <SectionHeading
            as="h1"
            eyebrow="Book a Consultation"
            title="Start with strategic clarity."
            description="Request a one-on-one creative consultation to audit your brand presentation, plan an upcoming campaign, or align on visual direction. Choose either the request form or direct WhatsApp booking."
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Direct WhatsApp Option + What Happens Next */}
          <aside className="hero-enter hero-enter-delay-1 space-y-8 lg:col-span-5">
            <div className="bg-ink p-8 text-ink-on-dark">
              <div className="flex items-center gap-3 text-accent">
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
                <p className="eyebrow">Option A — Direct WhatsApp</p>
              </div>
              <h2 className="heading-card mt-4 text-ink-on-dark">
                Book directly on WhatsApp
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-on-dark-muted">
                Prefer to coordinate your consultation directly in chat? Start a
                WhatsApp conversation with SOFIYYAH CONCEPT at{" "}
                <span className="text-ink-on-dark">
                  {SITE_CONFIG.contact.whatsappDisplay}
                </span>
                .
              </p>
              <div className="mt-6">
                <LinkButton
                  href={getWhatsAppUrl(
                    "Hello SOFIYYAH CONCEPT, I would like to book a creative consultation. Here is a quick overview of my brand and goals:",
                  )}
                  variant="primary"
                  size="md"
                  external
                  className="w-full sm:w-auto"
                >
                  <span>Request via WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
              </div>
            </div>

            <div className="border border-border-subtle bg-canvas p-7">
              <p className="eyebrow text-accent-strong">What Happens Next</p>
              <ol className="mt-6 space-y-6">
                {NEXT_STEPS.map((item) => (
                  <li key={item.step} className="flex gap-4">
                    <span className="eyebrow mt-0.5 text-accent-strong">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          {/* Right Column: Form-Based Consultation Request */}
          <div className="hero-enter hero-enter-delay-2 lg:col-span-7">
            <ConsultationForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
