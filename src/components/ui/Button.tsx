import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "secondaryDark"
  | "ghost"
  | "ghostDark";

export type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-accent-strong text-surface-pure border border-accent-strong hover:bg-accent-hover hover:border-accent-hover",
  secondary:
    "bg-transparent text-ink border border-ink hover:bg-ink hover:text-canvas",
  secondaryDark:
    "bg-transparent text-ink-on-dark border border-border-dark hover:bg-canvas hover:text-ink hover:border-canvas",
  ghost:
    "bg-transparent text-ink border border-transparent hover:text-accent-strong px-0",
  ghostDark:
    "bg-transparent text-ink-on-dark border border-transparent hover:text-accent px-0",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 text-xs tracking-[0.1em]",
  md: "min-h-11 px-6 text-sm tracking-[0.06em]",
  lg: "min-h-12 px-7 text-sm tracking-[0.08em]",
};

function getButtonClasses(
  variant: ButtonVariant,
  size: ButtonSize,
  className?: string,
) {
  return cn(
    "inline-flex items-center justify-center gap-2.5 rounded-xs font-medium uppercase transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60",
    VARIANT_CLASSES[variant],
    variant === "ghost" || variant === "ghostDark" ? "min-h-10 text-sm tracking-[0.06em]" : SIZE_CLASSES[size],
    className,
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={getButtonClasses(variant, size, className)}
      {...props}
    >
      {children}
    </button>
  );
}

interface LinkButtonProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  external?: boolean;
  children: ReactNode;
}

export function LinkButton({
  href,
  variant = "primary",
  size = "md",
  className,
  external = false,
  children,
}: LinkButtonProps) {
  const classes = getButtonClasses(variant, size, className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
