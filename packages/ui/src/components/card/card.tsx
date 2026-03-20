import { type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const cardVariants = cva(
  [
    "bg-background/80 backdrop-blur-sm",
    "border border-brand-primary/30",
    "hover:bg-background-elevated/60 hover:border-brand-primary/80",
    "transition-all duration-200",
    "rounded-lg p-md",
    "flex gap-md",
    "select-none",
  ],
  {
    variants: {
      variant: {
        vertical: "flex-col",
        horizontal: "flex-row items-center",
      },
    },
    defaultVariants: {
      variant: "vertical",
    },
  }
);

interface CardProps extends VariantProps<typeof cardVariants> {
  className?: string;
  children?: ReactNode;
}

const Card: React.FC<CardProps> = ({ className, children, variant }) => (
  <div className={cn(cardVariants({ variant }), className)}>{children}</div>
);

export { Card, cardVariants };
export type { CardProps };
