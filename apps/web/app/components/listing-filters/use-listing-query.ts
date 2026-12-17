"use client";

import { useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import type { FilterSelection } from "@repo/ui";
import type { SearchParams } from "../../data/filters";

const SEARCH_DELAY_MS = 300;

const queryString = (query: string, selection: FilterSelection) => {
  const search = new URLSearchParams();
  if (query.trim()) search.set("q", query.trim());
  for (const [key, values] of Object.entries(selection)) for (const value of values) search.append(key, value);
  return search.toString();
};

/**
 * The page's query parameters as a record, read on the client so a listing can filter itself.
 * It follows `history.replaceState` / `pushState` (useListingQuery, ShallowLink) without a request.
 */
const useListingParams = (): SearchParams => {
  const search = useSearchParams();
  const record: SearchParams = {};
  for (const key of new Set(search.keys())) record[key] = search.getAll(key);
  return record;
};

interface UseListingQueryOptions {
  /** The `?q=` search text from the URL. */
  query: string;
  /** The selected values per facet parameter, from the URL. Every facet key must be present. */
  selection: FilterSelection;
}

/**
 * Search text and facet selection kept in the URL: `?q=` plus one repeatable parameter per facet.
 * Every change replaces the URL with `history.replaceState`: no server request, the listing
 * (a client component reading `useListingParams`) filters at once, and the URL can be shared.
 * Facets apply at once; the search waits for a pause in typing.
 */
const useListingQuery = ({ query, selection: fromUrl }: UseListingQueryOptions) => {
  const pathname = usePathname();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const urlState = queryString(query, fromUrl);
  const [lastUrlState, setLastUrlState] = useState(urlState);
  // The search text last written to the URL: a URL carrying it must not undo typing done since.
  const [sentQuery, setSentQuery] = useState(query.trim());
  const [text, setText] = useState(query);
  const [selection, setSelection] = useState<FilterSelection>(fromUrl);

  // The URL changed (our own write landing, a link, back/forward): take its values.
  // Comparing with the previous URL, not the local state, keeps a pending change from flicking back.
  if (urlState !== lastUrlState) {
    setLastUrlState(urlState);
    setSelection(fromUrl);
    if (query.trim() !== sentQuery) {
      setSentQuery(query.trim());
      setText(query);
    }
  }

  const write = (nextText: string, nextSelection: FilterSelection) => {
    const search = queryString(nextText, nextSelection);
    setSentQuery(nextText.trim());
    window.history.replaceState(null, "", `${search ? `${pathname}?${search}` : pathname}${window.location.hash}`);
  };

  const changeQuery = (value: string) => {
    setText(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => write(value, selection), SEARCH_DELAY_MS);
  };

  const changeFacet = (key: string, value: string[]) => {
    const next = { ...selection, [key]: value };
    setSelection(next);
    clearTimeout(timer.current);
    write(text, next);
  };

  const clear = () => {
    const empty: FilterSelection = Object.fromEntries(Object.keys(selection).map((key) => [key, []]));
    clearTimeout(timer.current);
    setText("");
    setSelection(empty);
    write("", empty);
  };

  return { query: text, selection, changeQuery, changeFacet, clear };
};

export { useListingParams, useListingQuery };
export type { UseListingQueryOptions };
