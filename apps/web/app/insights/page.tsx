import type { Metadata } from "next";
import { Card, MeterList, plural, Reveal, toMeters } from "@repo/ui";
import InsightsListing from "../components/insights-listing";
import StandardBannerSection from "../components/sections/standard-banner";
import type { SearchParams } from "../data/filters";
import { rowImagesExcept } from "../data/imagery";
import { pageSections } from "../data/page-sections";
import { crafts, getInsightsByCraft } from "../data/queries";
import content from "./content.json";

export const metadata: Metadata = {
  title: "Insights",
  description: content.banner.subtitle,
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
  // Rendered per request, so the listing (a client component) reads a deep link's craft on the
  // server too. Chip clicks after that stay on the client.
  await searchParams;

  return (
    <>
      <StandardBannerSection {...content.banner} />
      <InsightsListing
        images={rowImagesExcept(content.banner.bgImage)}
        topics={
          <Reveal step={4} className="lg:w-6/12">
            <Card className="gap-lg">
              <h3 className="text-xl">{pageSections.insights.topics}</h3>
              <MeterList items={craftMeters()} />
            </Card>
          </Reveal>
        }
      />
    </>
  );
}
