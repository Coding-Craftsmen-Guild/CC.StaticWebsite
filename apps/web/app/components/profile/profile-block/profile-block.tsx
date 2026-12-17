import NextImage from "next/image";
import NextLink from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  AvatarGroup,
  Button,
  Card,
  Chip,
  ChipList,
  EmptyState,
  StatList,
  Timeline,
} from "@repo/ui";
import {
  contactHref,
  formatDate,
  getInsightsByAuthor,
  getMembers,
  getWork,
  getWorksByMember,
} from "../../../data/queries";
import type { Member, ProfileBlock as ProfileBlockData } from "../../../data/types";
import CardGrid from "../../card-grid";
import InsightCard from "../../cards/insight-card";
import WorkCard from "../../cards/work-card";

/** Where a block sits in its tab: the wide main column, the sidebar, or a single full-width column. */
type BlockPlacement = "main" | "aside" | "full";

interface ProfileBlockProps {
  block: ProfileBlockData;
  member: Member;
  placement: BlockPlacement;
}

const statColumns: Record<BlockPlacement, 2 | 4> = { main: 4, aside: 2, full: 4 };
const gridColumns: Record<BlockPlacement, 1 | 2 | 3> = { main: 2, aside: 1, full: 3 };

interface PanelProps {
  title?: string;
  children: React.ReactNode;
}

/** A titled glass panel; most blocks render inside one. */
const Panel: React.FC<PanelProps> = ({ title, children }) => (
  <Card className="flex flex-col gap-md">
    {title && <h3 className="text-xl">{title}</h3>}
    {children}
  </Card>
);

interface BlockProps {
  block: ProfileBlockData;
  member: Member;
  placement: BlockPlacement;
}

const StatsBlock: React.FC<BlockProps> = ({ member, placement }) => (
  <Panel title="At a glance">
    <StatList items={member.stats} columns={statColumns[placement]} />
  </Panel>
);

const AboutBlock: React.FC<BlockProps> = ({ member }) => (
  <Panel title="About">
    <div className="flex flex-col gap-sm max-w-measure">
      {member.about.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  </Panel>
);

const SkillsBlock: React.FC<BlockProps> = ({ member }) => (
  <Panel title="Skills">
    <ChipList>
      {member.skills.map((skill) => (
        <Chip key={skill} label={skill} />
      ))}
    </ChipList>
  </Panel>
);

const ExperienceBlock: React.FC<BlockProps> = ({ member }) => (
  <Panel title="Experience">
    <Timeline
      as="h4"
      items={member.experience.map((entry) => ({
        title: entry.role,
        subtitle: entry.organization,
        meta: entry.period,
        description: entry.summary,
      }))}
    />
  </Panel>
);

const LinksBlock: React.FC<BlockProps> = ({ member }) => (
  <Panel title="Elsewhere">
    <ul className="flex flex-col gap-xs">
      {member.links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            className="inline-flex items-center gap-xs text-sm text-foreground-light hover:text-brand-primary transition-colors"
          >
            {link.label}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  </Panel>
);

const CollaboratorsBlock: React.FC<BlockProps> = ({ member }) => {
  const people = getMembers(member.collaborators).map((person) => ({
    name: person.name,
    href: `/members/${person.slug}`,
  }));
  if (people.length === 0) return null;

  return (
    <Panel title="Works with">
      <AvatarGroup people={people} size="lg" linkComponent={NextLink} />
    </Panel>
  );
};

const OpenToEngagementsBlock: React.FC<BlockProps> = ({ block, member }) => {
  if (block.type !== "open-to-engagements") return null;
  return (
    <Panel title="Open to engagements">
      <p className="text-sm">{block.text}</p>
      <div>
        <Button asChild size="sm">
          <NextLink href={contactHref(member, "consultation")}>Book a consultation</NextLink>
        </Button>
      </div>
    </Panel>
  );
};

const FeaturedWorkBlock: React.FC<BlockProps> = ({ block }) => {
  const work = block.type === "featured-work" ? getWork(block.work) : undefined;
  if (!work) return null;
  return (
    <div className="flex flex-col gap-sm">
      <h3 className="text-xl">Featured work</h3>
      <WorkCard work={work} as="h4" />
    </div>
  );
};

const WorksGridBlock: React.FC<BlockProps> = ({ block, member, placement }) => {
  const all = getWorksByMember(member.slug);
  const limit = block.type === "works-grid" ? block.limit : undefined;
  const works = all.slice(0, limit ?? all.length);
  const more = all.length > works.length;

  return (
    <div className="flex flex-col gap-sm">
      <div className="flex items-baseline justify-between gap-sm">
        <h3 className="text-xl">Works</h3>
        {more && (
          <NextLink
            href={`/members/${member.slug}/works`}
            className="text-sm text-foreground-light hover:text-brand-primary transition-colors"
          >
            All {all.length} works
          </NextLink>
        )}
      </div>
      {works.length > 0 ? (
        <CardGrid columns={gridColumns[placement]}>
          {works.map((work) => (
            <WorkCard key={work.slug} work={work} as="h4" />
          ))}
        </CardGrid>
      ) : (
        <EmptyState as="h4" title="No works yet" description="Case studies appear here once an engagement is published." />
      )}
    </div>
  );
};

const InsightsListBlock: React.FC<BlockProps> = ({ block, member, placement }) => {
  const all = getInsightsByAuthor(member.slug);
  const limit = block.type === "insights-list" ? block.limit : undefined;
  const insights = all.slice(0, limit ?? all.length);

  return (
    <div className="flex flex-col gap-sm">
      <h3 className="text-xl">Insights</h3>
      {insights.length > 0 ? (
        <CardGrid columns={gridColumns[placement]}>
          {insights.map((insight) => (
            <InsightCard key={insight.slug} insight={insight} as="h4" hideAuthor />
          ))}
        </CardGrid>
      ) : (
        <EmptyState as="h4" title="No insights yet" />
      )}
    </div>
  );
};

const TestimonialsBlock: React.FC<BlockProps> = ({ member }) => {
  if (member.testimonials.length === 0) return null;
  return (
    <Panel title="What clients say">
      <div className="flex flex-col gap-md">
        {member.testimonials.map((testimonial) => (
          <figure key={testimonial.name} className="flex flex-col gap-xs border-l border-hairline pl-md">
            <blockquote>
              <p>“{testimonial.text}”</p>
            </blockquote>
            <figcaption className="text-sm text-muted">
              {testimonial.name}, {testimonial.title}
            </figcaption>
          </figure>
        ))}
      </div>
    </Panel>
  );
};

const ActivityBlock: React.FC<BlockProps> = ({ member }) => (
  <Panel title="Recent activity">
    <Timeline
      as="h4"
      items={member.activity.map((entry) => ({
        title: entry.href ? (
          <NextLink href={entry.href} className="hover:text-brand-primary transition-colors">
            {entry.text}
          </NextLink>
        ) : (
          entry.text
        ),
        meta: formatDate(entry.date),
      }))}
    />
  </Panel>
);

const TextBlock: React.FC<BlockProps> = ({ block }) => {
  if (block.type !== "text") return null;
  return (
    <Panel title={block.heading}>
      <p className="max-w-measure">{block.body}</p>
    </Panel>
  );
};

const MediaBlock: React.FC<BlockProps> = ({ block }) => {
  if (block.type !== "media") return null;
  return (
    <figure className="flex flex-col gap-xs">
      <div className="relative aspect-video overflow-hidden rounded-sm border border-hairline">
        <NextImage src={block.image} alt={block.caption ?? ""} fill sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
      </div>
      {block.caption && <figcaption className="text-sm text-muted">{block.caption}</figcaption>}
    </figure>
  );
};

const QuoteBlock: React.FC<BlockProps> = ({ block }) => {
  if (block.type !== "quote") return null;
  return (
    <blockquote className="border-l border-brand-primary/30 pl-md">
      <p className="text-2xl font-light text-foreground">“{block.text}”</p>
    </blockquote>
  );
};

/** One renderer per block type: members arrange these in their profile tabs. */
const registry: Record<ProfileBlockData["type"], React.FC<BlockProps>> = {
  stats: StatsBlock,
  about: AboutBlock,
  skills: SkillsBlock,
  experience: ExperienceBlock,
  links: LinksBlock,
  collaborators: CollaboratorsBlock,
  "open-to-engagements": OpenToEngagementsBlock,
  "featured-work": FeaturedWorkBlock,
  "works-grid": WorksGridBlock,
  "insights-list": InsightsListBlock,
  testimonials: TestimonialsBlock,
  activity: ActivityBlock,
  text: TextBlock,
  media: MediaBlock,
  quote: QuoteBlock,
};

const ProfileBlock: React.FC<ProfileBlockProps> = ({ block, member, placement }) => {
  const Block = registry[block.type];
  return <Block block={block} member={member} placement={placement} />;
};

export default ProfileBlock;
export type { BlockPlacement };
