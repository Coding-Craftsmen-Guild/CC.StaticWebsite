import { z } from "zod";
import { emailAddress, requiredChoice, requiredText } from "@repo/ui";

const MESSAGE_MAX_LENGTH = 5000;

/** Validation for the contact form. The subject must be one of the offered options. */
const createContactFormSchema = (subjectOptions: readonly string[]) =>
  z.object({
    name: requiredText("Enter your name."),
    email: emailAddress({
      required: "Enter your email address.",
      invalid: "Enter an email address like name@example.com.",
    }),
    subject: requiredChoice(subjectOptions, "Choose a subject."),
    message: requiredText("Tell us about your project.").max(
      MESSAGE_MAX_LENGTH,
      `Keep your message under ${MESSAGE_MAX_LENGTH} characters.`
    ),
  });

type ContactFormSchema = ReturnType<typeof createContactFormSchema>;

/** Values as typed into the form. */
type ContactFormInput = z.input<ContactFormSchema>;

/** Values after validation (trimmed). This is what gets sent. */
type ContactFormValues = z.output<ContactFormSchema>;

const CONTACT_FORM_DEFAULTS: ContactFormInput = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export { createContactFormSchema, CONTACT_FORM_DEFAULTS };
export type { ContactFormSchema, ContactFormInput, ContactFormValues };
