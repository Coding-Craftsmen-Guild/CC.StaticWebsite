"use client";

import { useEffect, useId, useState } from "react";
import { CheckCircle } from "lucide-react";
import {
  Button,
  Form,
  FormField,
  FormRootError,
  FormSubmit,
  Input,
  Select,
  Textarea,
  useZodForm,
} from "@repo/ui";
import { CONTACT_FORM_DEFAULTS, createContactFormSchema, type ContactFormValues } from "./contact-form-schema";
import { sendContactMessage } from "./send-contact-message";

export interface ContactFormProps {
  submitLabel: string;
  subjectOptions: string[];
  subjectPlaceholder: string;
  defaultSubject?: string;
  /**
   * Keeps what is typed for this browser session under this key, so closing the popup by
   * accident does not lose a message. Cleared once the message is sent.
   */
  draftKey?: string;
}

const readDraft = (key: string): Partial<ContactFormValues> | undefined => {
  try {
    const stored = sessionStorage.getItem(key);
    return stored ? (JSON.parse(stored) as Partial<ContactFormValues>) : undefined;
  } catch {
    // Storage can be blocked or hold something else; the form then starts empty.
    return undefined;
  }
};

const writeDraft = (key: string, values: Partial<ContactFormValues> | undefined) => {
  try {
    if (values) sessionStorage.setItem(key, JSON.stringify(values));
    else sessionStorage.removeItem(key);
  } catch {
    // Without storage there is no draft.
  }
};

const ContactForm: React.FC<ContactFormProps> = ({
  submitLabel,
  subjectOptions,
  subjectPlaceholder,
  defaultSubject,
  draftKey,
}) => {
  const headingId = useId();
  const [sent, setSent] = useState(false);
  const form = useZodForm(createContactFormSchema(subjectOptions), {
    // A saved draft wins over the defaults. Only the popup passes `draftKey`, and it renders in
    // the browser alone, so reading storage here cannot differ from a server render.
    defaultValues: {
      ...CONTACT_FORM_DEFAULTS,
      subject: defaultSubject ?? "",
      ...(draftKey ? readDraft(draftKey) : undefined),
    },
  });

  // Save each change as the draft.
  useEffect(() => {
    if (!draftKey) return;
    const subscription = form.watch((values) => writeDraft(draftKey, values));
    return () => subscription.unsubscribe();
  }, [draftKey, form]);

  const onSubmit = async (values: ContactFormValues) => {
    await sendContactMessage(values);
    if (draftKey) writeDraft(draftKey, undefined);
    setSent(true);
  };

  const sendAnother = () => {
    form.reset({ ...CONTACT_FORM_DEFAULTS, subject: defaultSubject ?? "" });
    setSent(false);
  };

  if (sent) {
    return (
      <div
        role="status"
        // The form is gone, so focus moves here; the next Tab then continues from this panel.
        tabIndex={-1}
        ref={(node) => node?.focus()}
        className="flex flex-col items-center justify-center gap-md py-xl text-center"
      >
        <CheckCircle size={52} className="text-brand-primary" strokeWidth={1.5} aria-hidden="true" />
        <p className="text-base">
          Your message has been sent.
          <br />
          Expect a reply within 24 hours.
        </p>
        <Button variant="ghost" color="neutral" size="sm" onClick={sendAnother}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <Form form={form} onSubmit={onSubmit} aria-labelledby={headingId}>
      <h3 id={headingId} className="text-xl">
        Send a Message
      </h3>

      <FormField name="name" label="Name" required>
        <Input type="text" autoComplete="name" placeholder="Your name" />
      </FormField>

      <FormField name="email" label="Email" required>
        <Input type="email" autoComplete="email" spellCheck={false} placeholder="name@example.com" />
      </FormField>

      <FormField name="subject" label="Subject" required>
        <Select>
          <option value="">{subjectPlaceholder}</option>
          {subjectOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </Select>
      </FormField>

      <FormField name="message" label="Message" required>
        <Textarea placeholder="Describe your project or question…" rows={5} resize="vertical" />
      </FormField>

      <FormRootError />

      <FormSubmit variant="filled" color="primary" size="lg" pendingLabel="Sending…" className="w-full">
        {submitLabel}
      </FormSubmit>

      <p className="text-xs text-center text-muted">
        Your message goes directly to the craftsman. We respect your privacy.
      </p>
    </Form>
  );
};

export default ContactForm;
