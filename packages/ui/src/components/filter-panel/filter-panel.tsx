"use client";

import { useRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";
import { cn } from "../../lib/utils";
import { Button } from "../button/button";
import { MultiSelect, type MultiSelectOption } from "../multi-select/multi-select";
import { SearchInput } from "../search-input/search-input";

const filterPanelFacetsVariants = cva("grid grid-cols-1 gap-y-sm sm:gap-x-sm lg:flex-3", {
  variants: {
    count: {
      3: "sm:grid-cols-3",
      4: "sm:grid-cols-2 md:grid-cols-4",
    },
  },
  defaultVariants: { count: 3 },
});

interface FilterPanelFacet {
  /** Identifies the facet in `selection` and `onFacetChange`. */
  key: string;
  label: string;
  options: MultiSelectOption[];
}

/** Selected option values per facet key. */
type FilterSelection = Record<string, string[]>;

interface FilterPanelProps extends VariantProps<typeof filterPanelFacetsVariants> {
  /** Accessible name of the `<search>` landmark. */
  label: string;
  /** Accessible name of the search box. */
  searchLabel: string;
  placeholder: string;
  /** Search text. */
  query: string;
  onQueryChange: (query: string) => void;
  facets: FilterPanelFacet[];
  selection: FilterSelection;
  onFacetChange: (key: string, value: string[]) => void;
  /** Clears the search and every facet. The button shows while anything is set. */
  onClear: () => void;
  /** Results are loading: sets `aria-busy` on the landmark. */
  pending?: boolean;
  className?: string;
}

/**
 * Search box, one MultiSelect per facet and a "Clear filters" button, as a `<search>` landmark.
 * Controlled: the owner keeps the values (in the URL, in state) and decides when results update.
 */
const FilterPanel: React.FC<FilterPanelProps> = ({
  label,
  searchLabel,
  placeholder,
  query,
  onQueryChange,
  facets,
  selection,
  onFacetChange,
  onClear,
  pending = false,
  count,
  className,
}) => {
  const searchRef = useRef<HTMLInputElement>(null);
  const active = Boolean(query.trim()) || Object.values(selection).some((values) => values.length > 0);

  const clear = () => {
    onClear();
    // The clear button goes away with the filters; keep focus in the panel.
    searchRef.current?.focus();
  };

  return (
    <search
      aria-label={label}
      aria-busy={pending}
      className={cn("flex flex-col gap-y-sm lg:flex-row lg:items-center lg:gap-x-sm", className)}
    >
      <SearchInput
        ref={searchRef}
        label={searchLabel}
        placeholder={placeholder}
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        className="lg:flex-2"
      />
      <div className={filterPanelFacetsVariants({ count })}>
        {facets.map((facet) => (
          <MultiSelect
            key={facet.key}
            label={facet.label}
            options={facet.options}
            value={selection[facet.key] ?? []}
            onChange={(value) => onFacetChange(facet.key, value)}
          />
        ))}
      </div>
      {active && (
        <Button type="button" variant="ghost" color="neutral" onClick={clear} className="shrink-0 self-start lg:self-auto">
          <X size={16} aria-hidden="true" />
          Clear filters
        </Button>
      )}
    </search>
  );
};

export { FilterPanel, filterPanelFacetsVariants };
export type { FilterPanelProps, FilterPanelFacet, FilterSelection };
