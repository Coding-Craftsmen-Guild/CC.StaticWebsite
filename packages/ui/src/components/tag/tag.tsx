import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const tagVariants = cva(
  [
    "inline-flex items-center w-fit border rounded-full backdrop-blur-sm",
    "font-semibold uppercase tracking-wider",
    "border-brand-primary/30 text-brand-primary bg-brand-primary/10",
  ],
  {
    variants: {
      variant: {
        default: "gap-xs px-sm py-xs text-xs",
        small: "gap-[4px] px-xs py-[2px] text-[10px]", // no theme token for this size
        xsmall: "gap-[2px] px-[6px] py-[1px] text-[8px]", // no theme token for this size
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

interface TagProps extends VariantProps<typeof tagVariants> {
  label: string;
  className?: string;
}

const dotSizeMap = {
  default: "w-1.5 h-1.5 rounded-full shrink-0 bg-brand-primary",
  small: "w-1 h-1 rounded-full shrink-0 bg-brand-primary",
  xsmall: null,
} as const;

const Tag: React.FC<TagProps> = ({ label, className, variant = "default" }) => {
  const dotClasses = dotSizeMap[variant ?? "default"];
  return (
    <div className={cn(tagVariants({ variant }), className)}>
      {dotClasses && <span className={dotClasses} />}
      <span>{label}</span>
    </div>
  );
};

export { Tag, tagVariants };
export type { TagProps };
