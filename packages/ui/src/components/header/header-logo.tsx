import { cn } from "../../lib/utils";
import { DefaultLink, type LinkComponent } from "../../lib/link";

interface HeaderLogoProps {
  component: React.ComponentType<{ className?: string }>;
  /** Wordmark next to the mark, set in wide-tracked caps. Omit for a mark-only logo and pass `label`. */
  title?: string;
  /** Second, quieter line of the wordmark, set in lowercase. */
  subtitle?: string;
  /** Accessible name of the link when there is no visible `title`. */
  label?: string;
  href?: string;
  linkComponent?: LinkComponent;
  className?: string;
}

const HeaderLogo: React.FC<HeaderLogoProps> = ({
  component: Component,
  title,
  subtitle,
  label,
  href = "/",
  linkComponent: Link = DefaultLink,
  className,
}) => {
  return (
    <Link href={href} className={cn("flex shrink-0 items-center gap-sm rounded-sm", className)}>
      <Component className="h-10 w-auto" />
      {!title && label && <span className="sr-only">{label}</span>}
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
