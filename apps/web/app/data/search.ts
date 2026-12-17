import { crafts } from "./queries";
import { workTechnologies } from "./filters";
import type { Member, Work } from "./types";

// Full-text search over the sample data. A stand-in for the Lucene index the real site will
// query: it matches every word of the query, case-insensitively, anywhere in a work's
// title, client, industry, crafts, technologies or text, or in a member's name, role, craft,
// location, skills, bio or experience. Keep the callers on `searchWorks` and `searchMembers`
// so swapping in the index changes only this file.

const workText = (work: Work) =>
  [
    work.title,
    work.client,
    work.industry,
    ...crafts.filter((craft) => work.crafts.includes(craft.slug)).map((craft) => craft.name),
    ...workTechnologies(work),
    work.summary,
    ...work.challenge,
    ...work.approach,
    ...work.outcome,
    ...work.results.map((result) => `${result.value} ${result.label}`),
    work.testimonial?.text ?? "",
  ]
    .join(" ")
    .toLowerCase();

const memberText = (member: Member) =>
  [
    member.name,
    member.role,
    crafts.find((craft) => craft.slug === member.craft)?.name ?? "",
    member.location,
    ...member.skills,
    member.bio,
    ...member.about,
    ...member.experience.flatMap((entry) => [entry.role, entry.organization, entry.summary ?? ""]),
  ]
    .join(" ")
    .toLowerCase();

/** The items whose text contains every word of `query`. An empty query keeps them all. */
const matchAll = <Item>(list: Item[], query: string, text: (item: Item) => string): Item[] => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return list;
  return list.filter((item) => {
    const haystack = text(item);
    return words.every((word) => haystack.includes(word));
  });
};

/** The works whose text contains every word of `query`. An empty query keeps them all. */
const searchWorks = (list: Work[], query: string): Work[] => matchAll(list, query, workText);

/** The members whose text contains every word of `query`. An empty query keeps them all. */
const searchMembers = (list: Member[], query: string): Member[] => matchAll(list, query, memberText);

export { searchMembers, searchWorks };
