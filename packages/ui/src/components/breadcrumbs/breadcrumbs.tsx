import React from "react";
import { cn } from "../../lib/utils";
import { DefaultLink, type LinkComponent } from "../../lib/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  /** The last item is the current page: it renders as text with `aria-current="page"`. */
  items: BreadcrumbItem[];
  linkComponent?: LinkComponent;
  className?: string;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  linkComponent: Link = DefaultLink,
  className,
}) => {
  return (
    <nav aria-label="Breadcrumb" className={cn("text-sm text-foreground-light", className)}>
      <ol className="flex flex-wrap items-center gap-xs list-none">
        {items.map((item, i) => {
          const isCurrent = i === items.length - 1;
          return (
            <li key={`${item.label}-${item.href ?? i}`} className="flex items-center gap-xs">
              {i > 0 && (
                <span className="text-muted" aria-hidden="true">/</span>
              )}
              {item.href && !isCurrent ? (
                <Link href={item.href} className="inline-flex min-h-control-xs items-center text-sm hover:text-foreground transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className="text-foreground" aria-current={isCurrent ? "page" : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export { Breadcrumbs };
export type { BreadcrumbsProps, BreadcrumbItem };
