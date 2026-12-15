"use client";

import { cloneElement } from "react";
import { get, useFormState, type FieldError } from "react-hook-form";
import { useRequiredFormContext } from "./form-context";
import { FormFieldLayout, type FormFieldControlProps, type FormFieldLayoutProps } from "./form-field-layout";

type ControlEvent = React.SyntheticEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>;

interface FormFieldConnectedControlProps extends FormFieldControlProps {
  name?: string;
  onChange?: (event: ControlEvent) => void;
  onBlur?: (event: ControlEvent) => void;
}

interface FormFieldConnectedProps extends Omit<FormFieldLayoutProps, "children"> {
  /** Field name in the form's schema. Dot paths work for nested values (`address.city`). */
  name: string;
  children: React.ReactElement<FormFieldConnectedControlProps>;
}

/**
 * Registers its control with the surrounding Form and shows that field's
 * validation error. Subscribes to the field's own state, so only this field
 * re-renders when its error changes. Rendered by FormField when `name` is set.
 */
const FormFieldConnected: React.FC<FormFieldConnectedProps> = ({ name, error, children, ...props }) => {
  const form = useRequiredFormContext(`FormField "${name}"`);
  const { errors } = useFormState({ control: form.control, name });
  const fieldError = get(errors, name) as FieldError | undefined;

  const { onChange, onBlur, ref, ...registration } = form.register(name);
  const childProps = children.props;

  // The control keeps its own onChange / onBlur; the form's handlers run after them.
  const control = cloneElement(children, {
    ...registration,
    ref,
    onChange: (event: ControlEvent) => {
      childProps.onChange?.(event);
      void onChange(event);
    },
    onBlur: (event: ControlEvent) => {
      childProps.onBlur?.(event);
      void onBlur(event);
    },
  } as FormFieldConnectedControlProps & { ref: typeof ref });

  return (
    <FormFieldLayout error={error ?? fieldError?.message} {...props}>
      {control}
    </FormFieldLayout>
  );
};

export { FormFieldConnected };
export type { FormFieldConnectedProps };
