import NextLink from "next/link";
import { Avatar, Card, CardContent, CardCtaLink, CardImage, Tag } from "@repo/ui";
import type { CardHeadingLevel } from "@repo/ui";
import { formatDate, getCraft, getMember } from "../../../data/queries";
import type { Insight } from "../../../data/types";
import GuildEmblem from "../../guild-emblem";

interface InsightCardProps {
  insight: Insight;
  as?: CardHeadingLevel;
  /** Hide the author line, e.g. on the author's own profile. */
  hideAuthor?: boolean;
  className?: string;
}

const imageFallback = <GuildEmblem className="h-16" />;

/** A blog post: image, craft, date and reading time, title, excerpt and author. */
const InsightCard: React.FC<InsightCardProps> = ({ insight, as, hideAuthor = false, className }) => {
  const craft = getCraft(insight.craft);
  const author = getMember(insight.author);

  return (
    <Card interactive className={className}>
      {craft && (
        <div className="absolute left-lg top-lg z-10 pointer-events-none">
          <Tag variant="small" label={craft.name} />
        </div>
      )}
      <CardImage src={insight.image} fallback={imageFallback} />
      <p className="text-2xs uppercase tracking-label text-muted">
        <time dateTime={insight.date}>{formatDate(insight.date)}</time> · {insight.readingMinutes} min read
      </p>
      <CardContent as={as} title={insight.title} description={insight.excerpt} />
      {!hideAuthor && author && (
        <div className="flex items-center gap-xs">
          <Avatar name={author.name} className="size-8 text-xs" />
          <p className="text-sm text-foreground-light">{author.name}</p>
        </div>
      )}
      <CardCtaLink
        label="Read the insight"
        href={`/insights/${insight.slug}`}
        context={insight.title}
        linkComponent={NextLink}
      />
    </Card>
  );
};

export default InsightCard;
