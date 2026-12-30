import Image from "next/image";
import type { ArtworkVariant, PortfolioProject } from "@/types/content";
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
      {/* Architectural editorial geometry using strictly CSS custom properties */}
      <svg
        viewBox="0 0 800 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`${category} editorial showcase framework plate`}
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {variant === "identity" && (
          <>
            <rect width="800" height="600" fill="var(--color-surface)" />
            <rect x="72" y="64" width="320" height="472" fill="var(--color-canvas)" />
            <rect x="424" y="64" width="304" height="224" fill="var(--color-ink)" />
            <rect x="424" y="316" width="304" height="220" fill="var(--color-accent)" />
            <line
              x1="108"
              y1="140"
              x2="356"
              y2="140"
              stroke="var(--color-border)"
              strokeWidth="1.5"
            />
            <line
              x1="108"
              y1="440"
              x2="290"
              y2="440"
              stroke="var(--color-border)"
              strokeWidth="1.5"
            />
            <circle
              cx="576"
              cy="176"
              r="58"
              stroke="var(--color-canvas)"
              strokeWidth="1.5"
            />
            <rect
              x="460"
              y="356"
              width="232"
              height="140"
              stroke="var(--color-surface-pure)"
              strokeWidth="1.2"
              strokeOpacity="0.65"
            />
          </>
        )}

        {variant === "marketing" && (
          <>
            <rect width="800" height="600" fill="var(--color-ink)" />
            <rect x="64" y="64" width="440" height="472" fill="var(--color-canvas)" />
            <rect x="536" y="64" width="200" height="300" fill="var(--color-accent-strong)" />
            <rect x="536" y="392" width="200" height="144" fill="var(--color-surface)" />
            <line
              x1="104"
              y1="260"
              x2="464"
              y2="260"
              stroke="var(--color-ink)"
              strokeWidth="1.5"
            />
            <line
              x1="104"
              y1="300"
              x2="380"
              y2="300"
              stroke="var(--color-border)"
              strokeWidth="1.5"
            />
            <line
              x1="104"
              y1="336"
              x2="320"
              y2="336"
              stroke="var(--color-border)"
              strokeWidth="1.5"
            />
            <circle cx="636" cy="214" r="46" fill="var(--color-canvas)" fillOpacity="0.16" />
          </>
        )}

        {variant === "social" && (
          <>
            <rect width="800" height="600" fill="var(--color-surface)" />
            <rect x="76" y="88" width="196" height="248" fill="var(--color-canvas)" />
            <rect x="302" y="88" width="196" height="248" fill="var(--color-ink)" />
            <rect x="528" y="88" width="196" height="248" fill="var(--color-accent)" />
            <rect x="76" y="364" width="422" height="148" fill="var(--color-canvas)" />
            <rect x="528" y="364" width="196" height="148" fill="var(--color-ink-muted)" />
            <line
              x1="104"
              y1="168"
              x2="244"
              y2="168"
              stroke="var(--color-border)"
              strokeWidth="1.5"
            />
            <line
              x1="330"
              y1="260"
              x2="470"
              y2="260"
              stroke="var(--color-canvas)"
              strokeWidth="1.2"
              strokeOpacity="0.55"
            />
          </>
        )}

        {variant === "campaign" && (
          <>
            <rect width="800" height="600" fill="var(--color-canvas)" />
            <rect x="0" y="0" width="800" height="600" stroke="var(--color-border)" strokeWidth="1" />
            <rect x="64" y="64" width="672" height="280" fill="var(--color-ink)" />
            <rect x="64" y="372" width="320" height="164" fill="var(--color-surface)" />
            <rect x="412" y="372" width="324" height="164" fill="var(--color-accent-strong)" />
            <line
              x1="112"
              y1="204"
              x2="688"
              y2="204"
              stroke="var(--color-accent)"
              strokeWidth="1.5"
            />
            <circle
              cx="400"
              cy="204"
              r="76"
              stroke="var(--color-canvas)"
              strokeWidth="1.5"
              strokeOpacity="0.7"
            />
          </>
        )}

        {variant === "direction" && (
          <>
            <rect width="800" height="600" fill="var(--color-surface)" />
            <line x1="266" y1="48" x2="266" y2="552" stroke="var(--color-border)" strokeWidth="1" />
            <line x1="534" y1="48" x2="534" y2="552" stroke="var(--color-border)" strokeWidth="1" />
            <line x1="48" y1="300" x2="752" y2="300" stroke="var(--color-border)" strokeWidth="1" />
            <rect x="88" y="96" width="290" height="172" fill="var(--color-canvas)" />
            <rect x="422" y="136" width="290" height="280" fill="var(--color-ink)" />
            <rect x="144" y="332" width="234" height="172" fill="var(--color-accent)" />
          </>
        )}
      </svg>

      {/* Subtle architectural frame caption */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-border-subtle bg-canvas/90 px-4 py-2.5 text-[0.68rem] uppercase tracking-[0.12em] text-ink-subtle backdrop-blur-xs">
        <span>{category}</span>
        <span>Showcase Template</span>
      </div>
    </div>
  );
}

export function PortfolioArtwork({
  project,
  aspectClassName = "aspect-[4/3]",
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
      {project.coverImage ? (
        <Image
          src={project.coverImage}
          alt={project.coverAlt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 58vw, 760px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <EditorialArtworkPlate
          variant={project.artworkVariant}
          category={project.category}
        />
      )}
    </div>
  );
}
