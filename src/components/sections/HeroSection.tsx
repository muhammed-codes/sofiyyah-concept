import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { SERVICES } from "@/data/services";
import { Container } from "@/components/layout/Container";
import { LinkButton } from "@/components/ui/Button";

const AUDIENCES = [
  "Startups & Entrepreneurs",
  "Small & Medium-Sized Businesses",
  "Personal Brands & Content Creators",
  "Non-Profit Organisations & Communities",
] as const;

export function HeroSection() {
  return (
    <section className="border-b border-border-subtle pt-12 pb-16 md:pt-20 md:pb-24 lg:pt-24 lg:pb-28">
      <Container>
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 Columns — Editorial Headline & Primary Narrative */}
          <div className="lg:col-span-7">
            <p className="hero-enter eyebrow flex items-center gap-3 text-accent-strong">
              <span>{SITE_CONFIG.name}</span>
              <span aria-hidden="true" className="h-px w-8 bg-border" />
              <span className="text-ink-subtle">Creative Agency</span>
            </p>

            <h1 className="hero-enter hero-enter-delay-1 heading-display mt-6 text-ink">
              Where Creativity Meets{" "}
              <span className="italic text-accent-strong">Strategy.</span>
            </h1>

            <p className="hero-enter hero-enter-delay-2 mt-7 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {SITE_CONFIG.supportingMessage}
            </p>

            <div className="hero-enter hero-enter-delay-3 mt-10 flex flex-wrap items-center gap-4">
              <LinkButton href="/portfolio" variant="primary" size="lg">
                <span>Explore Our Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton href="/contact" variant="secondary" size="lg">
                Get Started
              </LinkButton>
            </div>
          </div>

          {/* Right 5 Columns — Architectural Studio Dossier Frame */}
          <div className="hero-enter hero-enter-delay-4 lg:col-span-5">
            <div className="border border-border-subtle bg-surface p-7 sm:p-9">
              <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                <span className="eyebrow text-ink-subtle">Studio Dossier</span>
                <span className="font-editorial text-sm italic text-accent-strong">
                  {SITE_CONFIG.founderSignature}
                </span>
              </div>

              <div className="mt-6 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                    Core Disciplines
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-ink">
                    {SERVICES.map((service) => (
                      <li
                        key={service.id}
                        className="flex items-baseline justify-between border-b border-border-subtle/70 pb-2 last:border-b-0 last:pb-0"
                      >
                        <span>{service.title}</span>
                        <span className="text-xs text-ink-subtle">
                          {service.index}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-border-subtle pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                    Who We Partner With
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {AUDIENCES.join(" · ")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
