import { getInsightsByAuthor, getWorksByMember } from "./queries";
import type { Member, MemberProfile, ProfileTab, ProfileTabKind } from "./types";

/** Micro-site layout helpers: which tabs a member has, their labels and URLs. */

const tabLabels: Record<ProfileTabKind, string> = {
  overview: "Overview",
  works: "Works",
  insights: "Insights",
  experience: "Experience",
  activity: "Activity",
};

/** The layout used when a member has not arranged their own profile. */
const defaultProfile = (member: Member): MemberProfile => {
  const hasInsights = getInsightsByAuthor(member.slug).length > 0;
  const hasWorks = getWorksByMember(member.slug).length > 0;

  const tabs: ProfileTab[] = [
    {
      kind: "overview",
      template: "sidebar-main",
      aside: [{ type: "stats" }, { type: "skills" }, { type: "links" }],
      main: [
        { type: "about" },
        ...(hasWorks ? [{ type: "works-grid" as const, limit: 2 }] : []),
        ...(member.testimonials.length > 0 ? [{ type: "testimonials" as const }] : []),
        { type: "collaborators" },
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

export { defaultProfile, getProfile, tabHref, tabLabel };
