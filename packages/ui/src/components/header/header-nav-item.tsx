import { ChevronDown } from "lucide-react";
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

interface HeaderNavDropdownItem {
  label: string;
  href: string;
  description?: string;
}

interface HeaderNavItemProps {
  label: string;
  href?: string;
  items?: HeaderNavDropdownItem[];
  linkComponent?: React.ComponentType<{
    href: string;
    className?: string;
    children: React.ReactNode;
  }>;
  className?: string;
}

const HeaderNavItem: React.FC<HeaderNavItemProps> = ({
  label,
  href = "#",
  items,
  linkComponent: LinkComponent = defaultLinkComponent,
  className,
}) => {
  return (
    <div className={cn("relative group", className)}>
      <LinkComponent
        href={href}
        className="flex items-center gap-[4px] px-sm py-xs text-sm text-foreground-light hover:text-foreground transition-colors rounded-md hover:bg-brand-primary/10"
      >
        {label}
        {items && <ChevronDown size={14} className="opacity-60 group-hover:opacity-100 transition-opacity" />}
      </LinkComponent>

      {items && (
        <div className="absolute top-full left-0 pt-xs hidden group-hover:block z-50">
          <div className="bg-background/90 backdrop-blur-sm border border-brand-primary/30 rounded-md p-xs min-w-[180px] flex flex-col gap-[2px]">
            {items.map((item) => (
              <LinkComponent
                key={item.href}
                href={item.href}
                className="flex flex-col px-sm py-xs rounded-sm hover:bg-brand-primary/10 transition-colors"
              >
                <span className="text-sm text-foreground">{item.label}</span>
                {item.description && (
                  <span className="text-xs text-foreground-light/70">{item.description}</span>
                )}
              </LinkComponent>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export { HeaderNavItem };
export type { HeaderNavItemProps, HeaderNavDropdownItem };
