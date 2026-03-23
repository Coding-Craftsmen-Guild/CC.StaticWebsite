"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";
import {
  Section,
  GridColumnContainer,
  Button,
  ProfileCard,
  Input,
  Textarea,
  Select,
  FormFieldset,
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

const EMPTY_FORM: FormState = { name: "", email: "", subject: "", message: "" };

const DEFAULT_CRAFTSMAN = {
  name: "Guild Intake",
  role: "Delivery Craft",
  bio: "We match you with the right specialist for your project.",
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
  const [submitted, setSubmitted] = useState(false);

  const cs = craftsman ?? DEFAULT_CRAFTSMAN;

  return (
    <Section py="2xl" className="gap-xl items-start">
      <GridColumnContainer colSpan={12} className="lg:col-span-6 flex flex-col gap-md">
        <TextSection py="none" tag={label} heading={headline} paragraph={text} />
        <ProfileCard name={cs.name} role={cs.role} bio={cs.bio} />
        {trustIndicators.length > 0 && (
          <div className="flex flex-col gap-xs">
            {trustIndicators.map((item) => (
              <span key={item}>&#10003; {item}</span>
            ))}
          </div>
        )}
      </GridColumnContainer>
      <GridColumnContainer
        colSpan={12}
        className="lg:col-span-6"
      >
        <Card className="flex flex-col gap-md">
        {submitted ? (
          <div className="flex flex-col items-center justify-center gap-md py-xl text-center">
            <CheckCircle size={52} className="text-brand-primary" strokeWidth={1.5} />
            <p className="text-base">
              Your message has been sent.<br />
              Expect a reply within 24 hours.
            </p>
            <button
              onClick={() => { setSubmitted(false); setForm(EMPTY_FORM); }}
              className="text-sm underline bg-transparent border-none cursor-pointer p-0"
            >
              Send another message
            </button>
          </div>
        ) : (
          <>
            <h4>Send a Message</h4>

            <FormFieldset label="Name" htmlFor="contact-name">
              <Input
                id="contact-name"
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              />
            </FormFieldset>

            <FormFieldset label="Email" htmlFor="contact-email">
              <Input
                id="contact-email"
                type="email"
                placeholder="your@email.com"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              />
            </FormFieldset>

            <FormFieldset label="Subject" htmlFor="contact-subject">
              <Select
                id="contact-subject"
                value={form.subject}
                isEmpty={!form.subject}
                onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
              >
                <option value="">{subjectPlaceholder}</option>
                {subjectOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </Select>
            </FormFieldset>

            <FormFieldset label="Message" htmlFor="contact-message">
              <Textarea
                id="contact-message"
                placeholder="Describe your project or question..."
                value={form.message}
                onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                rows={5}
              />
            </FormFieldset>

            <Button
              variant="outlined"
              color="primary"
              size="lg"
              className="w-full"
              onClick={() => setSubmitted(true)}
            >
              {submitLabel}
            </Button>

            <p className="text-xs text-center">
              Your message goes directly to the craftsman. We respect your privacy.
            </p>
          </>
        )}
        </Card>
      </GridColumnContainer>
    </Section>
  );
};

export default ContactSection;
