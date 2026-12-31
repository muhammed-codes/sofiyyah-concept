import type { Metadata } from "next";
import Image from "next/image";
import { ABOUT_CONTENT } from "@/data/about";
import { SITE_CONFIG } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EditorialBadge } from "@/components/ui/EditorialBadge";
import { ConversionBand } from "@/components/sections/ConversionBand";
import { Reveal } from "@/components/motion/reveal";
import { ImageReveal } from "@/components/motion/image-reveal";
import { getStaggerDelay } from "@/lib/motion/motion-config";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about SOFIYYAH CONCEPT—our agency positioning, founder, brand journey, creative philosophy, and vision for purposeful brand communication.",
  path: "/about",
});

export default function AboutPage() {
  const {
    agencyIntroduction,
    founder,
    brandJourney,
    creativePhilosophy,
    visionAndPositioning,
  } = ABOUT_CONTENT;

  return (
    <>
      {/* 1. Agency Introduction */}
      <section className="border-b border-border-subtle pt-14 pb-16 md:pt-20 md:pb-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="hero-enter lg:col-span-5">
              <SectionHeading
                as="h1"
                eyebrow="About SOFIYYAH CONCEPT"
                title={agencyIntroduction.headline}
              />
            </div>

            <div className="hero-enter hero-enter-delay-1 space-y-5 lg:col-span-7 lg:pt-10">
              {agencyIntroduction.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Founder Biography & Portrait */}
      <section className="border-b border-border-subtle bg-surface/50 py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Founder Portrait Frame (4:5) */}
            <ImageReveal className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-border-subtle bg-canvas">
                {founder.portraitPath ? (
                  <Image
                    src={founder.portraitPath}
                    alt={founder.portraitAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full flex-col justify-between p-8">
                    <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                      <span className="eyebrow text-accent-strong">
                        Founder Portrait
                      </span>
                      <EditorialBadge tone="neutral">
                        Asset Pending
                      </EditorialBadge>
                    </div>

                    <div className="my-auto text-center">
                      <p className="font-editorial text-5xl italic text-ink/25">
                        {SITE_CONFIG.founderSignature}
                      </p>
                      <p className="mx-auto mt-4 max-w-xs text-xs leading-relaxed text-ink-subtle">
                        Reserved for high-resolution portrait photography of{" "}
                        {founder.name} (recommended 4:5 vertical frame).
                      </p>
                    </div>

                    <div className="border-t border-border-subtle pt-4 text-xs text-ink-subtle">
                      Target path:{" "}
                      <code className="font-mono text-ink">
                        public/images/founder/sofiyyah-portrait.jpg
                      </code>
                    </div>
                  </div>
                )}
              </div>
            </ImageReveal>

            {/* Founder Bio */}
            <Reveal delay={160} className="lg:col-span-7 lg:pl-4">
              <div className="flex flex-wrap items-center gap-3">
                <p className="eyebrow text-accent-strong">The Founder</p>
                {founder.isBioPlaceholder ? (
                  <EditorialBadge tone="accent">
                    Owner Copy Pending
                  </EditorialBadge>
                ) : null}
              </div>

              <h2 className="heading-section mt-4 text-ink">{founder.name}</h2>
              <p className="mt-1.5 text-sm font-medium uppercase tracking-[0.1em] text-ink-subtle">
                {founder.role}
              </p>

              <div className="mt-8 space-y-5 border-t border-border-subtle pt-8">
                {founder.biographyParagraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="max-w-2xl text-base leading-relaxed text-ink-muted"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 3. Brand Journey */}
      <section className="border-b border-border-subtle py-20 md:py-28">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <SectionHeading
              index="01"
              eyebrow="Brand Journey"
              title="How SOFIYYAH CONCEPT evolved."
              description={brandJourney.summary}
            />
            {brandJourney.isPlaceholder ? (
              <EditorialBadge tone="neutral">
                Milestones Editable in src/data/about.ts
              </EditorialBadge>
            ) : null}
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-8 border-t border-border-subtle pt-10 md:grid-cols-3">
            {brandJourney.milestones.map((item, index) => (
              <li key={item.stage}>
                <Reveal
                  delay={getStaggerDelay(index, 160)}
                  className="flex h-full flex-col border border-border-subtle bg-surface/40 p-7"
                >
                  <span className="eyebrow text-accent-strong">{item.stage}</span>
                  <h3 className="heading-card mt-3 text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 4. Creative Philosophy (Charcoal Editorial Band) */}
      <section className="bg-ink py-20 text-ink-on-dark md:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                index="02"
                eyebrow="Creative Philosophy"
                title={creativePhilosophy.headline}
                theme="dark"
              />
            </div>

            <div className="lg:col-span-7">
              <ol className="divide-y divide-border-dark border-y border-border-dark">
                {creativePhilosophy.principles.map((principle, index) => (
                  <li key={principle.index}>
                    <Reveal
                      delay={getStaggerDelay(index, 150)}
                      className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:gap-6"
                    >
                      <span className="eyebrow text-accent sm:col-span-2">
                        {principle.index}
                      </span>
                      <div className="sm:col-span-10">
                        <h3 className="heading-card text-ink-on-dark">
                          {principle.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-ink-on-dark-muted">
                          {principle.description}
                        </p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Vision & Positioning */}
      <section className="border-b border-border-subtle py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="eyebrow text-accent-strong">Our Vision</p>
              <h2 className="heading-section mt-4 text-ink">
                Elevating how ambitious brands communicate.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-muted">
                {visionAndPositioning.vision}
              </p>
            </div>

            <div className="border-t border-border-subtle pt-8 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <p className="eyebrow text-accent-strong">Agency Positioning</p>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                {visionAndPositioning.positioning}
              </p>

              <h3 className="eyebrow mt-8 text-ink-subtle">Who We Serve</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink">
                {visionAndPositioning.audiences.map((audience) => (
                  <li key={audience} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent-strong"
                    />
                    <span>{audience}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <ConversionBand />
    </>
  );
}
