"use client";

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
  ref?: React.Ref<HTMLInputElement>;
  className?: string;
}

const Input: React.FC<InputProps> = ({ size, className, ...props }) => {
  return <input className={cn(inputVariants({ size }), className)} {...props} />;
};

export { Input, inputVariants };
export type { InputProps };
