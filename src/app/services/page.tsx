import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import { ConversionBand } from "@/components/sections/ConversionBand";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = buildPageMetadata({
  title: "Services",
  description:
    "Explore SOFIYYAH CONCEPT's five strategic creative services: Brand Identity Support, Marketing & Advertising Designs, Social Media Design, Content Creation, and Creative Consultation.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      {/* Editorial Intro */}
      <section className="border-b border-border-subtle pt-14 pb-16 md:pt-20 md:pb-24">
        <Container>
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="hero-enter lg:col-span-8">
              <SectionHeading
                as="h1"
                eyebrow="Our Services"
                title="Purposeful creative capabilities designed for brand clarity and growth."
                description="We partner with startups, growing businesses, personal brands, and non-profits to craft strategic visual communication. Every engagement is structured around solving real brand challenges."
              />
            </div>

            <div className="hero-enter hero-enter-delay-1 border-l border-border pl-6 lg:col-span-4">
              <p className="eyebrow text-accent-strong">Scope Clarity</p>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                SOFIYYAH CONCEPT focuses strictly on the five disciplines below.
                We do <strong>not</strong> offer logo design or logo
                creation—our Brand Identity Support strengthens and extends the
                wider visual system around your existing brand mark.
              </p>
            </div>
          </div>

          {/* Jump Links */}
          <nav
            aria-label="Service sections"
            className="mt-12 border-t border-border-subtle pt-6"
          >
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium uppercase tracking-[0.1em] text-ink-muted">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={`#${service.id}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-accent-strong"
                  >
                    <span className="text-accent-strong">{service.index}</span>
                    <span>{service.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>

      {/* Detailed Service Breakdown */}
      <section className="divide-y divide-border-subtle">
        {SERVICES.map((service, idx) => (
          <article
            key={service.id}
            id={service.id}
            className={
              idx % 2 === 1
                ? "scroll-mt-24 bg-surface/50 py-20 md:py-24"
                : "scroll-mt-24 bg-canvas py-20 md:py-24"
            }
          >
            <Container>
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Left Column: Title, Overview & Scope Note */}
                <Reveal className="lg:col-span-5">
                  <p className="eyebrow text-accent-strong">
                    Service {service.index}
                  </p>
                  <h2 className="heading-section mt-3 text-ink">
                    {service.title}
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-ink-muted">
                    {service.shortDescription}
                  </p>

                  {service.scopeNote ? (
                    <div className="mt-6 border-l-2 border-accent-strong bg-surface p-4 text-xs leading-relaxed text-ink-muted">
                      {service.scopeNote}
                    </div>
                  ) : null}

                  <div className="mt-8">
                    <LinkButton
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      variant="primary"
                      size="sm"
                    >
                      <span>Enquire About This Service</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </LinkButton>
                  </div>
                </Reveal>

                {/* Right Column: Structured Strategic Matrix */}
                <Reveal delay={160} className="space-y-8 lg:col-span-7">
                  <div className="grid grid-cols-1 gap-8 border-b border-border-subtle pb-8 md:grid-cols-2">
                    <div>
                      <h3 className="eyebrow text-ink-subtle">
                        The Problem It Addresses
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                        {service.problemAddressed}
                      </p>
                    </div>
                    <div>
                      <h3 className="eyebrow text-ink-subtle">
                        The Value It Provides
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                        {service.valueProvided}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-8 border-b border-border-subtle pb-8 md:grid-cols-2">
                    <div>
                      <h3 className="eyebrow text-ink-subtle">
                        What It Involves
                      </h3>
                      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-muted">
                        {service.involves.map((item) => (
                          <li key={item} className="flex gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="eyebrow text-ink-subtle">
                        Who It Is Ideal For
                      </h3>
                      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-muted">
                        {service.idealFor.map((audience) => (
                          <li key={audience} className="flex gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 bg-ink-subtle"
                            />
                            <span>{audience}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h3 className="eyebrow text-accent-strong">
                      Potential Outcome
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink">
                      {service.potentialOutcome}
                    </p>
                  </div>
                </Reveal>
              </div>
            </Container>
          </article>
        ))}
      </section>

      <ConversionBand
        eyebrow="Not Sure Where to Start?"
        title="Begin with a focused Creative Consultation."
        description="If you are deciding between services or planning a multi-part campaign, a consultation helps clarify priorities before production begins."
      />
    </>
  );
}
