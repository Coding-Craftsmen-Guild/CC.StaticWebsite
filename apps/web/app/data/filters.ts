import { crafts, isCraftSlug, works } from "./queries";
import type { CraftSlug, CraftTechnology } from "./types";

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

/** URL form of an industry name: "B2B software" → "b2b-software". */
const industrySlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** The `?industry=` filter, as the industry name of a published work. */
const industryParam = (params: SearchParams): string | undefined => {
  const value = param(params, "industry");
  return value ? works.find((work) => industrySlug(work.industry) === value)?.industry : undefined;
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

/**
 * Makes an industry cloud clickable. An industry with published works links to them on /works,
 * filtered by `craft` too when that craft has works there; one without works links to the
 * consultation form.
 */
const linkIndustries = (items: CraftTechnology[], craft?: CraftSlug): CraftTechnology[] =>
  items.map((item) => {
    const inIndustry = works.filter((work) => work.industry === item.name);
    if (inIndustry.length === 0)
      return {
        ...item,
        href: "/contact?type=consultation",
        cta: "Discuss a project",
      };
    const keepCraft = craft && inIndustry.some((work) => work.crafts.includes(craft)) ? craft : undefined;
    return {
      ...item,
      href: withQuery("/works", {
        craft: keepCraft,
        industry: industrySlug(item.name),
      }),
      cta: "See works",
    };
  });

export { craftFilterOptions, craftParam, industryParam, industrySlug, linkIndustries, param, withQuery };
export type { SearchParams };
