import NextImage from "next/image";
import { GridColumnContainer, GridRowContainer } from "@repo/ui";
import type { MediaProp } from "@repo/ui";
import { contactContent } from "../../../data/page-content";
import { firstName, getCraft } from "../../../data/queries";
import type { Member } from "../../../data/types";
import ContactSection from "../contact-section";

type ContactType = "contact" | "consultation" | "partnership";

interface CraftsmanContactSectionProps {
  /** The craftsman the visitor would talk to. Without one, the guild intake answers. */
  member?: Member;
  type?: ContactType;
}

const subjectFor: Record<ContactType, string | undefined> = {
  contact: undefined,
  consultation: "Consultation",
  partnership: "Partnership",
};

const { bgImage, ...contactProps } = contactContent;

const contactMedia: MediaProp = {
  kind: "image",
  component: ({ className }) => <NextImage fill className={className} src={bgImage} alt="" />,
};

/** The closing contact row of a page, addressed to one craftsman when the page is about their work. */
const CraftsmanContactSection: React.FC<CraftsmanContactSectionProps> = ({ member, type = "contact" }) => {
  const craftsman = member && {
    name: member.name,
    role: `${member.role} · ${getCraft(member.craft)?.name ?? ""}`,
    bio: member.bio,
  };

  return (
    <GridRowContainer stacked bgColor="background" border="top" media={contactMedia}>
      <GridColumnContainer colSpan={12}>
        <ContactSection
          {...contactProps}
          headline={member ? `Talk to ${firstName(member)}.` : contactProps.headline}
          craftsman={craftsman}
          defaultSubject={subjectFor[type]}
        />
      </GridColumnContainer>
    </GridRowContainer>
  );
};

export default CraftsmanContactSection;
export type { ContactType };
