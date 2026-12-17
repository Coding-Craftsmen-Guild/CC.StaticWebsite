import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

// One term in the cloud. Weight sets size and contrast: 3 is the core of the
// practice, 1 a tool used now and then. Colour stays neutral; no accent fills.
const techCloudTermVariants = cva("font-light leading-tight", {
  variants: {
    weight: {
      1: "text-base text-muted",
      2: "text-xl text-foreground-light",
      3: "text-3xl text-foreground",
    },
  },
  defaultVariants: {
    weight: 1,
  },
});

type TechCloudWeight = 1 | 2 | 3;

interface TechCloudItem {
  name: string;
  weight: TechCloudWeight;
  /** Small caps note after the name, e.g. "40k hrs". */
  detail?: string;
}

interface TechCloudProps {
  items: TechCloudItem[];
  /** Accessible name of the list. */
  label: string;
  /** Read after each name by screen readers, per weight. */
  weightLabels?: Record<TechCloudWeight, string>;
  className?: string;
}

const DEFAULT_WEIGHT_LABELS: Record<TechCloudWeight, string> = {
  1: "occasional",
  2: "regular",
  3: "core",
};

/** A weighted word cloud of technologies: bigger and brighter means used more. A wrapping `<ul>`. */
const TechCloud: React.FC<TechCloudProps> = ({
  items,
  label,
  weightLabels = DEFAULT_WEIGHT_LABELS,
  className,
}) => {
  return (
    <ul
      aria-label={label}
      className={cn("flex flex-wrap items-baseline justify-center gap-x-md gap-y-sm list-none", className)}
    >
      {items.map((item) => (
        <li key={item.name} className="flex items-baseline gap-2xs">
          <span className={techCloudTermVariants({ weight: item.weight })}>{item.name}</span>
          <span className="sr-only">, {weightLabels[item.weight]}</span>
          {item.detail && (
            <span className="text-2xs uppercase tracking-label text-muted">{item.detail}</span>
          )}
        </li>
      ))}
    </ul>
  );
};

export { TechCloud, techCloudTermVariants };
export type { TechCloudProps, TechCloudItem, TechCloudWeight };
