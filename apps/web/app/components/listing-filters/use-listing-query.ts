"use client";

import { useRef, useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { FilterSelection } from "@repo/ui";

const SEARCH_DELAY_MS = 300;

const queryString = (query: string, selection: FilterSelection) => {
  const search = new URLSearchParams();
  if (query.trim()) search.set("q", query.trim());
  for (const [key, values] of Object.entries(selection)) for (const value of values) search.append(key, value);
  return search.toString();
};

interface UseListingQueryOptions {
  /** The `?q=` search text from the URL. */
  query: string;
  /** The selected values per facet parameter, from the URL. Every facet key must be present. */
  selection: FilterSelection;
}

/**
 * Search text and facet selection kept in the URL: `?q=` plus one repeatable parameter per facet.
 * Every change replaces the URL in a transition, so the server renders the results and a filtered
 * listing can be shared. Facets apply at once; the search waits for a pause in typing.
 */
const useListingQuery = ({ query, selection: fromUrl }: UseListingQueryOptions) => {
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const urlState = queryString(query, fromUrl);
  const [lastUrlState, setLastUrlState] = useState(urlState);
  // The search text of our last navigation: a URL carrying it must not undo typing done since.
  const [sentQuery, setSentQuery] = useState(query.trim());
  const [text, setText] = useState(query);
  const [selection, setSelection] = useState<FilterSelection>(fromUrl);

  // The URL changed (our own navigation landing, a link, back/forward): take its values.
  // Comparing with the previous URL, not the local state, keeps a pending change from flicking back.
  if (urlState !== lastUrlState) {
    setLastUrlState(urlState);
    setSelection(fromUrl);
    if (query.trim() !== sentQuery) {
      setSentQuery(query.trim());
      setText(query);
    }
  }

  const navigate = (nextText: string, nextSelection: FilterSelection) => {
    const search = queryString(nextText, nextSelection);
    setSentQuery(nextText.trim());
    startTransition(() => router.replace(search ? `${pathname}?${search}` : pathname, { scroll: false }));
  };

  const changeQuery = (value: string) => {
    setText(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => navigate(value, selection), SEARCH_DELAY_MS);
  };

  const changeFacet = (key: string, value: string[]) => {
    const next = { ...selection, [key]: value };
    setSelection(next);
    clearTimeout(timer.current);
    navigate(text, next);
  };

  const clear = () => {
    const empty: FilterSelection = Object.fromEntries(Object.keys(selection).map((key) => [key, []]));
    clearTimeout(timer.current);
    setText("");
    setSelection(empty);
    navigate("", empty);
  };

  return { query: text, selection, pending, changeQuery, changeFacet, clear };
};

export { useListingQuery };
export type { UseListingQueryOptions };
