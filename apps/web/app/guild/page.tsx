import NextImage from "next/image";
import { GridRowContainer, GridColumnContainer } from "@repo/ui";
import type { MediaProp } from "@repo/ui";
import StandardBannerSection from "../components/sections/standard-banner";
import TextImageSection from "../components/sections/text-image-section";
import TextBackgroundSection from "../components/sections/text-background-section";
import ContactSection from "../components/sections/contact-section";
import { contactContent } from "../data/page-content";
import content from "./content.json";
import { historySections } from "./history-sections";

const { bgImage: _co, ...contactProps } = contactContent;

const contactMedia: MediaProp = {
  kind: "image",
  component: ({ className }) => (
    <NextImage fill className={className} src={contactContent.bgImage} alt="" />
  ),
};

export default function GuildPage() {
  return (
    <>
      <StandardBannerSection {...content.banner} />
      {historySections.map((section, index) => {
        if (section.style === "text_image") {
          const { style: _s, ...props } = section;
          return <TextImageSection key={index} {...props} />;
        }
        const { style: _s, ...props } = section;
        return <TextBackgroundSection key={index} {...props} />;
      })}

      <GridRowContainer bgColor="background" border="top" media={contactMedia}>
        <GridColumnContainer colSpan={12}>
          <ContactSection {...contactProps} />
        </GridColumnContainer>
      </GridRowContainer>
    </>
  );
}
