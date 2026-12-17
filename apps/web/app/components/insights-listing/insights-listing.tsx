"use client";

import { CardGrid, FilterBar, Reveal } from "@repo/ui";
import InsightCard from "../cards/insight-card";
import ListingEmpty from "../listing-empty";
import { useListingParams } from "../listing-filters";
import PeopleCarousel, { toPerson } from "../people-carousel";
import RowStack, { statsRow, type RowStackRow } from "../row-stack";
import CraftsmanContactSection from "../sections/craftsman-contact-section";
import ListingSection from "../sections/listing-section";
import ShallowLink from "../shallow-link";
import { craftFilterOptions, craftParam } from "../../data/filters";
import { pageSections } from "../../data/page-sections";
import { getInsightsByCraft, getMembers, insights } from "../../data/queries";
import type { Insight, Stat } from "../../data/types";

interface InsightsListingProps {
  /** Background images for the media rows. */
  images: string[];
  /** Shown under the journal figures (the articles-per-craft meters); not filtered. */
  topics: React.ReactNode;
}

const journalFigures = (shown: Insight[]): Stat[] => {
  const minutes = shown.reduce((sum, insight) => sum + insight.readingMinutes, 0);
  return [
    { value: String(shown.length), label: "Articles" },
    { value: String(new Set(shown.map((insight) => insight.author)).size), label: "Authors" },
    { value: `${Math.round(minutes / Math.max(1, shown.length))} min`, label: "Average read" },
    { value: `${Math.round(minutes / 60)} h`, label: "Of reading in total" },
  ];
};

const available = [...new Set(insights.map((insight) => insight.craft))];

/**
 * Everything on /insights below the banner: the journal, its figures and authors follow the
 * `?craft=` chip. A client component that reads the URL; the chips are ShallowLinks, so picking
 * a craft re-renders the rows without a server request.
 */
const InsightsListing: React.FC<InsightsListingProps> = ({ images, topics }) => {
  const craft = craftParam(useListingParams());
  const shown = craft ? getInsightsByCraft(craft) : insights;
  const options = craftFilterOptions("/insights", craft, available);

  const copy = pageSections.insights;
  const authors = getMembers([...new Set(shown.map((insight) => insight.author))]);
  const rows: RowStackRow[] = [
    {
      key: "insights",
      content: (
        <ListingSection
          tag="The journal"
          heading="Latest insights"
          toolbar={<FilterBar label="Filter insights by craft" options={options} linkComponent={ShallowLink} />}
        >
          {shown.length > 0 ? (
            <CardGrid>
              {shown.map((insight) => (
                <InsightCard key={insight.slug} insight={insight} />
              ))}
            </CardGrid>
          ) : (
            <ListingEmpty title="Nothing written on this craft yet" resetHref="/insights" resetLabel="Show all insights" />
          )}
        </ListingSection>
      ),
    },
    statsRow("figures", copy.figures, journalFigures(shown), topics),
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
      <RowStack rows={rows} images={images} />
      <CraftsmanContactSection member={authors[0]} />
    </>
  );
};

export default InsightsListing;
export type { InsightsListingProps };
