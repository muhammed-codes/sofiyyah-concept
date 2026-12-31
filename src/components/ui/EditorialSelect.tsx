"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface SelectOption {
  label: string;
  value: string;
}

interface EditorialSelectProps {
  id: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly (string | SelectOption)[];
  placeholder?: string;
  hasError?: boolean;
  ariaDescribedBy?: string;
}

function normalizeOptions(
  options: readonly (string | SelectOption)[],
): SelectOption[] {
  return options.map((opt) =>
    typeof opt === "string" ? { label: opt, value: opt } : opt,
  );
}

export function EditorialSelect({
  id,
  name,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  hasError = false,
  ariaDescribedBy,
}: EditorialSelectProps) {
  const normalized = normalizeOptions(options);
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(() => {
    const idx = normalized.findIndex((o) => o.value === value);
    return idx >= 0 ? idx : 0;
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxId = useId();

  const selectedOption = normalized.find((o) => o.value === value);

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [isOpen]);

  function openMenu() {
    const currentIdx = normalized.findIndex((o) => o.value === value);
    setHighlightedIndex(currentIdx >= 0 ? currentIdx : 0);
    setIsOpen(true);
  }

  function selectByIndex(index: number) {
    const chosen = normalized[index];
    if (!chosen) return;
    onChange(chosen.value);
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (!isOpen) {
      if (
        event.key === "ArrowDown" ||
        event.key === "ArrowUp" ||
        event.key === "Enter" ||
        event.key === " "
      ) {
        event.preventDefault();
        openMenu();
      }
      return;
    }

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setHighlightedIndex((prev) => (prev + 1) % normalized.length);
        break;
      case "ArrowUp":
        event.preventDefault();
        setHighlightedIndex(
          (prev) => (prev - 1 + normalized.length) % normalized.length,
        );
        break;
      case "Home":
        event.preventDefault();
        setHighlightedIndex(0);
        break;
      case "End":
        event.preventDefault();
        setHighlightedIndex(normalized.length - 1);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        selectByIndex(highlightedIndex);
        break;
      case "Escape":
      case "Tab":
        setIsOpen(false);
        break;
    }
  }

  return (
    <div ref={containerRef} className="relative">
      <input type="hidden" name={name} value={value} />

      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-invalid={hasError || undefined}
        aria-describedby={ariaDescribedBy}
        onClick={() => (isOpen ? setIsOpen(false) : openMenu())}
        onKeyDown={handleKeyDown}
        className={cn(
          "flex min-h-11 w-full items-center justify-between gap-3 rounded-xs border bg-surface-pure px-4 py-3 text-left text-sm transition-colors duration-200",
          isOpen
            ? "border-accent-strong"
            : hasError
              ? "border-feedback-error"
              : "border-border/70 hover:border-ink/60",
          selectedOption ? "text-ink" : "text-ink-subtle/75",
        )}
      >
        <span className="truncate">
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "h-4 w-4 shrink-0 text-ink-subtle transition-transform duration-200",
            isOpen && "rotate-180 text-accent-strong",
          )}
        />
      </button>

      {isOpen ? (
        <ul
          id={listboxId}
          role="listbox"
          aria-labelledby={id}
          className="no-scrollbar motion-dropdown-enter absolute left-0 right-0 z-30 mt-1.5 max-h-96 overflow-y-auto rounded-xs border border-border bg-canvas py-1"
        >
          {normalized.map((option, index) => {
            const isSelected = option.value === value;
            const isHighlighted = index === highlightedIndex;

            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setHighlightedIndex(index)}
                onMouseDown={(event) => {
                  event.preventDefault();
                  selectByIndex(index);
                }}
                className={cn(
                  "flex min-h-11 cursor-pointer items-center justify-between gap-3 border-l-2 px-4 py-2.5 text-sm transition-colors duration-150",
                  isSelected
                    ? "border-accent-strong bg-accent-soft font-medium text-ink"
                    : isHighlighted
                      ? "border-accent bg-surface text-ink"
                      : "border-transparent text-ink-muted",
                )}
              >
                <span>{option.label}</span>
                {isSelected ? (
                  <Check
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-accent-strong"
                  />
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
