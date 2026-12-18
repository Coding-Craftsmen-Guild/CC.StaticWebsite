import type { Metadata } from "next";
import { LogoCarousel, MeterList, Reveal, toMeters } from "@repo/ui";
import CardPair from "../components/card-pair";
import MembersListing from "../components/members-listing";
import RowStack, { statsRow, stepsRow, testimonialsRow, type RowStackRow } from "../components/row-stack";
import CraftsmanContactSection from "../components/sections/craftsman-contact-section";
import ListingSection from "../components/sections/listing-section";
import StandardBannerSection from "../components/sections/standard-banner";
import type { SearchParams } from "../data/filters";
import { rowImagesExcept } from "../data/imagery";
import { certificationLogos } from "../data/logos";
import { pageSections } from "../data/page-sections";
import {
  crafts,
  getAllTestimonials,
  getGuildCertifications,
  getMemberFigures,
  getMembersByCraft,
  getTenure,
} from "../data/queries";
import content from "./content.json";

export const metadata: Metadata = {
  title: "Members",
  description: content.banner.subtitle,
};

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
  return toMeters(
    totals
      .sort((a, b) => b.years - a.years)
      .map(({ craft, count, years }) => ({
        label: `${craft.name} · ${count} members`,
        amount: years,
        display: `${years} yrs`,
      }))
  );
};

/** The longest-serving members, as bars against the longest tenure. */
const tenureMeters = (limit = 8) => {
  return toMeters(
    getTenure()
      .slice(0, limit)
      .map(({ member, years }) => ({ label: member.name, amount: years, display: `${years} yrs` }))
  );
};

interface MembersPageProps {
  searchParams: Promise<SearchParams>;
}

export default async function MembersPage({ searchParams }: MembersPageProps) {
  // Rendered per request, so the directory (a client component) reads a deep link's filters on the
  // server too. Filter changes after that stay on the client.
  await searchParams;
  const copy = pageSections.members;
  const rows: RowStackRow[] = [
    // The directory comes first: it is what the page is for. Figures and proof follow it.
    {
      key: "members",
      content: <MembersListing />,
    },
    statsRow("figures", copy.figures, getMemberFigures()),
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
      <RowStack rows={rows} images={rowImagesExcept(content.banner.bgImage)} />
      <CraftsmanContactSection />
    </>
  );
}
