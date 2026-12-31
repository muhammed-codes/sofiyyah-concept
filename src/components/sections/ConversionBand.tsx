import { ArrowUpRight } from "lucide-react";
import { getMailtoUrl, getWhatsAppUrl, SITE_CONFIG } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/reveal";

interface ConversionBandProps {
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function ConversionBand({
  eyebrow = "Start a Conversation",
  title = "Ready to bring strategic clarity to your brand?",
  description = "Tell us about your upcoming campaign, visual identity support needs, or creative direction goals. Request a consultation or reach us directly on WhatsApp.",
}: ConversionBandProps) {
  return (
    <section className="bg-surface py-20 md:py-24">
      <Container>
        <Reveal className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-accent-strong">{eyebrow}</p>
            <h2 className="heading-section mt-4 text-ink">{title}</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
              {description}
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
            <div className="flex flex-wrap gap-3">
              <LinkButton href="/consultation" variant="primary" size="lg">
                Book a Consultation
              </LinkButton>
              <LinkButton
                href={getWhatsAppUrl(
                  "Hello SOFIYYAH CONCEPT, I would like to discuss a creative project.",
                )}
                variant="secondary"
                size="lg"
                external
              >
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
            </div>
            <a
              href={getMailtoUrl("New Project Enquiry — SOFIYYAH CONCEPT")}
              className="editorial-underline text-xs uppercase tracking-[0.12em] text-ink-subtle hover:text-accent-strong"
            >
              Or email {SITE_CONFIG.contact.email}
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
