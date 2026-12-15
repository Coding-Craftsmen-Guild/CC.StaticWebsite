"use client";

import { useForm, type FieldValues, type UseFormProps, type UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";

/** A zod schema whose input and output are both form value objects. */
type FormSchema = z.ZodType<FieldValues, FieldValues>;

type UseZodFormOptions<TSchema extends FormSchema> = Omit<
  UseFormProps<z.input<TSchema>, unknown, z.output<TSchema>>,
  "resolver"
>;

type UseZodFormReturn<TSchema extends FormSchema> = UseFormReturn<
  z.input<TSchema>,
  unknown,
  z.output<TSchema>
>;

/**
 * `useForm` from react-hook-form, validated by a zod schema.
 *
 * Errors appear on submit, then each field re-validates as it changes, and
 * focus moves to the first invalid field. Pass `defaultValues` for every
 * field so inputs stay controlled by the form from the first render.
 */
function useZodForm<TSchema extends FormSchema>(
  schema: TSchema,
  options?: UseZodFormOptions<TSchema>
): UseZodFormReturn<TSchema> {
  return useForm<z.input<TSchema>, unknown, z.output<TSchema>>({
    mode: "onSubmit",
    reValidateMode: "onChange",
    shouldFocusError: true,
    ...options,
    resolver: zodResolver(schema),
  });
}

export { useZodForm };
export type { FormSchema, UseZodFormOptions, UseZodFormReturn };
