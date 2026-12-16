import { cn } from "../../lib/utils";

interface FooterLogoProps {
  component: React.ComponentType<{ className?: string }>;
  /** Wordmark next to the mark. Omit for a mark-only logo and pass `label`. */
  title?: string;
  /** Accessible name when there is no visible `title`. */
  label?: string;
  className?: string;
}

const FooterLogo: React.FC<FooterLogoProps> = ({ component: Component, title, label, className }) => {
  return (
    <div className={cn("flex items-center gap-sm", className)}>
      <Component className="h-8 w-auto" />
      {!title && label && <span className="sr-only">{label}</span>}
      {title && (
        <span className="text-xs font-medium uppercase tracking-label text-foreground">{title}</span>
      )}
    </div>
  );
};

export { FooterLogo };
export type { FooterLogoProps };
