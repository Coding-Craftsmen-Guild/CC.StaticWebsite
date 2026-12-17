import type { Metadata } from "next";
import StandardBannerSection from "../components/sections/standard-banner";
import WorksListing from "../components/works-listing";
import type { SearchParams } from "../data/filters";
import { rowImagesExcept } from "../data/imagery";
import content from "./content.json";

export const metadata: Metadata = {
  title: "Works",
  description: content.banner.subtitle,
};

interface WorksPageProps {
  searchParams: Promise<SearchParams>;
}

export default async function WorksPage({ searchParams }: WorksPageProps) {
  // Rendered per request, so the listing (a client component) reads a deep link's filters on the
  // server too. Filter changes after that stay on the client.
  await searchParams;

  return (
    <>
      <StandardBannerSection {...content.banner} />
      <WorksListing images={rowImagesExcept(content.banner.bgImage)} />
    </>
  );
}
