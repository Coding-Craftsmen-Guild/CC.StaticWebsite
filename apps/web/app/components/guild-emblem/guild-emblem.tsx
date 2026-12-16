import { useId } from "react";
import { cn } from "@repo/ui";

interface GuildEmblemProps {
  /** Accessible name. Omit when a visible or sr-only name sits next to the emblem; it is then decorative. */
  title?: string;
  className?: string;
}

// The logo artwork: frame, the two mirrored C's on their bar, and the word GUILD.
// The same paths are in public/imagery/logo.svg (fixed gold, for use outside the app).
const EMBLEM_PATHS = [
  "M82.68 0 L82.8 82.68 L0.12 82.8 L0 0.12 Z M2.28 80.52 L80.52 80.52 L80.52 2.28 L2.28 2.28 Z",
  "M39.96 11.64 L42.36 11.64 L42.36 49.56 L75.72 49.56 L75.72 51.96 L7.08 51.96 L7.08 49.56 L39.96 49.56 Z",
  "M7.08 38.04 C9.037 37.111 10.949 35.946 13.08 35.52 C14.893 38.369 17.133 39.84 20.58 39.84 C35.769 39.84 32.37 15.466 18.596 19.223 C15.84 19.975 14.614 20.87 13.08 23.28 C10.949 22.854 9.037 21.689 7.08 20.76 C8.727 18.227 10.311 16.09 13.08 14.64 C23.149 9.367 36.188 15.853 37.44 27.24 C38.61 37.885 31.275 45.84 20.667 45.84 C17.121 45.84 13.764 44.928 10.92 42.72 C9.306 41.467 8.208 39.695 7.08 38.04 Z",
  "M75.24 20.76 C73.283 21.689 71.371 22.854 69.24 23.28 C64.313 15.537 53.15 18.647 51.84 27.48 C50.17 38.748 63.429 44.652 69.24 35.52 C71.371 35.946 73.283 37.111 75.24 38.04 C74.112 39.695 73.014 41.467 71.4 42.72 C68.556 44.928 65.199 45.84 61.653 45.84 C51.075 45.84 43.713 37.853 44.88 27.24 C46.177 15.438 60.515 8.701 70.44 15.36 C72.449 16.708 73.953 18.779 75.24 20.76 Z",
  "M21.84 57.24 L21.96 57.72 C20.946 58.227 20.684 58.56 19.56 58.56 C17.963 56.963 17.476 56.88 15.3 56.88 C6.73 56.88 8.872 72.544 19.32 67.32 L19.56 64.44 L14.52 64.44 L14.52 62.04 L22.2 62.04 L22.08 68.04 C19.87 70.25 18.417 70.8 15.3 70.8 C4.059 70.8 5.297 54.48 14.163 54.48 C18.39 54.48 18.751 54.151 21.84 57.24 Z",
  "M25.32 54.6 L27.96 54.6 C27.987 56.913 27.66 64.876 28.56 66.6 C30.116 69.582 34.932 69.039 36.24 65.4 C36.51 64.65 36.342 56.215 36.36 54.6 L39.24 54.6 C39.207 57.547 39.704 65.919 38.16 68.28 C35.589 72.213 27.295 71.684 25.68 67.08 C24.971 65.059 25.347 57.237 25.32 54.6 Z",
  "M42.84 54.6 L45.48 54.6 L45.48 70.68 L42.84 70.68 Z",
  "M48.84 54.6 L51.48 54.6 L51.6 68.04 L58.68 68.28 L58.68 70.68 L48.84 70.68 Z",
  "M61.32 54.6 C62.817 54.622 68.532 54.436 69.48 54.72 C70.88 55.139 72.945 56.094 73.92 57.24 C77.129 61.014 75.894 67.798 71.16 69.84 C68.635 70.929 64.05 70.633 61.32 70.68 Z M63.96 57 L64.2 68.16 C65.611 68.16 67.914 68.352 69.24 67.92 C74.062 66.349 74.117 58.707 69 57.12 C68.421 56.94 64.881 57.022 63.96 57 Z",
];

/**
 * The guild logo. Its fill is the foil gradient (theme.css tokens), so it is
 * gold in dark and purple in light. Size it with a height class.
 */
const GuildEmblem: React.FC<GuildEmblemProps> = ({ title, className }) => {
  const gradientId = useId();

  return (
    <svg
      viewBox="0 0 82.8 82.8"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={cn("aspect-square shrink-0", className)}
    >
      <defs>
        {/* One gradient across the whole mark, so the highlight is a single band.
            The band is narrower than bg-foil: the letterforms are heavy. */}
        <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="82.8" y2="82.8">
          <stop offset="0" stopColor="var(--color-foil-deep)" />
          <stop offset="0.4" stopColor="var(--color-foil)" />
          <stop offset="0.5" stopColor="var(--color-foil-bright)" />
          <stop offset="0.6" stopColor="var(--color-foil)" />
          <stop offset="1" stopColor="var(--color-foil-deep)" />
        </linearGradient>
      </defs>
      <g fill={`url(#${gradientId})`} fillRule="evenodd">
        {EMBLEM_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
};

export default GuildEmblem;
export type { GuildEmblemProps };
