"use client";

import { createContext, use, useEffect, useState } from "react";
import { Avatar, Badge, KeyValueList, Lightbox, Tag } from "@repo/ui";
import { contactContent } from "@me/app/data/page-content";
import {
  availabilityText,
  firstName,
  getCraft,
  getInsightsByAuthor,
  getMember,
  getWorksByMember,
  yearsInPractice,
} from "@me/app/data/queries";
import type { Member } from "@me/app/data/types";
import { availabilityTone } from "../cards/member-card";
import ContactForm from "../forms/contact-form";

type ContactInquiry = "contact" | "consultation" | "partnership";

interface ContactRequest {
  /** Slug of the craftsman the message is for. Without one the guild intake answers. */
  member?: string;
  inquiry?: ContactInquiry;
}

/** Posted by a framed page (a profile preview) to ask the page around it to open the popup. */
const CONTACT_DIALOG_OPEN = "contact-dialog:open";

interface ContactDialogMessage extends ContactRequest {
  type: typeof CONTACT_DIALOG_OPEN;
}

const subjectFor: Record<ContactInquiry, string | undefined> = {
  contact: undefined,
  consultation: "Consultation",
  partnership: "Partnership",
};

const ContactDialogContext = createContext<(request: ContactRequest) => void>(() => {});

/** Opens the contact popup. Outside the provider it does nothing, and the link behind it navigates. */
const useContactDialog = () => use(ContactDialogContext);

interface MemberSummaryProps {
  member: Member;
}

/** The facts the members table shows for a craftsman, so the visitor sees who the message goes to. */
const MemberSummary: React.FC<MemberSummaryProps> = ({ member }) => {
  const craft = getCraft(member.craft);
  return (
    <div className="flex flex-col gap-md">
      <div className="flex items-center gap-sm">
        <Avatar name={member.name} src={member.photo} size="xl" className="lg:hidden" />
        <Avatar name={member.name} src={member.photo} size="3xl" className="hidden lg:flex" />
        <div className="flex flex-col gap-2xs">
          <p className="text-xl text-foreground">{member.name}</p>
          <p className="text-sm text-muted">{member.role}</p>
        </div>
      </div>
      <Badge label={availabilityText(member)} tone={availabilityTone[member.availability]} />
      {/* Below lg the form comes right after the name; the facts are on the profile behind. */}
      <KeyValueList
        className="hidden lg:block"
        items={[
          { label: "Craft", value: craft?.name ?? member.craft },
          { label: "Years", value: yearsInPractice(member) },
          { label: "Location", value: member.location },
          { label: "Top skills", value: member.skills.slice(0, 3).join(" · ") },
          { label: "Projects", value: getWorksByMember(member.slug).length },
          { label: "Insights", value: getInsightsByAuthor(member.slug).length },
        ]}
      />
    </div>
  );
};

interface ContactDialogProviderProps {
  children: React.ReactNode;
}

/**
 * The contact popup for the whole app: the contact form beside the craftsman it goes to, in a
 * `Lightbox`. `ContactLink` opens it; a framed profile preview asks for it with a
 * CONTACT_DIALOG_OPEN message, so the popup covers the page and not the small frame.
 */
const ContactDialogProvider: React.FC<ContactDialogProviderProps> = ({ children }) => {
  const [request, setRequest] = useState<ContactRequest>({});
  const [open, setOpen] = useState(false);

  const show = (next: ContactRequest) => {
    setRequest(next);
    setOpen(true);
  };

  useEffect(() => {
    const onMessage = (event: MessageEvent<ContactDialogMessage>) => {
      if (event.origin !== window.location.origin || event.data?.type !== CONTACT_DIALOG_OPEN) return;
      setRequest({ member: event.data.member, inquiry: event.data.inquiry });
      setOpen(true);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const member = request.member ? getMember(request.member) : undefined;
  const heading = member ? `Talk to ${firstName(member)}.` : contactContent.headline;

  return (
    <ContactDialogContext value={show}>
      {children}
      <Lightbox open={open} onClose={() => setOpen(false)} label={heading}>
        {/* no theme token for this size: the popup scrolls inside the screen on short viewports */}
        <div className="grid max-h-[80dvh] gap-lg overflow-y-auto p-md md:p-lg lg:grid-cols-2">
          <div className="flex flex-col gap-md">
            <Tag label={contactContent.label} />
            <h2 className="text-2xl lg:text-4xl">{heading}</h2>
            <p className="hidden text-base lg:block">{contactContent.text}</p>
            {member && <MemberSummary member={member} />}
          </div>
          <ContactForm
            // A new request starts a fresh form.
            key={`${request.member ?? "guild"}-${request.inquiry ?? "contact"}`}
            submitLabel={contactContent.submitLabel}
            subjectOptions={contactContent.subjectOptions}
            subjectPlaceholder={contactContent.subjectPlaceholder}
            defaultSubject={subjectFor[request.inquiry ?? "contact"]}
            draftKey={`contact-draft:${request.member ?? "guild"}`}
          />
        </div>
      </Lightbox>
    </ContactDialogContext>
  );
};

export { CONTACT_DIALOG_OPEN, ContactDialogProvider, useContactDialog };
export type { ContactDialogMessage, ContactInquiry, ContactRequest };
