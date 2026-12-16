import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const cardVariants = cva(
  [
    "relative flex gap-md rounded-sm p-md",
    "bg-background/80 backdrop-blur-sm",
    "border border-brand-primary/30",
  ],
  {
    variants: {
      variant: {
        vertical: "flex-col",
        horizontal: "flex-row items-center",
      },
      // Every card is glass: a translucent fill, a blur and a thin accent edge.
      // Interactive cards hold a stretched link (CardCtaLink with href); their
      // fill lifts and their edge strengthens on hover and while the link has focus.
      interactive: {
        true: "transition-colors duration-200 hover:bg-background-elevated/60 hover:border-brand-primary/80 has-[a:focus-visible]:border-brand-primary/80",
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
