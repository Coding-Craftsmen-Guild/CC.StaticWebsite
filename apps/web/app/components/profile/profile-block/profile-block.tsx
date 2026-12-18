import NextImage from "next/image";
import NextLink from "next/link";
import { ArrowRight, ArrowUpRight, Quote } from "lucide-react";
import {
  Avatar,
  Button,
  CardGrid,
  Chip,
  ChipList,
  EmptyState,
  FaqList,
  MeterList,
  RadarChart,
  Reveal,
  StatList,
  StepList,
  Timeline,
  Video,
  cn,
  toMeters,
} from "@repo/ui";
import {
  formatDate,
  getInsightsByAuthor,
  getMembers,
  getWork,
  getWorksByMember,
} from "../../../data/queries";
import { getIndustries, getTechnologies, ladderChart } from "../../../data/profile";
import type { Member, ProfileBlock as ProfileBlockData, Work } from "../../../data/types";
import InsightCard from "../../cards/insight-card";
import WorkCard from "../../cards/work-card";
import { ContactLink } from "../../contact-dialog";

/** Where a block sits in its tab: the wide main column, the sidebar, a single full-width column, or one half of a "columns" block. */
type BlockPlacement = "main" | "aside" | "full" | "column";

interface ProfileBlockProps {
  block: ProfileBlockData;
  member: Member;
  placement: BlockPlacement;
}

const statColumns: Record<BlockPlacement, 2 | 4> = { main: 4, aside: 2, full: 4, column: 2 };
const statLayout: Record<BlockPlacement, "columns" | "rows"> = { main: "columns", aside: "rows", full: "columns", column: "rows" };
const gridColumns: Record<BlockPlacement, 1 | 2 | 3> = { main: 2, aside: 1, full: 3, column: 1 };
const stepColumns: Record<BlockPlacement, 2 | 3> = { main: 3, aside: 2, full: 3, column: 2 };
// Four steps in three columns would leave one alone on a row: even counts go two by two.
const evenSteps = (count: number, columns: 2 | 3) => (count % 2 === 0 && count % 3 !== 0 ? 2 : columns);
const galleryGrid: Record<BlockPlacement, string> = {
  main: "sm:grid-cols-2 lg:grid-cols-3",
  aside: "grid-cols-2",
  full: "sm:grid-cols-2 lg:grid-cols-3",
  column: "sm:grid-cols-2",
};
const peopleGrid: Record<BlockPlacement, string> = {
  main: "sm:grid-cols-2",
  aside: "",
  full: "sm:grid-cols-2 lg:grid-cols-3",
  column: "",
};
const quoteSize: Record<BlockPlacement, string> = { main: "text-2xl", aside: "text-base", full: "text-2xl", column: "text-xl" };
const pullQuoteSize: Record<BlockPlacement, string> = {
  main: "text-2xl md:text-3xl",
  aside: "text-base",
  full: "text-2xl md:text-3xl",
  column: "text-2xl",
};
const leadSize: Record<BlockPlacement, string> = {
  main: "text-xl md:text-2xl",
  aside: "text-base",
  full: "text-xl md:text-2xl",
  column: "text-xl",
};

const quietLink = "inline-flex items-center gap-xs text-sm text-foreground-light hover:text-brand-primary transition-colors";

interface FrameProps {
  title?: string;
  /** A link at the end of the title row (main column only). */
  action?: React.ReactNode;
  children: React.ReactNode;
}

/** A block in the main column: an open section, its title followed by a hairline. Fades up on scroll. */
const MainFrame: React.FC<FrameProps> = ({ title, action, children }) => (
  <Reveal className="flex flex-col gap-md">
    {title && (
      <div className="flex items-center gap-md">
        <h3 className="text-2xl">{title}</h3>
        <span aria-hidden="true" className="h-px flex-1 bg-hairline" />
        {action}
      </div>
    )}
    {children}
  </Reveal>
);

/** A block in the sidebar fact sheet: a small label over its content; the card divides the blocks. */
const AsideFrame: React.FC<FrameProps> = ({ title, children }) => (
  <div className="flex flex-col gap-sm py-md first:pt-0 last:pb-0">
    {title && <h3 className="text-2xs uppercase tracking-label text-muted">{title}</h3>}
    {children}
  </div>
);

interface FrameSwitchProps extends FrameProps {
  placement: BlockPlacement;
}

const Frame: React.FC<FrameSwitchProps> = ({ placement, ...props }) =>
  placement === "aside" ? <AsideFrame {...props} /> : <MainFrame {...props} />;

interface PersonLineProps {
  name: string;
  detail: string;
}

/** Avatar, name and one muted line: a collaborator or the source of a quote. */
const PersonLine: React.FC<PersonLineProps> = ({ name, detail }) => (
  <span className="flex items-center gap-sm">
    <Avatar name={name} size="lg" />
    <span className="flex flex-col">
      <span className="text-sm text-foreground transition-colors group-hover:text-brand-primary">{name}</span>
      <span className="text-xs text-muted">{detail}</span>
    </span>
  </span>
);

interface CompactItem {
  key: string;
  href: string;
  title: string;
  meta: string;
}

interface CompactListProps {
  items: CompactItem[];
}

/** Works or insights as a list of titled links: how card grids appear in the sidebar. */
const CompactList: React.FC<CompactListProps> = ({ items }) => (
  <ul className="flex flex-col gap-sm list-none">
    {items.map((item) => (
      <li key={item.key}>
        <NextLink href={item.href} className="group flex flex-col gap-2xs rounded-sm">
          <span className="text-sm text-foreground transition-colors group-hover:text-brand-primary">{item.title}</span>
          <span className="text-2xs uppercase tracking-label text-muted">{item.meta}</span>
        </NextLink>
      </li>
    ))}
  </ul>
);

interface BlockProps {
  block: ProfileBlockData;
  member: Member;
  placement: BlockPlacement;
}

const StatsBlock: React.FC<BlockProps> = ({ member, placement }) => (
  <Frame title="At a glance" placement={placement}>
    <StatList items={member.stats} columns={statColumns[placement]} layout={statLayout[placement]} />
  </Frame>
);

const AboutBlock: React.FC<BlockProps> = ({ member, placement }) => {
  const [lead, ...rest] = member.about;
  return (
    <Frame title="About" placement={placement}>
      <div className="flex flex-col gap-sm max-w-measure">
        {lead && <p className={cn("font-light text-foreground", leadSize[placement])}>{lead}</p>}
        {rest.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </Frame>
  );
};

const SkillsBlock: React.FC<BlockProps> = ({ member, placement }) => (
  <Frame title="Skills" placement={placement}>
    <ChipList>
      {member.skills.map((skill) => (
        <li key={skill}>
          <Chip label={skill} />
        </li>
      ))}
    </ChipList>
  </Frame>
);

const ExperienceBlock: React.FC<BlockProps> = ({ member, placement }) => (
  <Frame title="Experience" placement={placement}>
    <Timeline
      as="h4"
      items={member.experience.map((entry) => ({
        title: entry.role,
        subtitle: entry.organization,
        meta: entry.period,
        description: entry.summary,
      }))}
    />
  </Frame>
);

const LinksBlock: React.FC<BlockProps> = ({ member, placement }) => (
  <Frame title="Elsewhere" placement={placement}>
    <ul className="flex flex-wrap gap-x-md gap-y-xs list-none">
      {member.links.map((link) => (
        <li key={link.href}>
          <a href={link.href} className={quietLink}>
            {link.label}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  </Frame>
);

const CollaboratorsBlock: React.FC<BlockProps> = ({ member, placement }) => {
  const people = getMembers(member.collaborators);
  if (people.length === 0) return null;

  return (
    <Frame title="Works with" placement={placement}>
      <ul className={cn("grid gap-sm list-none", peopleGrid[placement])}>
        {people.map((person) => (
          <li key={person.slug}>
            <NextLink href={`/members/${person.slug}`} className="group inline-flex rounded-sm">
              <PersonLine name={person.name} detail={person.role} />
            </NextLink>
          </li>
        ))}
      </ul>
    </Frame>
  );
};

const OpenToEngagementsBlock: React.FC<BlockProps> = ({ block, member, placement }) => {
  if (block.type !== "open-to-engagements") return null;
  return (
    <Frame title="Open to engagements" placement={placement}>
      <p className="text-sm">{block.text}</p>
      <div>
        <Button asChild size="sm">
          <ContactLink member={member.slug} inquiry="consultation">
            Book a consultation
          </ContactLink>
        </Button>
      </div>
    </Frame>
  );
};

const workItem = (work: Work): CompactItem => ({
  key: work.slug,
  href: `/works/${work.slug}`,
  title: work.title,
  meta: `${work.client} · ${work.year}`,
});

const FeaturedWorkBlock: React.FC<BlockProps> = ({ block, placement }) => {
  const work = block.type === "featured-work" ? getWork(block.work) : undefined;
  if (!work) return null;
  return (
    <Frame title="Featured work" placement={placement}>
      {placement === "aside" ? <CompactList items={[workItem(work)]} /> : <WorkCard work={work} as="h4" />}
    </Frame>
  );
};

const WorksGridBlock: React.FC<BlockProps> = ({ block, member, placement }) => {
  const all = getWorksByMember(member.slug);
  const limit = block.type === "works-grid" ? block.limit : undefined;
  const works = all.slice(0, limit ?? all.length);
  const more = all.length > works.length;

  return (
    <Frame
      title="Works"
      placement={placement}
      action={
        more && (
          <NextLink href={`/members/${member.slug}/works`} className={quietLink}>
            All {all.length} works
            <ArrowRight size={14} aria-hidden="true" />
          </NextLink>
        )
      }
    >
      {works.length > 0 && placement === "aside" ? (
        <CompactList items={works.map(workItem)} />
      ) : works.length > 0 ? (
        <CardGrid columns={gridColumns[placement]}>
          {works.map((work) => (
            <WorkCard key={work.slug} work={work} as="h4" />
          ))}
        </CardGrid>
      ) : (
        <EmptyState as="h4" title="No works yet" description="Case studies appear here once an engagement is published." />
      )}
    </Frame>
  );
};

const InsightsListBlock: React.FC<BlockProps> = ({ block, member, placement }) => {
  const all = getInsightsByAuthor(member.slug);
  const limit = block.type === "insights-list" ? block.limit : undefined;
  const insights = all.slice(0, limit ?? all.length);

  return (
    <Frame title="Insights" placement={placement}>
      {insights.length > 0 && placement === "aside" ? (
        <CompactList
          items={insights.map((insight) => ({
            key: insight.slug,
            href: `/insights/${insight.slug}`,
            title: insight.title,
            meta: formatDate(insight.date),
          }))}
        />
      ) : insights.length > 0 ? (
        <CardGrid columns={gridColumns[placement]}>
          {insights.map((insight) => (
            <InsightCard key={insight.slug} insight={insight} as="h4" hideAuthor />
          ))}
        </CardGrid>
      ) : (
        <EmptyState as="h4" title="No insights yet" />
      )}
    </Frame>
  );
};

const TestimonialsBlock: React.FC<BlockProps> = ({ member, placement }) => {
  if (member.testimonials.length === 0) return null;
  return (
    <Frame title="What clients say" placement={placement}>
      <div className="flex flex-col gap-lg">
        {member.testimonials.map((testimonial) => (
          <figure key={testimonial.name} className="flex flex-col gap-md">
            <Quote size={24} className="text-brand-primary" aria-hidden="true" />
            <blockquote>
              <p className={cn("font-light text-foreground max-w-measure", quoteSize[placement])}>
                “{testimonial.text}”
              </p>
            </blockquote>
            <figcaption>
              <PersonLine name={testimonial.name} detail={testimonial.title} />
            </figcaption>
          </figure>
        ))}
      </div>
    </Frame>
  );
};

const ActivityBlock: React.FC<BlockProps> = ({ member, placement }) => (
  <Frame title="Recent activity" placement={placement}>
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
  </Frame>
);

const TextBlock: React.FC<BlockProps> = ({ block, placement }) => {
  if (block.type !== "text") return null;
  return (
    <Frame title={block.heading} placement={placement}>
      <p className="max-w-measure">{block.body}</p>
    </Frame>
  );
};

const MediaBlock: React.FC<BlockProps> = ({ block, placement }) => {
  if (block.type !== "media") return null;
  return (
    <Frame placement={placement}>
      <figure className="flex flex-col gap-xs">
        <div className="relative aspect-video overflow-hidden rounded-sm border border-hairline">
          <NextImage src={block.image} alt={block.caption ?? ""} fill sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
        </div>
        {block.caption && <figcaption className="text-sm text-muted">{block.caption}</figcaption>}
      </figure>
    </Frame>
  );
};

const QuoteBlock: React.FC<BlockProps> = ({ block, placement }) => {
  if (block.type !== "quote") return null;
  return (
    <Frame placement={placement}>
      <blockquote className="flex flex-col gap-md">
        <Quote size={24} className="text-brand-primary" aria-hidden="true" />
        <p className={cn("font-light text-foreground max-w-measure", pullQuoteSize[placement])}>“{block.text}”</p>
      </blockquote>
    </Frame>
  );
};

const TechnologiesBlock: React.FC<BlockProps> = ({ member, placement }) => {
  const items = getTechnologies(member);
  if (items.length === 0) return null;
  return (
    <Frame title="Technology" placement={placement}>
      <MeterList items={toMeters(items)} />
    </Frame>
  );
};

const IndustriesBlock: React.FC<BlockProps> = ({ member, placement }) => {
  const items = getIndustries(member);
  if (items.length === 0) return null;
  return (
    <Frame title="Industries" placement={placement}>
      <MeterList items={toMeters(items)} />
    </Frame>
  );
};

const LadderBlock: React.FC<BlockProps> = ({ member, placement }) => (
  <Frame title="Engineering ladder" placement={placement}>
    <RadarChart axes={ladderChart(member)} label={`${member.name}'s engineering ladder`} />
  </Frame>
);

const FaqBlock: React.FC<BlockProps> = ({ block, member, placement }) => {
  if (block.type !== "faq") return null;
  const items = block.items ?? member.faq ?? [];
  if (items.length === 0) return null;
  return (
    <Frame title={block.heading ?? "Questions"} placement={placement}>
      <FaqList items={items} as="h4" />
    </Frame>
  );
};

const GalleryBlock: React.FC<BlockProps> = ({ block, placement }) => {
  if (block.type !== "gallery" || block.images.length === 0) return null;
  return (
    <Frame title={block.heading} placement={placement}>
      <ul className={cn("grid gap-md list-none", galleryGrid[placement])}>
        {block.images.map((item) => (
          <li key={item.image}>
            <figure className="flex flex-col gap-xs">
              <div className="relative aspect-4/3 overflow-hidden rounded-sm border border-hairline">
                <NextImage src={item.image} alt={item.caption ?? ""} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
              </div>
              {item.caption && <figcaption className="text-sm text-muted">{item.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
    </Frame>
  );
};

const VideoBlock: React.FC<BlockProps> = ({ block, placement }) => {
  if (block.type !== "video") return null;
  return (
    <Frame title={block.heading} placement={placement}>
      <figure className="flex flex-col gap-xs">
        <Video src={block.src} thumbnail={block.poster} controls playsInline className="aspect-video w-full rounded-sm border border-hairline object-cover" />
        {block.caption && <figcaption className="text-sm text-muted">{block.caption}</figcaption>}
      </figure>
    </Frame>
  );
};

const StepsBlock: React.FC<BlockProps> = ({ block, placement }) => {
  if (block.type !== "steps") return null;
  return (
    <Frame title={block.heading} placement={placement}>
      {placement === "aside" ? (
        <ol className="flex flex-col gap-sm list-none">
          {block.items.map((item, index) => (
            <li key={item.title} className="flex flex-col gap-2xs">
              <span className="text-2xs tracking-label text-brand-primary tabular-nums">{String(index + 1).padStart(2, "0")}</span>
              <span className="text-sm text-foreground">{item.title}</span>
              <span className="text-sm text-foreground-light">{item.description}</span>
            </li>
          ))}
        </ol>
      ) : (
        <StepList items={block.items} columns={evenSteps(block.items.length, stepColumns[placement])} as="h4" />
      )}
    </Frame>
  );
};

const principleGrid: Record<BlockPlacement, string> = {
  main: "md:grid-cols-2",
  aside: "",
  full: "md:grid-cols-2 lg:grid-cols-3",
  column: "",
};

/** Working principles: a title over a short statement, each under a hairline, in a grid. */
const PrinciplesBlock: React.FC<BlockProps> = ({ block, placement }) => {
  if (block.type !== "principles") return null;
  return (
    <Frame title={block.heading ?? "Principles"} placement={placement}>
      <ul className={cn("grid gap-x-xl gap-y-lg list-none", principleGrid[placement])}>
        {block.items.map((item) => (
          <li key={item.title} className="flex flex-col gap-xs border-t border-hairline pt-sm">
            <h4 className={cn(placement === "aside" ? "text-base" : "text-xl")}>{item.title}</h4>
            <p className="text-sm text-foreground-light max-w-measure">{item.description}</p>
          </li>
        ))}
      </ul>
    </Frame>
  );
};

/** Layout: two columns of blocks. In the sidebar the columns stack. */
const ColumnsBlock: React.FC<BlockProps> = ({ block, member, placement }) => {
  if (block.type !== "columns") return null;
  const inner = placement === "aside" ? "aside" : "column";
  return (
    <div className="grid gap-xl md:grid-cols-2">
      {block.columns.map((column, columnIndex) => (
        <div key={columnIndex} className="flex flex-col gap-xl">
          {column.map((item, index) => (
            <ProfileBlock key={index} block={item} member={member} placement={inner} />
          ))}
        </div>
      ))}
    </div>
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
  technologies: TechnologiesBlock,
  industries: IndustriesBlock,
  ladder: LadderBlock,
  faq: FaqBlock,
  gallery: GalleryBlock,
  video: VideoBlock,
  steps: StepsBlock,
  principles: PrinciplesBlock,
  columns: ColumnsBlock,
};

function ProfileBlock({ block, member, placement }: ProfileBlockProps) {
  const Block = registry[block.type];
  return <Block block={block} member={member} placement={placement} />;
}

export default ProfileBlock;
export type { BlockPlacement };
