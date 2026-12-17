import type { Metadata } from "next";
import NextLink from "next/link";
import { Button, EmptyState, LogoCarousel, Reveal, TechCloud } from "@repo/ui";
import CardGrid from "../components/card-grid";
import WorkCard from "../components/cards/work-card";
import RowStack, { statsRow, stepsRow, testimonialsRow, type RowStackRow } from "../components/row-stack";
import CraftsmanContactSection from "../components/sections/craftsman-contact-section";
import ListingSection from "../components/sections/listing-section";
import StandardBannerSection from "../components/sections/standard-banner";
import ListingFilters, { type ListingFacet } from "../components/listing-filters";
import {
  craftsParam,
  industriesParam,
  industrySlug,
  linkIndustries,
  param,
  technologiesParam,
  workTechnologies,
} from "../data/filters";
import type { SearchParams } from "../data/filters";
import { rowImages } from "../data/imagery";
import { clientLogos } from "../data/logos";
import { industryWeightLabels, pageSections } from "../data/page-sections";
import { crafts as allCrafts, getAllTestimonials, getClients, getMembers, works } from "../data/queries";
import { searchWorks } from "../data/search";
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
  {
    value: String(new Set(shown.map((work) => work.industry)).size),
    label: "Industries",
  },
  {
    value: String(new Set(shown.flatMap((work) => work.team)).size),
    label: "Craftsmen involved",
  },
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

/** Options of one facet, with how many works each has, most used first. */
const facetOptions = (values: Array<{ value: string; label: string }>): ListingFacet["options"] => {
  const counts = new Map<string, { value: string; label: string; count: number }>();
  for (const { value, label } of values)
    counts.set(value, { value, label, count: (counts.get(value)?.count ?? 0) + 1 });
  return [...counts.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
};

export default async function WorksPage({ searchParams }: WorksPageProps) {
  const params = await searchParams;
  const crafts = craftsParam(params);
  const industries = industriesParam(params);
  const technologies = technologiesParam(params);
  const query = param(params, "q")?.trim() ?? "";
  const inCraft = crafts.length ? works.filter((work) => work.crafts.some((c) => crafts.includes(c))) : works;
  const shown = searchWorks(
    inCraft.filter(
      (work) =>
        (industries.length === 0 || industries.includes(work.industry)) &&
        (technologies.length === 0 || workTechnologies(work).some((t) => technologies.includes(t))),
    ),
    query,
  );
  const filtered = shown.length !== works.length || Boolean(query);
  const count = `${shown.length}${filtered ? ` of ${works.length}` : ""}`;
  const engagements = `${count} ${shown.length === 1 && !filtered ? "engagement" : "engagements"}`;
  const facets: ListingFacet[] = [
    {
      key: "craft",
      label: "Craft",
      options: facetOptions(
        works.flatMap((work) =>
          allCrafts.filter((craft) => work.crafts.includes(craft.slug)).map((craft) => ({ value: craft.slug, label: craft.name })),
        ),
      ),
      selected: crafts,
    },
    {
      key: "industry",
      label: "Industry",
      options: facetOptions(works.map((work) => ({ value: industrySlug(work.industry), label: work.industry }))),
      selected: industries.map(industrySlug),
    },
    {
      key: "tech",
      label: "Technology",
      options: facetOptions(
        works.flatMap((work) => workTechnologies(work).map((name) => ({ value: industrySlug(name), label: name }))),
      ),
      selected: technologies.map(industrySlug),
    },
  ];

  const copy = pageSections.works;
  const testimonials = crafts.length
    ? getAllTestimonials().filter((t) => t.crafts.some((c) => crafts.includes(c)))
    : getAllTestimonials();
  const clients = getClients(inCraft);
  const candidateRows: Array<RowStackRow | false> = [
    clients.length > 0 && {
      key: "clients",
      content: (
        <ListingSection {...copy.clients}>
          <Reveal step={3}>
            <LogoCarousel
              bleed
              label="Clients of the published works"
              items={clientLogos(
                clients.map((client) => ({
                  name: client.name,
                  detail: `${client.works} ${client.works === 1 ? "work" : "works"}`,
                })),
              )}
            />
          </Reveal>
        </ListingSection>
      ),
    },
    {
      key: "works",
      content: (
        <ListingSection
          tag="Case studies"
          heading={engagements}
          toolbar={<ListingFilters label="Filter works" searchLabel="Search works" placeholder="Search by title, client, craft, technology…" query={query} facets={facets} />}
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
              title="No works match these filters"
              description="Try another search, or remove a filter or two."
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
      key: "industries",
      content: (
        <ListingSection {...copy.industries}>
          <Reveal step={3}>
            <TechCloud
              size="lg"
              items={linkIndustries(industryCloud(inCraft), crafts.length === 1 ? crafts[0] : undefined)}
              linkComponent={NextLink}
              label="Industries of the published works"
              weightLabels={industryWeightLabels}
            />
          </Reveal>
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
