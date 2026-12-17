"use client";

import { useRef, useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";
import { Button, MultiSelect, SearchInput, cn, type MultiSelectOption } from "@repo/ui";

interface ListingFacet {
  /** The repeatable URL parameter (`?craft=a&craft=b`). */
  key: string;
  label: string;
  options: MultiSelectOption[];
  /** Selected option values, as in the URL. */
  selected: string[];
}

const listingFacetsVariants = cva("grid grid-cols-1 gap-y-sm sm:gap-x-sm lg:flex-3", {
  variants: {
    count: {
      3: "sm:grid-cols-3",
      4: "sm:grid-cols-2 md:grid-cols-4",
    },
  },
  defaultVariants: { count: 3 },
});

interface ListingFiltersProps extends VariantProps<typeof listingFacetsVariants> {
  /** Accessible name of the `<search>` landmark. */
  label: string;
  /** Accessible name of the search box. */
  searchLabel: string;
  placeholder: string;
  /** The `?q=` search text. */
  query: string;
  facets: ListingFacet[];
  className?: string;
}

type Selection = Record<string, string[]>;

const SEARCH_DELAY_MS = 300;

const selectionOf = (facets: ListingFacet[]): Selection =>
  Object.fromEntries(facets.map((facet) => [facet.key, facet.selected]));

const queryString = (query: string, selection: Selection) => {
  const search = new URLSearchParams();
  if (query.trim()) search.set("q", query.trim());
  for (const [key, values] of Object.entries(selection)) for (const value of values) search.append(key, value);
  return search.toString();
};

/**
 * Search and facet filters for a listing page (/works, /members). Every change rewrites the URL
 * (`?q=` and one repeatable parameter per facet), so the server renders the results and a
 * filtered listing can be shared. Facets apply at once; the search waits for a pause in typing.
 */
const ListingFilters: React.FC<ListingFiltersProps> = ({
  label,
  searchLabel,
  placeholder,
  query,
  facets,
  count,
  className,
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const searchRef = useRef<HTMLInputElement>(null);

  const fromProps = queryString(query, selectionOf(facets));
  const [lastProps, setLastProps] = useState(fromProps);
  // The search text of our last navigation: a URL carrying it must not undo typing done since.
  const [sentQuery, setSentQuery] = useState(query.trim());
  const [text, setText] = useState(query);
  const [selection, setSelection] = useState<Selection>(() => selectionOf(facets));

  // The URL changed (our own navigation landing, a link, back/forward): take its values.
  // Comparing with the previous URL, not the local state, keeps a pending change from flicking back.
  if (fromProps !== lastProps) {
    setLastProps(fromProps);
    setSelection(selectionOf(facets));
    if (query.trim() !== sentQuery) {
      setSentQuery(query.trim());
      setText(query);
    }
  }

  const navigate = (nextText: string, nextSelection: Selection) => {
    const search = queryString(nextText, nextSelection);
    setSentQuery(nextText.trim());
    startTransition(() => router.replace(search ? `${pathname}?${search}` : pathname, { scroll: false }));
  };

  const onSearch = (value: string) => {
    setText(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => navigate(value, selection), SEARCH_DELAY_MS);
  };

  const onFacet = (key: string, value: string[]) => {
    const next = { ...selection, [key]: value };
    setSelection(next);
    clearTimeout(timer.current);
    navigate(text, next);
  };

  const active = Boolean(text.trim()) || Object.values(selection).some((values) => values.length > 0);

  const clear = () => {
    const empty: Selection = Object.fromEntries(facets.map((facet) => [facet.key, []]));
    clearTimeout(timer.current);
    setText("");
    setSelection(empty);
    navigate("", empty);
    // The clear button goes away with the filters; keep focus in the bar.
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
        value={text}
        onChange={(event) => onSearch(event.target.value)}
        className="lg:flex-2"
      />
      <div className={listingFacetsVariants({ count })}>
        {facets.map((facet) => (
          <MultiSelect
            key={facet.key}
            label={facet.label}
            options={facet.options}
            value={selection[facet.key] ?? []}
            onChange={(value) => onFacet(facet.key, value)}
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

export default ListingFilters;
export type { ListingFacet, ListingFiltersProps };
