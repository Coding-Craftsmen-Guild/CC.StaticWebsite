import { cn } from "../../lib/utils";

interface FormFieldsetProps {
  label?: string;
  htmlFor?: string;
  children: React.ReactNode;
  className?: string;
}

const FormFieldset: React.FC<FormFieldsetProps> = ({ label, htmlFor, children, className }) => {
  return (
    <fieldset className={cn("flex flex-col gap-xs border-none p-0 m-0", className)}>
      {label && <label htmlFor={htmlFor}>{label}</label>}
      {children}
    </fieldset>
  );
};

export { FormFieldset };
export type { FormFieldsetProps };
