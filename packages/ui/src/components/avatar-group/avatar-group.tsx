import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { DefaultLink, type LinkComponent } from "../../lib/link";
import { Avatar } from "../avatar";

const avatarGroupItemVariants = cva("", {
  variants: {
    size: {
      sm: "size-8 text-xs",
      md: "size-10 text-sm",
      lg: "size-12 text-base",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

interface AvatarGroupPerson {
  name: string;
  src?: string;
  /** Profile link. The avatar becomes a link named after the person. */
  href?: string;
}

interface AvatarGroupProps extends VariantProps<typeof avatarGroupItemVariants> {
  people: AvatarGroupPerson[];
  /** Avatars shown before the "+N" counter. */
  max?: number;
  linkComponent?: LinkComponent;
  className?: string;
}

/** Overlapping avatars for a team or a set of collaborators. */
const AvatarGroup: React.FC<AvatarGroupProps> = ({
  people,
  max = 5,
  size,
  linkComponent: Link = DefaultLink,
  className,
}) => {
  const shown = people.slice(0, max);
  const rest = people.length - shown.length;
  const itemClass = avatarGroupItemVariants({ size });

  return (
    <ul className={cn("flex items-center -space-x-xs list-none", className)}>
      {shown.map((person) => (
        <li key={person.name} className="flex">
          {person.href ? (
            <Link href={person.href} className="flex rounded-full">
              <Avatar name={person.name} src={person.src} className={itemClass} />
            </Link>
          ) : (
            <Avatar name={person.name} src={person.src} className={itemClass} />
          )}
        </li>
      ))}
      {rest > 0 && (
        <li className="flex">
          <span
            className={cn(
              "inline-flex items-center justify-center rounded-full border border-hairline bg-background-elevated text-foreground-light",
              itemClass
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

export { AvatarGroup, avatarGroupItemVariants };
export type { AvatarGroupProps, AvatarGroupPerson };
