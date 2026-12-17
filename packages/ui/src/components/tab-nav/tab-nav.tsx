import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { DefaultLink, type LinkComponent } from "../../lib/link";

// Tabs as links: each tab is its own URL, so the current one is a page
// (aria-current="page"), not an ARIA tab panel.
const tabNavLinkVariants = cva(
  "inline-flex items-center h-control-md whitespace-nowrap border-b text-sm transition-colors duration-200",
  {
    variants: {
      current: {
        true: "border-brand-primary text-foreground",
        false: "border-transparent text-foreground-light hover:text-foreground",
      },
    },
    defaultVariants: {
      current: false,
    },
  }
);

interface TabNavItem {
  label: string;
  href: string;
  current?: boolean;
}

interface TabNavProps {
  items: TabNavItem[];
  /** Accessible name of the navigation landmark. */
  label: string;
  linkComponent?: LinkComponent;
  /** Content at the end of the bar, e.g. the main action. */
  actions?: React.ReactNode;
  className?: string;
}

const TabNav: React.FC<TabNavProps> = ({
  items,
  label,
  linkComponent: Link = DefaultLink,
  actions,
  className,
}) => {
  return (
    <div
      className={cn(
        "flex flex-col gap-y-sm md:flex-row md:items-center md:justify-between md:gap-x-md border-b border-hairline",
        className
      )}
    >
      {/* -mb-px lays the current tab's underline over the bar's hairline; md:self-end keeps it
          there when the actions sit beside the tabs. The strip scrolls without a visible bar. */}
      <nav aria-label={label} className="-mb-px overflow-x-auto scrollbar-none md:self-end">
        <ul className="flex gap-md list-none">
          {items.map((item) => (
            <li key={item.href} className="flex">
              <Link
                href={item.href}
                aria-current={item.current ? "page" : undefined}
                className={tabNavLinkVariants({ current: Boolean(item.current) })}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {actions && <div className="flex items-center gap-sm pb-sm md:pb-xs">{actions}</div>}
    </div>
  );
};

export { TabNav, tabNavLinkVariants };
export type { TabNavProps, TabNavItem };
