import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ConversionBand } from "@/components/sections/ConversionBand";
import { Reveal } from "@/components/motion/reveal";
import { getStaggerDelay } from "@/lib/motion/motion-config";

export const metadata: Metadata = buildPageMetadata({
  title: "Testimonials",
  description:
    "Client perspectives, verified feedback, and permissioned brand partnerships at SOFIYYAH CONCEPT.",
  path: "/testimonials",
});

const SOCIAL_PROOF_STANDARDS = [
  {
    title: "Written Testimonials",
    description:
      "Unedited reflections from real founders, marketing teams, and community leaders we have partnered with.",
  },
  {
    title: "Client Feedback Screenshots",
    description:
      "Genuine, permissioned messages capturing client reactions during and after project delivery.",
  },
  {
    title: "Permissioned Client Logos",
    description:
      "Marks displayed exclusively with explicit approval from the organisations we have supported.",
  },
  {
    title: "Verifiable Project Results",
    description:
      "Measurable outcomes reported only when backed by actual campaign or client data—never estimated.",
  },
] as const;

export default function TestimonialsPage() {
  return (
    <>
      <section className="border-b border-border-subtle pt-14 pb-16 md:pt-20 md:pb-20">
        <Container>
          <div className="hero-enter">
            <SectionHeading
              as="h1"
              eyebrow="Testimonials & Social Proof"
              title="Trust earned through real work, never manufactured claims."
              description="Every client quote, feedback capture, brand mark, and outcome shared by SOFIYYAH CONCEPT is genuine and published with permission."
            />
          </div>
        </Container>
      </section>

      <TestimonialsSection />

      <section className="border-b border-border-subtle bg-surface/40 py-16 md:py-24">
        <Container>
          <div className="max-w-2xl">
            <p className="eyebrow text-accent-strong">Our Publishing Standard</p>
            <h2 className="heading-section mt-3 text-ink">
              What we feature here as client approvals come in.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SOCIAL_PROOF_STANDARDS.map((item, index) => (
              <Reveal key={item.title} delay={getStaggerDelay(index, 140)}>
                <div className="h-full border border-border-subtle bg-canvas p-6">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <ConversionBand
        eyebrow="Work With Us"
        title="Let us build something worth talking about."
        description="Start with an enquiry or book a consultation to discuss how SOFIYYAH CONCEPT can support your brand."
      />
    </>
  );
}
