import { ArrowRightIcon } from "lucide-react";
import { cn } from "../../lib/utils";

interface CardCtaLinkProps {
  label?: string;
  href?: string;
  className?: string;
}

const CardCtaLink: React.FC<CardCtaLinkProps> = ({ label = "Explore", className }) => (
  <span
    className={cn(
      "flex items-center gap-xs justify-end text-sm mt-auto",
      "text-brand-primary",
      "hover:text-brand-primary-light transition-colors duration-200",
      className
    )}
  >
    {label}
    <ArrowRightIcon size={15} />
  </span>
);

export { CardCtaLink };
export type { CardCtaLinkProps };
