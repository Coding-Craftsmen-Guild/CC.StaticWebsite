import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { Background } from "../background";
import type { MediaProp } from "../background";

const sectionVariants = cva("relative overflow-hidden w-full", {
  variants: {
    bgColor: {
      "background": "bg-background",
      "background-elevated": "bg-background-elevated",
    },
    border: {
      none: "",
      top: "border-t border-brand-primary/50",
    },
    colSpan: {
      1: "md:col-span-1",
      2: "md:col-span-2",
      3: "md:col-span-3",
      4: "md:col-span-4",
      5: "md:col-span-5",
      6: "md:col-span-6",
      7: "md:col-span-7",
      8: "md:col-span-8",
      9: "md:col-span-9",
      10: "md:col-span-10",
      11: "md:col-span-11",
      12: "md:col-span-12",
    },
  },
  defaultVariants: {
    border: "none",
    colSpan: 12,
  },
});

const innerVariants = cva("relative z-20 max-w-container mx-auto px-sm md:px-md", {
  variants: {
    py: {
      none: "",
      xs: "py-xs",
      sm: "py-sm",
      md: "py-md",
      lg: "py-lg",
      xl: "py-xl",
      "2xl": "py-2xl",
      "3xl": "py-3xl",
    },
  },
  defaultVariants: {
    py: "none",
  },
});

interface SectionProps {
  bgColor?: VariantProps<typeof sectionVariants>["bgColor"];
  border?: VariantProps<typeof sectionVariants>["border"];
  colSpan?: VariantProps<typeof sectionVariants>["colSpan"];
  py?: VariantProps<typeof innerVariants>["py"];
  media?: MediaProp;
  className?: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({
  bgColor,
  border,
  py,
  colSpan = 12,
  media,
  className,
  children,
}) => {
  return (
    <div className={sectionVariants({ bgColor, border, colSpan })}>
      {media && <Background media={media} />}
      <div className={cn(innerVariants({ py }), className)}>
        {children}
      </div>
    </div>
  );
};

export { Section, sectionVariants, innerVariants };
export type { SectionProps };
