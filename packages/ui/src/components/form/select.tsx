"use client";

import { forwardRef } from "react";
import { ChevronDown } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const selectVariants = cva(
  [
    "w-full outline-none transition-colors box-border",
    "appearance-none cursor-pointer",
    "bg-gray-500/20 backdrop-blur-sm",
    "border border-brand-primary/30 text-foreground",
    "focus:border-brand-primary",
    "rounded-md",
  ],
  {
    variants: {
      size: {
        sm: "h-[36px] pl-sm pr-lg text-sm", // no theme token for this size
        md: "h-[48px] pl-sm pr-lg",         // no theme token for this size
        lg: "h-[56px] pl-sm pr-lg text-lg", // no theme token for this size
      },
    },
    defaultVariants: { size: "md" },
  }
);

interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size">,
    VariantProps<typeof selectVariants> {
  isEmpty?: boolean;
  className?: string;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ size, isEmpty, className, children, ...props }, ref) => {
    return (
      <div className="relative w-full">
        <select
          ref={ref}
          className={cn(
            selectVariants({ size }),
            isEmpty && "text-foreground-light/60",
            className
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          size={16}
          className="absolute right-sm top-1/2 -translate-y-1/2 pointer-events-none text-foreground-light"
        />
      </div>
    );
  }
);

Select.displayName = "Select";

export { Select, selectVariants };
export type { SelectProps };
