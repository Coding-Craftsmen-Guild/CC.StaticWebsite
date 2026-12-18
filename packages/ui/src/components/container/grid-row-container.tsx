import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { Background } from "../background";
import type { MediaProp } from "../background";
import { StackedSection } from "../stacked-section";

const gridRowContainerVariants = cva("relative w-full", {
  variants: {
    bgColor: {
      none: "",
      background: "bg-background",
      "background-elevated": "bg-background-elevated",
    },
    border: {
      none: "",
      // The line between rows is a foil rule (theme.css).
      top: "border-t rule-foil",
      bottom: "border-b rule-foil",
    },
  },
  defaultVariants: {
    bgColor: "none",
    border: "none",
  },
});

interface GridRowContainerProps {
  bgColor?: VariantProps<typeof gridRowContainerVariants>["bgColor"];
  border?: VariantProps<typeof gridRowContainerVariants>["border"];
  media?: MediaProp;
  /** The line texture of a plain row (a `bgColor`, no `media`). Default true; the footer turns it off. */
  texture?: boolean;
  /** The row stays in place while the next one slides up over it (StackedSection). Needs a `bgColor`. */
  stacked?: boolean;
  className?: string;
  children: React.ReactNode;
}

const GridRowContainer: React.FC<GridRowContainerProps> = ({
  bgColor,
  border,
  media,
  texture = true,
  stacked,
  className,
  children,
}) => {
  const row = (
    <div
      // clip, not hidden: `overflow: hidden` would make the row a scroll container,
      // and the media's scroll-driven drift (theme.css) must follow the page scroll.
      className={cn(
        gridRowContainerVariants({ bgColor, border }),
        // The page gutter: small on phones, a little more on tablets and small laptops, none once the
        // viewport is as wide as max-w-container (the `container` breakpoint): there the content is the full 1360px.
        "px-xs md:px-sm container:px-0",
        media && "overflow-clip",
        // A plain surface gets the line drawing (surface-lines in theme.css); media rows have their own picture.
        texture && !media && bgColor && bgColor !== "none" && "surface-lines",
      )}
      {...(media ? { "data-has-background": true } : {})}
    >
      {media && <Background media={media} />}
      <div className={cn("max-w-container mx-auto grid grid-cols-12", className)}>
      {children}
      </div>
    </div>
  );

  return stacked ? <StackedSection>{row}</StackedSection> : row;
};

export { GridRowContainer, gridRowContainerVariants };
export type { GridRowContainerProps };
