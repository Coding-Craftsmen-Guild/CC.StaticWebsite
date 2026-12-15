import { ArrowRightIcon } from "lucide-react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { DefaultLink, type LinkComponent } from "../../lib/link";

const cardCtaLinkVariants = cva(
  "flex items-center gap-xs justify-end text-sm mt-auto text-brand-primary transition-colors duration-200",
  {
    variants: {
      // stretched: the link's hit area covers the whole parent Card (Card is `relative`).
      stretched: {
        true: "after:absolute after:inset-0 after:rounded-lg hover:text-brand-primary-light",
        false: "hover:text-brand-primary-light",
      },
    },
    defaultVariants: {
      stretched: true,
    },
  }
);

interface CardCtaLinkProps {
  label?: string;
  /** Destination. Without it the CTA renders as plain text. */
  href?: string;
  /** Extra text for screen readers, e.g. the card title, so "Explore" links are distinct. */
  context?: string;
  /** Make the whole parent Card clickable. Default true. */
  stretched?: boolean;
  linkComponent?: LinkComponent;
  className?: string;
}

const CardCtaLink: React.FC<CardCtaLinkProps> = ({
  label = "Explore",
  href,
  context,
  stretched = true,
  linkComponent: Link = DefaultLink,
  className,
}) => {
  const content = (
    <>
      {label}
      {context && <span className="sr-only">: {context}</span>}
      <ArrowRightIcon size={15} aria-hidden="true" />
    </>
  );

  if (!href) {
    return (
      <span className={cn(cardCtaLinkVariants({ stretched: false }), className)}>{content}</span>
    );
  }

  return (
    <Link href={href} className={cn(cardCtaLinkVariants({ stretched }), className)}>
      {content}
    </Link>
  );
};

export { CardCtaLink, cardCtaLinkVariants };
export type { CardCtaLinkProps };
