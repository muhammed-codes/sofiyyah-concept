import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/utils/cn";

interface FieldWrapperProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}

export function FieldWrapper({
  id,
  label,
  required,
  hint,
  error,
  children,
}: FieldWrapperProps) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="flex items-baseline justify-between text-xs font-semibold uppercase tracking-[0.1em] text-ink"
      >
        <span>
          {label}
          {required ? (
            <span className="ml-1 text-accent-strong" aria-hidden="true">
              *
            </span>
          ) : (
            <span className="ml-1.5 font-normal normal-case tracking-normal text-ink-subtle">
              (Optional)
            </span>
          )}
        </span>
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="text-xs text-ink-subtle">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-xs font-medium text-feedback-error"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

const INPUT_BASE =
  "w-full rounded-xs border bg-surface-pure px-4 py-3 text-sm text-ink placeholder:text-ink-subtle/75 transition-colors duration-200 focus:border-accent-strong focus:outline-none";

export function TextInput({
  hasError,
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { hasError?: boolean }) {
  return (
    <input
      className={cn(
        INPUT_BASE,
        "min-h-11",
        hasError ? "border-feedback-error" : "border-border/70",
        className,
      )}
      aria-invalid={hasError || undefined}
      {...props}
    />
  );
}

export function SelectInput({
  hasError,
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { hasError?: boolean }) {
  return (
    <select
      className={cn(
        INPUT_BASE,
        "min-h-11",
        hasError ? "border-feedback-error" : "border-border/70",
        className,
      )}
      aria-invalid={hasError || undefined}
      {...props}
    >
      {children}
    </select>
  );
}

export function TextareaInput({
  hasError,
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { hasError?: boolean }) {
  return (
    <textarea
      className={cn(
        INPUT_BASE,
        "min-h-32 resize-y leading-relaxed",
        hasError ? "border-feedback-error" : "border-border/70",
        className,
      )}
      aria-invalid={hasError || undefined}
      {...props}
    />
  );
}
