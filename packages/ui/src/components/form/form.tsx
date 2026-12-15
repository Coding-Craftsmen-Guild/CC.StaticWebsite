"use client";

import { FormProvider, type FieldValues, type UseFormReturn } from "react-hook-form";
import { cn } from "../../lib/utils";

const DEFAULT_SUBMIT_ERROR = "Something went wrong. Please try again.";

interface FormProps<TInput extends FieldValues, TOutput extends FieldValues = TInput>
  extends Omit<React.FormHTMLAttributes<HTMLFormElement>, "onSubmit" | "children"> {
  /** The form from useZodForm (or react-hook-form's useForm). */
  form: UseFormReturn<TInput, unknown, TOutput>;
  /** Runs with the parsed values once the schema passes. May be async; the submit button shows the pending state until it settles. */
  onSubmit: (values: TOutput) => void | Promise<void>;
  /** Shown by FormRootError when onSubmit throws. */
  submitErrorMessage?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * A <form> wired to react-hook-form. Children such as FormField (with `name`),
 * FormSubmit and FormRootError read the form from context, so any layout works.
 * Native validation is off; the schema validates. Generic over the form values,
 * so it is a function component rather than React.FC.
 */
function Form<TInput extends FieldValues, TOutput extends FieldValues = TInput>({
  form,
  onSubmit,
  submitErrorMessage = DEFAULT_SUBMIT_ERROR,
  children,
  className,
  ...props
}: FormProps<TInput, TOutput>) {
  const handleSubmit = form.handleSubmit(async (values) => {
    try {
      await onSubmit(values);
    } catch {
      form.setError("root.submit", { message: submitErrorMessage });
    }
  });

  return (
    <FormProvider {...form}>
      <form noValidate onSubmit={handleSubmit} className={cn("flex flex-col gap-md", className)} {...props}>
        {children}
      </form>
    </FormProvider>
  );
}

export { Form };
export type { FormProps };
