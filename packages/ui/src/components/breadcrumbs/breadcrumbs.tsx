import React from "react";
import { cn } from "../../lib/utils";

const defaultLinkComponent: React.ComponentType<{
  href: string;
  className?: string;
  children: React.ReactNode;
}> = ({ href, className, children }) => (
  <a href={href} className={className}>
    {children}
  </a>
);

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  linkComponent?: React.ComponentType<{
    href: string;
    className?: string;
    children: React.ReactNode;
  }>;
  className?: string;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  linkComponent: LinkComponent = defaultLinkComponent,
  className,
}) => {
  return (
    <nav aria-label="Breadcrumb" className={cn("flex items-center gap-xs text-sm text-foreground-light", className)}>
      {items.map((item, i) => (
        <React.Fragment key={i}>
          {i > 0 && (
            <span className="text-foreground-light/50" aria-hidden="true">/</span>
          )}
          {item.href ? (
            <LinkComponent
              href={item.href}
              className="hover:text-foreground transition-colors"
            >
              {item.label}
            </LinkComponent>
          ) : (
            <span className="text-foreground">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export { Breadcrumbs };
export type { BreadcrumbsProps, BreadcrumbItem };
