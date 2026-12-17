import NextLink from "next/link";
import { Card, CardContent, CardCtaLink, CardImage, Tag } from "@repo/ui";
import type { CardHeadingLevel } from "@repo/ui";
import { getCraft } from "../../../data/queries";
import type { Work } from "../../../data/types";
import GuildEmblem from "../../guild-emblem";

interface WorkCardProps {
  work: Work;
  as?: CardHeadingLevel;
  className?: string;
}

const imageFallback = <GuildEmblem className="h-16" />;

/** A guild work (case study): image, lead craft, title, summary, client and year. */
const WorkCard: React.FC<WorkCardProps> = ({ work, as, className }) => {
  const craft = work.crafts[0] ? getCraft(work.crafts[0]) : undefined;

  return (
    <Card interactive className={className}>
      {craft && (
        <div className="absolute left-lg top-lg z-10 pointer-events-none">
          <Tag variant="small" label={craft.name} />
        </div>
      )}
      <CardImage src={work.image} fallback={imageFallback} />
      <p className="text-2xs uppercase tracking-label text-muted">
        {work.client} · {work.year}
      </p>
      <CardContent as={as} title={work.title} description={work.summary} />
      <CardCtaLink
        label="Read the case study"
        href={`/works/${work.slug}`}
        context={work.title}
        linkComponent={NextLink}
      />
    </Card>
  );
};

export default WorkCard;
