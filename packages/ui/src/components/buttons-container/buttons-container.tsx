import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonsContainerVariants = cva("flex gap-sm", {
  variants: {
    layout: {
      horizontal: "flex-row",
      vertical: "flex-col",
    },
  },
  defaultVariants: {
    layout: "horizontal",
  },
});

interface ButtonsContainerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof buttonsContainerVariants> {
  className?: string;
}

const ButtonsContainer: React.FC<ButtonsContainerProps> = ({
  layout,
  className,
  children,
  ...props
}) => {
  return (
    <div
      className={cn(buttonsContainerVariants({ layout }), className)}
      {...props}
    >
      {children}
    </div>
  );
};

export { ButtonsContainer, buttonsContainerVariants };
export type { ButtonsContainerProps };
