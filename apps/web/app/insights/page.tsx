import type { Metadata } from "next";
import NextLink from "next/link";
import { Button, Card, EmptyState, MeterList, Reveal } from "@repo/ui";
import CardGrid from "../components/card-grid";
import InsightCard from "../components/cards/insight-card";
import FilterBar from "../components/filter-bar";
import PeopleCarousel, { toPerson } from "../components/people-carousel";
import RowStack, { statsRow, type RowStackRow } from "../components/row-stack";
import CraftsmanContactSection from "../components/sections/craftsman-contact-section";
import ListingSection from "../components/sections/listing-section";
import StandardBannerSection from "../components/sections/standard-banner";
import { craftFilterOptions, craftParam } from "../data/filters";
import type { SearchParams } from "../data/filters";
import { rowImages } from "../data/imagery";
import { pageSections } from "../data/page-sections";
import { crafts, getInsightsByCraft, getMembers, insights } from "../data/queries";
import type { Insight, Stat } from "../data/types";
import content from "./content.json";

export const metadata: Metadata = {
  title: "Insights",
  description: content.banner.subtitle,
};

const journalFigures = (shown: Insight[]): Stat[] => {
  const minutes = shown.reduce((sum, insight) => sum + insight.readingMinutes, 0);
  return [
    { value: String(shown.length), label: "Articles" },
    { value: String(new Set(shown.map((insight) => insight.author)).size), label: "Authors" },
    { value: `${Math.round(minutes / Math.max(1, shown.length))} min`, label: "Average read" },
    { value: `${Math.round(minutes / 60)} h`, label: "Of reading in total" },
  ];
};

/** Articles per craft, as bars against the busiest craft. */
const craftMeters = () => {
  const counts = crafts.map((craft) => ({ craft, count: getInsightsByCraft(craft.slug).length }));
  const most = Math.max(1, ...counts.map((c) => c.count));
  return counts
    .filter((c) => c.count > 0)
    .sort((a, b) => b.count - a.count)
    .map(({ craft, count }) => ({
      label: craft.name,
      value: (count / most) * 100,
      display: `${count} ${count === 1 ? "article" : "articles"}`,
    }));
};

interface InsightsPageProps {
  searchParams: Promise<SearchParams>;
}

export default async function InsightsPage({ searchParams }: InsightsPageProps) {
  const craft = craftParam(await searchParams);
  const shown = craft ? getInsightsByCraft(craft) : insights;
  const options = craftFilterOptions("/insights", craft, [...new Set(insights.map((insight) => insight.craft))]);

  const copy = pageSections.insights;
  const authors = getMembers([...new Set(shown.map((insight) => insight.author))]);
  const rows: RowStackRow[] = [
    {
      key: "insights",
      content: (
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
      ),
    },
    statsRow(
      "figures",
      copy.figures,
      journalFigures(shown),
      <Reveal step={4} className="lg:w-6/12">
        <Card className="gap-lg">
          <h3 className="text-xl">{copy.topics}</h3>
          <MeterList items={craftMeters()} />
        </Card>
      </Reveal>
    ),
    {
      key: "authors",
      content: (
        <ListingSection {...copy.authors} link={{ label: "All members", href: "/members" }}>
          <Reveal step={3}>
            <PeopleCarousel people={authors.map(toPerson)} label="Journal authors" />
          </Reveal>
        </ListingSection>
      ),
    },
  ];

  return (
    <>
      <StandardBannerSection {...content.banner} />
      <RowStack rows={rows} images={rowImages.filter((image) => image !== content.banner.bgImage)} />
      <CraftsmanContactSection member={authors[0]} />
    </>
  );
}
