import { cn } from "../../lib/utils";
import { DefaultLink, type LinkComponent } from "../../lib/link";

interface FooterLink {
  label: string;
  href: string;
}

interface FooterLinksProps {
  title: string;
  links: FooterLink[];
  /** Heading element for the title. The visual size stays `text-lg`. */
  as?: "h2" | "h3" | "h4" | "h5";
  linkComponent?: LinkComponent;
  className?: string;
}

const FooterLinks: React.FC<FooterLinksProps> = ({
  title,
  links,
  as: Heading = "h3",
  linkComponent: Link = DefaultLink,
  className,
}) => {
  return (
    <div className={cn("flex flex-col gap-xs", className)}>
      <Heading className="text-lg">{title}</Heading>
      <ul className="flex flex-col gap-xs list-none">
        {links.map((link) => (
          <li key={`${link.label}-${link.href}`}>
            <Link
              href={link.href}
              className="inline-flex min-h-control-xs items-center text-sm text-foreground-light hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export { FooterLinks };
export type { FooterLinksProps, FooterLink };
