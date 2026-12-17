import type { Metadata } from "next";
import NextLink from "next/link";
import { LayoutGrid, List } from "lucide-react";
import { Button, EmptyState, LogoCarousel, MeterList, Reveal, ViewToggle } from "@repo/ui";
import CardGrid from "../components/card-grid";
import MemberCard from "../components/cards/member-card";
import CardPair from "../components/card-pair";
import FilterBar from "../components/filter-bar";
import RowStack, { statsRow, stepsRow, testimonialsRow, type RowStackRow } from "../components/row-stack";
import CraftsmanContactSection from "../components/sections/craftsman-contact-section";
import ListingSection from "../components/sections/listing-section";
import StandardBannerSection from "../components/sections/standard-banner";
import { craftFilterOptions, craftParam, param, withQuery } from "../data/filters";
import type { SearchParams } from "../data/filters";
import { rowImages } from "../data/imagery";
import { pageSections } from "../data/page-sections";
import {
  crafts,
  getAllTestimonials,
  getGuildCertifications,
  getGuildFigures,
  getMembersByCraft,
  getTenure,
  members,
} from "../data/queries";
import content from "./content.json";
import { certificationLogos } from "../data/logos";

export const metadata: Metadata = {
  title: "Members",
  description: content.banner.subtitle,
};

type View = "grid" | "list";

const gridColumns: Record<View, 1 | 3> = { grid: 3, list: 1 };

/** Headcount per craft, as bars against the largest craft. */
/** Combined years of practice per craft, so the depth behind each discipline shows. */
const craftMeters = () => {
  const totals = crafts.map((craft) => {
    const team = getMembersByCraft(craft.slug);
    return {
      craft,
      count: team.length,
      years: getTenure(team).reduce((sum, t) => sum + t.years, 0),
    };
  });
  const most = Math.max(1, ...totals.map((t) => t.years));
  return totals
    .sort((a, b) => b.years - a.years)
    .map(({ craft, count, years }) => ({
      label: `${craft.name} · ${count} members`,
      value: (years / most) * 100,
      display: `${years} yrs`,
    }));
};

/** The longest-serving members, as bars against the longest tenure. */
const tenureMeters = (limit = 8) => {
  const tenure = getTenure().slice(0, limit);
  const longest = Math.max(1, ...tenure.map((t) => t.years));
  return tenure.map(({ member, years }) => ({
    label: member.name,
    value: (years / longest) * 100,
    display: `${years} yrs`,
  }));
};

interface MembersPageProps {
  searchParams: Promise<SearchParams>;
}

export default async function MembersPage({ searchParams }: MembersPageProps) {
  const params = await searchParams;
  const craft = craftParam(params);
  const view: View = param(params, "view") === "list" ? "list" : "grid";
  const shown = craft ? getMembersByCraft(craft) : members;
  const keepView = { view: view === "list" ? "list" : undefined };
  const options = craftFilterOptions("/members", craft, [...new Set(members.map((member) => member.craft))], keepView);

  const viewToggle = (
    <ViewToggle
      label="Layout"
      linkComponent={NextLink}
      options={[
        {
          label: "Grid",
          href: withQuery("/members", { craft }),
          icon: <LayoutGrid size={16} aria-hidden="true" />,
          current: view === "grid",
        },
        {
          label: "List",
          href: withQuery("/members", { craft, view: "list" }),
          icon: <List size={16} aria-hidden="true" />,
          current: view === "list",
        },
      ]}
    />
  );

  const copy = pageSections.members;
  const rows: RowStackRow[] = [
    {
      key: "members",
      content: (
        <ListingSection
          tag="Directory"
          heading={`${shown.length} ${shown.length === 1 ? "craftsman" : "craftsmen"}`}
          toolbar={<FilterBar label="Filter members by craft" options={options} actions={viewToggle} />}
        >
          {shown.length > 0 ? (
            <CardGrid columns={gridColumns[view]}>
              {shown.map((member) => (
                <MemberCard key={member.slug} member={member} layout={view} />
              ))}
            </CardGrid>
          ) : (
            <EmptyState
              as="h3"
              title="No members in this craft yet"
              action={
                <Button asChild size="sm">
                  <NextLink href="/members">Show all members</NextLink>
                </Button>
              }
            />
          )}
        </ListingSection>
      ),
    },
    statsRow("figures", copy.figures, getGuildFigures()),
    {
      key: "tenure",
      content: (
        <ListingSection {...copy.tenure}>
          <div className="flex flex-col gap-xl">
            <CardPair
              items={[
                {
                  key: "tenure",
                  title: "Longest in practice",
                  content: <MeterList items={tenureMeters()} />,
                },
                {
                  key: "crafts",
                  title: copy.crafts,
                  content: <MeterList items={craftMeters()} />,
                },
              ]}
            />
            <Reveal step={5}>
              <LogoCarousel
                bleed
                label="Certifications held by guild members"
                items={certificationLogos(getGuildCertifications())}
              />
            </Reveal>
          </div>
        </ListingSection>
      ),
    },
    stepsRow("teams", copy.teams, copy.teams.steps),
    testimonialsRow("testimonials", copy.testimonials, getAllTestimonials(), "Client testimonials about guild members"),
  ];

  return (
    <>
      <StandardBannerSection {...content.banner} />
      <RowStack rows={rows} images={rowImages.filter((image) => image !== content.banner.bgImage)} />
      <CraftsmanContactSection />
    </>
  );
}
