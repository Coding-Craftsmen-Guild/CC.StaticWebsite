import { useId } from "react";
import { cn } from "@repo/ui";

interface GuildEmblemProps {
  /** Accessible name. Omit when the emblem sits next to the wordmark; it is then decorative. */
  title?: string;
  className?: string;
}

/**
 * The guild mark as single-weight line art: a square frame, two mirrored C's
 * and the line between them. The stroke is the foil gradient (theme.css), so
 * it is gold in dark and purple in light. Size it with a height class.
 */
const GuildEmblem: React.FC<GuildEmblemProps> = ({ title, className }) => {
  const gradientId = useId();

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={cn("aspect-square shrink-0", className)}
    >
      <defs>
        {/* userSpaceOnUse: a bounding-box gradient does not paint straight lines. */}
        <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="48" y2="48">
          <stop offset="0" stopColor="var(--color-foil-deep)" />
          <stop offset="0.3" stopColor="var(--color-foil)" />
          <stop offset="0.5" stopColor="var(--color-foil-bright)" />
          <stop offset="0.7" stopColor="var(--color-foil)" />
          <stop offset="1" stopColor="var(--color-foil-deep)" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${gradientId})`} strokeWidth="1.75" strokeLinecap="square">
        <rect x="2.5" y="2.5" width="43" height="43" />
        <path d="M24 12v24" />
        <path d="M9.2 18.7a7.5 7.5 0 1 1 0 10.6" />
        <path d="M38.8 18.7a7.5 7.5 0 1 0 0 10.6" />
      </g>
    </svg>
  );
};

export default GuildEmblem;
export type { GuildEmblemProps };
