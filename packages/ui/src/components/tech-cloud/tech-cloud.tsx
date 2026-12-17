import { cva } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import { cn } from "../../lib/utils";
import { DefaultLink, type LinkComponent } from "../../lib/link";
import { TechCloudFloat } from "./tech-cloud-float";

// One term in the cloud. Weight sets size and contrast in a narrow range, so the
// cloud reads as one block: 3 is the core of the practice, 1 used now and then.
// Colour stays neutral; links turn accent on hover.
const techCloudTermVariants = cva("font-light leading-tight transition-colors duration-300", {
  variants: {
    weight: {
      1: "text-muted",
      2: "text-foreground-light",
      3: "text-foreground",
    },
    size: {
      md: "",
      lg: "",
    },
    interactive: {
      true: "group-hover:text-brand-primary group-focus-within:text-brand-primary",
      false: "",
    },
  },
  compoundVariants: [
    { size: "md", weight: 1, className: "text-lg" },
    { size: "md", weight: 2, className: "text-xl" },
    { size: "md", weight: 3, className: "text-2xl" },
    { size: "lg", weight: 1, className: "text-xl md:text-2xl" },
    { size: "lg", weight: 2, className: "text-2xl md:text-4xl" },
    { size: "lg", weight: 3, className: "text-3xl md:text-6xl" },
  ],
  defaultVariants: {
    weight: 1,
    size: "md",
    interactive: false,
  },
});

// The list: `lg` spreads a bigger cloud across a whole row.
const techCloudVariants = cva("flex flex-wrap items-center justify-center list-none", {
  variants: {
    size: {
      md: "gap-x-md gap-y-sm",
      lg: "gap-x-lg gap-y-md md:gap-x-xl md:gap-y-lg py-md",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

type TechCloudWeight = 1 | 2 | 3;

interface TechCloudItem {
  name: string;
  weight: TechCloudWeight;
  /** Shown in the tooltip, e.g. "40k hrs" or "14 projects". */
  detail?: string;
  /** Makes the term a link, e.g. to a filtered listing. */
  href?: string;
  /** The tooltip's call to action for a linked term. Default "See more". */
  cta?: string;
}

interface TechCloudProps {
  items: TechCloudItem[];
  /** Accessible name of the list. */
  label: string;
  /** Read after each name by screen readers, per weight. */
  weightLabels?: Record<TechCloudWeight, string>;
  /** `md` sits inside a card; `lg` fills a whole row on its own. */
  size?: "md" | "lg";
  linkComponent?: LinkComponent;
  className?: string;
}

const DEFAULT_WEIGHT_LABELS: Record<TechCloudWeight, string> = {
  1: "occasional",
  2: "regular",
  3: "core",
};

const tooltipClassName = cn(
  "pointer-events-none absolute bottom-full left-1/2 z-30 mb-xs flex -translate-x-1/2 translate-y-2xs flex-col items-center gap-2xs",
  "whitespace-nowrap rounded-sm border border-hairline bg-surface-raised px-sm py-xs opacity-0 shadow-overlay",
  "transition duration-300 group-hover:translate-y-0 group-hover:opacity-100",
  "group-focus-within:translate-y-0 group-focus-within:opacity-100 motion-reduce:transition-none",
);

/**
 * A weighted word cloud: names only, each drifting slowly. Hovering or focusing a term shows
 * its `detail` and, when it links somewhere, a call to action. A wrapping `<ul>`.
 */
const TechCloud: React.FC<TechCloudProps> = ({
  items,
  label,
  weightLabels = DEFAULT_WEIGHT_LABELS,
  size = "md",
  linkComponent: Link = DefaultLink,
  className,
}) => {
  return (
    <ul
      aria-label={label}
      className={cn(techCloudVariants({ size }), className)}
    >
      {items.map((item, index) => {
        const tooltip = (item.detail || item.href) && (
          <span className={tooltipClassName}>
            {item.detail && <span className="text-2xs uppercase tracking-label text-muted">{item.detail}</span>}
            {item.href && (
              <span className="flex items-center gap-2xs text-xs text-brand-primary">
                {item.cta ?? "See more"}
                <ArrowRight size={12} aria-hidden="true" />
              </span>
            )}
          </span>
        );
        const term = (
          <>
            <span className={techCloudTermVariants({ weight: item.weight, size, interactive: Boolean(item.href) })}>
              {item.name}
            </span>
            <span className="sr-only">, {weightLabels[item.weight]}</span>
            {tooltip}
          </>
        );

        return (
          <TechCloudFloat key={item.name} index={index} className="group hover:z-30 focus-within:z-30">
            {item.href ? (
              <Link href={item.href} className="relative flex rounded-sm">
                {term}
              </Link>
            ) : (
              <span className="relative flex">{term}</span>
            )}
          </TechCloudFloat>
        );
      })}
    </ul>
  );
};

export { TechCloud, techCloudTermVariants, techCloudVariants };
export type { TechCloudProps, TechCloudItem, TechCloudWeight };
