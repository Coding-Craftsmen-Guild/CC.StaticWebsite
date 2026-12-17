"use client";

import { ChevronDown } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { fieldBase } from "./field-styles";

const selectVariants = cva(
  [
    ...fieldBase,
    "appearance-none cursor-pointer",
    // Placeholder look while the empty option (value="") is selected.
    "has-[option[value='']:checked]:text-muted",
  ],
  {
    variants: {
      size: {
        sm: "h-control-sm pl-sm pr-lg text-sm",
        md: "h-control-md pl-sm pr-lg",
        lg: "h-control-lg pl-sm pr-lg text-lg",
      },
    },
    defaultVariants: { size: "md" },
  }
);

interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size">,
    VariantProps<typeof selectVariants> {
  ref?: React.Ref<HTMLSelectElement>;
  className?: string;
}

const Select: React.FC<SelectProps> = ({ size, className, children, ...props }) => {
  return (
    <div className="relative w-full">
      <select className={cn(selectVariants({ size }), className)} {...props}>
        {children}
      </select>
      <ChevronDown
        size={16}
        aria-hidden="true"
        className="absolute right-sm top-1/2 -translate-y-1/2 pointer-events-none text-foreground-light"
      />
    </div>
  );
};

export { Select, selectVariants };
export type { SelectProps };
