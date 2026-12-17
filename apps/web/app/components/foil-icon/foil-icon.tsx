import { useId } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@repo/ui";

interface FoilIconProps {
  /** A lucide icon: its strokes are painted with the foil gradient. */
  icon: LucideIcon;
  /** Line weight in the icon's 24-unit grid; thin reads as line art at large sizes. */
  strokeWidth?: number;
  className?: string;
}

/**
 * A large decorative icon in the logo's foil (the same stops as GuildEmblem).
 * The gradient uses the icon's own 24×24 user space, so straight strokes,
 * whose bounding box has no height, are painted too.
 */
const FoilIcon: React.FC<FoilIconProps> = ({ icon: Icon, strokeWidth = 0.75, className }) => {
  const gradientId = `foil-icon-${useId().replace(/:/g, "")}`;

  return (
    <span aria-hidden="true" className={cn("relative inline-flex shrink-0", className)}>
      <svg className="absolute size-0" focusable="false">
        <defs>
          <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="24" y2="24">
            <stop offset="0" stopColor="var(--color-foil-deep)" />
            <stop offset="0.4" stopColor="var(--color-foil)" />
            <stop offset="0.5" stopColor="var(--color-foil-bright)" />
            <stop offset="0.6" stopColor="var(--color-foil)" />
            <stop offset="1" stopColor="var(--color-foil-deep)" />
          </linearGradient>
        </defs>
      </svg>
      <Icon color={`url(#${gradientId})`} strokeWidth={strokeWidth} className="size-full" />
    </span>
  );
};

export default FoilIcon;
export type { FoilIconProps };
