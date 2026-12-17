import { cn } from "../../lib/utils";
import type { CardHeadingLevel } from "./card-content";

interface CardSectionProps {
  title: React.ReactNode;
  /** Heading element for the title. The visual size stays `text-xl`. */
  as?: CardHeadingLevel;
  children: React.ReactNode;
  className?: string;
}

/**
 * A titled part of a card. Consecutive sections are split by a hairline rule,
 * so a card with two sections needs no divider markup.
 */
const CardSection: React.FC<CardSectionProps> = ({ title, as: Heading = "h3", children, className }) => {
  return (
    <div
      className={cn(
        "flex flex-col gap-sm [&+&]:border-t [&+&]:border-hairline [&+&]:pt-md",
        className
      )}
    >
      <Heading className="text-xl">{title}</Heading>
      {children}
    </div>
  );
};

export { CardSection };
export type { CardSectionProps };
