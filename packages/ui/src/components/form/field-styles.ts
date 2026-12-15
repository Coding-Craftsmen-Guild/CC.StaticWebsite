/**
 * Shared look for Input, Select and Textarea. Not exported from the package:
 * consumers use inputVariants / selectVariants / textareaVariants.
 * Focus uses the global :focus-visible outline from theme.css plus a border step.
 */
const fieldBase = [
  "w-full box-border rounded-md border transition-colors",
  "bg-field border-border text-foreground",
  "hover:border-border-strong focus:border-border-strong",
  "aria-invalid:border-error",
  "disabled:bg-disabled disabled:text-on-disabled disabled:border-transparent disabled:cursor-not-allowed",
];

export { fieldBase };
