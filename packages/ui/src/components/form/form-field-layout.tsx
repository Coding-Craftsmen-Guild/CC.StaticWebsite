"use client";

import { cloneElement, isValidElement, useId } from "react";
import { cn } from "../../lib/utils";

interface FormFieldControlProps {
  id?: string;
  required?: boolean;
  "aria-describedby"?: string;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
}

interface FormFieldLayoutProps {
  label: string;
  /** One control: Input, Select or Textarea. FormField gives it `id`, `aria-describedby` and `aria-invalid`. */
  children: React.ReactElement<FormFieldControlProps>;
  /** Help text under the control. */
  hint?: string;
  /** Error message. When set, the control is marked invalid and the message is announced. */
  error?: string;
  /** Marks the label and sets `required` on the control. */
  required?: boolean;
  /** Id for the control. Generated when omitted. */
  id?: string;
  className?: string;
}

/**
 * Label, control, hint and error, wired for assistive tech. Internal: consumers
 * use FormField, which renders this directly or through FormFieldConnected.
 */
const FormFieldLayout: React.FC<FormFieldLayoutProps> = ({ label, children, hint, error, required, id, className }) => {
  const generatedId = useId();
  const controlId = id ?? children.props.id ?? generatedId;
  const hintId = hint ? `${controlId}-hint` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  const describedBy = [children.props["aria-describedby"], hintId, errorId].filter(Boolean).join(" ") || undefined;

  const control = isValidElement(children)
    ? cloneElement(children, {
        id: controlId,
        required: required ?? children.props.required,
        "aria-describedby": describedBy,
        "aria-invalid": error ? true : children.props["aria-invalid"],
      })
    : children;

  return (
    <div className={cn("flex flex-col gap-xs", className)}>
      <label htmlFor={controlId}>
        {label}
        {required && (
          <span aria-hidden="true" className="text-error">
            {" "}*
          </span>
        )}
      </label>
      {control}
      {hint && (
        <p id={hintId} className="text-sm text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
};

export { FormFieldLayout };
export type { FormFieldLayoutProps, FormFieldControlProps };
