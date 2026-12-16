import { cloneElement, forwardRef, isValidElement } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-xs",
    "tracking-wide border",
    "transition-colors duration-200 cursor-pointer",
    "active:translate-y-px",
    "disabled:bg-disabled disabled:text-on-disabled disabled:border-transparent disabled:cursor-not-allowed disabled:translate-y-0",
    "aria-disabled:bg-disabled aria-disabled:text-on-disabled aria-disabled:border-transparent aria-disabled:cursor-not-allowed aria-disabled:pointer-events-none",
  ],
  {
    variants: {
      variant: {
        filled: "",
        outlined: "",
        ghost: "",
      },
      size: {
        xs: "px-xs py-2xs text-xs font-medium rounded-sm min-h-control-xs",
        sm: "px-sm py-xs text-sm font-medium rounded-sm min-h-control-sm",
        md: "px-md py-xs text-base font-medium rounded-sm min-h-control-md",
        lg: "px-lg py-sm text-lg font-medium rounded-sm min-h-control-lg",
        xl: "px-xl py-md text-xl font-medium rounded-sm min-h-control-xl",
      },
      color: {
        primary: "",
        secondary: "",
        neutral: "",
      },
      // Glass fill for buttons placed over media. Off by default.
      glass: {
        true: "backdrop-blur-sm",
        false: "",
      },
    },
    compoundVariants: [
      // ─── Filled ─────────────────────────────────────────────────────────
      {
        variant: "filled",
        color: "primary",
        className:
          // The one foil surface among controls. bg-none drops the gradient when disabled.
          "bg-foil text-on-brand-primary border-transparent hover:brightness-110 active:brightness-95 disabled:bg-none aria-disabled:bg-none",
      },
      {
        variant: "filled",
        color: "secondary",
        className:
          "bg-brand-secondary text-on-brand-secondary border-brand-secondary hover:bg-brand-secondary-light hover:border-brand-secondary-light active:bg-brand-secondary",
      },
      {
        variant: "filled",
        color: "neutral",
        className:
          "bg-foreground text-background border-foreground hover:bg-foreground/80 active:bg-foreground",
      },
      // ─── Outlined ───────────────────────────────────────────────────────
      {
        variant: "outlined",
        color: "primary",
        className:
          // A thin keyline with no fill, so it never tints the surface behind it.
          "bg-transparent text-brand-primary border-brand-primary/40 hover:bg-brand-primary/10 hover:border-brand-primary active:bg-brand-primary/20",
      },
      {
        variant: "outlined",
        color: "secondary",
        className:
          "bg-brand-secondary-light/30 text-foreground border-brand-secondary/30 hover:bg-brand-secondary-light/50 hover:border-brand-secondary/50 active:bg-brand-secondary-light/60",
      },
      {
        variant: "outlined",
        color: "neutral",
        className:
          "bg-transparent text-foreground border-foreground/30 hover:bg-foreground/10 hover:border-foreground/60 active:bg-foreground/20",
      },
      // ─── Ghost ──────────────────────────────────────────────────────────
      {
        variant: "ghost",
        color: "primary",
        className:
          "bg-brand-primary/5 text-brand-primary border-transparent hover:bg-brand-primary/15 hover:border-brand-primary/30 active:bg-brand-primary/25",
      },
      {
        // Gold text fails contrast on light surfaces, so the secondary ghost
        // carries the brand in its fill and border only.
        variant: "ghost",
        color: "secondary",
        className:
          "bg-brand-secondary/5 text-foreground border-transparent hover:bg-brand-secondary/15 hover:border-brand-secondary/30 active:bg-brand-secondary/25",
      },
      {
        variant: "ghost",
        color: "neutral",
        className:
          "bg-transparent text-foreground border-transparent hover:bg-foreground/10 hover:border-foreground/20 active:bg-foreground/20",
      },
    ],
    defaultVariants: {
      variant: "outlined",
      size: "md",
      color: "primary",
      glass: false,
    },
  }
);

type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>["variant"]>;
type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>["size"]>;
type ButtonColor = NonNullable<VariantProps<typeof buttonVariants>["color"]>;

interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "color">,
    VariantProps<typeof buttonVariants> {
  /**
   * Render the single child element (e.g. next/link or <a>) with the button
   * styles instead of a <button>. Use it for navigation, so links are never
   * nested inside buttons.
   */
  asChild?: boolean;
  className?: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { variant, size, color, glass, asChild = false, className, type = "button", children, ...props },
    ref
  ) => {
    const classes = buttonVariants({ variant, size, color, glass });

    if (asChild && isValidElement<{ className?: string }>(children)) {
      return cloneElement(children, {
        ...props,
        ref,
        className: cn(classes, children.props.className, className),
      } as React.Attributes & { className?: string });
    }

    return (
      <button ref={ref} type={type} className={cn(classes, className)} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
export type { ButtonProps, ButtonVariant, ButtonSize, ButtonColor };
