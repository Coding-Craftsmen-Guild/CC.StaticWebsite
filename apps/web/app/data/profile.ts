import { getInsightsByAuthor, getWorksByMember } from "./queries";
import type { Ladder, LadderAxis, Member, MemberProfile, ProfileBlock, ProfileTab, ProfileTabKind } from "./types";

/** Micro-site layout helpers: which tabs a member has, their labels and URLs. */

const tabLabels: Record<ProfileTabKind, string> = {
  overview: "Overview",
  works: "Works",
  insights: "Insights",
  experience: "Experience",
  activity: "Activity",
};

/* ── Engineering Ladders ──────────────────────────────────── */

/** The five axes in chart order, each with the name of its five levels (engineeringladders.com). */
const ladderAxes: Array<{ key: LadderAxis; label: string; levels: [string, string, string, string, string] }> = [
  { key: "technology", label: "Technology", levels: ["Adopts", "Specializes", "Evangelizes", "Masters", "Creates"] },
  { key: "system", label: "System", levels: ["Enhances", "Designs", "Owns", "Evolves", "Leads"] },
  { key: "people", label: "People", levels: ["Learns", "Supports", "Mentors", "Coordinates", "Manages"] },
  { key: "process", label: "Process", levels: ["Follows", "Enforces", "Challenges", "Adjusts", "Defines"] },
  { key: "influence", label: "Influence", levels: ["Subsystem", "Team", "Multiple teams", "Company", "Community"] },
];

const yearsOfPractice = (member: Member) => {
  const stat = member.stats.find((item) => /year/i.test(item.label));
  return (stat && Number.parseInt(stat.value, 10)) || 8;
};

const clampLevel = (value: number) => Math.min(5, Math.max(1, Math.round(value))) as 1 | 2 | 3 | 4 | 5;

// A stable offset of -1, 0 or +1 per member and axis, so estimated ladders are not all one shape.
const offset = (seed: string) => {
  const sum = [...seed].reduce((total, char) => total + char.charCodeAt(0), 0);
  return (sum % 3) - 1;
};

/** The member's ladder, or an estimate from their years of practice until they set one. */
const getLadder = (member: Member): Ladder => {
  if (member.ladder) return member.ladder;
  const base = yearsOfPractice(member) / 4;
  return Object.fromEntries(
    ladderAxes.map(({ key }) => [key, clampLevel(base + offset(member.slug + key))]),
  ) as Ladder;
};

/** The ladder as radar axes: label, level and the level's name. */
const ladderChart = (member: Member) => {
  const ladder = getLadder(member);
  return ladderAxes.map(({ key, label, levels }) => ({ label, value: ladder[key], display: levels[ladder[key] - 1]! }));
};

/* ── Experience bars ──────────────────────────────────────── */

const yearShare = [1, 0.8, 0.65, 0.5, 0.4, 0.3];

/** Years per technology: the member's own figures, or an estimate from the order of their skills. */
const getTechnologies = (member: Member) => {
  const years = yearsOfPractice(member);
  const areas =
    member.technologies ??
    member.skills.slice(0, yearShare.length).map((label, index) => ({
      label,
      years: Math.max(1, Math.round(years * yearShare[index]!)),
    }));
  return areas.map(({ label, years: amount }) => ({ label, amount, display: `${amount} yrs` }));
};

/** Experience per industry: the member's own years, or the number of their published works in each. */
const getIndustries = (member: Member) => {
  if (member.industries) {
    return member.industries.map(({ label, years }) => ({ label, amount: years, display: `${years} yrs` }));
  }
  const counts = new Map<string, number>();
  for (const work of getWorksByMember(member.slug)) counts.set(work.industry, (counts.get(work.industry) ?? 0) + 1);
  return [...counts]
    .sort((a, b) => b[1] - a[1])
    .map(([label, amount]) => ({ label, amount, display: amount === 1 ? "1 work" : `${amount} works` }));
};

/** The layout used when a member has not arranged their own profile. */
const defaultProfile = (member: Member): MemberProfile => {
  const hasInsights = getInsightsByAuthor(member.slug).length > 0;
  const hasWorks = getWorksByMember(member.slug).length > 0;

  // Technology and industry bars side by side; technology alone when no work names an industry yet.
  const experience: ProfileBlock =
    getIndustries(member).length > 0
      ? { type: "columns", columns: [[{ type: "technologies" }], [{ type: "industries" }]] }
      : { type: "technologies" };

  const tabs: ProfileTab[] = [
    {
      kind: "overview",
      template: "sidebar-main",
      aside: [{ type: "stats" }, { type: "skills" }, { type: "collaborators" }, { type: "links" }],
      main: [
        { type: "about" },
        experience,
        ...(hasWorks ? [{ type: "works-grid" as const, limit: 2 }] : []),
        ...(member.testimonials.length > 0 ? [{ type: "testimonials" as const }] : []),
        ...(member.faq?.length ? [{ type: "faq" as const }] : []),
      ],
    },
    { kind: "works", template: "single", aside: [], main: [{ type: "works-grid" }] },
    ...(hasInsights
      ? [{ kind: "insights" as const, template: "single" as const, aside: [], main: [{ type: "insights-list" as const }] }]
      : []),
    { kind: "experience", template: "sidebar-main", aside: [{ type: "skills" }], main: [{ type: "experience" }] },
  ];

  return { background: { kind: "preset", preset: "aubergine" }, tabs };
};

const getProfile = (member: Member): MemberProfile => member.profile ?? defaultProfile(member);

const tabLabel = (tab: ProfileTab) => tab.label ?? tabLabels[tab.kind];

/** The first tab is the profile's home; the others live under /members/<slug>/<kind>. */
const tabHref = (member: Member, tab: ProfileTab, index: number) =>
  index === 0 ? `/members/${member.slug}` : `/members/${member.slug}/${tab.kind}`;

export { defaultProfile, getIndustries, getLadder, getProfile, getTechnologies, ladderChart, tabHref, tabLabel };
