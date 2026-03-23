import { cn } from "../../lib/utils";

interface FooterLink {
  label: string;
  href: string;
}

const defaultLinkComponent: React.ComponentType<{
  href: string;
  className?: string;
  children: React.ReactNode;
}> = ({ href, className, children }) => (
  <a href={href} className={className}>
    {children}
  </a>
);

interface FooterLinksProps {
  title: string;
  links: FooterLink[];
  linkComponent?: React.ComponentType<{
    href: string;
    className?: string;
    children: React.ReactNode;
  }>;
  className?: string;
}

const FooterLinks: React.FC<FooterLinksProps> = ({
  title,
  links,
  linkComponent: LinkComponent = defaultLinkComponent,
  className,
}) => {
  return (
    <div className={cn("flex flex-col gap-xs", className)}>
      <h5>{title}</h5>
      <ul className="flex flex-col gap-xs list-none">
        {links.map((link) => (
          <li key={link.href}>
            <LinkComponent
              href={link.href}
              className="text-sm text-foreground-light hover:text-foreground transition-colors"
            >
              {link.label}
            </LinkComponent>
          </li>
        ))}
      </ul>
    </div>
  );
};

export { FooterLinks };
export type { FooterLinksProps, FooterLink };
