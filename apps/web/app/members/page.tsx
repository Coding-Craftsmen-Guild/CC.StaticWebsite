import type { Metadata } from "next";
import NextLink from "next/link";
import { LayoutGrid, List } from "lucide-react";
import { Button, EmptyState, GridColumnContainer, GridRowContainer, ViewToggle } from "@repo/ui";
import CardGrid from "../components/card-grid";
import MemberCard from "../components/cards/member-card";
import FilterBar from "../components/filter-bar";
import CraftsmanContactSection from "../components/sections/craftsman-contact-section";
import ListingSection from "../components/sections/listing-section";
import StandardBannerSection from "../components/sections/standard-banner";
import { craftFilterOptions, craftParam, param, withQuery } from "../data/filters";
import type { SearchParams } from "../data/filters";
import { getMembersByCraft, members } from "../data/queries";
import content from "./content.json";

export const metadata: Metadata = {
  title: "Members",
  description: content.banner.subtitle,
};

type View = "grid" | "list";

const gridColumns: Record<View, 1 | 3> = { grid: 3, list: 1 };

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

  return (
    <>
      <StandardBannerSection {...content.banner} />
      <GridRowContainer bgColor="background-elevated" border="top">
        <GridColumnContainer colSpan={12}>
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
        </GridColumnContainer>
      </GridRowContainer>
      <CraftsmanContactSection />
    </>
  );
}
