import type { Metadata } from "next";
import { FAQ_CATEGORIES, FAQ_ITEMS } from "@/data/faqs";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { ConversionBand } from "@/components/sections/ConversionBand";
import { Reveal } from "@/components/motion/reveal";
import { getStaggerDelay } from "@/lib/motion/motion-config";

export const metadata: Metadata = buildPageMetadata({
  title: "FAQs",
  description:
    "Frequently asked questions about SOFIYYAH CONCEPT's creative services, scope limitations, engagement process, and consultation requests.",
  path: "/faqs",
});

export default function FaqsPage() {
  return (
    <>
      <section className="border-b border-border-subtle pt-14 pb-16 md:pt-20 md:pb-20">
        <Container>
          <div className="hero-enter">
            <SectionHeading
              as="h1"
              eyebrow="Frequently Asked Questions"
              title="Clear answers before we begin."
              description="Everything you need to know about our services, what is included in our scope, how engagements work, and how to request a consultation."
            />
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="space-y-16 md:space-y-20">
          {FAQ_CATEGORIES.map((category, categoryIndex) => {
            const categoryItems = FAQ_ITEMS.filter(
              (item) => item.category === category,
            );

            return (
              <Reveal
                key={category}
                delay={getStaggerDelay(categoryIndex, 120)}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <p className="eyebrow text-accent-strong">
                    0{categoryIndex + 1} / Topic
                  </p>
                  <h2 className="heading-card mt-3 text-ink">{category}</h2>
                </div>

                <div className="lg:col-span-8">
                  <Accordion
                    items={categoryItems}
                    defaultOpenId={
                      categoryIndex === 0 ? categoryItems[0]?.id : undefined
                    }
                  />
                </div>
              </Reveal>
            );
          })}
        </Container>
      </section>

      <ConversionBand
        eyebrow="Still Have a Question?"
        title="Speak with us directly."
        description="Send us a quick message via our contact form or WhatsApp and we will be glad to clarify how we can support your brand."
      />
    </>
  );
}
