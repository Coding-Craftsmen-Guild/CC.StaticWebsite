import type { Metadata } from "next";
import NextLink from "next/link";
import { Card, CardGrid, FilterBar, MeterList, plural, Reveal, toMeters } from "@repo/ui";
import InsightCard from "../components/cards/insight-card";
import PeopleCarousel, { toPerson } from "../components/people-carousel";
import RowStack, { statsRow, type RowStackRow } from "../components/row-stack";
import CraftsmanContactSection from "../components/sections/craftsman-contact-section";
import ListingSection from "../components/sections/listing-section";
import StandardBannerSection from "../components/sections/standard-banner";
import ListingEmpty from "../components/listing-empty";
import { craftFilterOptions, craftParam } from "../data/filters";
import type { SearchParams } from "../data/filters";
import { rowImagesExcept } from "../data/imagery";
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
  return toMeters(
    counts
      .filter((c) => c.count > 0)
      .sort((a, b) => b.count - a.count)
      .map(({ craft, count }) => ({ label: craft.name, amount: count, display: plural(count, "article") }))
  );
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
          toolbar={<FilterBar label="Filter insights by craft" options={options} linkComponent={NextLink} />}
        >
          {shown.length > 0 ? (
            <CardGrid>
              {shown.map((insight) => (
                <InsightCard key={insight.slug} insight={insight} />
              ))}
            </CardGrid>
          ) : (
            <ListingEmpty
              title="Nothing written on this craft yet"
              resetHref="/insights"
              resetLabel="Show all insights"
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
      <RowStack rows={rows} images={rowImagesExcept(content.banner.bgImage)} />
      <CraftsmanContactSection member={authors[0]} />
    </>
  );
}
