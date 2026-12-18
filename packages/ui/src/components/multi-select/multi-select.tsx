"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cva } from "class-variance-authority";
import { ChevronDown } from "lucide-react";
import { cn } from "../../lib/utils";
import { SearchInput } from "../search-input/search-input";

// The trigger looks like a form field; with a selection its border and count turn accent.
const multiSelectTriggerVariants = cva(
  [
    "group flex h-control-md w-full items-center gap-xs rounded-sm border bg-field px-sm text-left transition-colors",
    "text-foreground hover:border-border-strong",
  ],
  {
    variants: {
      active: {
        true: "border-brand-primary/60",
        false: "border-border",
      },
    },
    defaultVariants: {
      active: false,
    },
  },
);

interface MultiSelectOption {
  value: string;
  label: string;
  /** Shown after the label, e.g. how many results the option has. */
  count?: number;
}

interface MultiSelectProps {
  /** Name of the facet, e.g. "Craft". Labels the trigger, the search box and the list. */
  label: string;
  options: MultiSelectOption[];
  /** Selected option values. */
  value: string[];
  onChange: (value: string[]) => void;
  /** Shown when the search matches no option. */
  emptyText?: string;
  className?: string;
}

/**
 * A dropdown of checkboxes with a search box, for picking several values of one facet.
 * Escape or a click outside closes it; the trigger shows the selection count.
 */
const MultiSelect: React.FC<MultiSelectProps> = ({
  label,
  options,
  value,
  onChange,
  emptyText = "No matches",
  className,
}) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    // Opening moves focus to the search box, so typing filters the options at once. Not on touch
    // screens: focus there raises the keyboard over the options.
    if (!window.matchMedia("(pointer: coarse)").matches) searchRef.current?.focus();
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const term = search.trim().toLowerCase();
  const visible = term ? options.filter((option) => option.label.toLowerCase().includes(term)) : options;
  const selectedLabel =
    value.length === 1 ? options.find((option) => option.value === value[0])?.label : undefined;

  const toggle = (optionValue: string) =>
    onChange(value.includes(optionValue) ? value.filter((v) => v !== optionValue) : [...value, optionValue]);

  return (
    <div
      ref={rootRef}
      className={cn("relative", className)}
      onBlur={(event) => {
        // Tabbing out closes the panel. A click on an option label blurs the search box with no
        // relatedTarget (labels take no focus), so that must not close it: the pointerdown
        // listener above handles clicks outside.
        const next = event.relatedTarget as Node | null;
        if (next && !event.currentTarget.contains(next)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        className={multiSelectTriggerVariants({ active: value.length > 0 })}
        onClick={() => setOpen((current) => !current)}
      >
        <span className="min-w-0 flex-1 truncate">
          {label}
          {selectedLabel && <span className="text-foreground-light">: {selectedLabel}</span>}
        </span>
        {value.length > 1 && (
          <span className="text-xs text-brand-primary">
            {value.length}
            <span className="sr-only"> selected</span>
          </span>
        )}
        <ChevronDown
          size={16}
          aria-hidden="true"
          className="shrink-0 text-muted transition-transform group-aria-expanded:rotate-180"
        />
      </button>
      {open && (
        <div
          id={panelId}
          className="absolute left-0 top-full z-40 mt-2xs flex w-full min-w-menu flex-col gap-xs rounded-sm border border-border bg-surface-raised p-xs shadow-overlay"
        >
          <SearchInput
            size="sm"
            label={`Search ${label.toLowerCase()}`}
            placeholder="Search…"
            value={search}
            ref={searchRef}
            onChange={(event) => setSearch(event.target.value)}
          />
          {visible.length > 0 ? (
            <ul role="group" aria-label={label} className="flex max-h-listbox list-none flex-col overflow-y-auto">
              {visible.map((option) => (
                <li key={option.value}>
                  <label className="flex min-h-control-sm cursor-pointer items-center gap-xs rounded-sm px-xs text-sm text-foreground-light hover:bg-background-elevated hover:text-foreground">
                    <input
                      type="checkbox"
                      className="accent-brand-primary"
                      checked={value.includes(option.value)}
                      onChange={() => toggle(option.value)}
                    />
                    <span className="flex-1">{option.label}</span>
                    {option.count !== undefined && <span className="text-xs text-muted">{option.count}</span>}
                  </label>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-xs py-xs text-sm text-muted">{emptyText}</p>
          )}
          {value.length > 0 && (
            <button
              type="button"
              className="self-start px-xs py-2xs text-xs text-brand-primary hover:text-foreground"
              onClick={() => onChange([])}
            >
              Clear {label.toLowerCase()}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export { MultiSelect, multiSelectTriggerVariants };
export type { MultiSelectProps, MultiSelectOption };
