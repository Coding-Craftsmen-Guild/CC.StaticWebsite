import type { LucideIcon } from "lucide-react";

/** Sample content model for the static build. A CMS would later fill the same shapes. */

type CraftSlug = "software" | "cloud" | "intelligence" | "native" | "experience" | "delivery" | "digital-consultancy";

interface Craft {
  slug: CraftSlug;
  name: string;
  icon: LucideIcon;
  /** One sentence for cards. */
  summary: string;
  /** Paragraphs for the craft page. */
  description: string[];
  includes: string[];
  responsibilities: string[];
  image: string;
  /** One keyword-rich paragraph under each section heading of the craft page. */
  sections: CraftSectionCopy;
  /** Four headline figures: hours, years, engagements and one figure the craft is known for. */
  credentials: Stat[];
  /** The craft's toolbox. Weight 3 is the core, 1 an occasional tool. */
  technologies: CraftTechnology[];
  /** Measured results the craft holds itself to, as 0–100 bars. */
  benchmarks: { heading: string; items: CraftBenchmark[] };
  /** Industries the craft has served. Weight 3 is where most work happened; `detail` counts it, e.g. "14 projects". */
  industries: CraftTechnology[];
  /** Certifications held by the craft's members and the platforms the guild partners with. */
  certifications: CraftCertification[];
  /** How the craft works, in four steps, with an optional link to a page that goes deeper. */
  method: {
    heading: string;
    steps: Array<{ title: string; description: string }>;
    cta?: { text: string; label: string; href: string };
  };
}

interface CraftCertification {
  name: string;
  /** Who issues it, or "Partner" for a partnership. */
  issuer: string;
}

interface CraftSectionCopy {
  numbers: string;
  toolbox: string;
  method: string;
  craftsmen: string;
  works: string;
  insights: string;
  credentials: string;
  testimonials: string;
}

interface CraftTechnology {
  name: string;
  weight: 1 | 2 | 3;
  /** Short note, e.g. "40k hrs". */
  detail?: string;
  /** Where the term links, e.g. works in an industry. */
  href?: string;
  /** Label of the link in the tooltip. */
  cta?: string;
}

interface CraftBenchmark {
  label: string;
  /** 0–100, the bar length. */
  value: number;
  display: string;
}

type Availability = "available" | "limited" | "booked";

interface Stat {
  label: string;
  value: string;
}

interface ExperienceEntry {
  role: string;
  organization: string;
  period: string;
  summary?: string;
}

interface ActivityEntry {
  date: string;
  text: string;
  href?: string;
}

interface Testimonial {
  text: string;
  name: string;
  title: string;
}

/** Years (or another amount) behind one technology or industry: a bar in the profile. */
interface ExperienceArea {
  label: string;
  years: number;
}

type LadderAxis = "technology" | "system" | "people" | "process" | "influence";

/** A level, 1 to 5, on each axis of the Engineering Ladders framework (engineeringladders.com). */
type Ladder = Record<LadderAxis, 1 | 2 | 3 | 4 | 5>;

interface FaqEntry {
  question: string;
  answer: string;
}

/* ── Member micro-site layout ─────────────────────────────── */

type ProfileTabKind = "overview" | "principles" | "approach" | "works" | "insights" | "experience" | "activity";

type ProfileBlock =
  | { type: "stats" }
  | { type: "about" }
  | { type: "skills" }
  | { type: "experience" }
  | { type: "links" }
  | { type: "collaborators" }
  | { type: "open-to-engagements"; text: string }
  | { type: "featured-work"; work: string }
  | { type: "works-grid"; limit?: number }
  | { type: "insights-list"; limit?: number }
  | { type: "testimonials" }
  | { type: "activity" }
  | { type: "text"; heading?: string; body: string }
  | { type: "media"; image: string; caption?: string }
  | { type: "quote"; text: string }
  /** Bars: years per technology, and experience per industry. */
  | { type: "technologies" }
  | { type: "industries" }
  /** The Engineering Ladders radar chart (also shown in the banner). */
  | { type: "ladder" }
  /** The member's `faq`, or the questions given here. */
  | { type: "faq"; heading?: string; items?: FaqEntry[] }
  | { type: "gallery"; heading?: string; images: Array<{ image: string; caption?: string }> }
  | { type: "video"; heading?: string; src: string; poster?: string; caption?: string }
  /** Numbered steps, e.g. how the member runs an engagement. */
  | { type: "steps"; heading: string; items: Array<{ title: string; description: string }> }
  /** Working principles: short titled statements, in no order (unlike `steps`). */
  | { type: "principles"; heading?: string; items: Array<{ title: string; description: string }> }
  /** Layout: two columns of blocks side by side from `md`. */
  | { type: "columns"; columns: [ProfileBlock[], ProfileBlock[]] };

type ProfileBackground =
  | {
      kind: "preset";
      preset: "aubergine" | "foil-grain" | "emblem-pattern" | "blueprint";
    }
  | { kind: "image"; src: string };

interface ProfileTab {
  kind: ProfileTabKind;
  /** Overrides the default tab label. */
  label?: string;
  /** "sidebar-main": aside (4 cols) + main (8 cols) from lg. "single": main only. */
  template: "sidebar-main" | "single";
  main: ProfileBlock[];
  aside: ProfileBlock[];
}

interface MemberProfile {
  background: ProfileBackground;
  /** Order here is the order of the tab bar. The first tab is the profile's home. */
  tabs: ProfileTab[];
}

interface Member {
  slug: string;
  name: string;
  role: string;
  craft: CraftSlug;
  location: string;
  availability: Availability;
  /** One or two sentences for cards. */
  bio: string;
  about: string[];
  skills: string[];
  stats: Stat[];
  experience: ExperienceEntry[];
  links: Array<{ label: string; href: string }>;
  collaborators: string[];
  activity: ActivityEntry[];
  testimonials: Testimonial[];
  /** Hours a week open for new work. Without it: 40 when available, 20 when limited, 0 when booked. */
  hoursPerWeek?: number;
  /** Portrait for the profile banner. Without one the banner shows the initials. */
  photo?: string;
  /** Engineering Ladders levels. Without them `getLadder` estimates from seniority. */
  ladder?: Ladder;
  /** Years per technology. Without them `getTechnologies` estimates from the skills. */
  technologies?: ExperienceArea[];
  /** Years per industry. Without them `getIndustries` counts the member's works. */
  industries?: ExperienceArea[];
  faq?: FaqEntry[];
  /** Optional layout. Members without one get `defaultProfile`. */
  profile?: MemberProfile;
}

/* ── Works and insights ───────────────────────────────────── */

interface Work {
  slug: string;
  title: string;
  client: string;
  industry: string;
  year: number;
  duration: string;
  crafts: CraftSlug[];
  /** Member slugs; the first is the lead. */
  team: string[];
  summary: string;
  image?: string;
  challenge: string[];
  approach: string[];
  outcome: string[];
  results: Stat[];
  testimonial?: Testimonial;
  /** Pictures from the engagement. Without it the page shows the guild's imagery (`galleryImages`). */
  gallery?: Array<{ src: string; alt: string }>;
}

type InsightBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] };

interface Insight {
  slug: string;
  title: string;
  excerpt: string;
  /** Member slug. */
  author: string;
  craft: CraftSlug;
  /** ISO date. */
  date: string;
  readingMinutes: number;
  image?: string;
  body: InsightBlock[];
}

export type {
  ActivityEntry,
  Availability,
  Craft,
  CraftBenchmark,
  CraftCertification,
  CraftSectionCopy,
  CraftSlug,
  CraftTechnology,
  ExperienceEntry,
  Insight,
  InsightBlock,
  Member,
  MemberProfile,
  ProfileBackground,
  ProfileBlock,
  ProfileTab,
  ProfileTabKind,
  ExperienceArea,
  FaqEntry,
  Ladder,
  LadderAxis,
  Stat,
  Testimonial,
  Work,
};
