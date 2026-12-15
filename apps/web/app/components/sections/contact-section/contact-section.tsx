"use client";

import { useRef, useState } from "react";
import { Check, CheckCircle } from "lucide-react";
import {
  Section,
  GridColumnContainer,
  Button,
  ProfileCard,
  Input,
  Textarea,
  Select,
  FormField,
  Card,
} from "@repo/ui";
import TextSection from "../text-section";

export interface ContactSectionProps {
  label: string;
  headline: string;
  text: string;
  submitLabel: string;
  subjectOptions: string[];
  subjectPlaceholder: string;
  trustIndicators: string[];
  craftsman?: { name: string; role: string; bio?: string };
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const EMPTY_FORM: FormState = { name: "", email: "", subject: "", message: "" };

const FIELD_ORDER: (keyof FormState)[] = ["name", "email", "subject", "message"];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DEFAULT_CRAFTSMAN = {
  name: "Guild Intake",
  role: "Delivery Craft",
  bio: "We match you with the right specialist for your project.",
};

const validate = (form: FormState): FormErrors => {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = "Enter your name.";
  if (!form.email.trim()) errors.email = "Enter your email address.";
  else if (!EMAIL_PATTERN.test(form.email.trim()))
    errors.email = "Enter an email address like name@example.com.";
  if (!form.subject) errors.subject = "Choose a subject.";
  if (!form.message.trim()) errors.message = "Tell us about your project.";
  return errors;
};

const ContactSection: React.FC<ContactSectionProps> = ({
  label,
  headline,
  text,
  submitLabel,
  subjectOptions,
  subjectPlaceholder,
  trustIndicators,
  craftsman,
}) => {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const cs = craftsman ?? DEFAULT_CRAFTSMAN;

  const update =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const value = e.target.value;
      setForm((prev) => ({ ...prev, [field]: value }));
      // Clear a field's error as soon as the user edits it.
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next = validate(form);
    setErrors(next);
    const firstInvalid = FIELD_ORDER.find((field) => next[field]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setSubmitted(true);
  };

  const reset = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <Section py="2xl" className="gap-y-xl lg:gap-x-xl items-start">
      <GridColumnContainer colSpan={{ base: 12, lg: 6 }} className="flex flex-col gap-md">
        <TextSection py="none" tag={label} heading={headline} paragraph={text} />
        <ProfileCard name={cs.name} role={cs.role} bio={cs.bio} />
        {trustIndicators.length > 0 && (
          <ul className="flex flex-col gap-xs">
            {trustIndicators.map((item) => (
              <li key={item} className="flex items-center gap-xs text-sm text-foreground-light">
                <Check size={16} className="text-brand-primary shrink-0" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        )}
      </GridColumnContainer>
      <GridColumnContainer colSpan={{ base: 12, lg: 6 }}>
        <Card className="flex flex-col gap-md">
          {submitted ? (
            <div
              role="status"
              className="flex flex-col items-center justify-center gap-md py-xl text-center"
            >
              <CheckCircle
                size={52}
                className="text-brand-primary"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <p className="text-base">
                Your message has been sent.
                <br />
                Expect a reply within 24 hours.
              </p>
              <Button variant="ghost" color="neutral" size="sm" onClick={reset}>
                Send another message
              </Button>
            </div>
          ) : (
            <form
              ref={formRef}
              noValidate
              onSubmit={onSubmit}
              aria-labelledby="contact-form-heading"
              className="flex flex-col gap-md"
            >
              <h3 id="contact-form-heading" className="text-xl">
                Send a Message
              </h3>

              <FormField label="Name" required error={errors.name}>
                <Input
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={update("name")}
                />
              </FormField>

              <FormField label="Email" required error={errors.email}>
                <Input
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  placeholder="name@example.com"
                  value={form.email}
                  onChange={update("email")}
                />
              </FormField>

              <FormField label="Subject" required error={errors.subject}>
                <Select name="subject" value={form.subject} onChange={update("subject")}>
                  <option value="">{subjectPlaceholder}</option>
                  {subjectOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </Select>
              </FormField>

              <FormField label="Message" required error={errors.message}>
                <Textarea
                  name="message"
                  placeholder="Describe your project or question…"
                  value={form.message}
                  onChange={update("message")}
                  rows={5}
                  resize="vertical"
                />
              </FormField>

              <Button type="submit" variant="outlined" color="primary" size="lg" className="w-full">
                {submitLabel}
              </Button>

              <p className="text-xs text-center text-muted">
                Your message goes directly to the craftsman. We respect your privacy.
              </p>
            </form>
          )}
        </Card>
      </GridColumnContainer>
    </Section>
  );
};

export default ContactSection;
