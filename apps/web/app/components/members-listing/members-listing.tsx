"use client";

import { resultCount } from "@repo/ui";
import { availabilityTone } from "../cards/member-card";
import ListingEmpty from "../listing-empty";
import ListingFilters, { useListingParams, type ListingFacet } from "../listing-filters";
import MembersDirectory, { type MemberRow } from "../members-directory";
import ListingSection from "../sections/listing-section";
import {
  availabilitiesParam,
  countriesParam,
  craftsParam,
  facetOptions,
  hasAnySkill,
  industrySlug,
  param,
  skillsParam,
} from "../../data/filters";
import {
  availabilityLabel,
  availabilityText,
  weeklyHours,
  getCraft,
  getInsightsByAuthor,
  getWorksByMember,
  memberCountry,
  members,
  yearsInPractice,
} from "../../data/queries";
import { searchMembers } from "../../data/search";
import type { Member } from "../../data/types";

/** One table row per member. */
const memberRow = (member: Member): MemberRow => ({
  slug: member.slug,
  name: member.name,
  role: member.role,
  craft: getCraft(member.craft)?.name ?? member.craft,
  location: member.location,
  availability: availabilityText(member),
  hours: weeklyHours(member),
  tone: availabilityTone[member.availability],
  years: yearsInPractice(member),
  skills: member.skills.slice(0, 3),
  works: getWorksByMember(member.slug).length,
  insights: getInsightsByAuthor(member.slug).length,
});

const facets = (search: ReturnType<typeof useListingParams>): ListingFacet[] => [
  {
    key: "craft",
    label: "Craft",
    options: facetOptions(
      members.flatMap((member) => {
        const craft = getCraft(member.craft);
        return craft ? [{ value: craft.slug, label: craft.name }] : [];
      }),
    ),
    selected: craftsParam(search),
  },
  {
    key: "skill",
    label: "Technology",
    options: facetOptions(
      members.flatMap((member) => member.skills.map((skill) => ({ value: industrySlug(skill), label: skill }))),
    ),
    selected: skillsParam(search).map(industrySlug),
  },
  {
    key: "country",
    label: "Country",
    options: facetOptions(
      members.map((member) => ({ value: industrySlug(memberCountry(member)), label: memberCountry(member) })),
    ),
    selected: countriesParam(search).map(industrySlug),
  },
  {
    key: "availability",
    label: "Availability",
    options: facetOptions(
      members.map((member) => ({ value: member.availability, label: availabilityLabel[member.availability] })),
    ),
    selected: availabilitiesParam(search),
  },
];

/**
 * The /members directory with its filters. A client component that reads the URL, so a filter
 * change re-renders the table without a server request.
 */
const MembersListing: React.FC = () => {
  const search = useListingParams();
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

  return (
    <ListingSection
      tag="Directory"
      heading={resultCount(shown.length, members.length, filtered, "craftsman", "craftsmen")}
      toolbar={
        <ListingFilters
          label="Filter members"
          searchLabel="Search members"
          placeholder="Search by name, role, skill, location…"
          query={query}
          facets={facets(search)}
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
  );
};

export default MembersListing;
