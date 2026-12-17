import { availabilityLabel, crafts, isCraftSlug, memberCountry, members, works } from "./queries";
import { plural, type MultiSelectOption } from "@repo/ui";
import type { Availability, CraftSlug, CraftTechnology, Member, Work } from "./types";

type SearchParams = Record<string, string | string[] | undefined>;

/** The first value of a query parameter. */
const param = (params: SearchParams, key: string) => {
  const value = params[key];
  return Array.isArray(value) ? value[0] : value;
};

/** Every value of a repeatable query parameter (`?craft=a&craft=b`). */
const params = (search: SearchParams, key: string): string[] => {
  const value = search[key];
  return (Array.isArray(value) ? value : value ? [value] : []).filter(Boolean);
};

/** The `?craft=` filter, when it names a real craft. */
const craftParam = (params: SearchParams): CraftSlug | undefined => {
  const value = param(params, "craft");
  return value && isCraftSlug(value) ? value : undefined;
};

/** Options of one facet, with how many items each value has, most common first. */
const facetOptions = (values: Array<{ value: string; label: string }>): MultiSelectOption[] => {
  const counts = new Map<string, { value: string; label: string; count: number }>();
  for (const { value, label } of values)
    counts.set(value, { value, label, count: (counts.get(value)?.count ?? 0) + 1 });
  return [...counts.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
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

/**
 * Whether a member's skill covers a technology: the same name, or the name as a whole word of
 * the skill ("Kafka" in "Apache Kafka", but not "Go" in "Google Cloud").
 */
const skillCovers = (skill: string, technology: string) => {
  const a = skill.toLowerCase();
  const b = technology.toLowerCase();
  return a === b || a.split(/\s+/).includes(b);
};

/** Members whose skills cover a technology. */
const membersWithSkill = (technology: string) =>
  members.filter((member) => member.skills.some((skill) => skillCovers(skill, technology)));

/** Every technology name a cloud can link to: craft technologies and member skills. */
const skillNames = () => [
  ...new Set([...crafts.flatMap((craft) => craft.technologies.map((t) => t.name)), ...members.flatMap((m) => m.skills)]),
];

/** The `?skill=` filter, as a technology name that at least one member covers. */
const skillParam = (params: SearchParams): string | undefined => {
  const value = param(params, "skill");
  if (!value) return undefined;
  const name = skillNames().find((skill) => industrySlug(skill) === value);
  return name && membersWithSkill(name).length > 0 ? name : undefined;
};

/**
 * A work's technologies: those of its crafts that someone on its team lists as a skill. Works
 * carry no technology list of their own yet, so this derives one from the craft and the team.
 */
const workTechnologies = (work: Work): string[] => {
  const team = members.filter((member) => work.team.includes(member.slug));
  const names = crafts
    .filter((craft) => work.crafts.includes(craft.slug))
    .flatMap((craft) => craft.technologies.map((t) => t.name));
  return [...new Set(names)].filter((name) =>
    team.some((member) => member.skills.some((skill) => skillCovers(skill, name))),
  );
};

/** Every `?craft=` value that names a real craft. */
const craftsParam = (search: SearchParams): CraftSlug[] => params(search, "craft").filter(isCraftSlug);

/** Every `?industry=` slug, as the industry names of published works. */
const industriesParam = (search: SearchParams): string[] => {
  const names = [...new Set(works.map((work) => work.industry))];
  return names.filter((name) => params(search, "industry").includes(industrySlug(name)));
};

/** Every `?tech=` slug, as technology names of published works. */
const technologiesParam = (search: SearchParams): string[] => {
  const names = [...new Set(works.flatMap(workTechnologies))];
  return names.filter((name) => params(search, "tech").includes(industrySlug(name)));
};

/** Every `?skill=` slug, as technology names that at least one member covers. */
const skillsParam = (search: SearchParams): string[] => {
  const wanted = params(search, "skill");
  return skillNames().filter((name) => wanted.includes(industrySlug(name)) && membersWithSkill(name).length > 0);
};

/** Every `?country=` slug, as member countries. */
const countriesParam = (search: SearchParams): string[] => {
  const wanted = params(search, "country");
  return [...new Set(members.map(memberCountry))].filter((country) => wanted.includes(industrySlug(country)));
};

const isAvailability = (value: string): value is Availability => value in availabilityLabel;

/** Every `?availability=` value that names a real availability. */
const availabilitiesParam = (search: SearchParams): Availability[] => params(search, "availability").filter(isAvailability);

/** Whether a member lists a skill that covers any of the technologies. */
const hasAnySkill = (member: Member, technologies: string[]) =>
  technologies.some((name) => member.skills.some((skill) => skillCovers(skill, name)));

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

/**
 * Makes a technology cloud clickable. A technology that members list as a skill links to them on
 * /members, filtered by `craft` too when that craft has such members; the tooltip adds the
 * member count. One no member lists links to the craft's members, or to all members.
 */
const linkTechnologies = (items: CraftTechnology[], craft?: CraftSlug): CraftTechnology[] =>
  items.map((item) => {
    const team = membersWithSkill(item.name);
    if (team.length === 0)
      return { ...item, href: withQuery("/members", { craft }), cta: "See members" };
    const keepCraft = craft && team.some((member) => member.craft === craft) ? craft : undefined;
    const shown = keepCraft ? team.filter((member) => member.craft === keepCraft).length : team.length;
    const count = plural(shown, "member");
    return {
      ...item,
      detail: item.detail ? `${item.detail} · ${count}` : count,
      href: withQuery("/members", { craft: keepCraft, skill: industrySlug(item.name) }),
      cta: "See members",
    };
  });

export {
  availabilitiesParam,
  facetOptions,
  countriesParam,
  craftFilterOptions,
  craftParam,
  craftsParam,
  hasAnySkill,
  industriesParam,
  industryParam,
  industrySlug,
  linkIndustries,
  linkTechnologies,
  membersWithSkill,
  param,
  params,
  skillParam,
  skillsParam,
  technologiesParam,
  withQuery,
  workTechnologies,
};
export type { SearchParams };
