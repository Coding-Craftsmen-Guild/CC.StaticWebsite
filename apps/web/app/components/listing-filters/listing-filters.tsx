"use client";

import { FilterPanel, type FilterPanelFacet, type FilterPanelProps } from "@repo/ui";
import { useListingQuery } from "./use-listing-query";

interface ListingFacet extends FilterPanelFacet {
  /** `key` is the repeatable URL parameter (`?craft=a&craft=b`); these are its values. */
  selected: string[];
}

interface ListingFiltersProps extends Pick<FilterPanelProps, "label" | "searchLabel" | "placeholder" | "count" | "className"> {
  /** The `?q=` search text. */
  query: string;
  facets: ListingFacet[];
}

/** `FilterPanel` bound to the URL (/works, /members): see `useListingQuery`. */
const ListingFilters: React.FC<ListingFiltersProps> = ({ query, facets, ...panel }) => {
  const listing = useListingQuery({
    query,
    selection: Object.fromEntries(facets.map((facet) => [facet.key, facet.selected])),
  });

  return (
    <FilterPanel
      {...panel}
      facets={facets}
      query={listing.query}
      onQueryChange={listing.changeQuery}
      selection={listing.selection}
      onFacetChange={listing.changeFacet}
      onClear={listing.clear}
      pending={listing.pending}
    />
  );
};

export default ListingFilters;
export type { ListingFacet, ListingFiltersProps };
