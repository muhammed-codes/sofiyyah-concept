import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/reveal";
import { getStaggerDelay } from "@/lib/motion/motion-config";

export function ServicesPreview() {
  return (
    <section className="border-b border-border-subtle bg-surface/55 py-20 md:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="02"
            eyebrow="Capabilities"
            title="Five focused creative disciplines."
            description="Each service is structured around clear communication, visual authority, and practical business outcomes."
          />
          <LinkButton href="/services" variant="secondary">
            Explore All Services
          </LinkButton>
        </div>

        {/* Architectural Numbered Index (Deliberately avoiding generic 3-col cards) */}
        <ol className="mt-14 divide-y divide-border-subtle border-y border-border-subtle">
          {SERVICES.map((service, index) => (
            <li key={service.id}>
              <Reveal delay={getStaggerDelay(index, 140)}>
                <Link
                  href={`/services#${service.id}`}
                  className="group grid grid-cols-1 items-baseline gap-4 py-7 transition-colors duration-200 hover:bg-canvas/70 sm:px-4 lg:grid-cols-12 lg:gap-8"
                >
                  <span className="eyebrow text-accent-strong lg:col-span-1">
                    {service.index}
                  </span>

                  <h3 className="heading-card text-ink transition-colors group-hover:text-accent-strong lg:col-span-4">
                    {service.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-ink-muted lg:col-span-6">
                    {service.shortDescription}
                  </p>

                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-end text-ink-subtle transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent-strong lg:col-span-1"
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>

        <p className="mt-6 text-xs leading-relaxed text-ink-subtle">
          Scope note: SOFIYYAH CONCEPT specializes in visual identity systems,
          marketing design, social design, content creation, and strategic
          consultation. We do not offer logo design or logo creation.
        </p>
      </Container>
    </section>
  );
}
