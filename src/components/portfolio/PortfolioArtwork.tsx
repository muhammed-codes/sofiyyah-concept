import Image from "next/image";
import type { ArtworkVariant, PortfolioProject } from "@/types/content";
import { PortfolioCarousel } from "@/components/portfolio/PortfolioCarousel";
import { cn } from "@/lib/utils/cn";

interface PortfolioArtworkProps {
  project: PortfolioProject;
  aspectClassName?: string;
  priority?: boolean;
  className?: string;
}

function EditorialArtworkPlate({
  variant,
  category,
}: {
  variant: ArtworkVariant;
  category: string;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-surface transition-transform duration-500 ease-out group-hover:scale-[1.03]">
      <svg
        viewBox="0 0 800 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`${category} editorial showcase framework plate`}
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="800" height="600" fill="var(--color-surface)" />
        <rect x="72" y="64" width="320" height="472" fill="var(--color-canvas)" />
        <rect x="424" y="64" width="304" height="224" fill="var(--color-ink)" />
        <rect x="424" y="316" width="304" height="220" fill="var(--color-accent)" />
        <title>{`${variant} — ${category}`}</title>
      </svg>
    </div>
  );
}

export function PortfolioArtwork({
  project,
  aspectClassName = "aspect-[4/4]",
  priority = false,
  className,
}: PortfolioArtworkProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border border-border-subtle bg-surface",
        aspectClassName,
        className,
      )}
    >
      {project.gallery && project.gallery.length > 1 ? (
        <PortfolioCarousel
          items={project.gallery}
          projectTitle={project.title}
          priority={priority}
        />
      ) : project.coverImage ? (
        <div className="relative h-full w-full p-4 sm:p-6">
          <div className="relative h-full w-full">
            <Image
              src={project.coverImage}
              alt={project.coverAlt}
              fill
              priority={priority}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 58vw, 760px"
              className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.025]"
            />
          </div>
        </div>
      ) : (
        <EditorialArtworkPlate
          variant={project.artworkVariant}
          category={project.category}
        />
      )}
    </div>
  );
}
