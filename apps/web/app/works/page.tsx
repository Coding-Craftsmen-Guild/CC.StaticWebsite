import type { Metadata } from "next";
import NextLink from "next/link";
import { Button, EmptyState, GridColumnContainer, GridRowContainer } from "@repo/ui";
import CardGrid from "../components/card-grid";
import WorkCard from "../components/cards/work-card";
import FilterBar from "../components/filter-bar";
import CraftsmanContactSection from "../components/sections/craftsman-contact-section";
import ListingSection from "../components/sections/listing-section";
import StandardBannerSection from "../components/sections/standard-banner";
import { craftFilterOptions, craftParam } from "../data/filters";
import type { SearchParams } from "../data/filters";
import { getWorksByCraft, works } from "../data/queries";
import content from "./content.json";

export const metadata: Metadata = {
  title: "Works",
  description: content.banner.subtitle,
};

interface WorksPageProps {
  searchParams: Promise<SearchParams>;
}

export default async function WorksPage({ searchParams }: WorksPageProps) {
  const craft = craftParam(await searchParams);
  const shown = craft ? getWorksByCraft(craft) : works;
  const options = craftFilterOptions("/works", craft, [...new Set(works.flatMap((work) => work.crafts))]);

  return (
    <>
      <StandardBannerSection {...content.banner} />
      <GridRowContainer bgColor="background-elevated" border="top">
        <GridColumnContainer colSpan={12}>
          <ListingSection
            tag="Case studies"
            heading={`${shown.length} ${shown.length === 1 ? "engagement" : "engagements"}`}
            toolbar={<FilterBar label="Filter works by craft" options={options} />}
          >
            {shown.length > 0 ? (
              <CardGrid>
                {shown.map((work) => (
                  <WorkCard key={work.slug} work={work} />
                ))}
              </CardGrid>
            ) : (
              <EmptyState
                as="h3"
                title="No works in this craft yet"
                description="The guild has not published a case study for this craft."
                action={
                  <Button asChild size="sm">
                    <NextLink href="/works">Show all works</NextLink>
                  </Button>
                }
              />
            )}
          </ListingSection>
        </GridColumnContainer>
      </GridRowContainer>
      <CraftsmanContactSection />
    </>
  );
}
