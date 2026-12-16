import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const cardVariants = cva(
  [
    "relative flex gap-md rounded-sm p-md",
    "bg-surface-raised shadow-raised",
    "border border-hairline",
  ],
  {
    variants: {
      variant: {
        vertical: "flex-col",
        horizontal: "flex-row items-center",
      },
      // Every card is a matte surface with a hairline edge. Interactive cards
      // hold a stretched link (CardCtaLink with href); their edge turns to the
      // accent on hover and while the link has focus.
      interactive: {
        true: "transition-colors duration-200 hover:border-border-strong has-[a:focus-visible]:border-border-strong",
        false: "",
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
