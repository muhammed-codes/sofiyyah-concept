import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/reveal";
import { getStaggerDelay } from "@/lib/motion/motion-config";

const ENGAGEMENT_STEPS = [
  {
    step: "01",
    title: "Discovery & Clarity",
    description:
      "We begin by listening—understanding your business model, audience, existing brand assets, and communication goals before sketching a single layout.",
  },
  {
    step: "02",
    title: "Strategic Direction",
    description:
      "We define the visual hierarchy, messaging structure, and creative approach so every deliverable serves a clear commercial or community purpose.",
  },
  {
    step: "03",
    title: "Purposeful Execution",
    description:
      "Each design, campaign asset, or content series is crafted with editorial restraint, strong typography, and attention to real-world usability.",
  },
  {
    step: "04",
    title: "Refinement & Delivery",
    description:
      "We review collaboratively, polish details, and hand over organized assets ready to elevate how your brand shows up in the world.",
  },
] as const;

export function ProcessEthosSection() {
  return (
    <section className="bg-ink py-20 text-ink-on-dark md:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              index="04"
              eyebrow="How We Work"
              title="Strategy before aesthetics. Clarity before noise."
              description="Great creative work is never accidental. Our process keeps engagements structured, transparent, and anchored in what your brand actually needs to communicate."
              theme="dark"
            />
          </div>

          <div className="lg:col-span-7">
            <ol className="divide-y divide-border-dark border-y border-border-dark">
              {ENGAGEMENT_STEPS.map((item, index) => (
                <li key={item.step}>
                  <Reveal
                    delay={getStaggerDelay(index, 150)}
                    className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:gap-6"
                  >
                    <span className="eyebrow text-accent sm:col-span-2">
                      {item.step}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="heading-card text-ink-on-dark">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-on-dark-muted">
                        {item.description}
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
  );
}
