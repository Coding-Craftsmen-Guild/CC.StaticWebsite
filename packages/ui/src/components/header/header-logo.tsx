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

interface HeaderLogoProps {
  component: React.ComponentType<{ className?: string }>;
  title: string;
  href?: string;
  linkComponent?: React.ComponentType<{
    href: string;
    className?: string;
    children: React.ReactNode;
  }>;
  className?: string;
}

const HeaderLogo: React.FC<HeaderLogoProps> = ({
  component: Component,
  title,
  href = "/",
  linkComponent: LinkComponent = defaultLinkComponent,
  className,
}) => {
  return (
    <LinkComponent href={href} className={cn("flex items-center gap-xs", className)}>
      <Component className="h-10 w-auto" />
      <span className="text-base text-foreground font-semibold">{title}</span>
    </LinkComponent>
  );
};

export { HeaderLogo };
export type { HeaderLogoProps };
