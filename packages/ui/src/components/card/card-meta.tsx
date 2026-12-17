import { cn } from "../../lib/utils";

interface CardMetaProps {
  children: React.ReactNode;
  className?: string;
}

/** A small uppercase line of facts on a card: client and year, date and reading time. */
const CardMeta: React.FC<CardMetaProps> = ({ children, className }) => {
  return <p className={cn("text-2xs uppercase tracking-label text-muted", className)}>{children}</p>;
};

export { CardMeta };
export type { CardMetaProps };
