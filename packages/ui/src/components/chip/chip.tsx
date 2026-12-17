import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { DefaultLink, type LinkComponent } from "../../lib/link";

// A small outlined label for skills and keywords. With `href` it is a link,
// used for filters: `selected` marks the active filter (aria-current).
const chipVariants = cva(
  "inline-flex items-center w-fit rounded-sm border transition-colors duration-200",
  {
    variants: {
      size: {
        sm: "px-xs py-2xs text-xs",
        // Filter links: a full touch target.
        md: "min-h-control-sm px-sm text-sm",
      },
      selected: {
        true: "border-brand-primary text-brand-primary",
        false: "border-hairline text-foreground-light",
      },
      interactive: {
        true: "hover:border-brand-primary/80 hover:text-foreground",
        false: "",
      },
    },
    defaultVariants: {
      size: "sm",
      selected: false,
      interactive: false,
    },
  }
);

interface ChipProps extends Pick<VariantProps<typeof chipVariants>, "size"> {
  label: string;
  /** Destination. Without it the chip is plain text. */
  href?: string;
  /** The current filter. Only meaningful with `href`. */
  selected?: boolean;
  linkComponent?: LinkComponent;
  className?: string;
}

const Chip: React.FC<ChipProps> = ({
  label,
  href,
  selected = false,
  size,
  linkComponent: Link = DefaultLink,
  className,
}) => {
  if (!href) {
    return <span className={cn(chipVariants({ size, selected: false }), className)}>{label}</span>;
  }

  return (
    <Link
      href={href}
      aria-current={selected ? "page" : undefined}
      className={cn(chipVariants({ size, selected, interactive: !selected }), className)}
    >
      {label}
    </Link>
  );
};

interface ChipListProps {
  children: React.ReactNode;
  /** Accessible name when the list is a set of filters. */
  label?: string;
  className?: string;
}

/** A wrapping list of chips. With `label` it renders as a navigation landmark for filters. */
const ChipList: React.FC<ChipListProps> = ({ children, label, className }) => {
  const list = <ul className={cn("flex flex-wrap gap-xs list-none", className)}>{children}</ul>;
  return label ? <nav aria-label={label}>{list}</nav> : list;
};

export { Chip, ChipList, chipVariants };
export type { ChipProps, ChipListProps };
