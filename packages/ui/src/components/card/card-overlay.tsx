import { cn } from "../../lib/utils";

interface CardOverlayProps {
  /** Usually one or more `<Tag variant="small" />`. */
  children: React.ReactNode;
  className?: string;
}

/**
 * Labels laid over the top-left of a card's image. It ignores the pointer, so a
 * stretched card link underneath stays clickable.
 */
const CardOverlay: React.FC<CardOverlayProps> = ({ children, className }) => {
  return (
    <div className={cn("absolute left-lg top-lg z-10 flex gap-sm pointer-events-none", className)}>{children}</div>
  );
};

export { CardOverlay };
export type { CardOverlayProps };
