import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioProject } from "@/types/content";
import { PortfolioArtwork } from "@/components/portfolio/PortfolioArtwork";
import { EditorialBadge } from "@/components/ui/EditorialBadge";
import { cn } from "@/lib/utils/cn";

interface PortfolioCardProps {
  project: PortfolioProject;
  aspectClassName?: string;
  priority?: boolean;
  className?: string;
}

export function PortfolioCard({
  project,
  aspectClassName = "aspect-[4/3]",
  priority = false,
  className,
}: PortfolioCardProps) {
  return (
    <article className={cn("group flex flex-col", className)}>
      <Link
        href={`/portfolio/${project.slug}`}
        className="block focus-visible:outline-offset-4"
      >
        <PortfolioArtwork
          project={project}
          aspectClassName={aspectClassName}
          priority={priority}
        />

        <div className="mt-5 flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="eyebrow text-accent-strong">{project.category}</p>
              {project.isSample ? (
                <EditorialBadge tone="neutral">Sample Framework</EditorialBadge>
              ) : null}
            </div>
            <h3 className="heading-card text-ink transition-colors duration-200 group-hover:text-accent-strong">
              {project.title}
            </h3>
          </div>
          <span
            aria-hidden="true"
            className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xs border border-border-subtle text-ink transition-colors duration-200 group-hover:border-accent-strong group-hover:bg-accent-strong group-hover:text-surface-pure"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted">
          {project.shortDescription}
        </p>
      </Link>
    </article>
  );
}
