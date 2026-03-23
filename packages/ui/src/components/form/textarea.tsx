"use client";

import { forwardRef } from "react";
import { cn } from "../../lib/utils";

const textareaBase = [
  "w-full outline-none transition-colors box-border resize-none",
  "bg-gray-500/20 backdrop-blur-sm",
  "border border-brand-primary/30 text-foreground",
    "focus:border-brand-primary",
  "placeholder:text-foreground-light/60",
  "rounded-md px-sm py-sm",
].join(" ");

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(textareaBase, className)}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";

export { Textarea };
export type { TextareaProps };
