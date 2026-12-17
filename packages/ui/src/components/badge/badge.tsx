import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

// A status indicator: a hairline outline, a coloured dot and a short label.
// Distinct from Tag, which is a section eyebrow.
const badgeVariants = cva(
  "inline-flex items-center gap-xs w-fit rounded-sm border border-hairline px-xs py-2xs text-xs text-foreground-light",
  {
    variants: {
      tone: {
        neutral: "",
        positive: "",
        accent: "",
      },
    },
    defaultVariants: {
      tone: "neutral",
    },
  }
);

const badgeDotVariants = cva("size-2 shrink-0 rounded-full", {
  variants: {
    tone: {
      neutral: "bg-muted",
      positive: "bg-success",
      accent: "bg-brand-primary",
    },
  },
  defaultVariants: {
    tone: "neutral",
  },
});

interface BadgeProps extends VariantProps<typeof badgeVariants> {
  label: string;
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ label, tone, className }) => {
  return (
    <span className={cn(badgeVariants({ tone }), className)}>
      <span aria-hidden="true" className={badgeDotVariants({ tone })} />
      {label}
    </span>
  );
};

export { Badge, badgeVariants, badgeDotVariants };
export type { BadgeProps };
