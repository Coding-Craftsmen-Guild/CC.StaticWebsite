import { crafts, isCraftSlug } from "./queries";
import type { CraftSlug } from "./types";

type SearchParams = Record<string, string | string[] | undefined>;

/** The first value of a query parameter. */
const param = (params: SearchParams, key: string) => {
  const value = params[key];
  return Array.isArray(value) ? value[0] : value;
};

/** The `?craft=` filter, when it names a real craft. */
const craftParam = (params: SearchParams): CraftSlug | undefined => {
  const value = param(params, "craft");
  return value && isCraftSlug(value) ? value : undefined;
};

const withQuery = (path: string, query: Record<string, string | undefined>) => {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) if (value) search.set(key, value);
  const text = search.toString();
  return text ? `${path}?${text}` : path;
};

/**
 * "All" plus one option per craft that has content, for a listing filtered by `?craft=`.
 * `keep` carries other query parameters (such as the members view) across filter changes.
 */
const craftFilterOptions = (
  path: string,
  selected: CraftSlug | undefined,
  available: readonly CraftSlug[],
  keep: Record<string, string | undefined> = {},
) => [
  { label: "All", href: withQuery(path, keep), selected: !selected },
  ...crafts
    .filter((craft) => available.includes(craft.slug))
    .map((craft) => ({
      label: craft.name,
      href: withQuery(path, { craft: craft.slug, ...keep }),
      selected: craft.slug === selected,
    })),
];

export { craftFilterOptions, craftParam, param, withQuery };
export type { SearchParams };
