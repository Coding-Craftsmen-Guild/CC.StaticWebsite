import NextImage from "next/image";
import { GridRowContainer, GridColumnContainer, LogoWall, Reveal, TechCloud } from "@repo/ui";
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

const { bgImage: _co, ...contactProps } = contactContent;

const contactMedia: MediaProp = {
  kind: "image",
  component: ({ className }) => (
    <NextImage fill className={className} src={contactContent.bgImage} alt="" />
  ),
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
            <TechCloud items={getGuildIndustries()} label="Industries served by the guild" weightLabels={industryWeightLabels} />
          </Reveal>
          <Reveal step={4}>
            <LogoWall
              label="Certifications and partnerships held by guild members"
              columns={6}
              items={getGuildCertifications().map((c) => ({ name: c.name, detail: c.issuer }))}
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

      <GridRowContainer bgColor="background" border="top" media={contactMedia}>
        <GridColumnContainer colSpan={12}>
          <ContactSection {...contactProps} />
        </GridColumnContainer>
      </GridRowContainer>
    </>
  );
}
