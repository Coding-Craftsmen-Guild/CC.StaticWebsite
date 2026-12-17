import NextLink from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { Avatar, Badge, Card, CardCtaLink, Chip, ChipList } from "@repo/ui";
import type { CardHeadingLevel } from "@repo/ui";
import { availabilityLabel, getCraft } from "../../../data/queries";
import type { Availability, Member } from "../../../data/types";

const memberCardBodyVariants = cva("flex gap-md", {
  variants: {
    layout: {
      grid: "flex-col",
      // List rows: identity left, bio and skills right, from md.
      list: "flex-col md:flex-row md:items-start md:gap-xl",
    },
  },
  defaultVariants: {
    layout: "grid",
  },
});

const memberCardIdentityVariants = cva("flex items-center gap-md", {
  variants: {
    layout: {
      grid: "",
      list: "md:w-1/3 md:shrink-0",
    },
  },
  defaultVariants: {
    layout: "grid",
  },
});

interface MemberCardProps extends VariantProps<typeof memberCardBodyVariants> {
  member: Member;
  as?: CardHeadingLevel;
  className?: string;
}

const availabilityTone: Record<Availability, "positive" | "accent" | "neutral"> = {
  available: "positive",
  limited: "accent",
  booked: "neutral",
};

/** A guild member: avatar, name, role, craft, availability, bio and top skills. */
const MemberCard: React.FC<MemberCardProps> = ({ member, layout, as: Heading = "h3", className }) => {
  const craft = getCraft(member.craft);

  return (
    <Card interactive className={className}>
      <div className={memberCardBodyVariants({ layout })}>
        <div className={memberCardIdentityVariants({ layout })}>
          <Avatar name={member.name} className="size-16 text-lg" />
          <div className="flex flex-col gap-2xs min-w-0">
            <Heading className="text-xl">{member.name}</Heading>
            <p className="text-xs uppercase tracking-label text-muted">{member.role}</p>
            {craft && <p className="text-sm text-brand-primary">{craft.name}</p>}
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-sm">
          <Badge label={availabilityLabel[member.availability]} tone={availabilityTone[member.availability]} />
          <p className="text-sm">{member.bio}</p>
          <ChipList>
            {member.skills.slice(0, 4).map((skill) => (
              <li key={skill}>
                <Chip label={skill} />
              </li>
            ))}
          </ChipList>
        </div>
      </div>
      <CardCtaLink
        label="View profile"
        href={`/members/${member.slug}`}
        context={member.name}
        linkComponent={NextLink}
      />
    </Card>
  );
};

export default MemberCard;
export { availabilityTone };
