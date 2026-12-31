import { ArrowRight } from "lucide-react";
import { getFeaturedProjects } from "@/lib/utils/portfolio";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PortfolioCard } from "@/components/portfolio/PortfolioCard";
import { LinkButton } from "@/components/ui/Button";
import { ImageReveal } from "@/components/motion/image-reveal";

export function SelectedWorkSection() {
  const featured = getFeaturedProjects();
  const [first, second, third, fourth] = featured;

  return (
    <section className="border-b border-border-subtle py-20 md:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="03"
            eyebrow="Selected Work"
            title="Purposeful design crafted for visibility and impact."
            description="A curated selection of commercial visuals, strategic campaigns, and editorial designs created by SOFIYYAH CONCEPT."
          />
          <LinkButton href="/portfolio" variant="secondary">
            <span>View All Projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </LinkButton>
        </div>

        {/* Staggered Asymmetric Editorial Gallery */}
        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 lg:grid-cols-12">
          {first ? (
            <ImageReveal className="lg:col-span-7">
              <PortfolioCard
                project={first}
                aspectClassName="aspect-[5/5]"
                priority
              />
            </ImageReveal>
          ) : null}

          {second ? (
            <ImageReveal delay={180} className="lg:col-span-5 lg:pt-14">
              <PortfolioCard
                project={second}
                aspectClassName="aspect-[4/5]"
              />
            </ImageReveal>
          ) : null}

          {third ? (
            <ImageReveal className="lg:col-span-5">
              <PortfolioCard
                project={third}
                aspectClassName="aspect-[4/5]"
              />
            </ImageReveal>
          ) : null}

          {fourth ? (
            <ImageReveal delay={180} className="lg:col-span-7 lg:pt-10">
              <PortfolioCard
                project={fourth}
                aspectClassName="aspect-[5/5]"
              />
            </ImageReveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
