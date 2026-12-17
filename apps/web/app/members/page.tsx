import type { Metadata } from "next";
import { LogoCarousel, MeterList, Reveal, resultCount, toMeters } from "@repo/ui";
import { availabilityTone } from "../components/cards/member-card";
import CardPair from "../components/card-pair";
import ListingFilters, { type ListingFacet } from "../components/listing-filters";
import MembersDirectory, { type MemberRow } from "../components/members-directory";
import RowStack, { statsRow, stepsRow, testimonialsRow, type RowStackRow } from "../components/row-stack";
import CraftsmanContactSection from "../components/sections/craftsman-contact-section";
import ListingSection from "../components/sections/listing-section";
import StandardBannerSection from "../components/sections/standard-banner";
import ListingEmpty from "../components/listing-empty";
import {
  availabilitiesParam,
  countriesParam,
  craftsParam,
  hasAnySkill,
  industrySlug,
  param,
  skillsParam,
} from "../data/filters";
import { facetOptions, type SearchParams } from "../data/filters";
import { rowImagesExcept } from "../data/imagery";
import { certificationLogos } from "../data/logos";
import { pageSections } from "../data/page-sections";
import {
  availabilityLabel,
  crafts,
  getAllTestimonials,
  getCraft,
  getGuildCertifications,
  getInsightsByAuthor,
  getMemberFigures,
  getMembersByCraft,
  getTenure,
  getWorksByMember,
  memberCountry,
  members,
  yearsInPractice,
} from "../data/queries";
import { searchMembers } from "../data/search";
import type { Member } from "../data/types";
import content from "./content.json";

export const metadata: Metadata = {
  title: "Members",
  description: content.banner.subtitle,
};

/** One table row per member: plain data, so it can cross to the client directory. */
const memberRow = (member: Member): MemberRow => ({
  slug: member.slug,
  name: member.name,
  role: member.role,
  craft: getCraft(member.craft)?.name ?? member.craft,
  location: member.location,
  availability: availabilityLabel[member.availability],
  tone: availabilityTone[member.availability],
  years: yearsInPractice(member),
  skills: member.skills.slice(0, 3),
  works: getWorksByMember(member.slug).length,
  insights: getInsightsByAuthor(member.slug).length,
});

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
  const search = await searchParams;
  const craftsWanted = craftsParam(search);
  const skills = skillsParam(search);
  const countries = countriesParam(search);
  const availabilities = availabilitiesParam(search);
  const query = param(search, "q")?.trim() ?? "";
  const shown = searchMembers(
    members.filter(
      (member) =>
        (craftsWanted.length === 0 || craftsWanted.includes(member.craft)) &&
        (skills.length === 0 || hasAnySkill(member, skills)) &&
        (countries.length === 0 || countries.includes(memberCountry(member))) &&
        (availabilities.length === 0 || availabilities.includes(member.availability)),
    ),
    query,
  );
  const filtered = shown.length !== members.length || Boolean(query);
  const craftsmen = resultCount(shown.length, members.length, filtered, "craftsman", "craftsmen");
  const facets: ListingFacet[] = [
    {
      key: "craft",
      label: "Craft",
      options: facetOptions(
        members.flatMap((member) => {
          const craft = getCraft(member.craft);
          return craft ? [{ value: craft.slug, label: craft.name }] : [];
        }),
      ),
      selected: craftsWanted,
    },
    {
      key: "skill",
      label: "Technology",
      options: facetOptions(
        members.flatMap((member) => member.skills.map((skill) => ({ value: industrySlug(skill), label: skill }))),
      ),
      selected: skills.map(industrySlug),
    },
    {
      key: "country",
      label: "Country",
      options: facetOptions(
        members.map((member) => ({ value: industrySlug(memberCountry(member)), label: memberCountry(member) })),
      ),
      selected: countries.map(industrySlug),
    },
    {
      key: "availability",
      label: "Availability",
      options: facetOptions(
        members.map((member) => ({ value: member.availability, label: availabilityLabel[member.availability] })),
      ),
      selected: availabilities,
    },
  ];

  const copy = pageSections.members;
  const rows: RowStackRow[] = [
    statsRow("figures", copy.figures, getMemberFigures()),
    {
      key: "members",
      content: (
        <ListingSection
          tag="Directory"
          heading={craftsmen}
          toolbar={
            <ListingFilters
              label="Filter members"
              searchLabel="Search members"
              placeholder="Search by name, role, skill, location…"
              query={query}
              facets={facets}
              count={4}
            />
          }
        >
          {shown.length > 0 ? (
            <MembersDirectory members={shown.map(memberRow)} />
          ) : (
            <ListingEmpty
              title="No members match these filters"
              description="Try another search, or remove a filter or two."
              resetHref="/members"
              resetLabel="Show all members"
            />
          )}
        </ListingSection>
      ),
    },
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
