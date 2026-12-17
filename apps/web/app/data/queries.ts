import { crafts } from "./crafts";
import { insights } from "./insights";
import { members } from "./members";
import { works } from "./works";
import type { Availability, Craft, CraftSlug, Insight, Member, Work } from "./types";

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

const availabilityLabel: Record<Availability, string> = {
  available: "Available for work",
  limited: "Limited availability",
  booked: "Fully booked",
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
  availabilityLabel,
  contactHref,
  crafts,
  firstName,
  formatDate,
  getCraft,
  getInsight,
  getInsightsByAuthor,
  getInsightsByCraft,
  getMember,
  getMembers,
  getMembersByCraft,
  getRelatedInsights,
  getRelatedWorks,
  getWork,
  getWorksByCraft,
  getWorksByMember,
  insights,
  isCraftSlug,
  members,
  works,
};
