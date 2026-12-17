import NextImage from "next/image";
import { GridRowContainer, GridColumnContainer, MeterList, Reveal } from "@repo/ui";
import type { MediaProp } from "@repo/ui";
import StandardBannerSection from "../../components/sections/standard-banner";
import TextImageSection from "../../components/sections/text-image-section";
import TextBackgroundSection from "../../components/sections/text-background-section";
import PortfolioSection from "../../components/sections/portfolio-section";
import ContactSection from "../../components/sections/contact-section";
import ListingSection from "../../components/sections/listing-section";
import RowStack, { faqRow, testimonialsRow, type RowStackRow } from "../../components/row-stack";
import { rowImages } from "../../data/imagery";
import { pageSections } from "../../data/page-sections";
import { crafts, getAllTestimonials } from "../../data/queries";
import { portfolioContent, contactContent } from "../../data/page-content";
import content from "./content.json";
import { philosophySections } from "./philosophy-sections";

const { bgImage: _co, ...contactProps } = contactContent;

const contactMedia: MediaProp = {
  kind: "image",
  component: ({ className }) => (
    <NextImage fill className={className} src={contactContent.bgImage} alt="" />
  ),
};

const copy = pageSections.philosophy;

// The headline benchmark of each craft, so the standard is shown across the guild.
const standards = crafts.flatMap((craft) => {
  const benchmark = craft.benchmarks.items[0];
  return benchmark ? [{ ...benchmark, label: `${craft.name}: ${benchmark.label}` }] : [];
});

const rows: RowStackRow[] = [
  {
    key: "standards",
    content: (
      <ListingSection {...copy.standards}>
        <Reveal step={3} className="lg:w-9/12">
          <MeterList items={standards} />
        </Reveal>
      </ListingSection>
    ),
  },
  { key: "portfolio", content: <PortfolioSection {...portfolioContent} /> },
  testimonialsRow("testimonials", copy.testimonials, getAllTestimonials(), "Client testimonials"),
  faqRow("faq", copy.faq, copy.faq.items),
];

export default function PhilosophyPage() {
  return (
    <>
      <StandardBannerSection {...content.banner} />
      {philosophySections.map((section, index) => {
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
