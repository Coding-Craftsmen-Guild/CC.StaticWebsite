import NextLink from "next/link";
import { Card, CardContent, CardCtaLink, CardIcon } from "@repo/ui";
import type { CardHeadingLevel } from "@repo/ui";
import type { Craft } from "../../../data/types";

interface CraftCardProps {
  craft: Craft;
  as?: CardHeadingLevel;
  className?: string;
}

/** One of the guild's crafts: icon, name and one-line summary. */
const CraftCard: React.FC<CraftCardProps> = ({ craft, as, className }) => {
  const Icon = craft.icon;

  return (
    <Card interactive className={className}>
      <CardIcon>
        <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
      </CardIcon>
      <CardContent as={as} title={craft.name} description={craft.summary} />
      <CardCtaLink
        label="Explore the craft"
        href={`/crafts/${craft.slug}`}
        context={craft.name}
        linkComponent={NextLink}
      />
    </Card>
  );
};

export default CraftCard;
