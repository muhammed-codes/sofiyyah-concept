import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  getActiveSocialLinks,
  getMailtoUrl,
  getWhatsAppUrl,
  SITE_CONFIG,
} from "@/config/site";
import { FOOTER_LEGAL_LINKS, FOOTER_NAVIGATION } from "@/data/navigation";
import { SERVICES } from "@/data/services";
import { Container } from "@/components/layout/Container";
import { LinkButton } from "@/components/ui/Button";

export function SiteFooter() {
  const activeSocialLinks = getActiveSocialLinks();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink text-ink-on-dark">
      {/* Upper Editorial Signature Band */}
      <div className="border-b border-border-dark">
        <Container className="py-16 md:py-20">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="eyebrow text-accent">{SITE_CONFIG.founderSignature}</p>
              <p className="font-editorial mt-3 text-4xl font-medium tracking-[0.03em] text-ink-on-dark sm:text-5xl md:text-6xl">
                {SITE_CONFIG.name}
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-on-dark-muted">
                {SITE_CONFIG.tagline} Purposeful creative solutions built for
                businesses, personal brands, and organisations ready to
                communicate with clarity and authority.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <LinkButton href="/consultation" variant="primary" size="md">
                Book a Consultation
              </LinkButton>
              <LinkButton href="/contact" variant="secondaryDark" size="md">
                Start an Enquiry
              </LinkButton>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Organised Columns */}
      <Container className="py-14 md:py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Navigation */}
          <div className="lg:col-span-3">
            <h2 className="eyebrow text-accent">Navigation</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {FOOTER_NAVIGATION.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-on-dark-muted transition-colors hover:text-ink-on-dark"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-4">
            <h2 className="eyebrow text-accent">Services</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-ink-on-dark-muted transition-colors hover:text-ink-on-dark"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-ink-on-dark-muted/80">
              Focused on visual identity systems, campaigns, social design,
              content creation, and strategic creative direction. (Logo design
              is not offered.)
            </p>
          </div>

          {/* Contact & Social */}
          <div className="sm:col-span-2 lg:col-span-5">
            <h2 className="eyebrow text-accent">Direct Contact</h2>
            <div className="mt-5 space-y-4 text-sm">
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-ink-on-dark-muted/75">
                  Email
                </p>
                <a
                  href={getMailtoUrl("Project Enquiry — SOFIYYAH CONCEPT")}
                  className="mt-1 inline-flex items-center gap-1.5 text-base text-ink-on-dark transition-colors hover:text-accent"
                >
                  <span>{SITE_CONFIG.contact.email}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-ink-on-dark-muted/75">
                  WhatsApp
                </p>
                <a
                  href={getWhatsAppUrl(
                    "Hello SOFIYYAH CONCEPT, I would like to discuss a project.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-base text-ink-on-dark transition-colors hover:text-accent"
                >
                  <span>{SITE_CONFIG.contact.whatsappDisplay}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="pt-2">
                <p className="text-xs uppercase tracking-[0.12em] text-ink-on-dark-muted/75">
                  Social Channels
                </p>
                {activeSocialLinks.length > 0 ? (
                  <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                    {activeSocialLinks.map((social) => (
                      <li key={social.platform}>
                        <a
                          href={social.url ?? "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm text-ink-on-dark-muted transition-colors hover:text-ink-on-dark"
                        >
                          <span>{social.platform}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-xs leading-relaxed text-ink-on-dark-muted/80">
                    Official social profile links are being finalised. Reach us
                    directly via WhatsApp or email in the meantime.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom Legal & Copyright Bar */}
      <div className="border-t border-border-dark">
        <Container className="flex flex-col items-start justify-between gap-4 py-6 text-xs text-ink-on-dark-muted sm:flex-row sm:items-center">
          <p>
            © {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-6">
            {FOOTER_LEGAL_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-ink-on-dark"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
