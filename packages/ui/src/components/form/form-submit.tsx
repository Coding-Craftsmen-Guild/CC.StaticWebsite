"use client";

import { useFormState } from "react-hook-form";
import { Button, type ButtonProps } from "../button";
import { useRequiredFormContext } from "./form-context";

interface FormSubmitProps extends Omit<ButtonProps, "type" | "asChild"> {
  /** Label while onSubmit is running. Defaults to `children`. */
  pendingLabel?: React.ReactNode;
}

/** The submit Button of the surrounding Form. Disabled and `aria-busy` while the form submits. */
const FormSubmit: React.FC<FormSubmitProps> = ({ pendingLabel, disabled, children, ...props }) => {
  const form = useRequiredFormContext("FormSubmit");
  const { isSubmitting } = useFormState({ control: form.control });

  return (
    <Button
      type="submit"
      disabled={disabled || isSubmitting}
      aria-busy={isSubmitting || undefined}
      {...props}
    >
      {isSubmitting && pendingLabel ? pendingLabel : children}
    </Button>
  );
};

export { FormSubmit };
export type { FormSubmitProps };
