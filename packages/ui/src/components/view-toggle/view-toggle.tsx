import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { DefaultLink, type LinkComponent } from "../../lib/link";

const viewToggleLinkVariants = cva(
  "inline-flex items-center gap-xs h-control-sm px-sm text-sm transition-colors duration-200",
  {
    variants: {
      current: {
        true: "bg-background-elevated text-foreground",
        false: "text-foreground-light hover:text-foreground",
      },
    },
    defaultVariants: {
      current: false,
    },
  }
);

interface ViewToggleOption {
  label: string;
  href: string;
  icon?: React.ReactNode;
  current?: boolean;
}

interface ViewToggleProps {
  options: ViewToggleOption[];
  /** Accessible name, e.g. "Layout". */
  label: string;
  linkComponent?: LinkComponent;
  className?: string;
}

/** Switches a listing between layouts (grid, list). Each option is a link with its own URL. */
const ViewToggle: React.FC<ViewToggleProps> = ({
  options,
  label,
  linkComponent: Link = DefaultLink,
  className,
}) => {
  return (
    <nav aria-label={label} className={cn("w-fit", className)}>
      <ul className="flex list-none rounded-sm border border-hairline overflow-hidden">
        {options.map((option) => (
          <li key={option.href} className="flex">
            <Link
              href={option.href}
              aria-current={option.current ? "page" : undefined}
              className={viewToggleLinkVariants({ current: Boolean(option.current) })}
            >
              {option.icon}
              {option.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export { ViewToggle, viewToggleLinkVariants };
export type { ViewToggleProps, ViewToggleOption };
