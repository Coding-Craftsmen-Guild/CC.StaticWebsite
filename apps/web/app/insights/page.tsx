import type { Metadata } from "next";
import NextLink from "next/link";
import { Button, EmptyState, GridColumnContainer, GridRowContainer } from "@repo/ui";
import CardGrid from "../components/card-grid";
import InsightCard from "../components/cards/insight-card";
import FilterBar from "../components/filter-bar";
import CraftsmanContactSection from "../components/sections/craftsman-contact-section";
import ListingSection from "../components/sections/listing-section";
import StandardBannerSection from "../components/sections/standard-banner";
import { craftFilterOptions, craftParam } from "../data/filters";
import type { SearchParams } from "../data/filters";
import { getInsightsByCraft, insights } from "../data/queries";
import content from "./content.json";

export const metadata: Metadata = {
  title: "Insights",
  description: content.banner.subtitle,
};

interface InsightsPageProps {
  searchParams: Promise<SearchParams>;
}

export default async function InsightsPage({ searchParams }: InsightsPageProps) {
  const craft = craftParam(await searchParams);
  const shown = craft ? getInsightsByCraft(craft) : insights;
  const options = craftFilterOptions("/insights", craft, [...new Set(insights.map((insight) => insight.craft))]);

  return (
    <>
      <StandardBannerSection {...content.banner} />
      <GridRowContainer bgColor="background-elevated" border="top">
        <GridColumnContainer colSpan={12}>
          <ListingSection
            tag="The journal"
            heading="Latest insights"
            toolbar={<FilterBar label="Filter insights by craft" options={options} />}
          >
            {shown.length > 0 ? (
              <CardGrid>
                {shown.map((insight) => (
                  <InsightCard key={insight.slug} insight={insight} />
                ))}
              </CardGrid>
            ) : (
              <EmptyState
                as="h3"
                title="Nothing written on this craft yet"
                action={
                  <Button asChild size="sm">
                    <NextLink href="/insights">Show all insights</NextLink>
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
