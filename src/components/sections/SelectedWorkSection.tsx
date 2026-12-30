import { ArrowRight } from "lucide-react";
import { getFeaturedProjects } from "@/lib/utils/portfolio";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PortfolioCard } from "@/components/portfolio/PortfolioCard";
import { LinkButton } from "@/components/ui/Button";

export function SelectedWorkSection() {
  const featured = getFeaturedProjects();
  const [leadProject, secondProject, thirdProject] = featured;

  return (
    <section className="border-b border-border-subtle py-20 md:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="03"
            eyebrow="Selected Work"
            title="Editorial portfolio & case-study architecture."
            description="Structured to present client projects with strategic depth—from creative challenge and direction through final deliverables."
          />
          <LinkButton href="/portfolio" variant="secondary">
            <span>View All Projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </LinkButton>
        </div>

        {/* Staggered Asymmetric Editorial Layout */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {leadProject ? (
            <div className="lg:col-span-7">
              <PortfolioCard
                project={leadProject}
                aspectClassName="aspect-[16/11]"
                priority
              />
            </div>
          ) : null}

          {secondProject ? (
            <div className="lg:col-span-5 lg:pt-14">
              <PortfolioCard
                project={secondProject}
                aspectClassName="aspect-[4/3]"
              />
            </div>
          ) : null}

          {thirdProject ? (
            <div className="lg:col-span-8 lg:col-start-3 lg:pt-4">
              <PortfolioCard
                project={thirdProject}
                aspectClassName="aspect-[16/9]"
              />
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
