import { cn } from "../../lib/utils";
import { DefaultLink, type LinkComponent } from "../../lib/link";

interface HeaderLogoProps {
  component: React.ComponentType<{ className?: string }>;
  /** Wordmark next to the mark, set in wide-tracked caps. Omit for a mark-only logo; then give the mark an accessible name. */
  title?: string;
  /** Second, quieter line of the wordmark, set in lowercase. */
  subtitle?: string;
  href?: string;
  linkComponent?: LinkComponent;
  className?: string;
}

const HeaderLogo: React.FC<HeaderLogoProps> = ({
  component: Component,
  title,
  subtitle,
  href = "/",
  linkComponent: Link = DefaultLink,
  className,
}) => {
  return (
    <Link href={href} className={cn("flex shrink-0 items-center gap-sm rounded-sm", className)}>
      <Component className="h-10 w-auto" />
      {title && (
        <span className="flex flex-col gap-2xs leading-none">
          <span className="text-xs leading-none font-medium uppercase tracking-label text-foreground">{title}</span>
          {subtitle && (
            <span className="text-xs leading-none lowercase tracking-label text-muted">{subtitle}</span>
          )}
        </span>
      )}
    </Link>
  );
};

export { HeaderLogo };
export type { HeaderLogoProps };
