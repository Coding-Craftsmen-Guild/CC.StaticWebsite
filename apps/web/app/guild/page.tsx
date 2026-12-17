import NextImage from "next/image";
import { GridRowContainer, GridColumnContainer, LogoCarousel, Reveal, TechCloud } from "@repo/ui";
import type { MediaProp } from "@repo/ui";
import StandardBannerSection from "../components/sections/standard-banner";
import TextImageSection from "../components/sections/text-image-section";
import TextBackgroundSection from "../components/sections/text-background-section";
import ContactSection from "../components/sections/contact-section";
import ListingSection from "../components/sections/listing-section";
import RowStack, { statsRow, type RowStackRow } from "../components/row-stack";
import { contactContent } from "../data/page-content";
import { rowImages } from "../data/imagery";
import { industryWeightLabels, pageSections } from "../data/page-sections";
import { getGuildCertifications, getGuildFigures, getGuildIndustries } from "../data/queries";
import content from "./content.json";
import { historySections } from "./history-sections";
import NextLink from "next/link";
import { linkIndustries } from "../data/filters";
import { certificationLogos } from "../data/logos";

const { bgImage: _co, ...contactProps } = contactContent;

const contactMedia: MediaProp = {
  kind: "image",
  component: ({ className }) => <NextImage fill className={className} src={contactContent.bgImage} alt="" />,
};

const copy = pageSections.guild;

const rows: RowStackRow[] = [
  statsRow("figures", copy.figures, getGuildFigures()),
  {
    key: "credentials",
    content: (
      <ListingSection {...copy.credentials}>
        <div className="flex flex-col gap-xl">
          <Reveal step={3}>
            <TechCloud
              items={linkIndustries(getGuildIndustries())}
              label="Industries served by the guild"
              weightLabels={industryWeightLabels}
              linkComponent={NextLink}
            />
          </Reveal>
          <Reveal step={4}>
            <LogoCarousel
              bleed
              label="Certifications and partnerships held by guild members"
              items={certificationLogos(getGuildCertifications())}
            />
          </Reveal>
        </div>
      </ListingSection>
    ),
  },
];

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

      <RowStack rows={rows} images={rowImages} start="media" />

      <GridRowContainer stacked bgColor="background" border="top" media={contactMedia}>
        <GridColumnContainer colSpan={12}>
          <ContactSection {...contactProps} />
        </GridColumnContainer>
      </GridRowContainer>
    </>
  );
}
