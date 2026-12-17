import type { Metadata } from "next";
import CraftsmanContactSection from "../components/sections/craftsman-contact-section";
import type { ContactType } from "../components/sections/craftsman-contact-section";
import StandardBannerSection from "../components/sections/standard-banner";
import RowStack, { faqRow, stepsRow, testimonialsRow, type RowStackRow } from "../components/row-stack";
import { rowImages } from "../data/imagery";
import { pageSections } from "../data/page-sections";
import { param } from "../data/filters";
import type { SearchParams } from "../data/filters";
import { firstName, getAllTestimonials, getMember } from "../data/queries";
import content from "./content.json";

export const metadata: Metadata = {
  title: "Contact",
  description: content.banner.subtitle,
};

const contactTypes: readonly ContactType[] = ["contact", "consultation", "partnership"];

const isContactType = (value: string | undefined): value is ContactType =>
  contactTypes.includes(value as ContactType);

const copy = pageSections.contact;

const rows: RowStackRow[] = [
  stepsRow("next", copy.next, copy.next.steps),
  testimonialsRow("proof", copy.proof, getAllTestimonials(), "Client testimonials"),
  faqRow("faq", copy.faq, copy.faq.items),
];

interface ContactPageProps {
  searchParams: Promise<SearchParams>;
}

/** `?member=<slug>` addresses the form to one craftsman; `?type=` pre-selects the subject. */
export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const member = getMember(param(params, "member") ?? "");
  const type = param(params, "type");

  return (
    <>
      <StandardBannerSection
        {...content.banner}
        title={member ? `Talk to ${firstName(member)}` : content.banner.title}
        subtitle={member ? `${member.role}. ${member.bio}` : content.banner.subtitle}
      />
      <CraftsmanContactSection member={member} type={isContactType(type) ? type : "contact"} />
      <RowStack rows={rows} images={rowImages.filter((image) => image !== content.banner.bgImage)} />
    </>
  );
}
