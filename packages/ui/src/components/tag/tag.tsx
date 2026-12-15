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
        small: "gap-2xs px-xs py-2xs text-2xs",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const tagDotVariants = cva("rounded-full shrink-0 bg-brand-primary", {
  variants: {
    variant: {
      default: "size-1.5",
      small: "size-1",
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
      <span aria-hidden="true" className={tagDotVariants({ variant })} />
      {label}
    </span>
  );
};

export { Tag, tagVariants };
export type { TagProps };
