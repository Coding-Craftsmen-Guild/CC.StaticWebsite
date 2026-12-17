import { crafts } from "./crafts";
import { insights } from "./insights";
import { members } from "./members";
import { works } from "./works";
import type {
  Availability,
  Craft,
  CraftCertification,
  CraftSlug,
  CraftTechnology,
  Insight,
  Member,
  Stat,
  Testimonial,
  Work,
} from "./types";

/** Lookups over the sample data. Pages call these instead of filtering arrays themselves. */

const getCraft = (slug: string): Craft | undefined => crafts.find((c) => c.slug === slug);
const getMember = (slug: string): Member | undefined => members.find((m) => m.slug === slug);
const getWork = (slug: string): Work | undefined => works.find((w) => w.slug === slug);
const getInsight = (slug: string): Insight | undefined => insights.find((i) => i.slug === slug);

const isCraftSlug = (value: unknown): value is CraftSlug =>
  typeof value === "string" && crafts.some((c) => c.slug === value);

/** Members, skipping slugs that do not resolve. */
const getMembers = (slugs: string[]): Member[] =>
  slugs.map(getMember).filter((m): m is Member => Boolean(m));

const getMembersByCraft = (craft: CraftSlug) => members.filter((m) => m.craft === craft);
const getWorksByCraft = (craft: CraftSlug) => works.filter((w) => w.crafts.includes(craft));
const getWorksByMember = (slug: string) => works.filter((w) => w.team.includes(slug));
/** Newest first. */
const getInsightsByCraft = (craft: CraftSlug) => insights.filter((i) => i.craft === craft);
const getInsightsByAuthor = (slug: string) => insights.filter((i) => i.author === slug);

/** Other works that share a craft, best matches first. */
const getRelatedWorks = (work: Work, limit = 3) =>
  works
    .filter((w) => w.slug !== work.slug)
    .map((w) => ({ w, score: w.crafts.filter((c) => work.crafts.includes(c)).length }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ w }) => w);

/** Same craft first, then the newest of the rest. */
const getRelatedInsights = (insight: Insight, limit = 3) =>
  [
    ...insights.filter((i) => i.slug !== insight.slug && i.craft === insight.craft),
    ...insights.filter((i) => i.slug !== insight.slug && i.craft !== insight.craft),
  ].slice(0, limit);

/** A client quote with the crafts it speaks for. */
interface TaggedTestimonial extends Testimonial {
  crafts: CraftSlug[];
  /** The work it came from, when there is one. */
  work?: Pick<Work, "slug" | "title">;
}

/**
 * Quotes about a craft: from works that used it (tagged with every craft on the work),
 * then from its members' profiles (tagged with the craft). The same quote appears once.
 */
const getTestimonialsByCraft = (craft: CraftSlug): TaggedTestimonial[] => {
  const fromWorks = getWorksByCraft(craft).flatMap((w) =>
    w.testimonial ? [{ ...w.testimonial, crafts: w.crafts, work: { slug: w.slug, title: w.title } }] : []
  );
  const fromMembers = getMembersByCraft(craft).flatMap((m) =>
    m.testimonials.map((t) => ({ ...t, crafts: [craft] }))
  );
  const seen = new Set<string>();
  return [...fromWorks, ...fromMembers].filter((t) => {
    if (seen.has(t.text)) return false;
    seen.add(t.text);
    return true;
  });
};

/** Whole years since the earliest year in the member's experience, at the given year. */
const yearsInPractice = (member: Member, now = new Date().getUTCFullYear()): number => {
  const years = member.experience
    .flatMap((e) => e.period.match(/\d{4}/g) ?? [])
    .map(Number);
  return years.length > 0 ? Math.max(1, now - Math.min(...years)) : 0;
};

/* ── Guild-wide aggregates, for listing and guild pages ───── */

/** Every client quote in the guild, each once, tagged with its crafts. */
const getAllTestimonials = (): TaggedTestimonial[] => {
  const seen = new Set<string>();
  return crafts
    .flatMap((craft) => getTestimonialsByCraft(craft.slug))
    .filter((t) => {
      if (seen.has(t.text)) return false;
      seen.add(t.text);
      return true;
    });
};

/** Members with their years in practice, longest first. */
const getTenure = (list: Member[] = members) =>
  list.map((member) => ({ member, years: yearsInPractice(member) })).sort((a, b) => b.years - a.years);

const countIn = (detail?: string) => Number(detail?.match(/\d+/)?.[0] ?? 0);

/** Industries across every craft: the highest weight wins and project counts add up. */
const getGuildIndustries = (): CraftTechnology[] => {
  const merged = new Map<string, { weight: CraftTechnology["weight"]; count: number }>();
  for (const item of crafts.flatMap((craft) => craft.industries)) {
    const current = merged.get(item.name);
    merged.set(item.name, {
      weight: current && current.weight > item.weight ? current.weight : item.weight,
      count: (current?.count ?? 0) + countIn(item.detail),
    });
  }
  return [...merged].map(([name, { weight, count }]) => ({
    name,
    weight,
    detail: count > 0 ? `${count} projects` : undefined,
  }));
};

/** Core and regular tools across every craft (weight 2 and 3), each once. */
const getGuildTechnologies = (): CraftTechnology[] => {
  const merged = new Map<string, CraftTechnology["weight"]>();
  for (const item of crafts.flatMap((craft) => craft.technologies)) {
    if (item.weight < 2) continue;
    merged.set(item.name, Math.max(merged.get(item.name) ?? 1, item.weight) as CraftTechnology["weight"]);
  }
  return [...merged].map(([name, weight]) => ({ name, weight }));
};

/** Certifications and partnerships across every craft, each once. */
const getGuildCertifications = (): CraftCertification[] => [
  ...new Map(crafts.flatMap((craft) => craft.certifications).map((c) => [c.name, c])).values(),
];

/** Each client once, with its industry and the number of published works. */
const getClients = (list: Work[] = works) => {
  const clients = new Map<string, { name: string; industry: string; works: number }>();
  for (const work of list) {
    const current = clients.get(work.client);
    clients.set(work.client, { name: work.client, industry: work.industry, works: (current?.works ?? 0) + 1 });
  }
  return [...clients.values()];
};

/** Headline figures for the whole guild, computed from the sample data. */
const getGuildFigures = (): Stat[] => [
  { value: String(members.length), label: "Senior craftsmen" },
  { value: String(getTenure().reduce((sum, t) => sum + t.years, 0)), label: "Years of combined practice" },
  { value: String(crafts.length), label: "Crafts under one roof" },
  { value: String(getClients().length), label: "Clients with published work" },
];

/** The country part of a member's location: "Accra, Ghana (remote)" → "Ghana". */
const memberCountry = (member: Member) =>
  (member.location.split(",").at(-1) ?? member.location).replace(/\(.*\)/, "").trim();

/** Totals across a list of members (by default the whole guild), for the members directory. */
const getMemberFigures = (list: Member[] = members): Stat[] => {
  const slugs = new Set(list.map((member) => member.slug));
  return [
    { value: String(list.length), label: "Senior craftsmen" },
    { value: String(getTenure(list).reduce((sum, t) => sum + t.years, 0)), label: "Years of combined practice" },
    { value: String(new Set(list.flatMap((member) => member.skills)).size), label: "Technologies in practice" },
    { value: String(works.filter((work) => work.team.some((slug) => slugs.has(slug))).length), label: "Projects delivered" },
    { value: String(new Set(list.map((member) => member.craft)).size), label: "Crafts" },
    { value: String(new Set(list.map(memberCountry)).size), label: "Countries" },
    { value: String(insights.filter((insight) => slugs.has(insight.author)).length), label: "Insights published" },
    { value: String(list.filter((member) => member.availability === "available").length), label: "Available now" },
  ];
};

const availabilityLabel: Record<Availability, string> = {
  available: "Full-time",
  limited: "Part-time",
  booked: "Fully booked",
};

const defaultHours: Record<Availability, number> = { available: 40, limited: 20, booked: 0 };

/** Hours a week the member can take on. */
const weeklyHours = (member: Member) => member.hoursPerWeek ?? defaultHours[member.availability];

/** Availability as an engagement size, e.g. "Part-time · 20 h/week". */
const availabilityText = (member: Member) => {
  const hours = weeklyHours(member);
  return hours > 0 ? `${availabilityLabel[member.availability]} · ${hours} h/week` : availabilityLabel.booked;
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** First name, for "Talk to Alex". */
const firstName = (member: Member) => member.name.split(" ")[0] ?? member.name;

/** Contact link that preselects the craftsman and the inquiry type. */
const contactHref = (member?: Member, type: "contact" | "consultation" | "partnership" = "contact") => {
  const params = new URLSearchParams({ type });
  if (member) params.set("member", member.slug);
  return `/contact?${params.toString()}`;
};

export {
  weeklyHours,
  availabilityLabel,
  availabilityText,
  contactHref,
  crafts,
  firstName,
  formatDate,
  getAllTestimonials,
  getClients,
  getCraft,
  getGuildCertifications,
  getGuildFigures,
  getGuildIndustries,
  getGuildTechnologies,
  getInsight,
  getInsightsByAuthor,
  getInsightsByCraft,
  getMember,
  getMemberFigures,
  getMembers,
  getMembersByCraft,
  getRelatedInsights,
  getRelatedWorks,
  getTenure,
  getTestimonialsByCraft,
  getWork,
  getWorksByCraft,
  getWorksByMember,
  insights,
  isCraftSlug,
  memberCountry,
  members,
  works,
  yearsInPractice,
};
export type { TaggedTestimonial };
