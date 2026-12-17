import type { Metadata } from "next";
import { LogoCarousel, Reveal, TechCloud } from "@repo/ui";
import CardGrid from "../components/card-grid";
import CardPair from "../components/card-pair";
import CraftCard from "../components/cards/craft-card";
import RowStack, { faqRow, statsRow, stepsRow, testimonialsRow, type RowStackRow } from "../components/row-stack";
import CraftsmanContactSection from "../components/sections/craftsman-contact-section";
import ListingSection from "../components/sections/listing-section";
import StandardBannerSection from "../components/sections/standard-banner";
import { rowImages } from "../data/imagery";
import { industryWeightLabels, pageSections } from "../data/page-sections";
import {
  crafts,
  getAllTestimonials,
  getClients,
  getGuildCertifications,
  getGuildFigures,
  getGuildIndustries,
  getGuildTechnologies,
} from "../data/queries";
import content from "./content.json";
import NextLink from "next/link";
import { linkIndustries, linkTechnologies } from "../data/filters";
import { certificationLogos, clientLogos } from "../data/logos";

export const metadata: Metadata = {
  title: "Crafts",
  description: content.banner.subtitle,
};

export default function CraftsPage() {
  const copy = pageSections.crafts;

  const rows: RowStackRow[] = [
    {
      key: "crafts",
      content: (
        <ListingSection
          tag="The disciplines"
          heading="Find the craft your problem needs"
          text="Most engagements draw on two or three crafts. Start with the one closest to the problem; the guild brings in the rest."
        >
          <CardGrid>
            {crafts.map((craft) => (
              <CraftCard key={craft.slug} craft={craft} />
            ))}
          </CardGrid>
        </ListingSection>
      ),
    },
    statsRow("figures", copy.figures, getGuildFigures()),
    {
      key: "toolbox",
      content: (
        <ListingSection {...copy.toolbox}>
          <CardPair
            items={[
              {
                key: "technologies",
                title: "Core technologies",
                content: (
                  <TechCloud
                    items={linkTechnologies(getGuildTechnologies())}
                    linkComponent={NextLink}
                    label="Core technologies used across the guild"
                    className="flex-1 content-center"
                  />
                ),
              },
              {
                key: "industries",
                title: "Industries served",
                content: (
                  <TechCloud
                    items={linkIndustries(getGuildIndustries())}
                    linkComponent={NextLink}
                    label="Industries served by the guild"
                    weightLabels={industryWeightLabels}
                    className="flex-1 content-center"
                  />
                ),
              },
            ]}
          />
        </ListingSection>
      ),
    },
    stepsRow("combine", copy.combine, copy.combine.steps),
    testimonialsRow("testimonials", copy.testimonials, getAllTestimonials(), "Client testimonials across the crafts"),
    {
      key: "credentials",
      content: (
        <ListingSection {...copy.credentials}>
          <div className="flex flex-col gap-xl">
            <Reveal step={3}>
              <LogoCarousel
                bleed
                label="Certifications and partnerships"
                items={certificationLogos(getGuildCertifications())}
              />
            </Reveal>
            <Reveal step={4}>
              <LogoCarousel
                bleed
                label="Clients"
                items={clientLogos(
                  getClients().map((client) => ({
                    name: client.name,
                    detail: client.industry,
                  })),
                )}
              />
            </Reveal>
          </div>
        </ListingSection>
      ),
    },
    faqRow("faq", copy.faq, copy.faq.items),
  ];

  return (
    <>
      <StandardBannerSection {...content.banner} />
      <RowStack rows={rows} images={rowImages.filter((image) => image !== content.banner.bgImage)} />
      <CraftsmanContactSection type="consultation" />
    </>
  );
}
