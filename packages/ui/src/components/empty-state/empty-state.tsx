import { cn } from "../../lib/utils";

interface EmptyStateProps {
  title: string;
  description?: string;
  /** A decorative icon above the title. */
  icon?: React.ReactNode;
  /** A way forward, e.g. a link that clears the filter. */
  action?: React.ReactNode;
  /** Heading element for the title. The visual size stays `text-xl`. */
  as?: "h2" | "h3" | "h4";
  className?: string;
}

/** Shown in place of a listing that has nothing to show. */
const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  icon,
  action,
  as: Heading = "h2",
  className,
}) => {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-sm rounded-sm border border-hairline px-md py-xl text-center",
        className
      )}
    >
      {icon && (
        <div aria-hidden="true" className="text-brand-primary">
          {icon}
        </div>
      )}
      <Heading className="text-xl">{title}</Heading>
      {description && <p className="max-w-measure text-sm">{description}</p>}
      {action}
    </div>
  );
};

export { EmptyState };
export type { EmptyStateProps };
