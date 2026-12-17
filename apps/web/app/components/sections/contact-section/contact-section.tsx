import { Check } from "lucide-react";
import { Card, GridColumnContainer, ProfileCard, Reveal, Section } from "@repo/ui";
import TextSection from "../text-section";
import ContactForm from "../../forms/contact-form";

export interface ContactSectionProps {
  label: string;
  headline: string;
  text: string;
  submitLabel: string;
  subjectOptions: string[];
  subjectPlaceholder: string;
  trustIndicators: string[];
  craftsman?: { name: string; role: string; bio?: string };
  /** Pre-selects a subject, e.g. "Consultation" when the visitor came from a consultation link. */
  defaultSubject?: string;
}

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
  defaultSubject,
}) => {
  const cs = craftsman ?? DEFAULT_CRAFTSMAN;

  return (
    <Section py="2xl" className="gap-y-xl lg:gap-x-xl items-start">
      <GridColumnContainer colSpan={{ base: 12, lg: 6 }} className="flex flex-col gap-md">
        <TextSection py="none" tag={label} heading={headline} paragraph={text} />
        <Reveal step={3}>
          <ProfileCard name={cs.name} role={cs.role} bio={cs.bio} />
        </Reveal>
        {trustIndicators.length > 0 && (
          <Reveal step={4}>
            <ul className="flex flex-col gap-xs">
              {trustIndicators.map((item) => (
                <li key={item} className="flex items-center gap-xs text-sm text-foreground-light">
                  <Check size={16} className="text-brand-primary shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </GridColumnContainer>
      <GridColumnContainer colSpan={{ base: 12, lg: 6 }}>
        <Reveal step={1}>
          <Card className="flex flex-col gap-md">
            <ContactForm
              submitLabel={submitLabel}
              subjectOptions={subjectOptions}
              subjectPlaceholder={subjectPlaceholder}
              defaultSubject={defaultSubject}
            />
          </Card>
        </Reveal>
      </GridColumnContainer>
    </Section>
  );
};

export default ContactSection;
