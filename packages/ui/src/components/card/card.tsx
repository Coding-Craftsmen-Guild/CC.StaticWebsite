import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const cardVariants = cva(
  [
    "relative flex gap-md rounded-lg p-md",
    "bg-surface-raised/80 backdrop-blur-sm shadow-raised",
    "border",
  ],
  {
    variants: {
      variant: {
        vertical: "flex-col",
        horizontal: "flex-row items-center",
      },
      // Interactive cards hold a stretched link (CardCtaLink with href) and get
      // a 3:1 border plus hover and focus feedback. Static cards stay quiet.
      interactive: {
        true: "border-border transition-colors duration-200 hover:border-border-strong hover:bg-surface-raised has-[a:focus-visible]:border-border-strong",
        false: "border-brand-primary/30",
      },
    },
    defaultVariants: {
      variant: "vertical",
      interactive: false,
    },
  }
);

interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  className?: string;
  children?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ className, children, variant, interactive, ...props }) => {
  return (
    <div className={cn(cardVariants({ variant, interactive }), className)} {...props}>
      {children}
    </div>
  );
};

export { Card, cardVariants };
export type { CardProps };
