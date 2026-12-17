"use client";

import { useId, useState } from "react";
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
}

const ContactForm: React.FC<ContactFormProps> = ({ submitLabel, subjectOptions, subjectPlaceholder, defaultSubject }) => {
  const headingId = useId();
  const [sent, setSent] = useState(false);
  const form = useZodForm(createContactFormSchema(subjectOptions), {
    defaultValues: { ...CONTACT_FORM_DEFAULTS, subject: defaultSubject ?? "" },
  });

  const onSubmit = async (values: ContactFormValues) => {
    await sendContactMessage(values);
    setSent(true);
  };

  const sendAnother = () => {
    form.reset({ ...CONTACT_FORM_DEFAULTS, subject: defaultSubject ?? "" });
    setSent(false);
  };

  if (sent) {
    return (
      <div role="status" className="flex flex-col items-center justify-center gap-md py-xl text-center">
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
