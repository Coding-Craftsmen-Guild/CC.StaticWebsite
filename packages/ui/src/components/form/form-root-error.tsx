"use client";

import { useFormState } from "react-hook-form";
import { cn } from "../../lib/utils";
import { useRequiredFormContext } from "./form-context";

interface FormRootErrorProps {
  className?: string;
}

/**
 * Form-level error: the message Form sets when onSubmit throws, or one set
 * with `form.setError("root", …)` / `form.setError("root.<key>", …)`.
 * Renders nothing while there is no error.
 */
const FormRootError: React.FC<FormRootErrorProps> = ({ className }) => {
  const form = useRequiredFormContext("FormRootError");
  const { errors } = useFormState({ control: form.control });
  const message = errors.root?.message ?? errors.root?.submit?.message;

  if (!message) return null;

  return (
    <p role="alert" className={cn("text-sm text-error", className)}>
      {message}
    </p>
  );
};

export { FormRootError };
export type { FormRootErrorProps };
