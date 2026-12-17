import { cn } from "../../lib/utils";
import { DefaultLink, type LinkComponent } from "../../lib/link";
import { Avatar, avatarVariants, type AvatarSize } from "../avatar";

// The group's three sizes, on the Avatar scale. The "+N" counter takes the same size.
const groupSizes = { sm: "xs", md: "md", lg: "lg" } as const satisfies Record<string, AvatarSize>;

interface AvatarGroupPerson {
  name: string;
  src?: string;
  /** Profile link. The avatar becomes a link named after the person. */
  href?: string;
}

interface AvatarGroupProps {
  people: AvatarGroupPerson[];
  /** Avatars shown before the "+N" counter. */
  max?: number;
  size?: keyof typeof groupSizes;
  linkComponent?: LinkComponent;
  className?: string;
}

/** Overlapping avatars for a team or a set of collaborators. */
const AvatarGroup: React.FC<AvatarGroupProps> = ({
  people,
  max = 5,
  size = "md",
  linkComponent: Link = DefaultLink,
  className,
}) => {
  const shown = people.slice(0, max);
  const rest = people.length - shown.length;
  const avatarSize = groupSizes[size];

  return (
    <ul className={cn("flex items-center -space-x-xs list-none", className)}>
      {shown.map((person) => (
        <li key={person.name} className="flex">
          {person.href ? (
            <Link href={person.href} className="flex rounded-full">
              <Avatar name={person.name} src={person.src} size={avatarSize} />
            </Link>
          ) : (
            <Avatar name={person.name} src={person.src} size={avatarSize} />
          )}
        </li>
      ))}
      {rest > 0 && (
        <li className="flex">
          <span
            className={cn(
              avatarVariants({ size: avatarSize }),
              "bg-background-elevated text-foreground-light font-normal"
            )}
          >
            +{rest}
            <span className="sr-only"> more</span>
          </span>
        </li>
      )}
    </ul>
  );
};

export { AvatarGroup };
export type { AvatarGroupProps, AvatarGroupPerson };
