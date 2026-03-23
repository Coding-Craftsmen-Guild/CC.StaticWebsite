"use client";

import { forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const inputVariants = cva(
  [
    "w-full outline-none transition-colors box-border",
    "bg-gray-500/20 backdrop-blur-sm",
    "border border-brand-primary/30 text-foreground",
    "focus:border-brand-primary",
    "placeholder:text-foreground-light/60",
    "rounded-md",
  ],
  {
    variants: {
      size: {
        sm: "h-[36px] px-sm text-sm", // no theme token for this size
        md: "h-[48px] px-sm",         // no theme token for this size
        lg: "h-[56px] px-sm text-lg", // no theme token for this size
      },
    },
    defaultVariants: { size: "md" },
  }
);

interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {
  className?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ size, className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(inputVariants({ size }), className)}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

export { Input, inputVariants };
export type { InputProps };
