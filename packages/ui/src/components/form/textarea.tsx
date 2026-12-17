"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { fieldBase } from "./field-styles";

const textareaVariants = cva([...fieldBase, "placeholder:text-muted px-sm py-sm"], {
  variants: {
    resize: {
      none: "resize-none",
      vertical: "resize-y",
    },
  },
  defaultVariants: { resize: "none" },
});

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    VariantProps<typeof textareaVariants> {
  ref?: React.Ref<HTMLTextAreaElement>;
  className?: string;
}

const Textarea: React.FC<TextareaProps> = ({ resize, className, ...props }) => {
  return <textarea className={cn(textareaVariants({ resize }), className)} {...props} />;
};

export { Textarea, textareaVariants };
export type { TextareaProps };
