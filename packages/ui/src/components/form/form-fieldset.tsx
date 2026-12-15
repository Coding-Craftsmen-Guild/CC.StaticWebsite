import { cn } from "../../lib/utils";

interface FormFieldsetProps {
  /** Caption for the group, rendered as a <legend>. */
  legend?: string;
  /** Use FormFieldset for a group of related controls (radios, checkboxes, an address). Wrap a single control in FormField instead. */
  children: React.ReactNode;
  className?: string;
}

const FormFieldset: React.FC<FormFieldsetProps> = ({ legend, children, className }) => {
  return (
    <fieldset className={cn("flex flex-col gap-sm border-none p-0 m-0 min-w-0", className)}>
      {legend && <legend className="text-sm text-foreground-light mb-xs">{legend}</legend>}
      {children}
    </fieldset>
  );
};

export { FormFieldset };
export type { FormFieldsetProps };
