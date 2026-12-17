import NextImage from "next/image";
import { GridRowContainer, GridColumnContainer } from "@repo/ui";
import type { MediaProp } from "@repo/ui";
import StandardBannerSection from "../../components/sections/standard-banner";
import TextImageSection from "../../components/sections/text-image-section";
import TextBackgroundSection from "../../components/sections/text-background-section";
import PeopleSection from "../../components/sections/people-section";
import ContactSection from "../../components/sections/contact-section";
import RowStack, { faqRow, stepsRow, type RowStackRow } from "../../components/row-stack";
import { pageSections } from "../../data/page-sections";
import { networkContent, contactContent } from "../../data/page-content";
import content from "./content.json";
import { howItWorksSections } from "./how-it-works-sections";

const { bgImage: _ni, ...networkProps } = networkContent;
const { bgImage: _co, ...contactProps } = contactContent;

const contactMedia: MediaProp = {
  kind: "image",
  component: ({ className }) => (
    <NextImage fill className={className} src={contactContent.bgImage} alt="" />
  ),
};

const copy = pageSections.howItWorks;

const rows: RowStackRow[] = [
  stepsRow("steps", copy.steps, copy.steps.steps, copy.steps.cta),
  { key: "people", content: <PeopleSection {...networkProps} /> },
  faqRow("faq", copy.faq, copy.faq.items),
];

export default function HowItWorksPage() {
  return (
    <>
      <StandardBannerSection {...content.banner} />
      {howItWorksSections.map((section, index) => {
        if (section.style === "text_image") {
          const { style: _s, ...props } = section;
          return <TextImageSection key={index} {...props} />;
        }
        const { style: _s, ...props } = section;
        return <TextBackgroundSection key={index} {...props} />;
      })}

      <RowStack rows={rows} images={[networkContent.bgImage]} />

      <GridRowContainer stacked bgColor="background" border="top" media={contactMedia}>
        <GridColumnContainer colSpan={12}>
          <ContactSection {...contactProps} />
        </GridColumnContainer>
      </GridRowContainer>
    </>
  );
}
