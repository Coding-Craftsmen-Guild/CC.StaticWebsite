"use client";

import { FormFieldConnected } from "./form-field-connected";
import { FormFieldLayout, type FormFieldLayoutProps } from "./form-field-layout";

interface FormFieldProps extends FormFieldLayoutProps {
  /**
   * Field name in the surrounding Form's schema. When set, FormField registers
   * the control with the form and shows its validation error, so the control
   * needs no `name`, `value` or `onChange`. Requires a parent <Form>.
   * Leave it out to use FormField on its own with an explicit `error`.
   */
  name?: string;
}

/** A labelled form control with optional hint and error. See FormFieldProps.name for use inside <Form>. */
const FormField: React.FC<FormFieldProps> = ({ name, ...props }) => {
  if (name) return <FormFieldConnected name={name} {...props} />;
  return <FormFieldLayout {...props} />;
};

export { FormField };
export type { FormFieldProps };
