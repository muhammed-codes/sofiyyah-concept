import { cn } from "@/lib/utils/cn";

interface SectionHeadingProps {
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
  theme?: "light" | "dark";
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  theme = "light",
  as: HeadingTag = "h2",
  className,
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div className={cn("max-w-3xl", className)}>
      <p
        className={cn(
          "eyebrow flex items-center gap-3",
          isDark ? "text-accent" : "text-accent-strong",
        )}
      >
        {index ? (
          <span
            className={cn(
              "font-sans text-xs tracking-[0.16em]",
              isDark ? "text-ink-on-dark-muted" : "text-ink-subtle",
            )}
          >
            {index}
          </span>
        ) : null}
        {index ? (
          <span
            aria-hidden="true"
            className={cn(
              "h-px w-6",
              isDark ? "bg-border-dark" : "bg-border",
            )}
          />
        ) : null}
        <span>{eyebrow}</span>
      </p>
      <HeadingTag
        className={cn(
          HeadingTag === "h1" ? "heading-page" : "heading-section",
          "mt-4",
          isDark ? "text-ink-on-dark" : "text-ink",
        )}
      >
        {title}
      </HeadingTag>
      {description ? (
        <p
          className={cn(
            "mt-5 max-w-2xl text-base leading-relaxed md:text-lg",
            isDark ? "text-ink-on-dark-muted" : "text-ink-muted",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
