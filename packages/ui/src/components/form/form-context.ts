"use client";

import { useFormContext, type FieldValues, type UseFormReturn } from "react-hook-form";

/**
 * The surrounding Form's react-hook-form methods. Throws a clear error when a
 * form-bound component is rendered outside <Form>.
 */
const useRequiredFormContext = <TValues extends FieldValues = FieldValues>(
  component: string
): UseFormReturn<TValues> => {
  const form = useFormContext<TValues>() as UseFormReturn<TValues> | null;
  if (!form) {
    throw new Error(`${component} must be rendered inside <Form>.`);
  }
  return form;
};

export { useRequiredFormContext };
