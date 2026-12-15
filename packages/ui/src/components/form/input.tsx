"use client";

import { forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { fieldBase } from "./field-styles";

const inputVariants = cva([...fieldBase, "placeholder:text-muted"], {
  variants: {
    size: {
      sm: "h-control-sm px-sm text-sm",
      md: "h-control-md px-sm",
      lg: "h-control-lg px-sm text-lg",
    },
  },
  defaultVariants: { size: "md" },
});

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
