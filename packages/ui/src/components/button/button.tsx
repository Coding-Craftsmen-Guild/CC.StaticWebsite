"use client";

import { forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-xs",
    "font-sans tracking-wide",
    "backdrop-blur-sm transition-all duration-200 cursor-pointer",
    "focus:outline-none focus:ring-2 focus:ring-brand-primary/50",
    "disabled:opacity-50 disabled:cursor-not-allowed",
  ],
  {
    variants: {
      variant: {
        filled: "",
        outlined: "",
        ghost: "",
      },
      color: {
        primary: "",
        secondary: "",
        neutral: "",
      },
      size: {
        xs: "px-xs py-1 text-xs font-medium rounded-sm min-h-[28px]", // no theme token for this size
        sm: "px-sm py-xs text-sm font-medium rounded-md min-h-[36px]", // no theme token for this size
        md: "px-md py-sm text-base font-semibold rounded-md min-h-[44px]", // no theme token for this size
        lg: "px-lg py-md text-lg font-semibold rounded-lg min-h-[52px]", // no theme token for this size
        xl: "px-xl py-lg text-xl font-bold rounded-lg min-h-[60px]", // no theme token for this size
      },
    },
    compoundVariants: [
      // filled × color
      {
        variant: "filled",
        color: "primary",
        className:
          "bg-brand-primary text-white border border-brand-primary/30 hover:bg-brand-primary-light hover:border-brand-primary-light/30",
      },
      {
        variant: "filled",
        color: "secondary",
        className:
          "bg-brand-secondary text-white border border-brand-secondary/30 hover:bg-brand-secondary-light hover:border-brand-secondary-light/30",
      },
      {
        variant: "filled",
        color: "neutral",
        className:
          "bg-foreground text-background border border-foreground/30 hover:bg-foreground-light hover:border-foreground-light/30",
      },
      // outlined × color
      {
        variant: "outlined",
        color: "primary",
        className:
          "bg-brand-primary/10 text-brand-primary border border-brand-primary/30 hover:bg-brand-primary/20",
      },
      {
        variant: "outlined",
        color: "secondary",
        className:
          "bg-brand-secondary-light/30 text-foreground border border-brand-secondary/30 hover:bg-brand-secondary-light/50",
      },
      {
        variant: "outlined",
        color: "neutral",
        className:
          "bg-foreground/10 text-foreground border border-foreground/30 hover:bg-foreground/20",
      },
      // ghost × color
      {
        variant: "ghost",
        color: "primary",
        className:
          "bg-brand-primary/5 text-brand-primary border border-transparent hover:bg-brand-primary/15 hover:border-brand-primary/30",
      },
      {
        variant: "ghost",
        color: "secondary",
        className:
          "bg-brand-secondary/5 text-brand-secondary border border-transparent hover:bg-brand-secondary/15 hover:border-brand-secondary/30",
      },
      {
        variant: "ghost",
        color: "neutral",
        className:
          "bg-foreground/5 text-foreground border border-transparent hover:bg-foreground/15 hover:border-foreground/30",
      },
    ],
    defaultVariants: {
      variant: "outlined",
      color: "primary",
      size: "md",
    },
  }
);

type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>["variant"]>;
type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>["size"]>;
type ButtonColor = NonNullable<VariantProps<typeof buttonVariants>["color"]>;

interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "color">,
    VariantProps<typeof buttonVariants> {
  className?: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant,
      size,
      color,
      className,
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(buttonVariants({ variant, size, color }), className)}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
export type { ButtonProps, ButtonVariant, ButtonSize, ButtonColor };
