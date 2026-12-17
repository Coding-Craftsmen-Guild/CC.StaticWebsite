"use client";

import NextLink from "next/link";
import { useContactDialog, type ContactInquiry } from "./contact-dialog";

interface ContactLinkProps {
  /** Slug of the craftsman to contact. */
  member?: string;
  inquiry?: ContactInquiry;
  className?: string;
  children?: React.ReactNode;
}

/**
 * A link to the contact page that opens the contact popup instead on a plain click. It stays a
 * real link (new tab, no JavaScript), and takes button styles from `Button asChild`. Inside a
 * framed preview, `EmbedLinks` reads its `data-contact-*` attributes and asks the page around it.
 */
const ContactLink: React.FC<ContactLinkProps> = ({ member, inquiry = "contact", className, children }) => {
  const open = useContactDialog();
  const params = new URLSearchParams({ type: inquiry });
  if (member) params.set("member", member);

  return (
    <NextLink
      href={`/contact?${params.toString()}`}
      prefetch={false}
      data-contact-inquiry={inquiry}
      data-contact-member={member}
      className={className}
      onClick={(event) => {
        if (event.defaultPrevented || event.button !== 0) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        open({ member, inquiry });
      }}
    >
      {children}
    </NextLink>
  );
};

export default ContactLink;
export type { ContactLinkProps };
