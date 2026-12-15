import { cn } from "../../lib/utils";

type CardHeadingLevel = "h2" | "h3" | "h4" | "h5";

interface CardContentProps {
  title?: string;
  description?: string;
  /** Heading element for the title. Pick the level that fits the page outline; the visual size stays the same. */
  as?: CardHeadingLevel;
  className?: string;
}

const CardContent: React.FC<CardContentProps> = ({ title, description, as: Heading = "h3", className }) => {
  return (
    <div className={cn("flex flex-col gap-xs", className)}>
      {title && <Heading className="text-xl">{title}</Heading>}
      {description && <p className="text-sm">{description}</p>}
    </div>
  );
};

export { CardContent };
export type { CardContentProps, CardHeadingLevel };
