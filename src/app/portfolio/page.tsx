import { Suspense } from "react";
import type { Metadata } from "next";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PortfolioExplorer } from "@/components/portfolio/PortfolioExplorer";
import { ConversionBand } from "@/components/sections/ConversionBand";

export const metadata: Metadata = buildPageMetadata({
  title: "Portfolio & Selected Work",
  description:
    "Explore SOFIYYAH CONCEPT's editorial portfolio across Brand Identity & Branding, Marketing & Advertising Designs, Social Media Designs, Campaigns & Creative Projects, and Creative Direction & Strategy.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  const hasOnlySamples = PORTFOLIO_PROJECTS.every((item) => item.isSample);

  return (
    <>
      <section className="pt-14 pb-20 md:pt-20 md:pb-28">
        <Container>
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="hero-enter lg:col-span-8">
              <SectionHeading
                as="h1"
                eyebrow="Portfolio / Our Work"
                title="Curated creative work & strategic case studies."
                description="Browse our portfolio by discipline. Each featured entry opens into a structured editorial case study detailing the creative challenge, approach, and deliverables."
              />
            </div>

            {hasOnlySamples ? (
              <div className="border-l-2 border-accent bg-surface/70 p-5 text-xs leading-relaxed text-ink-muted lg:col-span-4">
                <p className="font-semibold uppercase tracking-[0.1em] text-ink">
                  Portfolio Curation Notice
                </p>
                <p className="mt-1.5">
                  The entries shown below are clearly labelled{" "}
                  <strong>Sample Showcase Frameworks</strong> illustrating our
                  case-study structure. Genuine client projects and imagery will
                  replace these frameworks once approved assets are added.
                </p>
              </div>
            ) : null}
          </div>

          <div className="mt-12">
            <Suspense
              fallback={
                <div className="border-y border-border-subtle py-6 text-sm text-ink-subtle">
                  Loading portfolio categories…
                </div>
              }
            >
              <PortfolioExplorer projects={PORTFOLIO_PROJECTS} />
            </Suspense>
          </div>
        </Container>
      </section>

      <ConversionBand
        eyebrow="Start Your Project"
        title="Have a brand or campaign in mind?"
        description="Share your objectives and let us craft a visual system or campaign tailored to your audience."
      />
    </>
  );
}
