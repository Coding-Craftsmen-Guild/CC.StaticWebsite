"use client";

import { forwardRef } from "react";
import { Search } from "lucide-react";
import { cn } from "../../lib/utils";
import { Input, type InputProps } from "../form/input";

interface SearchInputProps extends Omit<InputProps, "type"> {
  /** Accessible name; also the placeholder unless one is given. */
  label: string;
  className?: string;
}

/** A search field with a leading magnifier icon. `className` goes on the wrapper. */
const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ label, placeholder, className, ...props }, ref) => {
    return (
      <div className={cn("relative flex items-center", className)}>
        <Search size={16} aria-hidden="true" className="pointer-events-none absolute left-sm text-muted" />
        <Input
          ref={ref}
          type="search"
          aria-label={label}
          placeholder={placeholder ?? label}
          className="pl-lg"
          {...props}
        />
      </div>
    );
  },
);

SearchInput.displayName = "SearchInput";

export { SearchInput };
export type { SearchInputProps };
