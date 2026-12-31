import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { getNextProject, getProjectBySlug } from "@/lib/utils/portfolio";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/layout/Container";
import { EditorialBadge } from "@/components/ui/EditorialBadge";
import { PortfolioArtwork } from "@/components/portfolio/PortfolioArtwork";
import { LinkButton } from "@/components/ui/Button";
import { ConversionBand } from "@/components/sections/ConversionBand";
import { Reveal } from "@/components/motion/reveal";
import { ImageReveal } from "@/components/motion/image-reveal";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return buildPageMetadata({
      title: "Project Not Found",
      description: "The requested portfolio project could not be found.",
      path: `/portfolio/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: project.title,
    description: project.shortDescription,
    path: `/portfolio/${project.slug}`,
    image: project.coverImage,
  });
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);

  return (
    <>
      <article>
        {/* Monograph Header */}
        <header className="border-b border-border-subtle pt-12 pb-14 md:pt-16 md:pb-20">
          <Container>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-ink-subtle transition-colors hover:text-accent-strong"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </Link>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="hero-enter lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="eyebrow text-accent-strong">
                    {project.category}
                  </p>
                  {project.isSample ? (
                    <EditorialBadge tone="accent">
                      Sample Case-Study Framework
                    </EditorialBadge>
                  ) : null}
                </div>
                <h1 className="heading-page mt-4 text-ink">{project.title}</h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
                  {project.shortDescription}
                </p>
              </div>

              <dl className="hero-enter hero-enter-delay-1 grid grid-cols-2 gap-6 border-t border-border-subtle pt-6 text-sm lg:col-span-4 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div>
                  <dt className="eyebrow text-ink-subtle">Client / Brand</dt>
                  <dd className="mt-1.5 text-ink">{project.client}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-ink-subtle">Discipline</dt>
                  <dd className="mt-1.5 text-ink">{project.category}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-ink-subtle">Year / Status</dt>
                  <dd className="mt-1.5 text-ink">{project.year}</dd>
                </div>
              </dl>
            </div>
          </Container>
        </header>

        {/* Primary Visual Plate */}
        <section className="border-b border-border-subtle py-12 md:py-16">
          <Container>
            <ImageReveal>
              <PortfolioArtwork
                project={project}
                aspectClassName="aspect-[4/5] max-h-[46rem] mx-auto max-w-4xl"
                priority
              />
            </ImageReveal>
            {project.isSample ? (
              <p className="mt-4 text-xs text-ink-subtle">
                Illustrative framework plate. Genuine client photography and
                campaign visuals replace this frame once added in{" "}
                <code className="font-mono text-ink">
                  src/data/portfolio.ts
                </code>
                .
              </p>
            ) : null}
          </Container>
        </section>

        {/* Case Study Narrative */}
        <section className="border-b border-border-subtle py-16 md:py-24">
          <Container>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Left Sticky Scope & Deliverables */}
              <Reveal className="space-y-10 lg:col-span-4">
                <div>
                  <h2 className="eyebrow text-accent-strong">Creative Scope</h2>
                  <ul className="mt-4 space-y-2 border-t border-border-subtle pt-4 text-sm text-ink-muted">
                    {project.creativeScope.map((scope) => (
                      <li key={scope}>{scope}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="eyebrow text-accent-strong">Deliverables</h2>
                  <ul className="mt-4 space-y-2.5 border-t border-border-subtle pt-4 text-sm text-ink-muted">
                    {project.deliverables.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* Right Narrative Columns */}
              <Reveal delay={160} className="space-y-12 lg:col-span-8 lg:pl-6">
                <div>
                  <h2 className="heading-section text-ink">The Challenge</h2>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
                    {project.challenge}
                  </p>
                </div>

                <div className="border-t border-border-subtle pt-10">
                  <h2 className="heading-section text-ink">
                    Creative Approach
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
                    {project.creativeApproach}
                  </p>
                </div>

                {project.results && project.results.length > 0 ? (
                  <div className="border-t border-border-subtle pt-10">
                    <h2 className="heading-section text-ink">
                      Verified Results
                    </h2>
                    <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {project.results.map((result) => (
                        <li
                          key={result}
                          className="border border-border-subtle bg-surface/65 p-5 text-sm leading-relaxed text-ink"
                        >
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className="border-t border-border-subtle pt-10">
                  <LinkButton href="/contact" variant="primary">
                    <span>Discuss a Similar Project</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </LinkButton>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* Next Project Navigation */}
        {nextProject ? (
          <section className="border-b border-border-subtle bg-surface/40 py-14">
            <Container>
              <Link
                href={`/portfolio/${nextProject.slug}`}
                className="group flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="eyebrow text-ink-subtle">Next Case Study</p>
                  <p className="heading-section mt-2 text-ink transition-colors group-hover:text-accent-strong">
                    {nextProject.title}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-accent-strong">
                  <span>View Case Study</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Container>
          </section>
        ) : null}
      </article>

      <ConversionBand />
    </>
  );
}
