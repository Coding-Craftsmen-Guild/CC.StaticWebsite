import { cn } from "../../lib/utils";
import { DefaultLink, type LinkComponent } from "../../lib/link";

interface HeaderLogoProps {
  component: React.ComponentType<{ className?: string }>;
  /** Text shown next to the logo. Omit for a logo-only mark; then give the logo image a meaningful alt. */
  title?: string;
  href?: string;
  linkComponent?: LinkComponent;
  className?: string;
}

const HeaderLogo: React.FC<HeaderLogoProps> = ({
  component: Component,
  title,
  href = "/",
  linkComponent: Link = DefaultLink,
  className,
}) => {
  return (
    <Link href={href} className={cn("flex shrink-0 items-center gap-xs rounded-md", className)}>
      <Component className="h-10 w-auto" />
      {title && <span className="text-base text-foreground font-semibold">{title}</span>}
    </Link>
  );
};

export { HeaderLogo };
export type { HeaderLogoProps };
