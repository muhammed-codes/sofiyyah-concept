import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/reveal";
import { HairlineRule } from "@/components/motion/hairline-rule";
import { getStaggerDelay } from "@/lib/motion/motion-config";

const POSITIONING_PILLARS = [
  {
    label: "Strategic Foundation",
    detail:
      "Every visual decision begins with your audience, offer, and positioning—never arbitrary decoration.",
  },
  {
    label: "Editorial Craft",
    detail:
      "Disciplined typography, intentional negative space, and cohesive visual systems that command immediate trust.",
  },
  {
    label: "Built for Visibility",
    detail:
      "Creative solutions engineered to clarify your value across digital channels, campaigns, and brand touchpoints.",
  },
] as const;

export function PositioningSection() {
  return (
    <section className="border-b border-border-subtle py-20 md:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow flex items-center gap-3 text-accent-strong">
              <span className="text-ink-subtle">01</span>
              <span aria-hidden="true" className="h-px w-6 bg-border" />
              <span>Who We Are</span>
            </p>
          </div>

          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="heading-section text-ink">
                A strategic creative agency built for brands that refuse to look
                ordinary or improvised.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
                SOFIYYAH CONCEPT bridges creative direction and business clarity.
                We partner with ambitious startups, established businesses,
                personal brands, and mission-driven organisations to turn
                fragmented visuals into cohesive, memorable brand communication.
              </p>
            </Reveal>

            <HairlineRule className="mt-12" />

            <div className="grid grid-cols-1 gap-8 pt-10 md:grid-cols-3">
              {POSITIONING_PILLARS.map((pillar, index) => (
                <Reveal key={pillar.label} delay={getStaggerDelay(index)}>
                  <div className="space-y-2.5">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-ink">
                      {pillar.label}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {pillar.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-10">
              <LinkButton href="/about" variant="ghost">
                <span>About SOFIYYAH CONCEPT</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
