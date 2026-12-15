import { z } from "zod";

/**
 * Reusable zod field rules for form schemas. Each takes the messages to show,
 * so wording stays with the form. Compose them in `z.object({...})` and chain
 * further checks where needed (`requiredText("…").max(2000, "…")`).
 */

/** Text that must not be empty after trimming. */
const requiredText = (message: string) => z.string().trim().min(1, message);

/** Optional text. Trims, and an empty value stays "". */
const optionalText = () => z.string().trim();

interface EmailAddressMessages {
  /** Shown when the field is empty. */
  required: string;
  /** Shown when the value is not an email address. */
  invalid: string;
}

/** A required email address. Reports "required" for an empty value, "invalid" otherwise. */
const emailAddress = ({ required, invalid }: EmailAddressMessages) =>
  z
    .string()
    .trim()
    .min(1, { error: required, abort: true })
    .pipe(z.email({ error: invalid }));

/**
 * One value from a list of options, for a Select whose first option is an
 * empty placeholder (`value=""`). The empty value reports `message`.
 */
const requiredChoice = (options: readonly string[], message: string) =>
  z.string().refine((value) => options.includes(value), { error: message });

/** A checkbox that must be ticked (terms, consent). */
const requiredCheckbox = (message: string) =>
  z.boolean().refine((value) => value, { error: message });

export { requiredText, optionalText, emailAddress, requiredChoice, requiredCheckbox };
export type { EmailAddressMessages };
