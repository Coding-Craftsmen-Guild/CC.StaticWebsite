import type { Metadata } from "next";
import { GridColumnContainer, GridRowContainer } from "@repo/ui";
import CardGrid from "../components/card-grid";
import CraftCard from "../components/cards/craft-card";
import CraftsmanContactSection from "../components/sections/craftsman-contact-section";
import ListingSection from "../components/sections/listing-section";
import StandardBannerSection from "../components/sections/standard-banner";
import { crafts } from "../data/queries";
import content from "./content.json";

export const metadata: Metadata = {
  title: "Crafts",
  description: content.banner.subtitle,
};

export default function CraftsPage() {
  return (
    <>
      <StandardBannerSection {...content.banner} />
      <GridRowContainer bgColor="background-elevated" border="top">
        <GridColumnContainer colSpan={12}>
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
        </GridColumnContainer>
      </GridRowContainer>
      <CraftsmanContactSection type="consultation" />
    </>
  );
}
