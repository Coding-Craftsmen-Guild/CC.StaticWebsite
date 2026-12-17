import type { Metadata } from "next";
import NextLink from "next/link";
import { Button, EmptyState, LogoWall, TechCloud } from "@repo/ui";
import CardGrid from "../components/card-grid";
import WorkCard from "../components/cards/work-card";
import CardPair from "../components/card-pair";
import FilterBar from "../components/filter-bar";
import RowStack, { statsRow, stepsRow, testimonialsRow, type RowStackRow } from "../components/row-stack";
import CraftsmanContactSection from "../components/sections/craftsman-contact-section";
import ListingSection from "../components/sections/listing-section";
import StandardBannerSection from "../components/sections/standard-banner";
import { craftFilterOptions, craftParam } from "../data/filters";
import type { SearchParams } from "../data/filters";
import { rowImages } from "../data/imagery";
import { industryWeightLabels, pageSections } from "../data/page-sections";
import { getAllTestimonials, getClients, getMembers, getTestimonialsByCraft, getWorksByCraft, works } from "../data/queries";
import type { CraftTechnology, Stat, Work } from "../data/types";
import content from "./content.json";

export const metadata: Metadata = {
  title: "Works",
  description: content.banner.subtitle,
};

/** Totals for the works shown, so the figures follow the craft filter. */
const resultFigures = (shown: Work[]): Stat[] => [
  { value: String(shown.length), label: "Published engagements" },
  { value: String(getClients(shown).length), label: "Clients" },
  { value: String(new Set(shown.map((work) => work.industry)).size), label: "Industries" },
  { value: String(new Set(shown.flatMap((work) => work.team)).size), label: "Craftsmen involved" },
];

/** Industries of the works shown, weighted by how many works each has. */
const industryCloud = (shown: Work[]): CraftTechnology[] => {
  const counts = new Map<string, number>();
  for (const work of shown) counts.set(work.industry, (counts.get(work.industry) ?? 0) + 1);
  return [...counts].map(([name, count]) => ({
    name,
    weight: count >= 3 ? 3 : count === 2 ? 2 : 1,
    detail: `${count} ${count === 1 ? "work" : "works"}`,
  }));
};

interface WorksPageProps {
  searchParams: Promise<SearchParams>;
}

export default async function WorksPage({ searchParams }: WorksPageProps) {
  const craft = craftParam(await searchParams);
  const shown = craft ? getWorksByCraft(craft) : works;
  const options = craftFilterOptions("/works", craft, [...new Set(works.flatMap((work) => work.crafts))]);

  const copy = pageSections.works;
  const testimonials = craft ? getTestimonialsByCraft(craft) : getAllTestimonials();
  const clients = getClients(shown);
  const candidateRows: Array<RowStackRow | false> = [
    {
      key: "works",
      content: (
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
      ),
    },
    shown.length > 0 && statsRow("results", copy.results, resultFigures(shown)),
    shown.length > 0 && {
      key: "clients",
      content: (
        <ListingSection {...copy.clients}>
          <CardPair
            items={[
              {
                key: "industries",
                title: "Industries",
                content: (
                  <TechCloud
                    items={industryCloud(shown)}
                    label="Industries of the published works"
                    weightLabels={industryWeightLabels}
                    className="flex-1 content-center"
                  />
                ),
              },
              {
                key: "clients",
                title: "Clients",
                content: (
                  <LogoWall
                    label="Clients of the published works"
                    columns={3}
                    items={clients.map((client) => ({
                      name: client.name,
                      detail: `${client.works} ${client.works === 1 ? "work" : "works"}`,
                    }))}
                  />
                ),
              },
            ]}
          />
        </ListingSection>
      ),
    },
    testimonials.length > 0 &&
      testimonialsRow("testimonials", copy.testimonials, testimonials, "Client testimonials from published works"),
    stepsRow("process", copy.process, copy.process.steps, copy.process.cta),
  ];
  const rows = candidateRows.filter((row): row is RowStackRow => Boolean(row));

  return (
    <>
      <StandardBannerSection {...content.banner} />
      <RowStack rows={rows} images={rowImages.filter((image) => image !== content.banner.bgImage)} />
      <CraftsmanContactSection member={getMembers(shown[0]?.team ?? [])[0]} />
    </>
  );
}
