import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  CLIENT_FEEDBACK_SCREENSHOTS,
  CLIENT_LOGOS,
  hasGenuineSocialProof,
  VERIFIED_PROJECT_RESULTS,
  WRITTEN_TESTIMONIALS,
} from "@/data/testimonials";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/reveal";
import { ImageReveal } from "@/components/motion/image-reveal";
import { getStaggerDelay } from "@/lib/motion/motion-config";

interface TestimonialsSectionProps {
  compact?: boolean;
}

export function TestimonialsSection({
  compact = false,
}: TestimonialsSectionProps) {
  const hasProof = hasGenuineSocialProof();

  if (!hasProof) {
    return (
      <section className="border-b border-border-subtle py-20 md:py-24">
        <Container>
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                index={compact ? "05" : undefined}
                eyebrow="Client Perspectives"
                title="Built on integrity and verifiable partnerships."
              />
            </div>

            <div className="border border-border-subtle bg-surface/65 p-8 sm:p-10 lg:col-span-7">
              <p className="font-editorial text-2xl leading-snug text-ink sm:text-3xl">
                We only publish genuine client reviews, permissioned brand
                logos, and verified project outcomes.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                As client feedback and approved case-study permissions are
                compiled, written testimonials, client screenshots, and
                verifiable results will appear here. In the meantime, explore
                our capabilities or speak directly with us about your project.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <LinkButton href="/consultation" variant="primary" size="sm">
                  Book a Consultation
                </LinkButton>
                {compact ? (
                  <LinkButton href="/testimonials" variant="ghost" size="sm">
                    <span>View Testimonials Page</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </LinkButton>
                ) : (
                  <LinkButton href="/services" variant="secondary" size="sm">
                    Explore Services
                  </LinkButton>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="border-b border-border-subtle py-20 md:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index={compact ? "05" : undefined}
            eyebrow="Client Perspectives"
            title="Words from the brands we support."
          />
          {compact ? (
            <LinkButton href="/testimonials" variant="secondary">
              Read All Testimonials
            </LinkButton>
          ) : null}
        </div>

        {WRITTEN_TESTIMONIALS.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {(compact
              ? WRITTEN_TESTIMONIALS.slice(0, 2)
              : WRITTEN_TESTIMONIALS
            ).map((item, index) => (
              <Reveal key={item.id} delay={getStaggerDelay(index, 160)}>
                <figure className="flex h-full flex-col justify-between border border-border-subtle bg-surface/60 p-8">
                  <blockquote className="font-editorial text-2xl leading-snug text-ink">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 border-t border-border-subtle pt-4 text-sm">
                    <p className="font-semibold text-ink">{item.authorName}</p>
                    <p className="text-ink-subtle">{item.roleOrBrand}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : null}

        {!compact && VERIFIED_PROJECT_RESULTS.length > 0 ? (
          <div className="mt-16 border-t border-border-subtle pt-12">
            <h3 className="eyebrow text-accent-strong">Verifiable Results</h3>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {VERIFIED_PROJECT_RESULTS.map((result) => (
                <div
                  key={result.id}
                  className="border border-border-subtle bg-canvas p-6"
                >
                  <p className="font-editorial text-4xl font-medium text-ink">
                    {result.metric}
                  </p>
                  <p className="mt-2 text-sm text-ink-muted">{result.context}</p>
                  <p className="mt-3 text-xs uppercase tracking-[0.1em] text-ink-subtle">
                    {result.projectTitle}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {!compact && CLIENT_FEEDBACK_SCREENSHOTS.length > 0 ? (
          <div className="mt-16 border-t border-border-subtle pt-12">
            <h3 className="eyebrow text-accent-strong">
              Unedited Client Feedback &amp; Recognition
            </h3>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              {CLIENT_FEEDBACK_SCREENSHOTS.map((shot, index) => (
                <ImageReveal key={shot.id} delay={getStaggerDelay(index % 2, 180)}>
                  <figure className="flex h-full flex-col border border-border-subtle bg-surface/65 p-5">
                    <div className="relative aspect-[4/4] w-full overflow-hidden border border-border-subtle bg-ink">
                      <Image
                        src={shot.imageSrc}
                        alt={shot.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 48vw"
                        className="object-contain p-2"
                      />
                    </div>
                    <figcaption className="mt-4 text-xs leading-relaxed text-ink-muted">
                      {shot.caption}
                    </figcaption>
                  </figure>
                </ImageReveal>
              ))}
            </div>
          </div>
        ) : null}

        {!compact && CLIENT_LOGOS.length > 0 ? (
          <div className="mt-16 border-t border-border-subtle pt-12">
            <h3 className="eyebrow text-accent-strong">Selected Clients</h3>
            <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {CLIENT_LOGOS.map((client) => (
                <div
                  key={client.id}
                  className="flex h-24 items-center justify-center border border-border-subtle bg-canvas p-4"
                >
                  <Image
                    src={client.logoSrc}
                    alt={client.name}
                    width={140}
                    height={48}
                    className="max-h-12 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
