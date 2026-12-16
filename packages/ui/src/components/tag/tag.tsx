import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const tagVariants = cva("inline-flex items-center w-fit uppercase font-medium tracking-label text-brand-primary", {
  variants: {
    variant: {
      // Section label: a short foil rule, then wide-tracked caps.
      default: "gap-sm text-xs",
      // Compact label plate for use over images (no rule).
      small: "px-xs py-2xs text-2xs rounded-sm bg-background/85",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

interface TagProps extends VariantProps<typeof tagVariants> {
  label: string;
  className?: string;
}

const Tag: React.FC<TagProps> = ({ label, className, variant = "default" }) => {
  return (
    <span className={cn(tagVariants({ variant }), className)}>
      {variant === "default" && <span aria-hidden="true" className="h-px w-md shrink-0 bg-foil" />}
      {label}
    </span>
  );
};

export { Tag, tagVariants };
export type { TagProps };
